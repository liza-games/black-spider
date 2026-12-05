// Обход всех уровней игры в эмуляторе телефона: ловит ошибки в коде и (по желанию) снимает скриншоты.
//   node tools/smoke.mjs                       — быстро: только ошибки, текущая сборка build/site/index.html
//   node tools/smoke.mjs --shots DIR           — ещё и скриншоты каждого экрана в DIR
//   node tools/smoke.mjs --file other.html ... — проверить другую сборку (например, из прошлого коммита)
//   --only 7,8   — только эти эпизоды
//   --lang en    — язык игры (по умолчанию ru)
//   --monkey 40  — ещё и 40 случайных нажатий по сцене (с одинаковой «случайностью»)
//   --leave      — после скриншота уйти в меню и промотать ещё 5 с: ловим и то,
//                  что сцена делает после ухода
// Случайность и время зафиксированы, CSS-анимации на скриншоте досматриваются до конца —
// чтобы одинаковый код давал одинаковые картинки. Сравнение: python3 tools/smokediff.py A B OUT
import { createRequire } from 'module';
import { pathToFileURL } from 'url';
import path from 'path';
import fs from 'fs';
const require = createRequire(import.meta.url);
const { chromium, devices } = require('playwright');

const arg = (k, d) => { const i = process.argv.indexOf(k); return i > 0 ? process.argv[i + 1] : d };
const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const file = path.resolve(arg('--file', path.join(root, 'build', 'site', 'index.html')));
const lang = arg('--lang', 'ru'), leave = process.argv.includes('--leave'), monkey = +arg('--monkey', 0), shots = arg('--shots', null), only = arg('--only', null)?.split(',').map(Number);
const url = pathToFileURL(file).href;
if (shots) fs.mkdirSync(shots, { recursive: true });

const b = await chromium.launch();
const ctxOpts = { ...devices['iPhone 13'], deviceScaleFactor: 1 };
const init = lang => {
  // детерминированная «случайность»
  let a = 12345; Math.random = () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296 };
  try { sessionStorage.setItem('spider-awake', '1'); localStorage.setItem('spider-lang', lang); localStorage.setItem('spider-adv-magic', '1'); localStorage.setItem('spider-music', 'off') } catch (e) {}
};

// список экранов берём из самой игры
async function listScreens() {
  const ctx = await b.newContext(ctxOpts); const p = await ctx.newPage(); await p.addInitScript(init, lang);
  const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.goto(url); await p.waitForTimeout(300);
  if (errs.length) { console.log('✗ игра не запускается:\n   ' + errs.join('\n   ')); process.exit(1) }
  const L = await p.evaluate(() => {
    const out = [{ ep: 0, i: 0, name: 'меню (новая игра)' }, { ep: 0, i: 1, name: 'меню (с прогрессом)' }];
    if (typeof LEVELS !== 'undefined') for (let i = 0; i < LEVELS.length; i++) out.push({ ep: 1, i, name: LEVELS[i].title });
    for (const n of Object.keys(STORIES)) { const S = STORIES[n]; const lv = S.levels || (typeof EP8 !== 'undefined' && +n === 8 ? EP8 : []);
      lv.forEach((l, i) => out.push({ ep: +n, i, name: l.title || l.t || l.key })) }
    return out;
  });
  await ctx.close(); return L.filter(s => !only || only.includes(s.ep));
}

async function visit(s) {
  const ctx = await b.newContext(ctxOpts); const p = await ctx.newPage(); const errs = [];
  p.on('pageerror', e => errs.push(e.message)); p.on('console', m => { if (m.type() === 'error' && !/Failed to load resource/.test(m.text())) errs.push('console: ' + m.text()) });
  await p.clock.install({ time: new Date('2026-12-24T12:00:00') }); await p.addInitScript(init, lang);
  await p.goto(url); await p.clock.runFor(500);
  try {
    await p.evaluate(s => {
      if (s.ep === 0) {   // меню; во втором варианте — подписи карточек для частично пройденных эпизодов
        if (s.i === 1) for (const [k, v] of Object.entries({'spider-level': 3, 'spider-ep2': 8, 'spider-ep3': 2, 'spider-ep4': 1, 'spider-ep4-best': 7, 'spider-ep5': 2,
          'spider-quiz-best-pct': 80, 'spider-ep6': 8, 'spider-ep6-stars': 12, 'spider-ep7': 2, 'spider-ep7-bank': 30, 'spider-ep9': 1})) localStorage.setItem(k, v);
        showMenu();
      } else if (s.ep === 1) { startEp1(); enterLevel(s.i) } else startStory(s.ep, s.i) }, s);
    await p.clock.runFor(3000); await p.waitForTimeout(50);
    if (shots && s.ep === 0) fs.writeFileSync(path.join(shots, `ep0-${String(s.i).padStart(2, '0')}.txt`),   // меню длинное — подписи всех карточек текстом
      await p.evaluate(() => [...document.querySelectorAll('.card')].map(c => c.id + ': ' + c.innerText.replace(/\s+/g, ' ')).join('\n') + '\n'));
    if (shots) await p.screenshot({ path: path.join(shots, `ep${s.ep}-${String(s.i).padStart(2, '0')}.png`), animations: 'disabled' });
    // «обезьянка»: случайные нажатия по сцене (одинаковые от запуска к запуску) — доходим до середины уровней
    if (monkey) { let a = 777 + s.ep * 100 + s.i; const r = () => (a = (a * 1103515245 + 12345) % 2147483648) / 2147483648;
      const vp = p.viewportSize();
      for (let k = 0; k < monkey; k++) { await p.mouse.click(vp.width * (.05 + .9 * r()), vp.height * (.2 + .75 * r())); await p.clock.runFor(150 + 500 * r()) }
      if (shots) await p.screenshot({ path: path.join(shots, `ep${s.ep}-${String(s.i).padStart(2, '0')}-m.png`), animations: 'disabled' }) }
    // уйти в меню посреди сцены и промотать время: отложенное сценой не должно сработать после ухода
    if (leave && s.ep > 0) { await p.evaluate(() => showMenu()); await p.clock.runFor(5000); await p.waitForTimeout(20) }
  } catch (e) { errs.push('smoke: ' + e.message.split('\n')[0]) }
  await ctx.close(); return errs;
}

const screens = await listScreens(); let bad = 0; const q = [...screens], t0 = Date.now();
await Promise.all([0, 1, 2, 3].map(async () => { while (q.length) { const s = q.shift(); const e = await visit(s);
  if (e.length) { bad++; console.log(`✗ эп.${s.ep} #${s.i} ${s.name}\n   ` + [...new Set(e)].slice(0, 3).join('\n   ')) } } }));
console.log(`${screens.length} экранов, с ошибками: ${bad}, ${((Date.now() - t0) / 1000).toFixed(0)} с`);
await b.close(); process.exit(bad ? 1 : 0);

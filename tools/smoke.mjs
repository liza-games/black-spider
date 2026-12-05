// Обход всех уровней игры в эмуляторе телефона: ловит ошибки в коде и (по желанию) снимает скриншоты.
//   node tools/smoke.mjs                       — быстро: только ошибки, текущая сборка index.html
//   node tools/smoke.mjs --shots DIR           — ещё и скриншоты каждого экрана в DIR
//   node tools/smoke.mjs --file other.html ... — проверить другую сборку (например, из прошлого коммита)
//   --only 7,8   — только эти эпизоды
//   --lang en    — язык игры (по умолчанию ru)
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
const file = path.resolve(arg('--file', path.join(root, 'index.html')));
const lang = arg('--lang', 'ru'), shots = arg('--shots', null), only = arg('--only', null)?.split(',').map(Number);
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
  await p.goto(url); await p.waitForTimeout(300);
  const L = await p.evaluate(() => {
    const out = [];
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
    await p.evaluate(s => { if (s.ep === 1) { startEp1(); enterLevel(s.i) } else startStory(s.ep, s.i) }, s);
    await p.clock.runFor(3000); await p.waitForTimeout(50);
    if (shots) await p.screenshot({ path: path.join(shots, `ep${s.ep}-${String(s.i).padStart(2, '0')}.png`), animations: 'disabled' });
  } catch (e) { errs.push('smoke: ' + e.message.split('\n')[0]) }
  await ctx.close(); return errs;
}

const screens = await listScreens(); let bad = 0; const q = [...screens], t0 = Date.now();
await Promise.all([0, 1, 2, 3].map(async () => { while (q.length) { const s = q.shift(); const e = await visit(s);
  if (e.length) { bad++; console.log(`✗ эп.${s.ep} #${s.i} ${s.name}\n   ` + [...new Set(e)].slice(0, 3).join('\n   ')) } } }));
console.log(`${screens.length} экранов, с ошибками: ${bad}, ${((Date.now() - t0) / 1000).toFixed(0)} с`);
await b.close(); process.exit(bad ? 1 : 0);

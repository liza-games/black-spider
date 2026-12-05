// Перевод игры: находит в исходнике (src/, см. tools/source.mjs) все русские тексты (в разметке и в строках JS)
// и подставляет английские из src/i18n/en.json. Ключ — исходный текст строки ровно как в коде
// (для JS — вместе с кавычками), значение — замена в том же виде.
//
//   node tools/i18n.mjs extract   → список всех русских текстов с местом в исходнике (для перевода)
//   node tools/i18n.mjs check     → сколько строк без перевода и сколько переводов уже не нужны
//   node tools/i18n.mjs prune     → убрать из en.json переводы, которые больше не нужны
// Сборка (build.mjs) вызывает buildLanguages().
import {readFileSync, writeFileSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
import {parse} from './vendor/acorn.mjs';
import {assemble, root as rootDir} from './source.mjs';

const root = new URL('file://' + rootDir);
const CYR = /[А-Яа-яЁё]/;


// --- разметка: текст между тегами и значения атрибутов
function htmlUnits(text) {
  const out = [];
  const reText = />([^<>]*[А-Яа-яЁё][^<>]*)</g;
  for (const m of text.matchAll(reText)) { const t = m[1].trim(); const at = m.index + 1 + m[1].indexOf(t); out.push({start: at, end: at + t.length, key: t}); }
  const reAttr = /\s(?:aria-label|title|alt|placeholder)="([^"]*[А-Яа-яЁё][^"]*)"/g;
  for (const m of text.matchAll(reAttr)) { const at = m.index + m[0].indexOf('"') + 1; out.push({start: at, end: at + m[1].length, key: m[1]}); }
  return out.sort((a, b) => a.start - b.start);
}

// --- JS: строки и шаблоны с кириллицей (только самые внешние)
function jsUnits(code) {
  const ast = parse(code, {ecmaVersion: 'latest', sourceType: 'script'});
  const found = [];
  (function walk(n) {
    if (!n || typeof n.type !== 'string') return;
    if ((n.type === 'Literal' && typeof n.value === 'string') || n.type === 'TemplateLiteral') {
      const raw = code.slice(n.start, n.end);
      if (CYR.test(raw)) { found.push({start: n.start, end: n.end, key: raw}); return; }   // внутрь не идём
    }
    for (const k in n) { const v = n[k]; if (Array.isArray(v)) v.forEach(walk); else if (v && typeof v.type === 'string') walk(v); }
  })(ast);
  return found.sort((a, b) => a.start - b.start);
}

function apply(src, text, units, map, missing, where) {
  let out = '', pos = 0;
  for (const u of units) {
    out += text.slice(pos, u.start);
    if (Object.prototype.hasOwnProperty.call(map, u.key)) out += map[u.key];
    else { out += u.key; missing.push({where: src.where(where, u.start - (where === 'js')), key: u.key}); }
    pos = u.end;
  }
  return out + text.slice(pos);
}

export const enPath = new URL('src/i18n/en.json', root);
export const readEn = () => JSON.parse(readFileSync(enPath, 'utf8'));
// по строке на перевод, без отступов — так дифф в git показывает ровно изменённые строки
export const writeEn = en => writeFileSync(enPath, '{\n' + Object.entries(en).map(([w, m]) => JSON.stringify(w) + ': {\n' +
  Object.entries(m).map(([k, v]) => JSON.stringify(k) + ': ' + JSON.stringify(v)).join(',\n') + '\n}').join(',\n') + '\n}');

// { ru:{html,js}, en:{html,js}, head, missing:[{where,key}], stale:{html:[...], js:[...]} }
export function buildLanguages(src = assemble(), en = readEn()) {
  // js начинается с перевода строки после <script> (так было всегда; смещения в where() — без него)
  const head = src.text.slice(0, src.text.indexOf(src.markup)), html = src.markup, js = '\n' + src.js;
  const hU = htmlUnits(html), jU = jsUnits(js);
  const missing = [];
  const out = {
    ru: {html, js},
    en: {html: apply(src, html, hU, en.html || {}, missing, 'markup'), js: apply(src, js, jU, en.js || {}, missing, 'js')},
    head, missing
  };
  // английская сборка должна разбираться без ошибок
  parse(out.en.js, {ecmaVersion: 'latest', sourceType: 'script'});
  const usedH = new Set(hU.map(u => u.key)), usedJ = new Set(jU.map(u => u.key));
  out.staleBy = {html: Object.keys(en.html || {}).filter(k => !usedH.has(k)), js: Object.keys(en.js || {}).filter(k => !usedJ.has(k))};
  out.stale = [...out.staleBy.html, ...out.staleBy.js];
  out.units = {html: hU, js: jU};
  return out;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const mode = process.argv[2] || 'check';
  const src = assemble(), data = buildLanguages(src);
  if (mode === 'extract') {
    // все русские тексты (по одному разу) — для перевода
    const seen = new Set(), list = [];
    for (const [w, part, us] of [['html', 'markup', data.units.html], ['js', 'js', data.units.js]])
      for (const u of us) { const id = w + '\u0000' + u.key; if (seen.has(id)) continue; seen.add(id); list.push({where: w, at: src.where(part, u.start - (part === 'js')), key: u.key}); }
    process.stdout.write(JSON.stringify(list, null, 1));
  } else if (mode === 'prune') {
    // убрать переводы строк, которых в игре больше нет
    const en = readEn();
    for (const w of ['html', 'js']) for (const k of data.staleBy[w]) delete en[w][k];
    writeEn(en);
    console.log(`убрано ${data.stale.length} неиспользуемых переводов`);
  } else {
    console.log(`без перевода: ${data.missing.length}, лишних переводов: ${data.stale.length}`);
    for (const m of data.missing.slice(0, 40)) console.log(`  ${m.where}  ${JSON.stringify(m.key.slice(0, 90))}`);
    process.exit(data.missing.length || data.stale.length ? 1 : 0);
  }
}

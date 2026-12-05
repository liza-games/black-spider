// Перевод игры. Русский текст пишется прямо в коде; английский — в src/i18n/en.json.
//
// Ключ перевода — сам русский текст (как в gettext), без кавычек и без кода:
//   'Привет!'                              → "Привет!"
//   `Этап ${a+1} из ${n}`                  → "Этап {0} из {1}"   (перевод может переставить {0} и {1})
//   `<svg …>…</svg><div class="t">Чашка</div>`  → "Чашка"      (разметку не переводим — только текст в ней
//                                               и атрибуты aria-label / title / alt / placeholder)
// Короткая разметка вроде <b>…</b> остаётся в ключе, чтобы перевод мог её переставить.
// Одинаковый текст переводится одинаково везде. Код внутри ${…} не переводится, но русские строки
// в нём — свои ключи. Строку без кириллицы тоже можно перевести, если завести для неё ключ
// (например, "{0} £": "£{0}"). Если английской версии нужен другой код (редко), в разделе "code"
// en.json ключ — исходник литерала целиком, значение — замена (тоже исходником).
//
//   node tools/i18n.mjs check     → сколько строк без перевода и сколько переводов уже не нужны
//   node tools/i18n.mjs extract   → все русские тексты с местом в исходнике (для перевода)
//   node tools/i18n.mjs prune     → убрать из en.json переводы, которые больше не нужны
// Сборка (build.mjs) вызывает buildLanguages().
import {readFileSync, writeFileSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
import {parse} from './vendor/acorn.mjs';
import {assemble, root as rootDir} from './source.mjs';

const root = new URL('file://' + rootDir);
const CYR = /[А-Яа-яЁё]/;
const M0 = '', M1 = '';                       // метка места ${…} внутри текста шаблона
const MARK = new RegExp(M0 + '(\\d+)' + M1, 'g');
const INLINE = /^(b|i|br|em|strong|small|u|sup|sub)$/i;   // такая разметка остаётся в ключе

export const enPath = new URL('src/i18n/en.json', root);
export const readEn = () => JSON.parse(readFileSync(enPath, 'utf8'));
// по строке на перевод, без отступов — так дифф в git показывает ровно изменённые строки
export const writeEn = en => writeFileSync(enPath, '{\n' + Object.entries(en).map(([w, m]) => JSON.stringify(w) + ': {\n' +
  Object.entries(m).map(([k, v]) => JSON.stringify(k) + ': ' + JSON.stringify(v)).join(',\n') + '\n}').join(',\n') + '\n}\n');

// ---------- текст с разметкой: куски, которые переводятся ----------
// → [{start, end}] — текст между тегами и значения переводимых атрибутов (с кириллицей)
export function htmlPieces(text) {
  const out = [];
  const re = /<[^<>]*>/g; let pos = 0, m;
  const textRun = (a, b) => {
    const t = text.slice(a, b), l = t.length - t.trimStart().length, r = t.trimEnd().length;
    if (CYR.test(t)) out.push({start: a + l, end: a + r});
  };
  while ((m = re.exec(text))) {
    textRun(pos, m.index);
    for (const am of m[0].matchAll(/\s(?:aria-label|title|alt|placeholder)=(["'])([^"']*)\1/g)) {
      if (!CYR.test(am[2])) continue;
      const at = m.index + am.index + am[0].indexOf(am[1]) + 1;
      out.push({start: at, end: at + am[2].length});
    }
    pos = m.index + m[0].length;
  }
  textRun(pos, text.length);
  return out;
}
// разбивать ли текст на куски: да, если в нём есть «настоящая» разметка (не только <b>, <br> …)
const structural = text => [...text.matchAll(/<\/?([a-zA-Z][\w-]*)/g)].some(m => !INLINE.test(m[1]));

// текст с метками ${} ↔ ключ с {0}, {1}… (номера — по порядку появления в этом куске)
function toKey(text) {
  const order = [];
  const key = text.replace(MARK, (_, i) => { let k = order.indexOf(+i); if (k < 0) { k = order.length; order.push(+i) } return '{' + k + '}' });
  return {key, order};
}
const fromKey = (val, order) => val.replace(/\{(\d+)\}/g, (s, k) => order[+k] == null ? s : M0 + order[+k] + M1);

// текст строки или шаблона, с метками вместо ${…}
const markedText = u => u.kind === 'str' ? u.node.value
  : u.node.quasis.map((q, i) => q.value.cooked + (i < u.node.expressions.length ? M0 + i + M1 : '')).join('');

// ---------- JS: единицы перевода ----------
// строки и шаблоны с кириллицей в тексте (не только во вложенном коде); строки без кириллицы,
// если для них есть ключ в en.js; любые литералы, для исходника которых есть замена в en.code
function jsUnits(code, optIn = {}, overrides = {}) {
  const ast = parse(code, {ecmaVersion: 'latest', sourceType: 'script'});
  const units = [];
  const wanted = text => CYR.test(text) || Object.hasOwn(optIn, toKey(text).key);
  const over = n => Object.hasOwn(overrides, code.slice(n.start, n.end));
  (function walk(n) {
    if (!n || typeof n.type !== 'string') return;
    if (n.type === 'Literal' && typeof n.value === 'string' && (wanted(n.value) || over(n))) units.push({node: n, start: n.start, end: n.end, kind: 'str'});
    if (n.type === 'TemplateLiteral' && (n.quasis.some(q => CYR.test(q.value.cooked)) || wanted(markedText({kind: 'tpl', node: n})) || over(n)))
      units.push({node: n, start: n.start, end: n.end, kind: 'tpl'});
    for (const k in n) { const v = n[k]; if (Array.isArray(v)) v.forEach(walk); else if (v && typeof v.type === 'string') walk(v) }
  })(ast);
  return units.sort((a, b) => a.start - b.start);
}

// ключи единицы: [{key, order, start, end}] — один на всю строку или по куску разметки
export function unitKeys(text) {
  if (!CYR.test(text)) return [{...toKey(text), start: 0, end: text.length}];   // перевод по желанию (см. jsUnits)
  const pieces = structural(text) ? htmlPieces(text) : [{start: 0, end: text.length}];
  return pieces.filter(p => CYR.test(text.slice(p.start, p.end))).map(p => ({...toKey(text.slice(p.start, p.end)), start: p.start, end: p.end}));
}

// ---------- запись обратно в код ----------
const escTpl = s => s.replace(/\\/g, '\\\\').replace(/`/g, '\\`').replace(/\$\{/g, '\\${');
const escStr = (s, q) => s.replace(/\\/g, '\\\\').replace(new RegExp(q, 'g'), '\\' + q).replace(/\n/g, '\\n').replace(/\r/g, '\\r')
  .replace(/\u2028/g, '\\u2028').replace(/\u2029/g, '\\u2029');

function translateJs(code, units, map, overrides, onMissing) {
  const used = new Set();
  // единицы внутри [start, end), не вложенные в другие единицы этого же диапазона
  function rewrite(start, end) {
    let out = '', pos = start;
    for (const u of units) {
      if (u.start < pos || u.end > end) continue;
      out += code.slice(pos, u.start) + unit(u);
      pos = u.end;
    }
    return out + code.slice(pos, end);
  }
  function unit(u) {
    const raw = code.slice(u.start, u.end);
    if (Object.hasOwn(overrides, raw)) { used.add('code\0' + raw); return overrides[raw] }
    let text = markedText(u);
    const keys = unitKeys(text);
    // без кириллицы и без перевода: оставить как есть (но перевести вложенное)
    if (!CYR.test(text) && !Object.hasOwn(map, keys[0].key)) return u.kind === 'str' ? raw : '`' + rewrite(u.start + 1, u.end - 1) + '`';
    // переводим куски с конца, чтобы позиции не сдвигались
    for (const k of keys.reverse()) {
      if (Object.hasOwn(map, k.key)) { used.add('js\0' + k.key); text = text.slice(0, k.start) + fromKey(map[k.key], k.order) + text.slice(k.end) }
      else onMissing(u, k.key);
    }
    if (u.kind === 'str') return u.node.raw[0] + escStr(text, u.node.raw[0]) + u.node.raw[0];
    const ex = u.node.expressions.map(e => rewrite(e.start, e.end));
    return '`' + text.split(MARK).map((part, i) => i % 2 ? '${' + ex[+part] + '}' : escTpl(part)).join('') + '`';
  }
  return {code: rewrite(0, code.length), used};
}

// ---------- разметка страницы (src/markup.html) ----------
const htmlUnits = text => htmlPieces(text).map(p => ({...p, key: text.slice(p.start, p.end)}));

// { ru:{html,js}, en:{html,js}, head, missing:[{where,key}], stale:[…], staleBy:{html,js,code} }
export function buildLanguages(src = assemble(), en = readEn()) {
  // js начинается с перевода строки после <script> (так было всегда; смещения в where() — без него)
  const head = src.text.slice(0, src.text.indexOf(src.markup)), html = src.markup, js = '\n' + src.js;
  const missing = [], usedHtml = new Set();
  let enHtml = '', pos = 0;
  for (const u of htmlUnits(html)) {
    enHtml += html.slice(pos, u.start);
    if (Object.hasOwn(en.html || {}, u.key)) { enHtml += en.html[u.key]; usedHtml.add(u.key) }
    else { enHtml += u.key; missing.push({where: src.where('markup', u.start), key: u.key}) }
    pos = u.end;
  }
  enHtml += html.slice(pos);
  const units = jsUnits(js, en.js || {}, en.code || {});
  const seen = new Set();
  const t = translateJs(js, units, en.js || {}, en.code || {}, (u, key) => { if (!seen.has(key)) { seen.add(key); missing.push({where: src.where('js', u.start - 1), key}) } });
  // английская сборка должна разбираться без ошибок
  parse(t.code, {ecmaVersion: 'latest', sourceType: 'script'});
  const staleBy = {
    html: Object.keys(en.html || {}).filter(k => !usedHtml.has(k)),
    js: Object.keys(en.js || {}).filter(k => !t.used.has('js\0' + k)),
    code: Object.keys(en.code || {}).filter(k => !t.used.has('code\0' + k)),
  };
  return {ru: {html, js}, en: {html: enHtml, js: t.code}, head, missing, staleBy, stale: [...staleBy.html, ...staleBy.js, ...staleBy.code],
    units: {html: htmlUnits(html), js: units.flatMap(u => unitKeys(markedText(u)).map(k => ({start: u.start, key: k.key})))}};
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const mode = process.argv[2] || 'check';
  const src = assemble(), data = buildLanguages(src);
  if (mode === 'extract') {
    const seen = new Set(), list = [];
    for (const [w, part, us] of [['html', 'markup', data.units.html], ['js', 'js', data.units.js]])
      for (const u of us) { const id = w + '\0' + u.key; if (seen.has(id)) continue; seen.add(id); list.push({where: w, at: src.where(part, u.start - (part === 'js')), key: u.key}) }
    process.stdout.write(JSON.stringify(list, null, 1) + '\n');
  } else if (mode === 'prune') {
    const en = readEn();
    for (const w of ['html', 'js', 'code']) for (const k of data.staleBy[w]) delete en[w][k];
    if (en.code && !Object.keys(en.code).length) delete en.code;
    writeEn(en);
    console.log(`убрано ${data.stale.length} неиспользуемых переводов`);
  } else {
    console.log(`без перевода: ${data.missing.length}, лишних переводов: ${data.stale.length}`);
    for (const m of data.missing.slice(0, 40)) console.log(`  ${m.where}  ${JSON.stringify(m.key.slice(0, 90))}`);
    process.exit(data.missing.length || data.stale.length ? 1 : 0);
  }
}

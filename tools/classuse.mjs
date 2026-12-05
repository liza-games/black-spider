// Какие CSS-классы и id может поставить элементам код каждого слоя (core/story — 'shared', js/epN — 'epN').
// Нарочно с запасом: любое слово в строке или шаблоне кода считается возможным классом,
// а склейки ('k-'+kind, `th${n}`) — приставкой или окончанием класса. Лишнее совпадение только
// оставляет правило общим, а пропуск сделал бы стиль невидимым там, где он нужен.
import {readFileSync} from 'node:fs';
import {join} from 'node:path';
import {parse} from './vendor/acorn.mjs';
import {srcDir, manifest} from './source.mjs';
import {layerOf} from './layers.mjs';

const WORD = /^-?[A-Za-z_][\w-]*$/;

function scanCode(code) {
  const words = new Set(), prefixes = new Set(), suffixes = new Set();
  const addText = (t, {pre = false, suf = false} = {}) => {
    // в шаблоне разметки: class="a b" / id="x" — и просто слова
    const toks = t.split(/[\s"'=<>/{}();:,.]+/);
    toks.forEach((w, i) => { if (!WORD.test(w)) return; words.add(w);
      if (pre && i === toks.length - 1 && !/[\s"'=>]$/.test(t)) prefixes.add(w);
      if (suf && i === 0 && !/^[\s"'=<]/.test(t)) suffixes.add(w) });
  };
  const ast = parse(code, {ecmaVersion: 'latest'});
  (function walk(n) {
    if (!n || typeof n.type !== 'string') return;
    if (n.type === 'Literal' && typeof n.value === 'string') addText(n.value);
    if (n.type === 'TemplateLiteral') n.quasis.forEach((q, i) => addText(q.value.cooked ?? q.value.raw, {pre: i < n.quasis.length - 1, suf: i > 0}));
    if (n.type === 'BinaryExpression' && n.operator === '+') {
      if (n.left.type === 'Literal' && typeof n.left.value === 'string') addText(n.left.value, {pre: true});
      if (n.right.type === 'Literal' && typeof n.right.value === 'string') addText(n.right.value, {suf: true});
    }
    for (const k in n) { const v = n[k]; if (Array.isArray(v)) v.forEach(walk); else if (v && typeof v.type === 'string') walk(v) }
  })(ast);
  return {words, prefixes, suffixes};
}

function scanMarkup(html) {
  const words = new Set();
  for (const m of html.matchAll(/\b(?:class|id)="([^"]*)"/g)) for (const w of m[1].split(/\s+/)) if (WORD.test(w)) words.add(w);
  return {words, prefixes: new Set(), suffixes: new Set()};
}

export function classUse() {
  const m = manifest(), byLayer = new Map();
  const merge = (layer, r) => { const t = byLayer.get(layer) || {words: new Set(), prefixes: new Set(), suffixes: new Set()};
    for (const k of ['words', 'prefixes', 'suffixes']) r[k].forEach(x => t[k].add(x)); byLayer.set(layer, t) };
  for (const f of m.js) merge(layerOf(f), scanCode(readFileSync(join(srcDir, f), 'utf8')));
  merge('shared', scanMarkup(readFileSync(join(srcDir, m.markup), 'utf8')));
  // какие слои могут поставить элементу этот класс / id
  return name => [...byLayer].filter(([, t]) => t.words.has(name) || [...t.prefixes].some(p => name.startsWith(p) && name !== p) || [...t.suffixes].some(s => name.endsWith(s) && name !== s)).map(([l]) => l);
}

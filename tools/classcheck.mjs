// Проверка, что новый код не «задевает» старые уровни через общие CSS-классы.
//
// Стили у всей игры общие. Опасный случай: заводится правило вида `.sd{position:absolute}`
// для класса, который уже где-то используется (в магазине эпизода 7 так «поехали» подписи).
//
// Как работает: в tools/classes.json лежит снимок — какие классы уже есть в игре и какие
// «головы» селекторов (первая часть селектора, например `.sd` или `.c22.ok`) уже есть.
// Если появилась новая голова, все классы которой уже где-то использовались, — сборка
// останавливается. Голова хотя бы с одним новым классом безопасна.
// Чинить переименованием или, если совпадение намеренное, добавить голову в "allow".
// После успешной проверки снимок обновляется сам.
import {readFileSync, writeFileSync, existsSync} from 'node:fs';
import {join} from 'node:path';
import {root} from './source.mjs';

const WORD = /^-?[A-Za-z_][\w-]*$/;
const CLASS = /\.([A-Za-z_-][\w-]*)/g;

// селекторы CSS: { head → место } и все классы, упомянутые в CSS
export function cssHeads(css, where = () => '') {
  css = css.replace(/\/\*[\s\S]*?\*\//g, m => m.replace(/[^\n]/g, ' '));   // длина сохраняется — позиции верные
  const heads = {}, classes = new Set();
  for (const m of css.matchAll(/([^{}]+)\{/g)) {
    const sel = m[1].trim();
    if (!sel || sel.startsWith('@') || /^(from|to|[\d.]+%)(\s*,\s*(from|to|[\d.]+%))*$/.test(sel)) continue;
    for (let part of sel.split(',')) {
      part = part.trim();
      for (const c of part.matchAll(CLASS)) classes.add(c[1]);
      const first = part.split(/[\s>+~]/, 1)[0];
      const cs = [...first.matchAll(CLASS)].map(c => c[1]);
      if (cs.length) { const h = [...new Set(cs)].sort().join('.'); heads[h] ??= where(m.index + m[0].length - m[1].trimStart().length) }
    }
  }
  return {heads, classes};
}

// классы, которые разметка и код ставят элементам
export function usedClasses(code) {
  const used = new Set();
  const add = text => { for (const t of text.split(/\s+/)) if (WORD.test(t)) used.add(t) };
  const noTpl = s => s.replace(/\$\{[^}]*\}/g, ' ');
  for (const m of code.matchAll(/class=\\?["']([^"'\\]*)/g)) add(noTpl(m[1]));
  for (const m of code.matchAll(/className\s*=\s*['"`]([^'"`]*)/g)) add(noTpl(m[1]));
  for (const m of code.matchAll(/classList\.(?:add|toggle|remove|contains)\(([^)]*)\)/g))
    for (const s of m[1].matchAll(/['"]([\w -]+)['"]/g)) add(s[1]);
  for (const m of code.matchAll(/restart\([^,]+,\s*['"]([\w -]+)['"]/g)) add(m[1]);
  return used;
}

export function classcheck(src, {snapPath = join(root, 'tools', 'classes.json'), write = true} = {}) {
  const {heads, classes} = cssHeads(src.css, off => src.where('css', off));
  const used = usedClasses(src.markup + src.js);
  for (const c of classes) used.add(c);
  const snap = existsSync(snapPath) ? JSON.parse(readFileSync(snapPath, 'utf8')) : null;
  const save = s => { if (write) writeFileSync(snapPath, '{\n' + Object.entries(s).map(([k, v]) => JSON.stringify(k) + ': ' +
    (Array.isArray(v) && v.length ? '[\n' + v.map(x => JSON.stringify(x)).join(',\n') + '\n]' : JSON.stringify(v))).join(',\n') + '\n}', 'utf8') };
  if (!snap) { save({allow: [], heads: Object.keys(heads).sort(), used: [...used].sort()}); return {ok: true, created: true} }
  const oldHeads = new Set(snap.heads || []), oldUsed = new Set(snap.used), allow = new Set(snap.allow || []);
  const bad = Object.keys(heads).filter(h => !oldHeads.has(h) && !allow.has(h) && h.split('.').every(c => oldUsed.has(c))).sort();
  if (bad.length) return {ok: false, bad: bad.map(h => ({head: h, at: heads[h]}))};
  save({...snap, heads: Object.keys(heads).sort(), used: [...used].sort()});
  return {ok: true, heads: Object.keys(heads).length, used: used.size};
}

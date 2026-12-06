// Проверка, что новое CSS-правило не «задевает» чужие элементы через совпавшие имена классов.
//
// Общие стили (css/*.css, кроме epN) действуют во всей игре, стили эпизода — на его экране. Опасный случай: заводится правило вида `.sd{position:absolute}`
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
import {root, srcDir, manifest, cssEpisode} from './source.mjs';
import {layerOf} from './layers.mjs';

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

// По слоям: правило из css/epN.css действует только в эпизоде N (tools/css.mjs), поэтому сравниваем его
// с классами кода эпизода N и общего кода; правило из общего CSS — со всеми классами игры.
// В снимке головы эпизодов записаны как 'ep8:advw', общие — как есть.
export function classcheck(src, {snapPath = join(root, 'tools', 'classes.json'), write = true} = {}) {
  const m = manifest(), read = f => readFileSync(join(srcDir, f), 'utf8');
  const codeOf = layer => m.js.filter(f => layerOf(f) === layer).map(read).join('\n');
  const sharedUsed = usedClasses(read(m.markup) + codeOf('shared'));
  const heads = {}, used = new Set(sharedUsed), usedBy = {shared: used};
  for (const f of m.css) {
    const n = cssEpisode(f), layer = n ? 'ep' + n : 'shared';
    const {heads: h, classes} = cssHeads(read(f), off => `src/${f}:${read(f).slice(0, off).split('\n').length}`);
    classes.forEach(c => used.add(c));
    for (const [k, at] of Object.entries(h)) heads[n ? layer + ':' + k : k] ??= at;
  }
  for (const f of m.js) for (const c of usedClasses(read(f))) used.add(c);
  for (let i = 1; i <= 9; i++) usedBy['ep' + i] = new Set([...sharedUsed, ...usedClasses(codeOf('ep' + i))]);
  const snap = existsSync(snapPath) ? JSON.parse(readFileSync(snapPath, 'utf8')) : null;
  const save = s => { if (write) writeFileSync(snapPath, '{\n' + Object.entries(s).map(([k, v]) => JSON.stringify(k) + ': ' +
    (Array.isArray(v) && v.length ? '[\n' + v.map(x => JSON.stringify(x)).join(',\n') + '\n]' : JSON.stringify(v))).join(',\n') + '\n}', 'utf8') };
  if (!snap) { save({allow: [], heads: Object.keys(heads).sort(), used: [...used].sort()}); return {ok: true, created: true} }
  const oldHeads = new Set(snap.heads || []), allow = new Set(snap.allow || []);
  const oldUsed = new Set(snap.used);
  const bad = Object.keys(heads).filter(key => {
    if (oldHeads.has(key) || allow.has(key)) return false;
    const [layer, h] = key.includes(':') ? key.split(':') : ['shared', key];
    // для эпизода — классы его кода и общего кода, но только те, что были в игре и до этой правки:
    // совсем новый класс (его впервые завели вместе с этим правилом) не может «задеть» чужой элемент
    const known = layer === 'shared' ? oldUsed : new Set([...usedBy[layer]].filter(c => oldUsed.has(c)));
    return h.split('.').every(c => known.has(c));
  }).sort();
  if (bad.length) return {ok: false, bad: bad.map(h => ({head: h, at: heads[h]}))};
  save({...snap, heads: Object.keys(heads).sort(), used: [...used].sort()});
  return {ok: true, heads: Object.keys(heads).length, used: used.size};
}

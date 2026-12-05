// Проверка слоёв: эпизод может пользоваться общим кодом (js/core, js/story) и своими файлами,
// но не кодом другого эпизода. Так эпизоды можно менять и удалять, не ломая соседей,
// а CSS эпизода можно ограничить его экраном (см. tools/css.mjs).
//
//   layerOf('js/ep8/day07.js') → 'ep8';  core, story и main.js — общий слой.
import {parse} from './vendor/acorn.mjs';
import {readFileSync} from 'node:fs';
import {join} from 'node:path';
import {srcDir, manifest} from './source.mjs';

export const layerOf = f => (/^js\/(ep\d+)\//.exec(f) || [])[1] || 'shared';

// имена верхнего уровня, которые объявляет файл
function declared(ast) {
  const out = [];
  for (const n of ast.body) {
    if (n.type === 'FunctionDeclaration') out.push(n.id.name);
    else if (n.type === 'VariableDeclaration') for (const d of n.declarations) if (d.id.type === 'Identifier') out.push(d.id.name);
  }
  return out;
}

// имена, объявленные внутри функции или блока (не заходя во вложенные функции)
function localNames(node) {
  const names = new Set();
  const addPat = p => {
    if (!p) return;
    if (p.type === 'Identifier') names.add(p.name);
    else if (p.type === 'ObjectPattern') p.properties.forEach(q => addPat(q.type === 'RestElement' ? q.argument : q.value));
    else if (p.type === 'ArrayPattern') p.elements.forEach(addPat);
    else if (p.type === 'AssignmentPattern') addPat(p.left);
    else if (p.type === 'RestElement') addPat(p.argument);
  };
  if (/Function/.test(node.type)) { node.params.forEach(addPat); if (node.id && node.type === 'FunctionExpression') names.add(node.id.name) }
  if (node.type === 'CatchClause') addPat(node.param);
  const body = /Function/.test(node.type) ? node.body : node.type === 'CatchClause' ? node.body : node;
  (function scan(n) {
    if (!n || typeof n.type !== 'string') return;
    if (n !== body && /Function/.test(n.type)) { if (n.type === 'FunctionDeclaration') names.add(n.id.name); return }
    if (n.type === 'VariableDeclaration') n.declarations.forEach(d => addPat(d.id));
    if (n.type === 'ClassDeclaration' && n.id) names.add(n.id.name);
    for (const k in n) { const v = n[k]; if (Array.isArray(v)) v.forEach(scan); else if (v && typeof v.type === 'string') scan(v) }
  })(body);
  return names;
}

// глобальные имена, которыми пользуется файл: Identifier, не объявленный ни в одной охватывающей функции
function referenced(ast) {
  const out = new Map();
  (function visit(n, scopes) {
    if (!n || typeof n.type !== 'string') return;
    if (/Function/.test(n.type) || n.type === 'CatchClause') scopes = [...scopes, localNames(n)];
    if (n.type === 'MemberExpression' && !n.computed) { visit(n.object, scopes); return }
    if (n.type === 'Property' && !n.computed) { visit(n.value, scopes); return }
    if (n.type === 'Identifier') { if (!scopes.some(s => s.has(n.name)) && !out.has(n.name)) out.set(n.name, n.start); return }
    for (const k in n) { const v = n[k]; if (Array.isArray(v)) v.forEach(x => visit(x, scopes)); else if (v && typeof v.type === 'string') visit(v, scopes) }
  })(ast, []);
  return out;
}

export function checkLayers() {
  const files = manifest().js, info = [], owner = new Map();
  for (const f of files) {
    const code = readFileSync(join(srcDir, f), 'utf8');
    const ast = parse(code, {ecmaVersion: 'latest'});
    const layer = layerOf(f);
    for (const name of declared(ast)) owner.set(name, {layer, file: f});
    info.push({f, layer, code, refs: referenced(ast)});
  }
  const problems = [];
  for (const {f, layer, code, refs} of info) {
    if (layer === 'shared') {
      // общий код не должен знать про конкретные эпизоды (кроме main.js, который всё запускает)
      if (f === 'js/main.js') continue;
      for (const [name, pos] of refs) { const o = owner.get(name); if (o && o.layer !== 'shared') problems.push(`src/${f}:${code.slice(0, pos).split('\n').length} uses ${name} from ${o.file}`) }
    } else {
      for (const [name, pos] of refs) { const o = owner.get(name); if (o && o.layer !== 'shared' && o.layer !== layer) problems.push(`src/${f}:${code.slice(0, pos).split('\n').length} uses ${name} from ${o.file}`) }
    }
  }
  return problems;
}

if (process.argv[1] && import.meta.url.endsWith(process.argv[1].split('/').pop())) {
  const p = checkLayers();
  console.log(p.length ? p.join('\n') : 'слои: ок');
  process.exit(p.length ? 1 : 0);
}

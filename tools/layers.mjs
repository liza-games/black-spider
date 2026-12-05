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
  const files = manifest().js, info = [], owners = new Map();   // имя → [{layer, file}]
  for (const f of files) {
    const code = readFileSync(join(srcDir, f), 'utf8');
    const ast = parse(code, {ecmaVersion: 'latest'});
    const layer = layerOf(f);
    for (const name of declared(ast)) { if (!owners.has(name)) owners.set(name, []); owners.get(name).push({layer, file: f}) }
    info.push({f, layer, code, refs: referenced(ast)});
  }
  const problems = [];
  // одно имя — одно объявление в своей области: в общем коде повторное «function f» молча заменило бы
  // первое, а имя эпизода, совпавшее с общим, закрыло бы общее только внутри эпизода — путаница
  const seen = new Map();
  for (const {f, layer, code} of [...info].sort((a, b) => (a.layer !== 'shared') - (b.layer !== 'shared'))) {
    const ast = parse(code, {ecmaVersion: 'latest'});
    for (const n of ast.body) {
      const names = n.type === 'FunctionDeclaration' ? [[n.id.name, n.start]] : n.type === 'VariableDeclaration' ? n.declarations.filter(d => d.id.type === 'Identifier').map(d => [d.id.name, d.start]) : [];
      for (const [name, pos] of names) {
        const at = `src/${f}:${code.slice(0, pos).split('\n').length}`;
        const prev = seen.get('shared:' + name) || seen.get(layer + ':' + name);
        if (prev) problems.push(`${at} declares ${name} again (first: ${prev})`);
        else seen.set(layer + ':' + name, at);
      }
    }
  }
  // сцены: этап эпизода (EPn=[{key:…}]) может открывать только сцену своего эпизода или общую (js/story)
  const sceneLayer = new Map(), levelKeys = [];
  for (const {f, layer, code} of info) {
    const ast = parse(code, {ecmaVersion: 'latest'});
    for (const n of ast.body) {
      const e = n.type === 'ExpressionStatement' ? n.expression : null;
      if (e?.type === 'AssignmentExpression' && e.left.type === 'MemberExpression' && e.left.object.name === 'SCENES') sceneLayer.set(e.left.property.name, layer);
      if (e?.type === 'CallExpression' && e.callee.property?.name === 'assign' && e.arguments[0]?.name === 'SCENES')
        for (const p of e.arguments[1].properties) sceneLayer.set(p.key.name, layer);
      if (n.type === 'VariableDeclaration') for (const d of n.declarations) if (/^EP\d+$/.test(d.id.name) && d.init?.type === 'ArrayExpression')
        for (const el of d.init.elements) { const k = el.properties?.find(p => p.key.name === 'key'); if (k) levelKeys.push({f, layer, key: k.value.value, pos: k.start, code}) }
    }
  }
  for (const {f, layer, key, pos, code} of levelKeys) {
    const l = sceneLayer.get(key);
    if (!l) problems.push(`src/${f}:${code.slice(0, pos).split('\n').length} stage '${key}' has no SCENES.${key}`);
    else if (l !== layer && l !== 'shared') problems.push(`src/${f}:${code.slice(0, pos).split('\n').length} stage '${key}' uses a scene from ${l} (move it to js/story)`);
  }
  // чьё имя видит файл слоя layer: своё (эпизод — в своей обёртке), иначе общее, иначе — чужого эпизода (это и есть нарушение)
  const resolve = (name, layer) => { const o = owners.get(name) || [];
    return o.find(x => x.layer === layer) || o.find(x => x.layer === 'shared') || o[0] };
  for (const {f, layer, code, refs} of info) {
    if (f === 'js/main.js') continue;   // main.js всё запускает
    for (const [name, pos] of refs) {
      const o = resolve(name, layer);
      if (o && o.layer !== 'shared' && o.layer !== layer) problems.push(`src/${f}:${code.slice(0, pos).split('\n').length} uses ${name} from ${o.file}`);
    }
  }
  return problems;
}

if (process.argv[1] && import.meta.url.endsWith(process.argv[1].split('/').pop())) {
  const p = checkLayers();
  console.log(p.length ? p.join('\n') : 'слои: ок');
  process.exit(p.length ? 1 : 0);
}

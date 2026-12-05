// Собирает исходник игры из частей по src/manifest.json.
//
// Игра по-прежнему выходит одной страницей (одним <style> и одним <script>), но в src/
// она разложена по файлам: css/, markup.html, js/core, js/story, js/ep1 … js/ep9.
// Порядок файлов важен (скрипты склеиваются в один <script> в этом порядке), поэтому он
// задан явно в manifest.json; файл, которого нет в манифесте, — ошибка сборки.
//
//   assemble() → { text, head, css, markup, js, where(part, offset) }
//   where('js', 1234) → 'js/ep8/day07.js:12' — чтобы ошибки и подсказки указывали на настоящий файл
import {readFileSync, readdirSync, statSync} from 'node:fs';
import {join, relative} from 'node:path';
import {fileURLToPath} from 'node:url';
import {parse} from './vendor/acorn.mjs';
import {scope} from './css.mjs';

export const root = fileURLToPath(new URL('..', import.meta.url));
export const srcDir = join(root, 'src');

function listFiles(dir, ext) {
  const out = [];
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) out.push(...listFiles(p, ext));
    else if (name.endsWith(ext)) out.push(relative(srcDir, p).split('\\').join('/'));
  }
  return out;
}

export function manifest() {
  return JSON.parse(readFileSync(join(srcDir, 'manifest.json'), 'utf8'));
}

// css/epN.css действует только на экране эпизода N (см. tools/css.mjs)
export const cssEpisode = f => (/^css\/ep(\d+)\.css$/.exec(f) || [])[1];

// Каждый эпизод (файлы js/epN/…, они должны идти в манифесте подряд) оборачивается в свою функцию:
// его имена видны только ему самому, а наружу он отдаёт только то, что записал в STORIES (и EP1).
// Так одинаковые имена в разных эпизодах не мешают друг другу.
export const jsEpisode = f => (/^js\/ep(\d+)\//.exec(f) || [])[1];
const OPEN = n => `(()=>{   // эпизод ${n}: свои имена — только внутри (tools/source.mjs)\n`, CLOSE = '})();\n';

function joinParts(files) {
  let text = '';
  const spans = [];
  let open = null;
  const done = new Set();
  const wrap = s => { spans.push({file: '(обёртка эпизода)', start: text.length}); text += s };
  for (const f of files) {
    const ep = f.endsWith('.js') ? jsEpisode(f) : undefined;
    if (ep !== open) {
      if (open) { wrap(CLOSE); done.add(open) }
      if (ep && done.has(ep)) throw new Error(`src/manifest.json: файлы js/ep${ep}/ должны идти подряд (${f})`);
      if (ep) wrap(OPEN(ep));
      open = ep;
    }
    let t = readFileSync(join(srcDir, f), 'utf8');
    if (t && !t.endsWith('\n')) throw new Error(`${f}: file must end with a newline`);
    // каждый файл — законченный кусок кода: так файлы можно двигать и читать по отдельности
    if (f.endsWith('.js')) try { parse(t, {ecmaVersion: 'latest'}) } catch (e) { throw new Error(`src/${f}: ${e.message}`) }
    if (cssEpisode(f)) t = scope(t, cssEpisode(f), 'src/' + f);
    spans.push({file: f, start: text.length});
    text += t;
  }
  if (open) wrap(CLOSE);
  return {text, spans};
}

export function assemble() {
  const m = manifest();
  const problems = [];
  for (const [kind, ext] of [['css', '.css'], ['js', '.js']]) {
    const listed = new Set(m[kind]);
    for (const f of listFiles(join(srcDir, kind), ext)) if (!listed.has(f)) problems.push(`${f} is not listed in src/manifest.json`);
    const seen = new Set();
    for (const f of m[kind]) { if (seen.has(f)) problems.push(`${f} is listed twice in src/manifest.json`); seen.add(f) }
  }
  if (problems.length) throw new Error(problems.join('\n'));

  const head = readFileSync(join(srcDir, m.head), 'utf8');
  const css = joinParts(m.css), markup = joinParts([m.markup]), js = joinParts(m.js);
  const parts = {css, markup, js};
  const text = head + '<style>\n' + css.text + '</style>\n\n' + markup.text + '<script>\n' + js.text + '</script>\n';

  function where(part, offset) {
    const {text: t, spans} = parts[part];
    let s = spans[0];
    for (const x of spans) if (x.start <= offset) s = x; else break;
    const line = t.slice(s.start, offset).split('\n').length;
    return s.file.startsWith('(') ? s.file : `src/${s.file}:${line}`;
  }
  return {text, head, css: css.text, markup: markup.text, js: js.text, where};
}

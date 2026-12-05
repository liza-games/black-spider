#!/usr/bin/env node
// Сборка игры.  node build.mjs  [--allow-missing]
//
// Исходник разложен по файлам в src/ (порядок — src/manifest.json, см. tools/source.mjs).
// Английские тексты — в src/i18n/en.json, их подставляет tools/i18n.mjs.
//
// Результат:
//   build/game.html — страница для чата Claude (без обёртки <html>), в ней обе версии;
//   index.html      — она же с обёрткой, для GitHub Pages.
// При запуске страница берёт язык из localStorage 'spider-lang', а если его не выбирали —
// русский, если он есть среди языков телефона (даже не первым), иначе английский,
// и вставляет разметку и скрипт нужной версии. Переключатель — в главном меню.
//
// Сборка останавливается, если: эпизод пользуется кодом другого эпизода (tools/layers.mjs), новое CSS-правило задевает классы, которые уже используются
// (tools/classcheck.mjs), английский JS не разбирается, или у какой-то строки нет перевода
// (с --allow-missing — только предупреждение; такие строки останутся по-русски).
import {writeFileSync, mkdirSync} from 'node:fs';
import {join} from 'node:path';
import {assemble, root} from './tools/source.mjs';
import {classcheck} from './tools/classcheck.mjs';
import {checkLayers} from './tools/layers.mjs';
import {buildLanguages} from './tools/i18n.mjs';

const allowMissing = process.argv.includes('--allow-missing');
const fail = msg => { console.error(msg); process.exit(1) };

const src = assemble();
const layers = checkLayers();
if (layers.length) fail('СТОП: эпизод пользуется кодом другого эпизода (общее — в js/core или js/story):\n  ' + layers.join('\n  '));
const cc = classcheck(src);
if (!cc.ok) fail('СТОП: новое CSS-правило для классов, которые уже стоят на других элементах там, где правило действует:\n' +
  cc.bad.map(b => { const [l, h] = b.head.includes(':') ? b.head.split(':') : ['', b.head];
    return `  .${h}${l ? ` (эпизод ${l.slice(2)})` : ' (общий CSS — вся игра)'}  ${b.at} — переименуй или, если так и задумано, добавь «${b.head}» в allow в tools/classes.json` }).join('\n'));
console.log(`классы: ок (${cc.heads ?? '-'} селекторов, ${cc.used ?? '-'} классов)`);

const data = buildLanguages(src);
if (data.stale.length) console.warn(`в src/i18n/en.json ${data.stale.length} переводов больше не используются (node tools/i18n.mjs prune — убрать)`);
if (data.missing.length) {
  console.error(`нет перевода для ${data.missing.length} строк:`);
  for (const m of data.missing.slice(0, 40)) console.error(`  ${m.where}  ${JSON.stringify(m.key.slice(0, 90))}`);
  if (!allowMissing) fail('переведи их в src/i18n/en.json (или собери с --allow-missing — останутся по-русски)');
}

// JSON внутри <script>: «</» нельзя оставлять как есть
const pack = v => JSON.stringify(v).replace(/<\//g, '<\\/').replace(/\u2028/g, '\\u2028').replace(/\u2029/g, '\\u2029');
const titles = {ru: 'Чёрный паук', en: 'Black Spider'};
const boot = `<script>
/* обе версии игры; выбирается одна по сохранённому языку */
(function(){
  var P={ru:${pack(data.ru)},en:${pack(data.en)}}, T=${pack(titles)};
  // язык: выбранный вручную, иначе русский, если он (или украинский, белорусский, казахский) есть
  // среди языков телефона — хоть на втором месте; иначе английский
  var saved=null; try{ saved=localStorage.getItem('spider-lang') }catch(e){}
  var devs=[].concat(navigator.languages||[],navigator.language||[]).map(function(x){return String(x).toLowerCase()});
  var ruDev=!devs.length||devs.some(function(x){return /^(ru|uk|be|kk)([-_]|$)/.test(x)});
  var L=saved==='en'||saved==='ru'?saved:(ruDev?'ru':'en');
  window.SPIDER_LANG=L; document.documentElement.lang=L; document.title=T[L];
  var me=document.currentScript;
  me.insertAdjacentHTML('beforebegin',P[L].html);
  var s=document.createElement('script'); s.textContent=P[L].js; me.parentNode.insertBefore(s,me);
})();
</script>`;
const head = data.head.trim();
mkdirSync(join(root, 'build'), {recursive: true});
const artifact = head + '\n' + boot + '\n';
writeFileSync(join(root, 'build', 'game.html'), artifact);

const page = `<!doctype html>
<html lang="ru">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="color-scheme" content="only light">
<meta name="description" content="Восемь лап — восемь приключений: ловим мух, плывём на остров, бегаем наперегонки с соседями и открываем адвент-календарь.">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Чёрный паук">
<meta property="og:title" content="Чёрный паук">
<meta property="og:description" content="Восемь лап — восемь приключений! Ловим мух, плывём на остров, бегаем наперегонки и ждём Новый год.">
<meta property="og:url" content="https://liza-games.github.io/black-spider/">
<meta property="og:image" content="https://liza-games.github.io/black-spider/preview.png">
<meta property="og:image:type" content="image/png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="Чёрный паук висит на паутинке">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:image" content="https://liza-games.github.io/black-spider/preview.png">
<style>
:root{color-scheme:only light;padding:env(safe-area-inset-top,0px) 0 env(safe-area-inset-bottom,0px)}
body{margin:0;font:14px system-ui,sans-serif}
img{max-width:100%}
[hidden]{display:none!important}
</style>
${head}
</head>
<body>
${boot}
</body>
</html>
`;
writeFileSync(join(root, 'index.html'), page);
console.log(`index.html: ${Buffer.byteLength(page)} bytes; build/game.html: ${Buffer.byteLength(artifact)} bytes; без перевода: ${data.missing.length}`);

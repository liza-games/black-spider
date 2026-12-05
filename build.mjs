#!/usr/bin/env node
// Сборка игры.  node build.mjs  [--allow-missing]
//
// Исходник разложен по файлам в src/ (порядок — src/manifest.json, см. tools/source.mjs).
// Английские тексты — в src/i18n/en.json, их подставляет tools/i18n.mjs.
//
// Результат (в build/, в git не хранится):
//   build/site/     — сайт для GitHub Pages (выкладывает .github/workflows/pages.yml):
//                     index.html и по файлу на язык, game-ru.<хеш>.js и game-en.<хеш>.js —
//                     страница загружает только нужный язык (хеш в имени — чтобы браузер не взял старый);
//   build/game.html — одна страница с обеими версиями, без обёртки <html> — для чата Claude.
// При запуске страница берёт язык из localStorage 'spider-lang', а если его не выбирали —
// русский, если он есть среди языков телефона (даже не первым), иначе английский.
// Переключатель в меню запоминает язык и перезагружает страницу.
//
// Сборка останавливается, если: эпизод пользуется кодом другого эпизода (tools/layers.mjs), новое CSS-правило задевает классы, которые уже используются
// (tools/classcheck.mjs), английский JS не разбирается, или у какой-то строки нет перевода
// (с --allow-missing — только предупреждение; такие строки останутся по-русски).
import {writeFileSync, mkdirSync, rmSync, copyFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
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
// выбор языка — общий для обеих страниц
const pickLang = `var T=${pack(titles)};
  // язык: выбранный вручную, иначе русский, если он (или украинский, белорусский, казахский) есть
  // среди языков телефона — хоть на втором месте; иначе английский
  var saved=null; try{ saved=localStorage.getItem('spider-lang') }catch(e){}
  var devs=[].concat(navigator.languages||[],navigator.language||[]).map(function(x){return String(x).toLowerCase()});
  var ruDev=!devs.length||devs.some(function(x){return /^(ru|uk|be|kk)([-_]|$)/.test(x)});
  var L=saved==='en'||saved==='ru'?saved:(ruDev?'ru':'en');
  window.SPIDER_LANG=L; document.documentElement.lang=L; document.title=T[L];`;

// build/game.html: обе версии внутри, вставляет нужную
const boot = `<script>
/* обе версии игры; выбирается одна по сохранённому языку */
(function(){
  var P={ru:${pack(data.ru)},en:${pack(data.en)}};
  ${pickLang}
  var me=document.currentScript;
  me.insertAdjacentHTML('beforebegin',P[L].html);
  var s=document.createElement('script'); s.textContent=P[L].js; me.parentNode.insertBefore(s,me);
})();
</script>`;

// сайт: файл на язык; он сначала вставляет разметку перед собой, потом идёт код игры
const langFile = {};
for (const L of ['ru', 'en']) {
  const code = `document.currentScript.insertAdjacentHTML('beforebegin',${pack(data[L].html)});\n${data[L].js}`;
  langFile[L] = {name: `game-${L}.${createHash('sha256').update(code).digest('hex').slice(0, 10)}.js`, code};
}
const siteBoot = `<script>
(function(){
  ${pickLang}
  var F=${pack({ru: langFile.ru.name, en: langFile.en.name})};
  var s=document.createElement('script'); s.src=F[L]; s.async=false;
  document.currentScript.parentNode.insertBefore(s,document.currentScript.nextSibling);
})();
</script>`;
const head = data.head.trim();
mkdirSync(join(root, 'build'), {recursive: true});
const artifact = head + '\n' + boot + '\n';
writeFileSync(join(root, 'build', 'game.html'), artifact);

const page = boot => `<!doctype html>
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
const site = join(root, 'build', 'site');
rmSync(site, {recursive: true, force: true});
mkdirSync(site, {recursive: true});
const index = page(siteBoot);
writeFileSync(join(site, 'index.html'), index);
for (const L of ['ru', 'en']) writeFileSync(join(site, langFile[L].name), langFile[L].code);
copyFileSync(join(root, 'preview.png'), join(site, 'preview.png'));
const kb = n => Math.round(n / 1024) + ' KB';
console.log(`build/site: index.html ${kb(Buffer.byteLength(index))}, ${langFile.ru.name} ${kb(Buffer.byteLength(langFile.ru.code))}, ${langFile.en.name} ${kb(Buffer.byteLength(langFile.en.code))}; ` +
  `build/game.html ${kb(Buffer.byteLength(artifact))}; без перевода: ${data.missing.length}`);

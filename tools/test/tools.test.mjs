// Инструменты сборки: CSS эпизода и правила ключей перевода.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {scope} from '../css.mjs';
import {buildLanguages} from '../i18n.mjs';

const P = ':where([data-ep="3"]) ';

test('css: every selector of an episode rule gets the episode prefix', () => {
  assert.equal(scope('.a,.b>.c{color:red}', 3), `${P}.a,${P}.b>.c{color:red}`);
  assert.equal(scope(':is(.a,.b) .c{x:1}', 3), `${P}:is(.a,.b) .c{x:1}`);
});

test('css: @media is scoped inside, @keyframes is left alone', () => {
  assert.equal(scope('@media (max-width:400px){.a{x:1}}', 3), `@media (max-width:400px){${P}.a{x:1}}`);
  assert.equal(scope('@keyframes k{from{x:0}to{x:1}}', 3), '@keyframes k{from{x:0}to{x:1}}');
});

test('css: html, body and :root are not allowed in episode CSS', () => {
  for (const s of ['body{x:1}', 'html .a{x:1}', ':root{--a:1}']) assert.throws(() => scope(s, 3, 'ep3.css'), /общий/);
});

// маленькая «игра» для перевода: разметка и код
function translate(markup, js, en) {
  const src = {text: '<head>' + markup, markup, js, where: () => 'test'};
  const out = buildLanguages(src, {html: {}, js: {}, code: {}, ...en});
  return {html: out.en.html, js: out.en.js.trim(), missing: out.missing.map(m => m.key), stale: out.stale};
}

test('i18n: a string is keyed by its text, without quotes', () => {
  assert.equal(translate('', `say('Привет!');\n`, {js: {'Привет!': 'Hi!'}}).js, `say('Hi!');`);
});

test('i18n: template values become {0}, {1} and may be reordered', () => {
  const r = translate('', 'say(`Этап ${a} из ${b}`);\n', {js: {'Этап {0} из {1}': 'Of {1}, stage {0}'}});
  assert.equal(r.js, 'say(`Of ${b}, stage ${a}`);');
});

test('i18n: inline tags stay in the key, structural markup is split into pieces', () => {
  assert.equal(translate('', 'x=`<b>Ого!</b> ${n} подряд!`;\n', {js: {'<b>Ого!</b> {0} подряд!': '<b>Wow!</b> {0} in a row!'}}).js,
    'x=`<b>Wow!</b> ${n} in a row!`;');
  assert.equal(translate('', "x='<div class=\"t\">Ёлка</div><p>Огоньки</p>';\n", {js: {'Ёлка': 'Tree', 'Огоньки': 'Lights'}}).js,
    "x='<div class=\"t\">Tree</div><p>Lights</p>';");
});

test('i18n: markup text and aria-label are translated', () => {
  const r = translate('<button aria-label="Меню">Начать</button>\n', '', {html: {'Меню': 'Menu', 'Начать': 'Start'}});
  assert.equal(r.html, '<button aria-label="Menu">Start</button>\n');
});

test('i18n: quotes in a translation are escaped', () => {
  assert.equal(translate('', `x='Мой';\n`, {js: {'Мой': "It's mine"}}).js, `x='It\\'s mine';`);
});

test('i18n: missing and unused translations are reported', () => {
  const r = translate('', `a='Один';b='Два';\n`, {js: {'Один': 'One', 'Три': 'Three'}});
  assert.deepEqual(r.missing, ['Два']);
  assert.deepEqual(r.stale, ['Три']);
});

test('i18n: a "code" override replaces the whole expression', () => {
  const code = "`${n} ${plural(n,'муха','мухи','мух')}`";
  assert.equal(translate('', `x=${code};\n`, {code: {[code]: "`${n} fl${n===1?'y':'ies'}`"}}).js, "x=`${n} fl${n===1?'y':'ies'}`;");
});

// Эпизод 3: примеры на мухах и подстройка сложности.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {load} from './load.mjs';

const pick = a => a[Math.floor(Math.random() * a.length)];
const sea = (storage) => load(['js/core/util.js', 'js/story/art.js', 'js/ep3/sea.js'], ['makeExample', 'tierOf', 'adjustSkill', 'skill'],
  {storage, globals: {pick}});

// что обещает каждый уровень (см. комментарии в makeExample)
const RANGE = {
  add: [e => e.ans <= 5, e => e.ans <= 10, e => e.ans > 10 && e.ans <= 18, e => e.a >= 12 && e.a % 10 + e.b >= 10, e => e.a >= 12 && e.b >= 12 && e.ans < 100],
  sub: [e => e.a <= 5 && e.ans >= 1, e => e.a <= 10 && e.ans >= 1, e => e.a > 10 && e.ans <= 9, e => e.a > 20 && e.a % 10 < e.b, e => e.a > 30 && e.ans >= 10],
  mul: [e => [1, 2, 10].includes(e.a) || [1, 2, 10].includes(e.b), e => e.ans <= 60, e => e.ans <= 50, e => e.ans <= 90, e => e.ans <= 144]
};

test('every example is correct, has three different non-negative options, and fits its level', () => {
  const g = sea();
  for (const op of ['add', 'sub', 'mul']) for (let tier = 0; tier <= 4; tier++) {
    let prev;
    for (let k = 0; k < 400; k++) {
      const e = g.makeExample(op, tier, prev);
      const where = `${op} tier ${tier}: ${JSON.stringify(e)}`;
      assert.ok(e, `no example for ${op} tier ${tier}`);
      assert.equal(e.ans, op === 'add' ? e.a + e.b : op === 'sub' ? e.a - e.b : e.a * e.b, where);
      assert.equal(e.opts.length, 3, where);
      assert.equal(new Set(e.opts).size, 3, where);
      assert.ok(e.opts.includes(e.ans), where);
      assert.ok(e.opts.every(x => x >= 0), where);
      assert.ok(RANGE[op][tier](e), where);
      assert.ok(!(prev && prev.a === e.a && prev.b === e.b), `same example twice in a row: ${where}`);
      prev = e;
    }
  }
});

test('skill: starts from the defaults, stays within levels 0..4, is saved', () => {
  const g = sea();
  assert.equal(g.tierOf('add'), 2);
  assert.equal(g.tierOf('mul'), 1);
  for (let i = 0; i < 20; i++) g.adjustSkill('add', .6);
  assert.equal(g.tierOf('add'), 4);
  for (let i = 0; i < 20; i++) g.adjustSkill('add', -.7);
  assert.equal(g.tierOf('add'), 0);
  assert.equal(g.localStorage.getItem('spider-skill-add'), '0.00');
  assert.equal(sea({'spider-skill-sub': 3.4}).tierOf('sub'), 3);
});

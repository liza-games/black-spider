// Эпизод 8, адвент-календарь: какие окошки открыты в какой день, когда карточка стоит первой в меню,
// где хранится прогресс.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {load} from './load.mjs';

const NAMES = ['advToday', 'advSeason', 'advDone', 'advMark', 'advKey', 'advStatus', 'advDaysLeft'];
const at = (now, storage) => load(['js/core/util.js', 'js/ep8/calendar.js'], NAMES, {now, storage});

test('today: closed in November, the date in December, all open after the holidays', () => {
  assert.equal(at('2026-11-30T12:00').advToday(), 0);
  assert.equal(at('2026-12-01T08:00').advToday(), 1);
  assert.equal(at('2026-12-17T20:00').advToday(), 17);
  assert.equal(at('2026-12-24T12:00').advToday(), 24);
  assert.equal(at('2026-12-31T12:00').advToday(), 24);
  assert.equal(at('2027-01-10T12:00').advToday(), 24);
  assert.equal(at('2027-06-01T12:00').advToday(), 24);
});

test('menu: the card goes first from 15 November to 26 December', () => {
  assert.equal(at('2026-11-14T12:00').advSeason(), false);
  assert.equal(at('2026-11-15T12:00').advSeason(), true);
  assert.equal(at('2026-12-26T12:00').advSeason(), true);
  assert.equal(at('2026-12-27T12:00').advSeason(), false);
  assert.equal(at('2027-03-01T12:00').advSeason(), false);
});

test('before 1 December the card says how many days are left', () => {
  const g = at('2026-11-28T12:00');
  assert.equal(g.advDaysLeft(), 3);
  assert.match(g.advStatus(), /Откроется 1 декабря · ещё 3 дня/);
});

test('progress: marked days count, days "from the future" do not', () => {
  const g = at('2026-12-05T12:00');
  for (const d of [1, 2, 5]) g.advMark(d);
  g.localStorage.setItem(g.advKey(), g.localStorage.getItem(g.advKey()) + ',9');   // остался от проверки
  assert.deepEqual([...g.advDone()].sort((a, b) => a - b), [1, 2, 5]);
  assert.equal(g.advStatus(), 'Открыто 3 из 24');
});

test('magic mode: everything open, separate progress, fake date', () => {
  const g = at('2026-12-05T12:00', {'spider-adv-magic': 1});
  assert.equal(g.advToday(), 24);
  assert.equal(g.advKey(), 'spider-adv-done-test');
  g.localStorage.setItem('spider-adv-fake', 3);
  assert.equal(g.advToday(), 3);
  assert.match(g.advStatus(), /^🪄 /);
});

test('progress belongs to one season: next December starts empty, January still shows this one', () => {
  const dec26 = at('2026-12-10T12:00');
  for (const d of [1, 2, 3]) dec26.advMark(d);
  const saved = dec26.localStorage.dump();
  assert.equal(at('2027-01-05T12:00', saved).advDone().size, 3);    // после праздников — тот же календарь
  assert.equal(at('2027-12-02T12:00', saved).advDone().size, 0);    // через год — новый
  assert.equal(at('2027-12-02T12:00', saved).advStatus(), 'Открыто 0 из 24');
});

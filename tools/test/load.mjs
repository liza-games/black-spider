// Загрузка кусков игры в Node для тестов логики (node --test tools/test/*.test.mjs).
// Файлы игры — обычные скрипты, поэтому выполняем их по порядку в отдельном vm-контексте
// и возвращаем нужные имена. localStorage — в памяти, «сегодня» задаётся параметром now.
//
//   const g = load(['js/core/util.js', 'js/ep8/calendar.js'], ['advToday'], {now: '2026-12-05'});
//   g.advToday() → 5
import {readFileSync} from 'node:fs';
import {join} from 'node:path';
import vm from 'node:vm';
import {srcDir} from '../source.mjs';

export function memoryStorage(init = {}) {
  const m = new Map(Object.entries(init).map(([k, v]) => [k, String(v)]));
  return {getItem: k => m.has(k) ? m.get(k) : null, setItem: (k, v) => m.set(k, String(v)), removeItem: k => m.delete(k),
    clear: () => m.clear(), get length() { return m.size }, dump: () => Object.fromEntries(m)};
}

export function load(files, names, {now, storage = {}, globals = {}} = {}) {
  const localStorage = storage.getItem ? storage : memoryStorage(storage);
  const RealDate = Date, fixed = now === undefined ? null : new RealDate(now).getTime();
  // Date, у которого «сейчас» — now (new Date(y, m, d) и прочее работают как обычно)
  class FakeDate extends RealDate {
    constructor(...a) { if (a.length || fixed === null) super(...a); else super(fixed) }
    static now() { return fixed === null ? RealDate.now() : fixed }
  }
  const ctx = vm.createContext({console, Math, JSON, Date: FakeDate, localStorage, sessionStorage: memoryStorage(),
    LANG: 'ru', STORIES: {}, SCENES: {}, ...globals});
  const code = files.map(f => readFileSync(join(srcDir, f), 'utf8')).join('\n') + `\n;({${names.join(',')}})`;
  const out = vm.runInContext(code, ctx, {filename: files.at(-1)});
  return Object.assign(out, {localStorage, context: ctx});
}

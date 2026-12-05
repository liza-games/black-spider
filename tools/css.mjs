// CSS эпизода действует только на его экране.
// Файлы css/epN.css пишутся как обычный CSS, а сборка дописывает к каждому селектору
// :where([data-ep="N"]) — атрибут <html data-ep> ставит showScreen(). :where() не добавляет
// специфичности, поэтому порядок и вес правил остаются такими, как написано.
// Общие файлы (все остальные в css/) действуют везде.

// разбор на правила верхнего уровня: {sel, body, text}; комментарии остаются в text
export function rules(css) {
  const out = []; let i = 0;
  while (i < css.length) {
    let s = i;
    while (i < css.length && (/\s/.test(css[i]) || css.startsWith('/*', i))) i = css.startsWith('/*', i) ? css.indexOf('*/', i) + 2 : i + 1;
    if (i >= css.length) { out.push({text: css.slice(s)}); break }
    const start = i; let depth = 0, selEnd = -1;
    for (; i < css.length; i++) {
      if (css.startsWith('/*', i)) { i = css.indexOf('*/', i) + 1; continue }
      const c = css[i];
      if (c === '{') { if (!depth) selEnd = i; depth++ }
      else if (c === '}') { if (!--depth) { i++; break } }
      else if (c === ';' && !depth) { i++; break }
    }
    out.push({lead: css.slice(s, start), sel: selEnd < 0 ? null : css.slice(start, selEnd), body: selEnd < 0 ? null : css.slice(selEnd + 1, i - 1), text: css.slice(start, i)});
  }
  return out;
}

// запятые верхнего уровня (не внутри :is(...), [..])
const splitList = sel => { const out = []; let d = 0, cur = ''; for (const c of sel) { if ('([' .includes(c)) d++; if (')]'.includes(c)) d--; if (c === ',' && !d) { out.push(cur); cur = '' } else cur += c } out.push(cur); return out };

export function scope(css, n, file = '') {
  const pre = `:where([data-ep="${n}"])`;
  return rules(css).map(r => {
    if (r.sel == null) return (r.lead || '') + r.text;
    const sel = r.sel.replace(/\/\*[\s\S]*?\*\//g, '').trim();
    if (/^@(keyframes|font-face|property)/.test(sel)) return r.lead + r.text;
    if (/^@(media|supports|container|layer)/.test(sel)) return r.lead + r.sel + '{' + scope(r.body, n, file) + '}';
    if (sel.startsWith('@')) throw new Error(`${file}: ${sel.split(/\s/)[0]} не поддерживается в CSS эпизода`);
    const parts = splitList(sel).map(p => {
      p = p.trim();
      if (/^(html|body|:root)\b/.test(p)) throw new Error(`${file}: селектор «${p}» — общий; ему место в общем CSS, а не в CSS эпизода`);
      return pre + ' ' + p;
    });
    return r.lead + parts.join(',') + '{' + r.body + '}';
  }).join('');
}

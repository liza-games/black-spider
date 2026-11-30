#!/usr/bin/env python3
"""Проверка, что новый уровень не «задевает» старые через общие CSS-классы.

Вся игра в одном файле, стили общие. Опасный случай: новый уровень заводит правило вида
`.sd{position:absolute}` для класса, который уже где-то используется (в магазине эпизода 7
так «поехали» подписи). Такие правила без родителя применяются ко всей игре.

Как работает: в tools/classes.json лежит снимок — какие классы уже есть в игре и какие из них
какие «головы» селекторов уже есть (первая часть селектора, например `.sd` или `.c22.ok`).
Если появилась новая голова, все классы которой уже где-то использовались (`.sd`, `.ok.big`), —
сборка останавливается. Голова с хотя бы одним новым уникальным классом (`.c22.ok`) безопасна.
Чинить переименованием (суффикс уровня: .sd2, .tug23) или, если совпадение намеренное,
добавить класс в "allow" в tools/classes.json.
После успешной проверки снимок обновляется сам.
"""
import json, re, sys
from pathlib import Path

root = Path(__file__).resolve().parent.parent
src = (root / "src" / "game.html").read_text(encoding="utf-8")
snap_path = root / "tools" / "classes.json"

css = "\n".join(re.findall(r"<style[^>]*>(.*?)</style>", src, re.S))
css = re.sub(r"/\*.*?\*/", "", css, flags=re.S)
code = re.sub(r"<style[^>]*>.*?</style>", "", src, flags=re.S)

WORD = re.compile(r"^-?[A-Za-z_][\w-]*$")
glob, used, heads = {}, set(), {}

# селекторы: всё перед «{», кроме @-правил и ключевых кадров
for m in re.finditer(r"([^{}]+)\{", css):
    sel = m.group(1).strip()
    if not sel or sel.startswith("@") or re.fullmatch(r"(from|to|[\d.]+%)(\s*,\s*(from|to|[\d.]+%))*", sel):
        continue
    line = css.count("\n", 0, m.start()) + 1
    for part in sel.split(","):
        part = part.strip()
        for c in re.findall(r"\.([A-Za-z_-][\w-]*)", part):
            used.add(c)
        first = re.split(r"[\s>+~]", part, maxsplit=1)[0]
        cs = re.findall(r"\.([A-Za-z_-][\w-]*)", first)
        for c in cs:
            glob.setdefault(c, line)
        if cs:
            heads.setdefault(".".join(sorted(set(cs))), line)

# классы в разметке и коде
def add_tokens(text):
    for t in re.split(r"\s+", text):
        if WORD.match(t):
            used.add(t)
for m in re.finditer(r"""class=\\?["']([^"'\\]*)""", code):
    add_tokens(re.sub(r"\$\{[^}]*\}", " ", m.group(1)))
for m in re.finditer(r"""className\s*=\s*['"`]([^'"`]*)""", code):
    add_tokens(re.sub(r"\$\{[^}]*\}", " ", m.group(1)))
for m in re.finditer(r"""classList\.(?:add|toggle|remove|contains)\(([^)]*)\)""", code):
    for s in re.findall(r"""['"]([\w -]+)['"]""", m.group(1)):
        add_tokens(s)
for m in re.finditer(r"""restart\([^,]+,\s*['"]([\w -]+)['"]""", code):
    add_tokens(m.group(1))

used |= set(glob)
snap = json.loads(snap_path.read_text(encoding="utf-8")) if snap_path.exists() else None
if snap is None:
    snap_path.write_text(json.dumps({"allow": [], "heads": sorted(heads), "used": sorted(used)}, ensure_ascii=False, indent=0), encoding="utf-8")
    print(f"классы: снимок создан ({len(glob)} глобальных, {len(used)} всего)")
    sys.exit(0)

old_heads, old_used, allow = set(snap.get("heads", [])), set(snap["used"]), set(snap.get("allow", []))
bad = sorted(h for h in set(heads) - old_heads if all(c in old_used for c in h.split(".")) and h not in allow)
if bad:
    print("СТОП: новые глобальные CSS-правила для классов, которые уже используются в игре:", file=sys.stderr)
    for h in bad:
        print(f"  .{h}  (css-строка {heads[h]}) — переименуй (суффикс уровня) или добавь в allow в tools/classes.json", file=sys.stderr)
    sys.exit(1)
snap.pop("global", None); snap.update({"heads": sorted(heads), "used": sorted(used)})
snap_path.write_text(json.dumps(snap, ensure_ascii=False, indent=0), encoding="utf-8")
print(f"классы: ок ({len(glob)} глобальных, {len(used)} всего)")

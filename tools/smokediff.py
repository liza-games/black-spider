#!/usr/bin/env python3
"""Сравнить два набора скриншотов из tools/smoke.mjs: python3 tools/smokediff.py OLD NEW OUT
Печатает экраны, которые изменились, и кладёт в OUT картинки «было | стало» для каждого."""
import sys
from pathlib import Path
from PIL import Image, ImageChops
a, b, out = map(Path, sys.argv[1:4]); out.mkdir(parents=True, exist_ok=True)
# экраны с летающими жуками: те двигаются не по фиксированным часам, мелкие отличия там — норма
NOISY = {'ep3-01.png','ep6-01.png','ep1-03.png','ep1-04.png','ep1-05.png','ep1-06.png','ep3-02.png','ep3-03.png'}
names = sorted({p.name for p in a.glob('*.png')} | {p.name for p in b.glob('*.png')}); changed = 0
for n in names:
    pa, pb = a / n, b / n
    if not pa.exists() or not pb.exists():
        print(f"{n}: {'новый' if not pa.exists() else 'пропал'}"); continue
    ia, ib = Image.open(pa).convert('RGB'), Image.open(pb).convert('RGB')
    if ia.size != ib.size: ib = ib.resize(ia.size)
    d = ImageChops.difference(ia, ib).convert('L').point(lambda v: 255 if v > 40 else 0)
    frac = sum(d.histogram()[255:]) / (ia.size[0] * ia.size[1])
    if frac > (.04 if n in NOISY else .002):
        changed += 1; print(f"{n}: изменилось {frac*100:.1f}% пикселей")
        o = Image.new('RGB', (ia.width * 2 + 10, ia.height), 'white'); o.paste(ia, (0, 0)); o.paste(ib, (ia.width + 10, 0)); o.save(out / n)
print(f"всего {len(names)}, изменилось {changed}")

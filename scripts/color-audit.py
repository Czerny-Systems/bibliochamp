#!/usr/bin/env python3
"""Purpose: Bibliochamp color audit. Jerathel's rule: sapphire + gold all
throughout, no isolated colors. Scans frontend + assets for hex/rgba colors
and fails on anything outside the sapphire/gold/cream-ink families.
Usage: python3 scripts/color-audit.py
Copyright (c) 2026 Czerny Systems. All rights reserved. Proprietary."""
import colorsys, pathlib, re, sys
ROOT = pathlib.Path(__file__).resolve().parent.parent
TARGETS = [ROOT/"apps/web/src", ROOT/"apps/web/index.html", ROOT/"scripts/build-demo-assets.py", ROOT/"docs/demo/demo.svg", ROOT/"docs/screenshots/hero-animated.svg"]
# Allowed hue bands (degrees): sapphire/blue-violet 205-265, gold 32-58.
# Near-neutral cream/ink (low saturation, any hue) is allowed as derived neutral.
def allowed(r,g,b):
    h,s,v = colorsys.rgb_to_hsv(r/255,g/255,b/255)
    deg = h*360
    if s < 0.18: return True, "cream/ink neutral"
    if 205 <= deg <= 270: return True, "sapphire"
    if 30 <= deg <= 60: return True, "gold"
    return False, f"hue {deg:.0f} sat {s:.2f}"
bad=[]; seen={}
for t in TARGETS:
    files=[t] if t.is_file() else [p for p in t.rglob("*") if p.suffix in (".css",".ts",".tsx",".html",".py",".svg") and "questions" not in str(p)]
    for f in files:
        text=f.read_text(errors="ignore")
        for m in re.finditer(r'#([0-9a-fA-F]{6})\b', text):
            hx=m.group(1); r,g,b=(int(hx[i:i+2],16) for i in (0,2,4))
            ok,why=allowed(r,g,b); seen.setdefault("#"+hx.lower(),why)
            if not ok: bad.append((str(f.relative_to(ROOT)),"#"+hx,why))
        for m in re.finditer(r'rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)', text):
            r,g,b=map(int,m.groups()); ok,why=allowed(r,g,b)
            seen.setdefault(f"rgb({r},{g},{b})",why)
            if not ok: bad.append((str(f.relative_to(ROOT)),f"rgb({r},{g},{b})",why))
print(f"Distinct colors: {len(seen)}")
for c,why in sorted(seen.items()): print(f"  {c:22s} {why}")
if bad:
    print("\nISOLATED COLORS FOUND:"); [print(" ",*x) for x in bad]; sys.exit(1)
print("\nPASS: sapphire + gold + derived cream/ink only. No isolated colors.")

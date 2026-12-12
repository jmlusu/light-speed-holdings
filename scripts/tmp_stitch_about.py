"""One-off: stitch the /about viewport captures into a single full-page image.

Segments were captured from the in-app browser at scroll offsets (CSS px) with
devicePixelRatio 1.5. The right-hand 12 device px of every capture is the
browser scrollbar and is cropped away.
"""

from __future__ import annotations

import json
import sys
from pathlib import Path

from PIL import Image

DPR = 1.5
CROP_RIGHT = 12  # scrollbar width in device px (8 CSS px * 1.5)
OUT = Path("output/who-we-are-full-page.png")


def main() -> int:
    manifest = json.loads(Path(sys.argv[1]).read_text(encoding="utf-8"))
    segs = []
    for item in manifest:
        im = Image.open(item["path"]).convert("RGB")
        im = im.crop((0, 0, im.width - CROP_RIGHT, im.height))
        offset = round(item["y"] * DPR)
        segs.append((offset, im))

    width = max(im.width for _, im in segs)
    height = max(off + im.height for off, im in segs)
    canvas = Image.new("RGB", (width, height), (255, 255, 255))
    for offset, im in sorted(segs):
        canvas.paste(im, (0, offset))

    OUT.parent.mkdir(parents=True, exist_ok=True)
    canvas.save(OUT)
    print(
        f"segments={len(segs)} size={canvas.width}x{canvas.height} -> {OUT} "
        f"({OUT.stat().st_size} bytes)"
    )
    return 0


if __name__ == "__main__":
    raise SystemExit(main())

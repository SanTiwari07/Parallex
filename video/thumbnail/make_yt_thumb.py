"""Build the PARALLAX YouTube thumbnails from the real brand mark.

The mark is the project's own asset (proposal/site/assets/mark.svg): a flat
gold glyph on a plain field, nothing else on the frame.

Run:  python make_yt_thumb.py
"""

from __future__ import annotations

from pathlib import Path

from PIL import Image
from playwright.sync_api import sync_playwright

HERE = Path(__file__).resolve().parent
BUILD = HERE / "_build"

INK = "#0a0a0a"
PAPER = "#faf9f6"
GOLD = "#ffc32e"

# viewBox 0 0 46 36, taken from proposal/site/assets/mark.svg
MARK = "M0 34 16 2h8L8 34zm13 0L29 2h8c10 0 10 11 4 17-2 2-5 3-9 3h-3l3-6h2c4 0 6-7 2-7h-2L21 34z"
MARK_W, MARK_H = 46, 36


def page(svg: str) -> str:
    return f"""<!doctype html>
<html><head><meta charset="utf-8">
<style>
  * {{ margin: 0; padding: 0; }}
  html, body {{ width: 1280px; height: 720px; overflow: hidden; }}
  svg {{ display: block; }}
</style></head>
<body>{svg}</body></html>"""


def layout_mark(background: str, width: float) -> str:
    height = width * MARK_H / MARK_W
    x = (1280 - width) / 2
    y = (720 - height) / 2
    return page(f"""<svg viewBox="0 0 1280 720" xmlns="http://www.w3.org/2000/svg">
      <rect width="1280" height="720" fill="{background}"/>
      <g transform="translate({x:.2f} {y:.2f}) scale({width / MARK_W:.5f})">
        <path fill="{GOLD}" d="{MARK}"/>
      </g>
    </svg>""")


def main() -> None:
    BUILD.mkdir(exist_ok=True)
    shots = {
        "yt_mark_ink.png": layout_mark(INK, 620),
        "yt_mark_paper.png": layout_mark(PAPER, 620),
    }

    with sync_playwright() as p:
        browser = p.chromium.launch()
        ctx = browser.new_context(viewport={"width": 1280, "height": 720}, device_scale_factor=2)
        pg = ctx.new_page()
        for name, html in shots.items():
            target = BUILD / name.replace(".png", ".html")
            target.write_text(html, encoding="utf-8")
            pg.goto(target.as_uri())
            pg.wait_for_timeout(150)
            big = HERE / name.replace(".png", "_2x.png")
            pg.screenshot(path=str(big), clip={"x": 0, "y": 0, "width": 1280, "height": 720})
        browser.close()

    for name in shots:
        big = HERE / name.replace(".png", "_2x.png")
        with Image.open(big) as img:
            img.resize((1280, 720), Image.LANCZOS).save(HERE / name, optimize=True)
        print("wrote", HERE / name)
        print("wrote", big)


if __name__ == "__main__":
    main()

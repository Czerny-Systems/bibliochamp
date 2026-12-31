#!/usr/bin/env python3
# =============================================================================
# Purpose: build shareable demo assets for Bibliochamp (by Czerny Systems)
# from the REAL browser captures made by scripts/capture-screenshots.mjs.
# Nothing here generates app imagery: sapphire/gold backdrop, frames,
# headlines and captions are composited AROUND unaltered captures
# (resized/re-encoded only). Demo rivals are labelled Demo in-app.
# Outputs:
#   docs/screenshots/hero.png  1920x1200 hero: desktop home + phone match
#   docs/screenshots/hero.svg  same hero, text-pushable SVG wrapper
#   docs/demo/demo.svg         animated looping arena tour (README inline)
#   docs/demo/demo.mp4         same tour, 16:9 1920x1080, caption bars
# Usage: python3 scripts/build-demo-assets.py [--check]
# Requires: Pillow, ffmpeg on PATH for the MP4.
# Copyright (c) 2026 Czerny Systems. All rights reserved. Proprietary.
# =============================================================================

# -----------------------------------------------------------------------------
# Imports
# -----------------------------------------------------------------------------
import argparse  # CLI parsing
import base64  # embed captures inside SVG text
import io  # in-memory JPEG encoding
import os  # paths
import shutil  # locate ffmpeg
import subprocess  # ffmpeg subprocess
import sys  # exit codes
import tempfile  # MP4 frame staging
from PIL import Image, ImageDraw, ImageFilter, ImageFont  # compositing

# -----------------------------------------------------------------------------
# Constants
# -----------------------------------------------------------------------------
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))  # repo root
SHOTS = os.path.join(ROOT, "docs", "screenshots")  # capture in/out dir
DEMO = os.path.join(ROOT, "docs", "demo")  # demo output dir
PRODUCT = "Bibliochamp"  # product name
SLOGAN = "Sixty-six books. Three attempts. One steal."  # arena slogan
BYLINE = "The Bible Championship Arena by Czerny Systems"  # hero byline
URL = "https://www.czernysystems.com"  # canonical builder link, exact
FONT_BOLD = "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"  # PIL bold
FONT_REGULAR = "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"  # PIL regular
FONT_SERIF = "/usr/share/fonts/truetype/dejavu/DejaVuSerif-Bold.ttf"  # PIL serif display
SAPPHIRE = (6, 11, 38)  # --sapphire-900
GOLD = (238, 194, 94)  # --gold-400
GOLD_LIGHT = (246, 220, 154)  # --gold-300
INK = (238, 241, 255)  # --ink
INK_DIM = (185, 194, 232)  # --ink-dim
HERO_SIZE = (1920, 1200)  # hero composite canvas
VIDEO_SIZE = (1920, 1080)  # 16:9 demo video canvas
DEMO_SVG_SIZE = (1280, 860)  # animated README tour canvas
STEP_SECONDS = 2.8  # seconds per view in SVG + MP4 tours
FADE_SECONDS = 0.5  # crossfade length
VIDEO_FPS = 30  # MP4 frame rate
# Animated tour order with captions (arena story, home first).
DEMO_FLOW = [
    ("home", "The Arena", "330 questions across all 66 books"),
    ("play", "Match Setup", "CPU or pass-and-play, filters, rounds, timer"),
    ("match", "The Contest", "Three attempts each, then the steal"),
    ("championship", "Championship Bracket", "Eight entrants, single elimination"),
    ("daily", "Daily Bread", "Verse, reflection, prayer, five-question challenge"),
    ("study", "Study Library", "Every question with its nine-part explanation"),
    ("books", "The 66-Book Map", "Genesis to Revelation, lighting up as you learn"),
    ("leaderboard", "Leaderboard", "League points; demo rivals labelled Demo"),
]

# -----------------------------------------------------------------------------
# Core Logic: helpers
# -----------------------------------------------------------------------------
def font(path, size):
    """Load a DejaVu font at size, falling back to PIL's bitmap default."""
    return ImageFont.truetype(path, size) if os.path.exists(path) else ImageFont.load_default()

def embedded_jpeg(png_path, width, quality=74):
    """Resize a real capture; return (base64 JPEG, height) for SVG embedding."""
    image = Image.open(png_path).convert("RGB")
    height = round(image.height * width / image.width)
    image = image.resize((width, height), Image.LANCZOS)
    buffer = io.BytesIO()
    image.save(buffer, "JPEG", quality=quality, optimize=True)
    return base64.b64encode(buffer.getvalue()).decode(), height

def backdrop(size):
    """Midnight sapphire backdrop with sapphire + gold glows (PIL)."""
    width, height = size
    scene = Image.new("RGB", size, (4, 6, 28))
    glow = Image.new("RGB", size, (0, 0, 0))
    draw = ImageDraw.Draw(glow)
    for box, colour in (((-0.15*width, -0.25*height, 0.65*width, 0.45*height), (18, 32, 92)),
                        ((0.55*width, 0.55*height, 1.2*width, 1.25*height), (74, 54, 10)),
                        ((0.35*width, -0.3*height, 1.1*width, 0.35*height), (10, 24, 80))):
        draw.ellipse(box, fill=colour)
    blurred = glow.filter(ImageFilter.GaussianBlur(round(width * 0.06)))
    return Image.blend(scene, blurred, 0.9)

def rounded_paste(scene, capture_path, box, radius=18, border=GOLD):
    """Paste a real capture (resized only) with rounded corners + gold border."""
    x, y, width = box
    capture = Image.open(capture_path).convert("RGB")
    height = round(width * capture.height / capture.width)
    screen = capture.resize((width, height), Image.LANCZOS)
    mask = Image.new("L", (width, height), 0)
    ImageDraw.Draw(mask).rounded_rectangle((0, 0, width, height), radius, fill=255)
    shadow = Image.new("RGBA", scene.size, (0, 0, 0, 0))
    ImageDraw.Draw(shadow).rounded_rectangle((x+8, y+24, x+width+8, y+height+24), radius, fill=(0, 0, 0, 190))
    scene.paste(Image.alpha_composite(scene.convert("RGBA"),
                shadow.filter(ImageFilter.GaussianBlur(22))).convert("RGB"), (0, 0))
    scene.paste(screen, (x, y), mask)
    ImageDraw.Draw(scene, "RGBA").rounded_rectangle(
        (x, y, x+width, y+height), radius, outline=border + (200,), width=3)
    return height

def crown(draw, cx, cy, scale=1.0):
    """Simple gold crown mark above the hero title."""
    w, h = 92*scale, 54*scale
    pts = [(cx-w/2, cy+h/2), (cx-w/2, cy-h/4), (cx-w/4, cy+h/8), (cx, cy-h/2),
           (cx+w/4, cy+h/8), (cx+w/2, cy-h/4), (cx+w/2, cy+h/2)]
    draw.polygon(pts, fill=GOLD)
    draw.rounded_rectangle((cx-w/2, cy+h/2+8*scale, cx+w/2, cy+h/2+18*scale), 5*scale, fill=GOLD)
    for dx, dy in ((-w/2, -h/4-12*scale), (0, -h/2-12*scale), (w/2, -h/4-12*scale)):
        draw.ellipse((cx+dx-7*scale, cy+dy-7*scale, cx+dx+7*scale, cy+dy+7*scale), fill=GOLD_LIGHT)

# -----------------------------------------------------------------------------
# Core Logic: hero composite (PNG + SVG wrapper)
# -----------------------------------------------------------------------------
def build_hero():
    """1920x1200 hero: headline, desktop home capture, phone match capture."""
    scene = backdrop(HERO_SIZE)
    draw = ImageDraw.Draw(scene, "RGBA")
    crown(draw, 960, 92, 1.0)
    draw.text((960, 196), "BIBLIOCHAMP", font=font(FONT_SERIF, 92), fill=GOLD_LIGHT, anchor="mm")
    draw.text((960, 262), SLOGAN, font=font(FONT_REGULAR, 40), fill=INK, anchor="mm")
    draw.text((960, 312), BYLINE + "  ·  " + URL, font=font(FONT_REGULAR, 27), fill=INK_DIM, anchor="mm")
    # Desktop home capture, left; phone match capture overlapping right.
    rounded_paste(scene, os.path.join(SHOTS, "home.png"), (90, 370, 1240), radius=20)
    rounded_paste(scene, os.path.join(SHOTS, "match-phone.png"), (1420, 400, 360), radius=36)
    draw = ImageDraw.Draw(scene, "RGBA")
    draw.text((960, 1162), "Real captures of the running app · demo rivals are labelled Demo in-app",
              font=font(FONT_REGULAR, 24), fill=INK_DIM, anchor="mm")
    png_path = os.path.join(SHOTS, "hero.png")
    scene.save(png_path, optimize=True)
    data, height = embedded_jpeg(png_path, 1600, quality=80)
    svg = (f'<svg xmlns="http://www.w3.org/2000/svg" width="1600" height="{height}" '
           f'viewBox="0 0 1600 {height}" role="img">'
           f"<title>Bibliochamp hero - real desktop and phone captures. {SLOGAN}</title>"
           f'<image width="1600" height="{height}" href="data:image/jpeg;base64,{data}"/></svg>\n')
    with open(os.path.join(SHOTS, "hero.svg"), "w") as handle:
        handle.write(svg)
    print(f"docs/screenshots/hero.png {os.path.getsize(png_path)//1024}KB  hero.svg {len(svg)//1024}KB")

# -----------------------------------------------------------------------------
# Core Logic: animated demo SVG (SMIL crossfade tour of real captures)
# -----------------------------------------------------------------------------
def build_demo_svg():
    """Looping animated SVG cycling the tour captures with captions."""
    width, height = DEMO_SVG_SIZE
    total = STEP_SECONDS * len(DEMO_FLOW)
    frames = []
    for index, (slug, title, caption) in enumerate(DEMO_FLOW):
        data, img_h = embedded_jpeg(os.path.join(SHOTS, f"{slug}.png"), 1120, quality=72)
        start = index * STEP_SECONDS
        # Opacity keyframes: fade in, hold, fade out, stay hidden.
        times = [0, start, start + FADE_SECONDS, start + STEP_SECONDS - FADE_SECONDS,
                 start + STEP_SECONDS, total]
        values = [0, 0, 1, 1, 0, 0] if index else [1, 1, 1, 1, 0, 0]
        if index == len(DEMO_FLOW) - 1:
            values = [0, 0, 1, 1, 1, 1]
        key_times = ";".join(f"{t/total:.4f}" for t in times)
        key_values = ";".join(str(v) for v in values)
        frames.append(f'''<g opacity="0">
<animate attributeName="opacity" dur="{total}s" repeatCount="indefinite"
 keyTimes="{key_times}" values="{key_values}"/>
<image x="80" y="96" width="1120" height="{min(img_h, 640)}" preserveAspectRatio="xMidYMin slice"
 href="data:image/jpeg;base64,{data}"/>
<text x="640" y="52" text-anchor="middle" font-family="Georgia,serif" font-size="34"
 font-weight="bold" fill="#f6dc9a">{title}</text>
<text x="640" y="806" text-anchor="middle" font-family="sans-serif" font-size="24"
 fill="#b9c2e8">{caption}</text>
<text x="640" y="838" text-anchor="middle" font-family="sans-serif" font-size="17"
 fill="#7f8bc0">Bibliochamp · {SLOGAN} · real capture {index+1} of {len(DEMO_FLOW)}</text>
</g>''')
    svg = f'''<svg xmlns="http://www.w3.org/2000/svg" width="{width}" height="{height}"
 viewBox="0 0 {width} {height}" role="img">
<title>Bibliochamp animated demo - real captures cycling. {SLOGAN}</title>
<defs><radialGradient id="glow" cx="50%" cy="0%" r="90%">
<stop offset="0%" stop-color="#12205c"/><stop offset="60%" stop-color="#060b26"/>
<stop offset="100%" stop-color="#04061c"/></radialGradient></defs>
<rect width="{width}" height="{height}" fill="url(#glow)"/>
<rect x="76" y="92" width="1128" height="648" rx="20" fill="none" stroke="#eec25e" stroke-opacity=".55" stroke-width="3"/>
{chr(10).join(frames)}
</svg>
'''
    os.makedirs(DEMO, exist_ok=True)
    with open(os.path.join(DEMO, "demo.svg"), "w") as handle:
        handle.write(svg)
    print(f"docs/demo/demo.svg {len(svg)//1024}KB ({len(DEMO_FLOW)} views, {total:.1f}s loop)")

# -----------------------------------------------------------------------------
# Core Logic: demo MP4 (PIL scenes + ffmpeg)
# -----------------------------------------------------------------------------
def build_mp4():
    """1920x1080 MP4 tour with caption bars; local asset (binary)."""
    ffmpeg = shutil.which("ffmpeg")
    if not ffmpeg:
        print("ffmpeg not found; skipping MP4")
        return
    scenes = []
    for slug, title, caption in DEMO_FLOW:
        scene = backdrop(VIDEO_SIZE)
        draw = ImageDraw.Draw(scene, "RGBA")
        crown(draw, 110, 66, 0.62)
        draw.text((180, 66), title, font=font(FONT_SERIF, 54), fill=GOLD_LIGHT, anchor="lm")
        draw.text((1810, 66), "BIBLIOCHAMP", font=font(FONT_SERIF, 34), fill=GOLD, anchor="rm")
        rounded_paste(scene, os.path.join(SHOTS, f"{slug}.png"), (210, 140, 1500), radius=20)
        draw = ImageDraw.Draw(scene, "RGBA")
        draw.rounded_rectangle((210, 1012, 1710, 1064), 26, fill=(10, 18, 56, 220),
                               outline=GOLD + (160,), width=2)
        draw.text((960, 1038), caption, font=font(FONT_REGULAR, 30), fill=INK, anchor="mm")
        scenes.append(scene)
    with tempfile.TemporaryDirectory() as tmp:
        # Hold each scene, crossfading with ffmpeg xfade chain.
        inputs, filters = [], []
        for i, scene in enumerate(scenes):
            path = os.path.join(tmp, f"scene{i}.png")
            scene.save(path)
            inputs += ["-loop", "1", "-t", str(STEP_SECONDS + FADE_SECONDS), "-i", path]
        label = "0:v"
        for i in range(1, len(scenes)):
            offset = i * STEP_SECONDS - FADE_SECONDS
            out = f"v{i}"
            filters.append(f"[{label}][{i}:v]xfade=transition=fade:duration={FADE_SECONDS}:offset={offset}[{out}]")
            label = out
        total = STEP_SECONDS * len(scenes)
        filters.append(f"[{label}]fps={VIDEO_FPS},format=yuv420p[out]")
        cmd = [ffmpeg, "-y", *inputs, "-filter_complex", ";".join(filters),
               "-map", "[out]", "-t", str(total), "-c:v", "libx264", "-crf", "20",
               "-preset", "medium", "-movflags", "+faststart",
               os.path.join(DEMO, "demo.mp4")]
        result = subprocess.run(cmd, capture_output=True, text=True)
        if result.returncode != 0:
            print(result.stderr[-2000:])
            raise SystemExit("ffmpeg failed")
    size = os.path.getsize(os.path.join(DEMO, "demo.mp4"))
    print(f"docs/demo/demo.mp4 {size//1024}KB ({STEP_SECONDS*len(DEMO_FLOW):.1f}s, 1920x1080)")

# -----------------------------------------------------------------------------
# Exports / entry point
# -----------------------------------------------------------------------------
def main():
    parser = argparse.ArgumentParser(description="Build Bibliochamp demo assets from real captures")
    parser.add_argument("--check", action="store_true", help="report inputs, build nothing")
    args = parser.parse_args()
    missing = [s for s, _, _ in DEMO_FLOW if not os.path.exists(os.path.join(SHOTS, f"{s}.png"))]
    missing += [s for s in ("home", "match-phone") if not os.path.exists(os.path.join(SHOTS, f"{s}.png"))]
    if missing:
        print(f"Missing captures: {sorted(set(missing))}; run node scripts/capture-screenshots.mjs")
        sys.exit(1)
    if args.check:
        print(f"OK: {len(DEMO_FLOW)} tour captures + hero inputs present; ffmpeg={shutil.which('ffmpeg')}")
        return
    os.makedirs(DEMO, exist_ok=True)
    build_hero()
    build_demo_svg()
    build_mp4()

if __name__ == "__main__":
    main()

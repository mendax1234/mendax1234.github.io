"""Prepare education logos on transparent 16:9 canvases using Pillow."""
from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
CANVAS_SIZE = (600, 338)
LOGO_WIDTH = 384  # 64% of the canvas; CSS keeps the existing frame unchanged.
for name in ("EPFL", "NUS"):
    source = ROOT / "images" / "education" / f"{name}.webp"
    image = Image.open(source).convert("RGBA")
    bounds = image.getchannel("A").point(lambda alpha: 255 if alpha > 8 else 0).getbbox()
    if bounds is None:
        raise ValueError(f"Empty logo: {source}")
    image = image.crop(bounds)
    image = image.resize((LOGO_WIDTH, round(image.height * LOGO_WIDTH / image.width)), Image.Resampling.LANCZOS)
    canvas = Image.new("RGBA", CANVAS_SIZE, (0, 0, 0, 0))
    canvas.alpha_composite(image, ((canvas.width-image.width)//2, (canvas.height-image.height)//2))
    target = source.with_name(f"{name}-trimmed.webp")
    canvas.save(target, "WEBP", lossless=True, method=6)
    print(f"{target.name}: {canvas.width} x {canvas.height}; logo width {LOGO_WIDTH}px")

"""Copy approved source assets from _source-assets/ into public/ with clean names.

Run: python scripts/prepare-images.py
Sources: client Drive folder "Rendering files - BB" and the existing bhuvanaboulevard.com site.
"""
import os
import shutil
import sys

from PIL import Image, ImageFilter

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, "_source-assets")
OUT = os.path.join(ROOT, "public")

RENDERS = {
    # source file -> public/images/<name>.jpg
    "elevation-day.jpg": "exterior-day",
    "elevation-night-1.jpg": "exterior-night",
    "elevation-night-2.jpg": "exterior-night-2",
    "aerial.jpg": "aerial",
    "site/villa-with-basket-ball.webp": "exterior-court",
    "site/Villa-entance.webp": "entrance-gate",
    "site/Gallery_Playing-ground.webp": "exterior-street",
    "site/Plans_cam-1.webp": "exterior-row",
    "site/Gallery_Terrace-sitting-area.webp": "terrace-dusk",
    "site/Plans_Terrace-view.webp": "terrace-day",
    "living-1.jpg": "living",
    "living-2.jpg": "living-tv",
    "dining.jpg": "dining",
    "kitchen.jpg": "kitchen",
    "bedroom-1.jpg": "bedroom-1",
    "bedroom-2.jpg": "bedroom-2",
    "bedroom-3.jpg": "bedroom-3",
    "bedroom-4.jpg": "bedroom-4",
    "bedroom-5.jpg": "bedroom-5",
    "water-body.jpg": "water-body",
    "party-lawn.jpg": "party-lawn",
    "floral-garden.jpg": "floral-garden",
    "multipurpose-court.jpg": "court",
    "amphitheatre-skating.jpg": "skating-rink",
    "aerobic-area.jpg": "aerobic-pavilion",
    "barbecue-area.jpg": "barbecue",
    "elders-area.jpg": "elders-garden",
    "kids-area.jpg": "kids-play",
    "seating-area.jpg": "seating-garden",
}

FLOOR_PLANS = {
    "north": "site/Floor-plans_north-unit.webp",
    "east": "site/Floor-plans_East-Unit.webp",
    "west": "site/Floor-plans_West-Unit.webp",
    "east-l": "site/Floor-plans_East-L-Unit.webp",
    "west-l": "site/Floor-plans_West-L-Unit.webp",
}
FLOORS = ["ground", "first", "second", "terrace"]

# Share previews (og:image): 1200x630 is what Facebook, LinkedIn, X and WhatsApp expect.
OG = ["exterior-night", "exterior-day", "exterior-row", "exterior-street", "entrance-gate", "aerial", "living", "water-body"]


def save_jpg(im, path, q=86):
    os.makedirs(os.path.dirname(path), exist_ok=True)
    im.convert("RGB").save(path, "JPEG", quality=q, optimize=True, progressive=True)


def split_floors(im):
    """Split a 4-floor sheet into columns using vertical gaps of near-white pixels."""
    g = im.convert("L")
    w, h = g.size
    band = g.crop((0, int(h * 0.2), w, int(h * 0.78)))  # skip titles/compass rows
    px = band.load()
    ink = [sum(1 for y in range(0, band.height, 3) if px[x, y] < 200) for x in range(w)]
    segs, start = [], None
    for x, v in enumerate(ink + [0]):
        if v > 2 and start is None:
            start = x
        elif v <= 2 and start is not None:
            if x - start > 120:
                segs.append((start, x))
            start = None
    if len(segs) != 4:
        return None
    pad = 30
    top, bottom = int(h * 0.19), int(h * 0.80)
    return [im.crop((max(0, a - pad), top, min(w, b + pad), bottom)) for a, b in segs]


def logo():
    src = sys.argv[1] if len(sys.argv) > 1 else os.path.join(SRC, "logo.png")
    im = Image.open(src).convert("RGBA")
    alpha = im.getchannel("A").resize((im.width * 4, im.height * 4), Image.LANCZOS)
    alpha = alpha.filter(ImageFilter.GaussianBlur(0.6)).point(lambda a: 0 if a < 40 else min(255, int((a - 40) * 1.35)))
    for name, rgb in {"logo-dark": (41, 61, 50), "logo-light": (244, 240, 230)}.items():
        out = Image.new("RGBA", alpha.size, rgb + (0,))
        out.putalpha(alpha)
        out.save(os.path.join(OUT, "brand", f"{name}.png"), optimize=True)
    # emblem only (left ~17% of the lockup) for favicon / decorative use
    ew = int(alpha.width * 0.175)
    em = Image.new("RGBA", (ew, alpha.height), (41, 61, 50, 0))
    em.putalpha(alpha.crop((0, 0, ew, alpha.height)))
    em.save(os.path.join(OUT, "brand", "emblem-dark.png"), optimize=True)
    side = max(em.size) + 40
    icon = Image.new("RGBA", (side, side), (244, 240, 230, 255))
    icon.alpha_composite(em, ((side - em.width) // 2, (side - em.height) // 2))
    icon.resize((180, 180), Image.LANCZOS).save(os.path.join(OUT, "brand", "apple-icon.png"))
    icon.resize((64, 64), Image.LANCZOS).save(os.path.join(OUT, "brand", "icon.png"))


def main():
    os.makedirs(os.path.join(OUT, "brand"), exist_ok=True)
    os.makedirs(os.path.join(OUT, "images"), exist_ok=True)
    for src, name in RENDERS.items():
        dest = os.path.join(OUT, "images", f"{name}.jpg")
        enhanced = os.path.join(SRC, "enhanced", f"{name}.jpg")  # Real-ESRGAN x4plus upscale, capped at 2560px wide
        if os.path.exists(enhanced):
            shutil.copyfile(enhanced, dest)
        elif src.endswith(".jpg"):
            shutil.copyfile(os.path.join(SRC, src), dest)  # re-encoding a JPEG only loses detail
        else:
            save_jpg(Image.open(os.path.join(SRC, src)), dest, 95)
    for key, src in FLOOR_PLANS.items():
        im = Image.open(os.path.join(SRC, src)).convert("RGB")
        save_jpg(im, os.path.join(OUT, "plans", f"{key}-all-floors.jpg"), 92)
        parts = split_floors(im)
        print(key, "split" if parts else "NOT SPLIT")
        for floor, part in zip(FLOORS, parts or []):
            save_jpg(part, os.path.join(OUT, "plans", f"{key}-{floor}.jpg"), 92)
    mp = os.path.join(SRC, "enhanced", "master-plan.jpg")  # Real-ESRGAN animevideov3 x2 (line-art model: keeps labels intact)
    if os.path.exists(mp):
        shutil.copyfile(mp, os.path.join(OUT, "plans", "master-plan.jpg"))
    else:
        save_jpg(Image.open(os.path.join(SRC, "site/master-plan-full.webp")), os.path.join(OUT, "plans", "master-plan.jpg"), 92)
    for name in OG:
        im = Image.open(os.path.join(OUT, "images", f"{name}.jpg"))
        s = max(1200 / im.width, 630 / im.height)
        im = im.resize((round(im.width * s), round(im.height * s)), Image.LANCZOS)
        x, y = (im.width - 1200) // 2, (im.height - 630) // 2
        # q85 keeps every file well under WhatsApp's ~300 KB preview limit.
        save_jpg(im.crop((x, y, x + 1200, y + 630)), os.path.join(OUT, "og", f"{name}.jpg"), 85)
    logo()


if __name__ == "__main__":
    main()

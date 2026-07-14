"""Generate MedSpaBookings.co brand assets: favicons, app icons, OG/Twitter images.
Brand: navy #0f2540, gold #d4af37, cream #faf9f6. Mark: gold 4-point sparkle.
Run: python3 /app/scripts/gen_assets.py
"""
import math
import os

from PIL import Image, ImageDraw, ImageFont

OUT = "/app/frontend/public"
NAVY = (15, 37, 64)
GOLD = (212, 175, 55)
CREAM = (250, 249, 246)
WHITE = (255, 255, 255)

FONT_BOLD = "/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf"
FONT_REG = "/usr/share/fonts/truetype/liberation/LiberationSans-Regular.ttf"


def sparkle_points(cx, cy, outer, inner, rot=0.0):
    """8-vertex 4-point sparkle (star)."""
    pts = []
    for i in range(8):
        ang = math.radians(i * 45) + rot
        r = outer if i % 2 == 0 else inner
        pts.append((cx + r * math.cos(ang), cy + r * math.sin(ang)))
    return pts


def draw_sparkle(draw, cx, cy, size, color):
    # main 4-point star
    draw.polygon(sparkle_points(cx, cy, size, size * 0.34), fill=color)
    # small accent star top-right
    s2 = size * 0.36
    draw.polygon(
        sparkle_points(cx + size * 0.72, cy - size * 0.72, s2, s2 * 0.34),
        fill=color,
    )


def make_icon(px, bg=NAVY, mark=GOLD):
    img = Image.new("RGBA", (px, px), bg + (255,))
    d = ImageDraw.Draw(img)
    # rounded-ish: keep square for favicon clarity
    cx, cy = px * 0.44, px * 0.52
    draw_sparkle(d, cx, cy, px * 0.30, mark)
    return img


def gen_icons():
    base = make_icon(512)
    base.save(os.path.join(OUT, "android-chrome-512x512.png"))
    base.resize((192, 192), Image.LANCZOS).save(os.path.join(OUT, "android-chrome-192x192.png"))
    base.resize((180, 180), Image.LANCZOS).save(os.path.join(OUT, "apple-touch-icon.png"))
    base.resize((32, 32), Image.LANCZOS).save(os.path.join(OUT, "favicon-32x32.png"))
    base.resize((16, 16), Image.LANCZOS).save(os.path.join(OUT, "favicon-16x16.png"))
    # multi-size ICO
    ico = make_icon(64)
    ico.save(
        os.path.join(OUT, "favicon.ico"),
        sizes=[(16, 16), (32, 32), (48, 48), (64, 64)],
    )
    print("icons: ok")


def _wrap(draw, text, font, max_w):
    words, lines, cur = text.split(), [], ""
    for w in words:
        test = (cur + " " + w).strip()
        if draw.textlength(test, font=font) <= max_w:
            cur = test
        else:
            if cur:
                lines.append(cur)
            cur = w
    if cur:
        lines.append(cur)
    return lines


def gen_social(name):
    W, H = 1200, 630
    img = Image.new("RGB", (W, H), NAVY)
    d = ImageDraw.Draw(img)

    # soft gold glow bottom-right
    glow = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    gd = ImageDraw.Draw(glow)
    for i, a in enumerate(range(60, 0, -6)):
        r = 220 + i * 26
        gd.ellipse([W - r + 120, H - r + 120, W + 120, H + 120], fill=GOLD + (a,))
    img.paste(Image.alpha_composite(img.convert("RGBA"), glow).convert("RGB"), (0, 0))
    d = ImageDraw.Draw(img)

    # thin gold top border
    d.rectangle([0, 0, W, 8], fill=GOLD)

    pad = 80
    # brand row: sparkle + wordmark
    draw_sparkle(d, pad + 22, 92, 26, GOLD)
    brand_font = ImageFont.truetype(FONT_BOLD, 34)
    d.text((pad + 62, 74), "MedSpaBookings", font=brand_font, fill=WHITE)
    bw = d.textlength("MedSpaBookings", font=brand_font)
    d.text((pad + 62 + bw, 74), ".co", font=brand_font, fill=GOLD)

    # eyebrow
    eb_font = ImageFont.truetype(FONT_BOLD, 22)
    d.text((pad, 200), "FOR U.S. MED SPAS · AESTHETIC CLINICS · INJECTORS", font=eb_font, fill=GOLD)

    # headline
    head_font = ImageFont.truetype(FONT_BOLD, 68)
    headline = "Fill Your Med Spa Calendar With High-Intent Appointments"
    lines = _wrap(d, headline, head_font, W - pad * 2)
    y = 246
    for ln in lines:
        d.text((pad, y), ln, font=head_font, fill=WHITE)
        y += 80

    # footer line
    ft_font = ImageFont.truetype(FONT_REG, 26)
    d.text((pad, H - 96), "Book your free strategy call · Operated by MARCO GLOBAL LLC",
           font=ft_font, fill=(210, 216, 226))

    img.save(os.path.join(OUT, name))
    print(f"{name}: ok")


if __name__ == "__main__":
    gen_icons()
    gen_social("og-image.png")
    gen_social("twitter-image.png")
    print("DONE")

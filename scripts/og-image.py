"""Genera public/og-image.png (1200x630) para compartir la portada en redes.

Uso:
    python scripts/og-image.py

Requiere Pillow y los recursos de marca del repositorio. Usa la tipografía
del sistema (Segoe UI en Windows, DejaVu Sans en Linux) porque Fustat no está
instalada; si algún día se autoaloja en public/fonts, basta cambiar FONTS.
"""

from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
PUBLIC = ROOT / "public"
OUT = PUBLIC / "og-image.png"

W, H = 1200, 630
INK = (37, 35, 84)
BLUE = (53, 114, 219)
BLUE_DEEP = (31, 78, 166)
MUTED = (67, 72, 98)
CORAL = (242, 108, 61)
GOLD = (246, 196, 69)
TINT = (238, 243, 252)
CORAL_SOFT = (255, 240, 234)

FONTS = [
    "C:/Windows/Fonts/seguisb.ttf",
    "C:/Windows/Fonts/segoeuib.ttf",
    "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf",
    "/System/Library/Fonts/Supplemental/Arial Bold.ttf",
]
REGULAR = [
    "C:/Windows/Fonts/segoeui.ttf",
    "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",
    "/System/Library/Fonts/Supplemental/Arial.ttf",
]


def font(paths, size):
    for path in paths:
        if Path(path).exists():
            return ImageFont.truetype(path, size)
    return ImageFont.load_default(size)


bold = lambda size: font(FONTS, size)
regular = lambda size: font(REGULAR, size)


def line(draw, xy, text, f, fill):
    draw.text(xy, text, font=f, fill=fill)


def pill(draw, x, y, text, f, pad_x=22, pad_y=12, fill=(255, 255, 255), ink=INK, radius=999):
    w = draw.textlength(text, font=f)
    h = f.size * 1.35
    box = (x, y, x + w + pad_x * 2, y + h + pad_y * 2)
    draw.rounded_rectangle(box, radius=radius, fill=fill, outline=(197, 211, 234), width=2)
    draw.text((x + pad_x, y + pad_y + 1), text, font=f, fill=ink)
    return box


canvas = Image.new("RGB", (W, H), "#ffffff")
draw = ImageDraw.Draw(canvas, "RGBA")

# Formas orgánicas de la marca.
draw.ellipse((760, -120, 1330, 470), fill=TINT)
draw.ellipse((1010, 330, 1290, 610), fill=(255, 243, 207))
draw.ellipse((820, 430, 1120, 700), fill=(224, 234, 250))

# Rayitas coral del hero.
for x, y1, y2 in ((1046, 88, 148), (1078, 78, 158), (1110, 96, 142)):
    draw.line((x, y1, x + 6, y2), fill=CORAL, width=7)

# Búho saludando.
owl = Image.open(PUBLIC / "buho-saluda.webp").convert("RGBA")
owl_h = 430
owl_w = round(owl.width * owl_h / owl.height)
owl = owl.resize((owl_w, owl_h), Image.LANCZOS)
canvas.paste(owl, (872, 150), owl)

# Marca.
logo = Image.open(PUBLIC / "logo-buho.png").convert("RGBA").resize((74, 74), Image.LANCZOS)
canvas.paste(logo, (72, 58), logo)
line(draw, (162, 68), "socatres", bold(46), INK)
pill(draw, 390, 82, "Chile", bold(20), pad_x=16, pad_y=8, fill=TINT)

# Titular.
line(draw, (72, 178), "Cierra los vacíos en", bold(62), INK)
line(draw, (72, 250), "matemática", bold(62), INK)
line(draw, (72, 322), "con 10 minutos al día.", bold(58), BLUE)

# Bajada.
line(draw, (74, 430), "Videos cortos, minijuegos y hojas en papel", regular(28), MUTED)
line(draw, (74, 468), "revisadas por un búho tutor.", regular(28), MUTED)

# Beneficio.
pill(draw, 72, 532, "$0 hoy · 14 días gratis sin tarjeta", bold(22), fill=TINT)

canvas.save(OUT, optimize=True)
print(f"Listo: {OUT} ({OUT.stat().st_size // 1024} KB)")

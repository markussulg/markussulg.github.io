# Builds the edited sticker images (AI robots, engine badges, data science loop, thought bubble, Digit crop).
# Run from the portfolio folder:  python tools/make_stickers.py .
# Needs: pip install pillow pillow-heif. Reads photos from assets/source/photos (not in git).
import math, sys
from PIL import Image, ImageOps, ImageDraw, ImageFont
import pillow_heif; pillow_heif.register_heif_opener()
ROOT = sys.argv[1]
src = ROOT + '/assets/source/photos/'; out = ROOT + '/assets/images/stickers/'
S = 2048
op = lambda f: ImageOps.exif_transpose(Image.open(src + f)).convert('RGB')
def sq(im, cx, cy, zoom=1):
    w, h = im.size; s = int(min(w, h) * zoom)
    l = min(max(int(cx * w - s / 2), 0), w - s); t = min(max(int(cy * h - s / 2), 0), h - s)
    return im.crop((l, t, l + s, t + s)).resize((S, S), Image.LANCZOS)
W = lambda v: int(v * S)
O = (40, 30, 25)

# ---------- logos, drawn into a square RGBA tile ----------
def tile(n=400): return Image.new('RGBA', (n, n), (0, 0, 0, 0))
def star_pts(cx, cy, r, n=4, steps=30, pull=.08):
    # Sparkle: sharp tips joined by curves bent in toward the centre (quadratic Beziers).
    pts = []
    for k in range(n):
        a0 = k * 2 * math.pi / n - math.pi / 2; a1 = a0 + 2 * math.pi / n
        p0 = (cx + r * math.cos(a0), cy + r * math.sin(a0)); p2 = (cx + r * math.cos(a1), cy + r * math.sin(a1))
        am = (a0 + a1) / 2; c = (cx + r * pull * math.cos(am), cy + r * pull * math.sin(am))
        for j in range(steps):
            t = j / steps
            pts.append(((1-t)**2*p0[0] + 2*(1-t)*t*c[0] + t*t*p2[0], (1-t)**2*p0[1] + 2*(1-t)*t*c[1] + t*t*p2[1]))
    return pts
def gemini():
    t = tile(); n = t.size[0]
    grad = Image.new('RGBA', (n, n))
    for y in range(n):
        for x in range(0, n, 4):
            k = (x + y) / (2 * n)
            c = tuple(int(a + (b - a) * k) for a, b in zip((66, 133, 244), (155, 114, 203))) + (255,)
            grad.paste(c, (x, y, x + 4, y + 1))
    m = Image.new('L', (n, n), 0); ImageDraw.Draw(m).polygon(star_pts(n / 2, n / 2, n * .46), fill=255)
    t.paste(grad, (0, 0), m); return t
def claude():
    t = tile(); d = ImageDraw.Draw(t); n = t.size[0]; c = (217, 119, 87, 255)
    for k, L in enumerate([.46, .38, .44, .36, .45, .4, .43, .37, .46, .39, .42, .36]):
        a = k * 2 * math.pi / 12 + .1
        d.line([n / 2, n / 2, n / 2 + n * L * math.cos(a), n / 2 + n * L * math.sin(a)], fill=c, width=int(n * .085))
        e = (n / 2 + n * L * math.cos(a), n / 2 + n * L * math.sin(a)); r = n * .042
        d.ellipse([e[0] - r, e[1] - r, e[0] + r, e[1] + r], fill=c)
    d.ellipse([n * .36, n * .36, n * .64, n * .64], fill=c); return t
def chatgpt():
    t = tile(); d = ImageDraw.Draw(t); n = t.size[0]
    for k in range(6):  # six interlocking loops, like the ChatGPT knot
        a = k * math.pi / 3
        cx, cy = n / 2 + n * .14 * math.cos(a), n / 2 + n * .14 * math.sin(a)
        e = Image.new('RGBA', (n, n), (0, 0, 0, 0)); ed = ImageDraw.Draw(e)
        ed.rounded_rectangle([n / 2 - n * .12, n / 2 - n * .3, n / 2 + n * .12, n / 2 + n * .3], radius=int(n * .12), outline=(20, 20, 20, 255), width=int(n * .055))
        e = e.rotate(-math.degrees(a) + 30, center=(n / 2, n / 2), resample=Image.BICUBIC)
        e = e.transform(e.size, Image.AFFINE, (1, 0, -(cx - n / 2), 0, 1, -(cy - n / 2)), resample=Image.BICUBIC)
        t.alpha_composite(e)
    return t
def unreal():
    t = tile(); d = ImageDraw.Draw(t); n = t.size[0]
    d.ellipse([n * .04, n * .04, n * .96, n * .96], fill=(15, 15, 15, 255))
    d.ellipse([n * .12, n * .12, n * .88, n * .88], outline=(245, 245, 245, 255), width=int(n * .03))
    w = int(n * .1)
    d.line([n * .37, n * .28, n * .37, n * .58], fill='white', width=w); d.line([n * .63, n * .28, n * .63, n * .66], fill='white', width=w)
    d.arc([n * .32, n * .43, n * .68, n * .75], 0, 180, fill='white', width=w); return t
def unity():
    t = tile(); d = ImageDraw.Draw(t); n = t.size[0]; c = (20, 20, 20, 255); w = int(n * .07)
    top = (n / 2, n * .1); l = (n * .12, n * .32); r = (n * .88, n * .32); mid = (n / 2, n * .54)
    bl = (n * .12, n * .76); br = (n * .88, n * .76); bot = (n / 2, n * .96)
    for a, b in [(top, l), (top, r), (l, mid), (r, mid), (mid, bot), (l, bl), (r, br), (bl, bot), (br, bot)]:
        d.line([a, b], fill=c, width=w)
    return t
def godot():
    t = tile(); d = ImageDraw.Draw(t); n = t.size[0]; b = (71, 140, 191, 255)
    d.rounded_rectangle([n * .12, n * .22, n * .88, n * .86], radius=int(n * .2), fill=b)
    for x in (.18, .82): d.ellipse([n * (x - .08), n * .12, n * (x + .08), n * .3], fill=b)
    for x in (.34, .66):
        d.ellipse([n * (x - .12), n * .38, n * (x + .12), n * .62], fill='white'); d.ellipse([n * (x - .06), n * .45, n * (x + .06), n * .57], fill=(60, 60, 60, 255))
    d.rounded_rectangle([n * .44, n * .66, n * .56, n * .78], radius=int(n * .03), fill='white'); return t
LOGOS = dict(gemini=gemini, claude=claude, chatgpt=chatgpt, unreal=unreal, unity=unity, godot=godot)

# ---------- friendly robot with a logo on its chest ----------
def robot(im, x, y, s, body, logo, wave_side=1):
    d = ImageDraw.Draw(im); lw = W(.006 * s)
    def limb(p1, p2, col):
        d.line([W(p1[0]), W(p1[1]), W(p2[0]), W(p2[1])], fill=O, width=W(.03 * s)); d.line([W(p1[0]), W(p1[1]), W(p2[0]), W(p2[1])], fill=col, width=W(.018 * s))
        r = .026 * s; d.ellipse([W(p2[0] - r), W(p2[1] - r), W(p2[0] + r), W(p2[1] + r)], fill=col, outline=O, width=lw)
    d.line([W(x), W(y - .11 * s), W(x), W(y - .17 * s)], fill=O, width=lw)
    d.ellipse([W(x - .018 * s), W(y - .19 * s), W(x + .018 * s), W(y - .155 * s)], fill=(255, 95, 46), outline=O, width=lw)
    up = (x + .17 * s * wave_side, y - .08 * s); down = (x - .14 * s * wave_side, y + .19 * s)
    limb((x + .08 * s * wave_side, y + .08 * s), up, body); limb((x - .08 * s * wave_side, y + .08 * s), down, body)
    d.rounded_rectangle([W(x - .09 * s), W(y + .04 * s), W(x + .09 * s), W(y + .21 * s)], radius=W(.035 * s), fill=body, outline=O, width=lw)
    # chest plate with the logo
    r = .058 * s; cx, cy = x, y + .125 * s
    d.ellipse([W(cx - r), W(cy - r), W(cx + r), W(cy + r)], fill=(255, 255, 255), outline=O, width=lw)
    lg = LOGOS[logo]().resize((W(r * 1.55), W(r * 1.55)), Image.LANCZOS)
    im.paste(lg, (W(cx) - lg.width // 2, W(cy) - lg.height // 2), lg)
    d = ImageDraw.Draw(im)
    d.rounded_rectangle([W(x - .1 * s), W(y - .11 * s), W(x + .1 * s), W(y + .05 * s)], radius=W(.045 * s), fill=body, outline=O, width=lw)
    d.rounded_rectangle([W(x - .075 * s), W(y - .085 * s), W(x + .075 * s), W(y + .025 * s)], radius=W(.03 * s), fill=(30, 34, 48))
    for ex in (-.035, .035): d.ellipse([W(x + ex * s - .014 * s), W(y - .05 * s), W(x + ex * s + .014 * s), W(y - .022 * s)], fill=(110, 240, 220))
    d.arc([W(x - .03 * s), W(y - .03 * s), W(x + .03 * s), W(y + .01 * s)], 20, 160, fill=(110, 240, 220), width=W(.008 * s))

save = lambda im, name: im.resize((640, 640), Image.LANCZOS).save(out + name, 'WEBP', quality=86)
HUNGARY = 'ungari - 0100 (1).jpg'

# AI-assisted dev: me with Gemini, Claude and ChatGPT robots
im = sq(op(HUNGARY), .5, .5)
robot(im, .15, .74, 1.0, (207, 218, 255), 'gemini', -1)
robot(im, .8, .64, 1.0, (246, 205, 186), 'claude', 1)
robot(im, .76, .2, .78, (196, 236, 220), 'chatgpt', -1)
save(im, 'ai-friends.webp')

# Engines: a deciding moment, with the Unreal, Unity and Godot logos in circles where I'm looking
im = sq(op('PXL_20260730_101636866.MP.jpg'), .5, .36)
d = ImageDraw.Draw(im)
for (x, y, r, logo) in [(.16, .17, .1, 'unreal'), (.4, .1, .1, 'unity'), (.2, .42, .1, 'godot')]:
    d.ellipse([W(x - r - .008), W(y - r - .008), W(x + r + .008), W(y + r + .008)], fill=O)
    d.ellipse([W(x - r), W(y - r), W(x + r), W(y + r)], fill=(255, 255, 255))
    lg = LOGOS[logo]().resize((W(r * 1.4), W(r * 1.4)), Image.LANCZOS)
    im.paste(lg, (W(x) - lg.width // 2, W(y) - lg.height // 2), lg)
    d = ImageDraw.Draw(im)
for (x, y, r) in [(.5, .3, .012), (.44, .24, .018)]:   # little dots from my eyes to the choices
    d.ellipse([W(x - r), W(y - r), W(x + r), W(y + r)], fill='white', outline=O, width=W(.004))
save(im, 'engines.webp')

# Startups: me with the Digit banner
im = Image.open(src + '55583342387_a7bf631e43_o.jpg').convert('RGB'); w, h = im.size
side = int(.4 * w); left = int(.27 * w); top = int(.07 * h)
save(im.crop((left, top, left + side, top + side)).resize((S, S), Image.LANCZOS), 'startups-digit.webp')

# Data science: me -> data -> neural network -> output (the accuracy map) -> back to me
im = sq(op('IMG_0649.JPG'), .38, .55, .8)   # zoomed a little so I sit right of centre
card = Image.open(ROOT + '/assets/source/accuracy_map_2022_cv_slide.png').convert('RGB')
cw = W(.38); card = card.resize((cw, int(cw * card.height / card.width)), Image.LANCZOS)
pad = W(.014)
framed = Image.new('RGBA', (card.width + 2 * pad, card.height + 2 * pad), (255, 255, 255, 255)); framed.paste(card, (pad, pad))
ImageDraw.Draw(framed).rectangle([0, 0, framed.width - 1, framed.height - 1], outline=O, width=W(.004))
framed = framed.rotate(-4, expand=True, resample=Image.BICUBIC)
shadow = Image.new('RGBA', framed.size, (0, 0, 0, 0)); shadow.paste((0, 0, 0, 90), (0, 0), framed.split()[3])
im = im.convert('RGBA'); x0, y0 = W(.58), W(.03)
im.alpha_composite(shadow, (x0 + W(.012), y0 + W(.014))); im.alpha_composite(framed, (x0, y0))
d = ImageDraw.Draw(im)
def badge(x, y, r):
    d.ellipse([W(x - r - .008), W(y - r - .008), W(x + r + .008), W(y + r + .008)], fill=O)
    d.ellipse([W(x - r), W(y - r), W(x + r), W(y + r)], fill=(255, 255, 255))
INK = (31, 75, 128); BLUE = (55, 118, 171); YEL = (255, 212, 59)
# database (cylinder)
bx, by, br = .16, .58, .1; badge(bx, by, br)
cx0, cx1, top, bot, eh = bx - .05, bx + .05, by - .05, by + .05, .022
d.rectangle([W(cx0), W(top), W(cx1), W(bot)], fill=(207, 227, 251))
d.line([W(cx0), W(top), W(cx0), W(bot)], fill=INK, width=W(.006)); d.line([W(cx1), W(top), W(cx1), W(bot)], fill=INK, width=W(.006))
for yy in (by - .016, by + .018): d.arc([W(cx0), W(yy - eh / 2), W(cx1), W(yy + eh / 2)], 0, 180, fill=INK, width=W(.005))
d.arc([W(cx0), W(bot - eh / 2), W(cx1), W(bot + eh / 2)], 0, 180, fill=INK, width=W(.006))
d.ellipse([W(cx0), W(top - eh / 2), W(cx1), W(top + eh / 2)], fill=(232, 241, 253), outline=INK, width=W(.006))
# neural network
nx, ny, nr = .19, .2, .115; badge(nx, ny, nr)
layers = [[ny - .03, ny + .03], [ny - .05, ny, ny + .05], [ny - .025, ny + .025]]
xs = [nx - .06, nx, nx + .06]
for li in range(2):
    for y1 in layers[li]:
        for y2 in layers[li + 1]: d.line([W(xs[li]), W(y1), W(xs[li + 1]), W(y2)], fill=(150, 165, 190), width=W(.003))
for li, ys in enumerate(layers):
    for yy in ys:
        col = BLUE if li == 0 else YEL if li == 2 else (130, 170, 220)
        d.ellipse([W(xs[li] - .014), W(yy - .014), W(xs[li] + .014), W(yy + .014)], fill=col, outline=INK, width=W(.004))
# arrows around the loop
def arrow(pts):
    for wdt, col in [(.022, O), (.012, (255, 255, 255))]:
        d.line([(W(x), W(y)) for x, y in pts], fill=col, width=W(wdt), joint='curve')
    (x1, y1), (x2, y2) = pts[-2], pts[-1]; a = math.atan2(y2 - y1, x2 - x1); L = .04
    head = [(W(x2 + .01 * math.cos(a)), W(y2 + .01 * math.sin(a))),
            (W(x2 - L * math.cos(a - .55)), W(y2 - L * math.sin(a - .55))),
            (W(x2 - L * math.cos(a + .55)), W(y2 - L * math.sin(a + .55)))]
    d.polygon(head, fill=(255, 255, 255), outline=O, width=W(.005))
arrow([(.37, .74), (.31, .73), (.26, .66)])          # me -> data (starts beside me, under my arm)
arrow([(.14, .46), (.12, .4), (.15, .33)])           # data -> network
arrow([(.32, .16), (.43, .12), (.55, .13)])           # network -> output
arrow([(.82, .35), (.8, .39), (.73, .4)])            # output -> me (stops just short of my head)
save(im.convert('RGB'), 'data-science.webp')

# Systems design: thought bubble coming out of my head
im = sq(op('IMG_4521.HEIC.heif'), .5, .56)
d = ImageDraw.Draw(im)
head = (.3, .27)  # top of my head in this crop
for (x, y, r) in [(.3, .245, .014), (.35, .212, .021), (.41, .18, .03)]:
    d.ellipse([W(x - r), W(y - r), W(x + r), W(y + r)], fill='white', outline=(60, 50, 40), width=W(.005))
cx, cy, r = .7, .15, .14
parts = [(-.55, .1, .62), (-.25, -.35, .7), (.25, -.38, .68), (.58, 0, .6), (.3, .38, .62), (-.2, .4, .6), (0, 0, .95)]
for grow, col in [(.02, (60, 50, 40)), (0, (255, 255, 255))]:
    for dx, dy, k in parts:
        R = r * (k + grow) if grow == 0 else r * k + .006
        d.ellipse([W(cx + dx * r - R), W(cy + dy * r - R), W(cx + dx * r + R), W(cy + dy * r + R)], fill=col)
ink = (31, 75, 128)
boxes = [((.6, .1), (207, 227, 251)), ((.8, .1), (205, 238, 221)), ((.7, .22), (255, 217, 194))]
for (bx, by), fc in boxes:
    d.rounded_rectangle([W(bx - .05), W(by - .03), W(bx + .05), W(by + .03)], radius=W(.012), fill=fc, outline=ink, width=W(.006))
def arrow(x1, y1, x2, y2):
    d.line([W(x1), W(y1), W(x2), W(y2)], fill=ink, width=W(.006)); a = math.atan2(y2 - y1, x2 - x1)
    for s_ in (2.6, -2.6): d.line([W(x2), W(y2), W(x2 + .018 * math.cos(a + s_)), W(y2 + .018 * math.sin(a + s_))], fill=ink, width=W(.006))
arrow(.65, .1, .745, .1); arrow(.79, .135, .74, .19); arrow(.66, .19, .615, .135)
save(im, 'systems-thinking.webp')

print('done')

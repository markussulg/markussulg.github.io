# Design guide

Minimal layout with personality: warm paper background, one bold orange accent, a
characterful heading font, and small interactive surprises.

## Tokens (`css/style.css`, `:root`)

| Token | Light | Use |
|---|---|---|
| `--bg` | `#f7f3ec` | Page background |
| `--surface` | `#fffdf9` | Cards |
| `--text` / `--muted` | `#1f1b16` / `#5f574c` | Body text / secondary text |
| `--faint` | `#6f6558` | Small grey text. Tuned to ≥ 4.5:1 contrast. Don't lighten. |
| `--accent` | `#ff5f2e` | Buttons, highlights, the dot after the name |
| `--peach/mint/sky/lilac/butter/rose/red` + `-ink` | pastel + dark ink | Covers, stickers, group bands (`data-c="sky"` sets `--c` and `--ci`) |

Dark mode redefines every token under `@media (prefers-color-scheme: dark)`.

Fonts: **Bricolage Grotesque** (headings, labels, 700/800) and **Inter** (body), from Google Fonts.

## Page structure

1. **Header**: name with an orange dot, nav (Work, Game jams, Writing, Contact, CV).
2. **Hero**: greeting, headline, orange dream line, one-line intro, two buttons. Right side:
   the portrait in a blob frame with draggable stickers; caption under the photo.
   The lizard walks along a dashed line at the bottom. On phones the stickers wrap under the photo.
3. **Spotlight**: featured project with the YouTube trailer (thumbnail first, player on
   click), and "Spot my work in the trailer" timestamp buttons.
4. **Work**: one coloured band per group with icon, title, hint and count. Cards have a
   cover picture, status dot, title and one-liner; clicking opens a case study across the row.
   "Building now" uses diagonal stripes and dashed cards.
5. **Game jams**: full-width dark band ("Side quest"), intro, tilted game tiles, the crab.
6. **Writing**: post rows (hidden on the live site while all posts are drafts).
7. **Contact**: "Let's talk", short line, big Email / Discord / LinkedIn buttons.

## Critters (`js/fun.js`)

Both are inline SVGs built in JS, with every moving part pivoting on its real joint
(`transform-box: view-box` + `transform-origin` in SVG units).

- **Lizard** (hero): light sandy yellow, slim with a fuller body, small pointed head, long
  two-part tail that waves in an S, thin splayed legs with toes. Gait: diagonal pairs
  (near-front with far-back). Body, tail and legs bob together. Modelled on the lizard at
  0:23 in the Bootstrap Island trailer.
- **Crab** (game jam band): maroon land crab like the one at 0:42 in the trailer. Darker
  carapace top, bumps, jointed lighter legs with dark feet, right claw smaller. Pincers:
  the upper finger opens and snaps shut onto the lower one. Legs move in two alternating
  sets of four; arms pump up and down out of step while moving. Visible shadow.
- **Behaviour** (shared state machine): wander → flee when the cursor comes within 110 px
  → if cornered, dodge past the cursor → calm down: keep going, rest, then for ~7 s only
  pick spots away from where the cursor was. Direction is decided only on state changes
  (no flicker). Eyes look where the critter is heading, not at the cursor. Clicking makes
  it hop and say a line. Speech bubble appears beside the critter.
- Critters may draw outside their box (`overflow: visible`) so claws never clip.

## Stickers

Pastel pill buttons with a small camera icon when they have a photo. Drag to move
(desktop), click to swap the portrait; the selected sticker is shown filled in.

## Accessibility checklist

- One `h1`; sections `h2`; group titles `h3`; card titles `h4`.
- Interactive critters are real buttons with labels (not inside `aria-hidden`).
- All images have `alt`; decorative ones use `alt=""`.
- Reduced motion: no animations, critters stand still.

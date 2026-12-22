# AGENTS.md

Instructions for AI coding agents (Claude, Codex, Gemini, …) working on this repository.
Read this first, then the file in `docs/` that matches your task.

## What this is

The personal portfolio of **Markus Sulg**, a game systems engineer in Tartu, Estonia.
One page that shows his work to recruiters and is fun to poke at: a hero with his photo
and clickable stickers, a featured project, project cards grouped by kind, a game jam
section, writing, and a contact section. Two small critters (a lizard and a crab)
wander around and react to the cursor.

Live address (GitHub Pages): `https://markussulg.github.io` (repository `markussulg.github.io`).

## Stack and rules of the road

- Plain HTML, CSS and JavaScript. **No framework, no build step, no npm.** Keep it that way.
- Content lives in **`js/data.js`**. Change content there, not in `index.html`.
- The page is rendered by `js/main.js`. The playful parts (stickers, critters) are in `js/fun.js`.
- Light and dark mode both follow the visitor's system setting. Every colour is a CSS
  variable in `css/style.css`; never hard-code a colour that only works in one mode.
- Honour `prefers-reduced-motion`: animations stop and the critters stand still.
- No real numbers are invented. A `result` field holds only a measured outcome Markus gave.
- Third-party footage is **embedded and credited**, never downloaded and re-hosted
  (see the Bootstrap Island trailer). Client work stays vague until the client allows more.

## File map

| Path | Purpose |
|---|---|
| `index.html` | Page skeleton and meta tags. Sections are filled in by scripts. |
| `js/data.js` | All content: profile, stickers, groups, projects, posts. Schema in `docs/CONTENT.md`. |
| `js/main.js` | Renders hero text, spotlight, work groups, cards, game jams, writing, contact. |
| `js/fun.js` | Draggable stickers that swap the portrait photo, and the lizard and crab critters. |
| `js/demos.js` | Registry for live demos inside cards (currently empty). |
| `js/notes-ui.js` | Private notes layer, only active on localhost (see below). |
| `css/style.css` | All styles. Design tokens at the top. See `docs/DESIGN.md`. |
| `posts/` | Writing. One HTML file per post. |
| `assets/images/`, `assets/video/`, `assets/docs/` | Published, web-sized files. |
| `assets/source/` | Full-size originals. **Git-ignored, never published.** |
| `tools/make_stickers.py` | Rebuilds the edited sticker images from `assets/source/`. |
| `docs/` | Notes for agents and humans: content, design, assets, decisions, roadmap. |

## Private files (never commit, never publish)

- `js/notes.js`: Markus's own remarks about the site, shown as yellow notes on localhost
  (toggle with the Notes button or the **N** key). Read it to see what he wants changed.
- `assets/source/`: original photos, raw video, zips.
- `private/`: career context for agents (target roles, what to emphasise). Read
  `private/CONTEXT.md` if it exists, but never copy its contents into public files.

## Run it

```powershell
python -m http.server 8765
```

Open http://localhost:8765. Browsers cache the JS and CSS hard; after editing, force a
reload (Ctrl+F5) or the page may show old files.

## Before you call a change done

1. No errors in the browser console.
2. Desktop (1280 px) and phone (375 px) both look right. On phones the page must not be
   wider than the screen (`document.documentElement.scrollWidth === innerWidth`).
3. Light and dark mode both readable. Small grey text uses `--faint`, which is tuned to
   at least 4.5:1 contrast; don't go lighter.
4. Interactive things work: stickers swap the photo and the selected one is highlighted,
   cards open and close, the trailer timestamp buttons play from the right second,
   critters flee and talk when clicked.
5. Commit with a clear message. Work on a branch; `main` is what gets published.

## Working with Markus

- He gives visual feedback in short bullet lists. Make every item, then show the result
  (screenshots, enlarged views of small things like the critters).
- He likes: minimal layout with personality, game-dev touches, interactive details,
  technical skills shown before personal ones, honest wording.
- He dislikes: gimmicky "game UI" pages, resume-style walls of text, stress colours
  (the Professional group is blue, not red), claims he can't back up (he doesn't list C++).
- Wording on the page should sound like him: short, friendly, a little playful.
- Decisions so far are logged in `docs/DECISIONS.md`. Don't undo one without asking.

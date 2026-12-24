# Content guide

Everything visitors read comes from `js/data.js`. This file explains its shape and the
facts it is built on.

## `PROFILE`

| Field | Use |
|---|---|
| `name`, `role`, `location` | Header, title, footer. `role` is "Game systems engineer". |
| `photo` | Starting portrait. Must match the sticker marked `default: true`. |
| `hello`, `headline`, `dream`, `sub` | Hero text: greeting, big headline, smaller orange line, one-line intro. |
| `stickers` | Labels around the photo (see below). |
| `contactText` | The line under "Let's talk". |
| `email`, `discord`, `linkedin`, `github`, `cv` | Contact buttons and links. Empty values are hidden. `discord` may be a profile URL (opens it) or a username (copied on click). |

### Stickers

```js
{ text: "Data science", photo: "assets/images/stickers/data-science.webp", caption: "Me, data, model, results, repeat" }
```

- `photo` empty: the sticker only wiggles when clicked.
- `default: true` on exactly one sticker: it starts selected and owns the starting portrait.
  Clicking the selected sticker again returns to the default.
- Order: technical skills first, then a little personality. Up to 10 fit around the photo
  (positions are in `spots` in `js/fun.js`; the bottom centre stays free for the caption).

## `GROUPS`

The Work section's coloured bands, in order: `pro` (blue), `data` (green), `now`
(yellow, striped, dashed "work in progress" cards). Fields: `id`, `title`, `hint`,
`theme` (peach, mint, sky, lilac, butter, rose, red), `icon`, optional `style: "wip"`.
Game jams are not a group; they have their own dark band (project with `group: "jams"`).

## `PROJECTS`

| Field | Use |
|---|---|
| `id` | Anchor. `https://markussulg.github.io/#id` opens that card. |
| `group` | `pro`, `data`, `now` or `jams`. |
| `featured` | `true` on one project: the big spotlight under the hero. |
| `title`, `status`, `year`, `oneLiner` | Card front. `status`: `shipped`, `active`, `planned`. |
| `problem`, `approach`, `goal`, `result` | Case study rows when a card opens. `result` = measured outcome only. |
| `highlights` | `[["Label:", "what I did"], …]` bullet list. |
| `tags` | Small grey chips. |
| `links` | `{ store, demo, code, writeup, video, site, itch }`. Empty values hidden. |
| `media` | `image` (`src`, `alt`, `credit`, `scroll`), `video` (`src`, `poster`, `credit`), or `youtube` (`id`, `start`, `credit`). |
| `cover` | `{ color, icon }` picture used on the card when there is no image. |
| `chapters`, `chaptersNote` | Spotlight only: trailer timestamp buttons `{ label, t }`. |
| `games`, `intro`, `others` | Game jam band only. `games: [{ title, blurb, url, kind: "browser" \| "download" }]`. |
| `demo`, `demoNote` | Name of a function in `js/demos.js`, run when the card opens. |

## `POSTS`

`{ title, date, summary, url, draft }`. Drafts are shown only on localhost. If there are
no published posts, the Writing section and its nav link disappear on the live site.
Unfinished posts live in `private/drafts/` (git-ignored), not in `posts/`, so they can't be opened by direct link.

## Facts the content is based on

Public facts from Markus's CV and what he has said. Don't add claims beyond these.

- **Maru VR, Bootstrap Island** (VR survival game on Steam), game systems engineer
  09/2023 – 06/2026, plus freelance 04–06/2023. Built the modular VR construction system,
  wildlife AI (apes, reptiles, flying threats, bosses, day/night), a 5-tier tribal
  reputation system, combat and ranged weapons, world spawning work, cutscene logic,
  profiling and bug fixing. Freelance: flying bat AI from scratch.
  - Trailer `KSomvTkmJlU` timestamps: 0:22 critter, 0:42 crab, 1:01 creatures,
    1:10 construction system, 1:20 more creatures, more creatures throughout.
- **Client VR training simulator** made at Maru VR. Not on the site until Maru VR approves; don't add it back, not even commented out (data.js is public). Keep it general (no client name,
  project name, screenshots or scenario details) until Maru VR allows more.
- **Perfoon Games, Blastronaut** (Steam), 06–08/2023: wave combat, story progression,
  achievements framework, modular construction. Bachelor's thesis ("Designing a Construction System for Blastronaut Players": an eight-quest tutorial in Godot, improved with player feedback); the clip shows the automation
  building (clip in `assets/video/`).
- **Kanvas.ai, Art Index**, 10/2022 – 05/2023: Python pipelines and Streamlit dashboards of
  art auction data. Repo: `github.com/kanvas-ai/artindex`.
- **Tree species in Estonian forests** (ML course team project): predicts a stand's main tree
  species from satellite data; ~700,000 stands since 2022. 79.4% accuracy on 111,000 test
  stands (XGBoost: 72.6% on the same stands).
  Repo: `github.com/pashkin243/masinoppe-projekt-p11`.
- **Folklore Tower Defence** (working title): his current game with an artist, built in
  Godot, developed with AI assistants. Goal: playable build by mid-March 2027, 10 playtesters.
- **Game jams** since 2019. Playable: Cawlector (browser, itch.io/mxssw), Kretk (download,
  itch.io/taavi200). Also made: Agrometry, Conquestinare. Not to be shown: Dash2Death and
  other older projects.
- Engines used professionally: Unreal, Unity, Godot. Not C++ as a headline skill.
- Education: BSc Computer Science, University of Tartu, cum laude; data science master's in progress.
- Other: volunteered at the Digit event; part of 5+ startups; Estonian folk dance; ran at
  the Tallinn Marathon event.

## Tone

Short, friendly, a little playful; first person. Sentence case for headings and buttons.
No buzzwords ("leverage", "passionate", "results-driven").

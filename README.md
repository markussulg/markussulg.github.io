# Markus Sulg · portfolio

A minimal portfolio: one featured project in the spotlight, project cards that open into short case studies, and live demos inside the cards. Plain HTML, CSS and JavaScript: no build step and no framework. Follows the visitor's light or dark mode.

## Files

| File | What it is |
|---|---|
| `js/data.js` | **All the content.** Profile, projects, posts, about text. Edit this one. |
| `js/demos.js` | Live demos. Each demo is one function; attach it to a project with `demo: "name"`. |
| `js/main.js` | Builds the page from the data, and opens and closes the cards. |
| `css/style.css` | All styling. Colours are the variables at the top. |
| `index.html` | Page skeleton. |
| `posts/` | Writing. Copy the existing post as a template. |
| `assets/images/` | Web-sized pictures: photo, project images, `stickers/` for the hero. |
| `assets/video/` | Short, compressed clips. |
| `assets/docs/` | The CV. |
| `assets/source/` | Your full-size originals. Ignored by git, never published. |

## Add a project

Copy one block in `PROJECTS` in `js/data.js`. Useful fields:

- `status`: `shipped`, `active` or `planned`
- `featured: true` puts the project in the big spotlight (use it on one project)
- `media: { type: "image", src: "assets/images/game.webp" }` or `{ type: "video", src: "assets/video/game.mp4", poster: "assets/images/game.webp" }`. Short, muted MP4 clips (under ~5 MB) work best.
- `media: { type: "youtube", id: "KSomvTkmJlU", start: 61, credit: "..." }` embeds a public YouTube video from a given second. Only the thumbnail loads until the visitor clicks play. Use this for footage owned by someone else (credit them), instead of downloading and re-uploading it.
- `highlights: [["Label:", "what you did"], ...]` for a short bullet list
- `links: { store, demo, code, writeup, video, site }`
- `demo: "name"` shows a live demo from `js/demos.js` when the card is opened
- `group` puts the project under a heading in Work: `pro`, `data`, `now` or `games` (edit `GROUPS` to add more)
- `games: [{ title, blurb, url }]` lists playable games with a "Play in browser" button
- `result`: only a real, measured outcome

## Link a project directly

Every project has its own link that opens its card: `https://markussulg.github.io/#doc-assistant`.
Put the most relevant one in each job application.

## Preview locally

```powershell
python -m http.server 8000
```

Then open http://localhost:8000

## Publish on GitHub Pages (free)

1. On GitHub, create a public repository named `markussulg.github.io`.
2. From this folder:
   ```powershell
   git init
   git add .
   git commit -m "First version of portfolio"
   git branch -M main
   git remote add origin https://github.com/markussulg/markussulg.github.io.git
   git push -u origin main
   ```
3. In the repository, open Settings → Pages and set the source to the `main` branch.
4. After a minute or two the site is live at https://markussulg.github.io

A custom domain can be added later under Settings → Pages.

## Private notes

Write remarks about the site itself in `js/notes.js` (see the comments at the top of that file).
They appear as yellow notes when you preview the site on your own computer: toggle them with the
**Notes** button in the bottom-right corner, or press **N**.

`js/notes.js` is in `.gitignore`, so it never goes to GitHub, and the live site never tries to load it.
Because it isn't in git, keep your own copy if you move the folder.

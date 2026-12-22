# Markus Sulg · portfolio

My personal site: projects, game jams, writing and a way to reach me, with a few
critters to poke along the way. Plain HTML, CSS and JavaScript, hosted on GitHub Pages.

Live at **https://markussulg.github.io**

## Edit the content

Almost everything is in [`js/data.js`](js/data.js): profile, hero stickers, project
groups, projects, posts. Field-by-field reference: [docs/CONTENT.md](docs/CONTENT.md).

Every project has its own link that opens its card, for example
`https://markussulg.github.io/#forest-types`. Put the most relevant one in each application.

## Preview locally

```powershell
python -m http.server 8765
```

Then open http://localhost:8765 (press Ctrl+F5 after edits; browsers cache the scripts).

## Private notes

Remarks about the site go in `js/notes.js`. They show up as yellow notes only on your own
computer (Notes button or the **N** key) and are never committed or published.

## Publish

1. On GitHub, create a public repository named `markussulg.github.io`.
2. From this folder:
   ```powershell
   git remote add origin https://github.com/markussulg/markussulg.github.io.git
   git push -u origin main
   ```
3. In the repository, open Settings → Pages and set the source to the `main` branch.

## More

- [AGENTS.md](AGENTS.md): instructions for AI coding agents
- [docs/DESIGN.md](docs/DESIGN.md): look, layout, critters
- [docs/ASSETS.md](docs/ASSETS.md): images, video and how they're made
- [docs/DECISIONS.md](docs/DECISIONS.md): decisions so far
- [docs/ROADMAP.md](docs/ROADMAP.md): what's next

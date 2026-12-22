// ============================================================
//  PRIVATE NOTES LAYER
//  Your own remarks about the portfolio, shown on top of the page.
//  - The notes live in js/notes.js, which is in .gitignore: it never goes to GitHub.
//  - This script only looks for it when the site runs on your own computer
//    (localhost), so visitors of the live site never see a button or a request.
//  - Toggle with the "Notes" button (bottom right) or the N key.
// ============================================================
(function () {
  const local = ["localhost", "127.0.0.1", ""].includes(location.hostname);
  if (!local) return;

  const s = document.createElement("script");
  s.src = "js/notes.js";
  s.onload = init;
  s.onerror = () => {}; // no notes file: nothing to show
  document.head.appendChild(s);

  const esc = (t) => String(t ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  function noteBox(items, title) {
    const el = document.createElement("aside");
    el.className = "pnote";
    el.innerHTML = `<p class="pnote-title">${esc(title)}</p><ul>${items
      .map((n) => `<li class="${n.done ? "done" : ""}">${esc(n.text || n)}</li>`)
      .join("")}</ul>`;
    return el;
  }

  function init() {
    if (typeof NOTES !== "object") return;
    let count = 0;

    // General notes: a panel under the header.
    if (NOTES.general && NOTES.general.length) {
      const box = noteBox(NOTES.general, "Notes on the whole site");
      box.classList.add("pnote-general");
      document.querySelector("main").prepend(box);
      count += NOTES.general.length;
    }

    // Notes on a section or a project: keys are element ids, e.g. "about", "art-index", "group-data".
    Object.entries(NOTES.on || {}).forEach(([id, items]) => {
      const target = document.getElementById(id);
      if (!target || !items.length) return;
      const box = noteBox(items, `Note · ${id}`);
      if (target.classList.contains("card")) target.appendChild(box); // inside the card, under its content
      else target.prepend(box);
      count += items.length;
    });

    const btn = document.createElement("button");
    btn.className = "pnote-toggle";
    btn.type = "button";
    btn.innerHTML = `Notes <span>${count}</span>`;
    btn.title = "Show or hide your private notes (N)";
    document.body.appendChild(btn);

    const set = (on) => {
      document.body.classList.toggle("notes-on", on);
      btn.setAttribute("aria-pressed", String(on));
      localStorage.setItem("notes-on", on ? "1" : "");
    };
    btn.addEventListener("click", () => set(!document.body.classList.contains("notes-on")));
    document.addEventListener("keydown", (e) => {
      if (e.key.toLowerCase() === "n" && !e.ctrlKey && !e.metaKey && !e.altKey && !/input|textarea/i.test(e.target.tagName))
        set(!document.body.classList.contains("notes-on"));
    });
    set(localStorage.getItem("notes-on") === "1");
  }
})();

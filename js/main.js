// Builds the page from data.js. You normally only edit data.js (and demos.js for demos).
(function () {
  const $ = (id) => document.getElementById(id);
  const esc = (s) =>
    String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  const STATUS = { shipped: "Shipped", active: "In progress", planned: "Planned" };
  const ORDER = { active: 0, shipped: 1, planned: 2 };
  const PLUS = `<svg class="chev" viewBox="0 0 20 20" aria-hidden="true"><path d="M10 4v12M4 10h12" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>`;

  const status = (s) => `<span class="status" data-s="${esc(s)}">${esc(STATUS[s] || s)}</span>`;
  const tags = (p) => `<div class="tags">${(p.tags || []).map((t) => `<span class="tag">${esc(t)}</span>`).join("")}</div>`;

  function media(p) {
    const m = p.media;
    // YouTube: shows the thumbnail first and loads the player only on click
    // (faster page, and no YouTube cookies until the visitor chooses to play).
    if (m && m.type === "youtube") {
      const start = m.start || 0;
      const mm = Math.floor(start / 60), ss = String(start % 60).padStart(2, "0");
      return `<div class="media yt">
        <button class="yt-play" type="button" data-yt="${esc(m.id)}" data-start="${start}" aria-label="Play ${esc(m.title || p.title)} from ${mm}:${ss}">
          <img src="https://i.ytimg.com/vi/${esc(m.id)}/hqdefault.jpg" alt="" loading="lazy">
          <span class="yt-btn"><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M8 5.5v13l11-6.5z" fill="currentColor"/></svg>Watch from ${mm}:${ss}</span>
        </button>
      </div>`;
    }
    if (m && m.type === "video")
      return `<div class="media"><video src="${esc(m.src)}" ${m.poster ? `poster="${esc(m.poster)}"` : ""} autoplay muted loop playsinline></video></div>`;
    if (m && m.type === "image")
      // scroll: true shows a tall screenshot that scrolls on hover; click opens it full size.
      return `<a class="media${m.scroll ? " scroll" : ""}" href="${esc(m.src)}" target="_blank" rel="noopener">
        <img src="${esc(m.src)}" alt="${esc(m.alt || p.title)}" loading="lazy"></a>`;
    return `<div class="media"><div class="ph"><svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m10 9.5 4.5 2.5-4.5 2.5z"/></svg><span>Screenshot or clip coming soon</span></div></div>`;
  }

  function facts(p) {
    const rows = [
      ["Problem", p.problem],
      ["Approach", p.approach],
      ["Goal", p.goal],
      ["Result", p.result],
    ].filter(([, v]) => v);
    if (!rows.length) return "";
    return `<dl class="facts">${rows
      .map(([k, v]) => `<div><dt>${k}</dt><dd${k === "Result" ? ' class="result"' : ""}>${esc(v)}</dd></div>`)
      .join("")}</dl>`;
  }

  function highlights(p) {
    if (!p.highlights || !p.highlights.length) return "";
    return `<ul class="highlights">${p.highlights
      .map((h) => `<li><b>${esc(h[0])}</b> ${esc(h[1])}</li>`)
      .join("")}</ul>`;
  }

  // Playable games list; a game without a url shows "Link coming soon".
  function games(p) {
    if (!p.games || !p.games.length) return "";
    return `<ul class="games">${p.games
      .map((g) => `<li><span><b>${esc(g.title)}</b>${g.blurb ? `<span class="g-blurb">${esc(g.blurb)}</span>` : ""}</span>
        ${g.url ? `<a class="btn" href="${esc(g.url)}" target="_blank" rel="noopener">Play in browser</a>` : '<span class="soon">Link coming soon</span>'}</li>`)
      .join("")}</ul>`;
  }

  function credit(p) {
    return p.media && p.media.credit ? `<p class="credit">${esc(p.media.credit)}</p>` : "";
  }

  function actions(p, primaryFirst) {
    const l = p.links || {};
    const list = [
      l.demo && ["Try it", l.demo, true],
      l.store && ["Steam page", l.store, true],
      l.writeup && ["Read the write-up", l.writeup, false],
      l.code && ["Code", l.code, true],
      l.video && ["Watch video", l.video, true],
      l.site && ["Website", l.site, true],
      l.itch && ["More on itch.io", l.itch, true],
    ].filter(Boolean);
    if (!list.length) return "";
    return `<div class="actions">${list
      .map(([label, href, ext], i) =>
        `<a class="btn${primaryFirst && i === 0 ? " primary" : ""}" href="${esc(href)}"${ext ? ' target="_blank" rel="noopener"' : ""}>${label}</a>`)
      .join("")}</div>`;
  }

  // ---------- Header, intro, about ----------
  function renderProfile() {
    $("brand").textContent = PROFILE.name;
    $("footName").textContent = `© ${new Date().getFullYear()} ${PROFILE.name}`;
    $("role").textContent = `${PROFILE.role} · ${PROFILE.location}`;
    $("intro").textContent = PROFILE.intro;
    $("cvNav").href = PROFILE.cv;

    const links = [
      PROFILE.email && `<a href="mailto:${esc(PROFILE.email)}">Email</a>`,
      PROFILE.linkedin && `<a href="${esc(PROFILE.linkedin)}" target="_blank" rel="noopener">LinkedIn</a>`,
      PROFILE.github && `<a href="${esc(PROFILE.github)}" target="_blank" rel="noopener">GitHub</a>`,
      PROFILE.itch && `<a href="${esc(PROFILE.itch)}" target="_blank" rel="noopener">itch.io</a>`,
      PROFILE.cv && `<a href="${esc(PROFILE.cv)}" target="_blank" rel="noopener">CV (PDF)</a>`,
    ].filter(Boolean);
    $("introLinks").innerHTML = links.join("");

    $("aboutText").innerHTML = ABOUT.map((p) => `<p>${esc(p)}</p>`).join("");
    const contact = [
      ["Email", PROFILE.email && `<a href="mailto:${esc(PROFILE.email)}">${esc(PROFILE.email)}</a>`],
      ["LinkedIn", PROFILE.linkedin && `<a href="${esc(PROFILE.linkedin)}" target="_blank" rel="noopener">markussulg</a>`],
      ["GitHub", PROFILE.github && `<a href="${esc(PROFILE.github)}" target="_blank" rel="noopener">markussulg</a>`],
      ["itch.io", PROFILE.itch && `<a href="${esc(PROFILE.itch)}" target="_blank" rel="noopener">Games</a>`],
      ["CV", PROFILE.cv && `<a href="${esc(PROFILE.cv)}" target="_blank" rel="noopener">Download PDF</a>`],
      ["Based in", esc(PROFILE.location)],
    ].filter(([, v]) => v);
    $("contact").innerHTML = contact.map(([k, v]) => `<li><span>${k}</span>${v}</li>`).join("");
  }

  // ---------- Spotlight ----------
  function renderSpotlight() {
    const p = PROJECTS.find((x) => x.featured);
    if (!p) return $("spotlight").remove();
    $("spotlight").innerHTML = `<article class="spot" id="${esc(p.id)}">
      ${media(p)}
      <div class="spot-body">
        <div class="spot-main">
          <div class="meta">${status(p.status)}${p.year ? `<span>${esc(p.year)}</span>` : ""}</div>
          <h2>${esc(p.title)}</h2>
          <p>${esc(p.oneLiner)}</p>
          ${tags(p)}
          ${actions(p, true)}
          ${credit(p)}
        </div>
        <div class="spot-side">
          ${highlights(p)}
          ${facts({ goal: p.goal, result: p.result })}
        </div>
      </div>
    </article>`;
  }

  // Swap a YouTube thumbnail for the real player when clicked.
  document.addEventListener("click", (e) => {
    const b = e.target.closest(".yt-play");
    if (!b) return;
    const f = document.createElement("iframe");
    f.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(b.dataset.yt)}?start=${+b.dataset.start}&autoplay=1&rel=0&modestbranding=1`;
    f.title = b.getAttribute("aria-label");
    f.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
    f.allowFullscreen = true;
    b.replaceWith(f);
  });

  // ---------- Work: one grid per group ----------
  function card(p) {
    const hasDemo = p.demo && window.DEMOS && DEMOS[p.demo];
    const side = hasDemo || p.media;
    return `<article class="card" id="${esc(p.id)}" data-s="${esc(p.status)}">
      <button class="card-toggle" aria-expanded="false" aria-controls="d-${esc(p.id)}">
        <span class="card-top"><span class="meta">${status(p.status)}${p.year ? `<span>${esc(p.year)}</span>` : ""}${hasDemo ? '<span class="badge-demo">Live demo</span>' : ""}${p.games ? '<span class="badge-demo">Playable</span>' : ""}</span>${PLUS}</span>
        <h3>${esc(p.title)}</h3>
        <p class="one">${esc(p.oneLiner)}</p>
      </button>
      <div class="detail${side ? "" : " no-side"}" id="d-${esc(p.id)}">
        <div style="display:grid;gap:18px;align-content:start">
          ${highlights(p)}
          ${facts(p)}
          ${games(p)}
          ${tags(p)}
          ${actions(p, false)}
        </div>
        ${hasDemo
          ? `<div class="demo" data-demo="${esc(p.demo)}">${p.demoNote ? `<p class="demo-note">${esc(p.demoNote)}</p>` : ""}</div>`
          : p.media ? `<div class="side-media">${media(p)}${credit(p)}</div>` : ""}
      </div>
    </article>`;
  }

  function renderGroups() {
    $("groups").innerHTML = GROUPS.map((g) => {
      const list = PROJECTS.filter((p) => !p.featured && p.group === g.id).sort((a, b) => ORDER[a.status] - ORDER[b.status]);
      if (!list.length) return "";
      return `<div class="group" id="group-${esc(g.id)}">
        <div class="group-head"><h3>${esc(g.title)}</h3>${g.hint ? `<p class="hint">${esc(g.hint)}</p>` : ""}</div>
        <div class="grid">${list.map(card).join("")}</div>
      </div>`;
    }).join("");
  }

  function setOpen(card, open, scroll) {
    if (!card) return;
    if (open) document.querySelectorAll(".card.open").forEach((c) => c !== card && setOpen(c, false));
    card.classList.toggle("open", open);
    card.querySelector(".card-toggle").setAttribute("aria-expanded", String(open));
    if (open) {
      const slot = card.querySelector(".demo[data-demo]");
      if (slot && !slot.dataset.ready) {
        slot.dataset.ready = "1";
        DEMOS[slot.dataset.demo](slot);
      }
      history.replaceState(null, "", `#${card.id}`);
      if (scroll) requestAnimationFrame(() => card.scrollIntoView({ behavior: "smooth", block: "start" }));
    } else if (location.hash === `#${card.id}`) {
      history.replaceState(null, "", location.pathname + location.search);
    }
  }

  $("groups").addEventListener("click", (e) => {
    const t = e.target.closest(".card-toggle");
    if (!t) return;
    const card = t.closest(".card");
    setOpen(card, !card.classList.contains("open"), true);
  });

  // ---------- Writing ----------
  function renderPosts() {
    $("posts").innerHTML = POSTS.map(
      (p) => `<li><a href="${esc(p.url)}">
        <span class="p-date">${esc(p.date)}</span>
        <span><span class="p-title">${esc(p.title)}</span><span class="p-sum">${esc(p.summary)}</span></span>
        ${p.draft ? '<span class="draft">Draft</span>' : "<span></span>"}
      </a></li>`
    ).join("");
  }

  renderProfile();
  renderSpotlight();
  renderGroups();
  renderPosts();

  // A link like yoursite/#doc-assistant opens that project: handy for job applications.
  function openFromHash() {
    const el = location.hash && document.getElementById(decodeURIComponent(location.hash.slice(1)));
    if (el && el.classList.contains("card")) setOpen(el, true, true);
  }
  window.addEventListener("hashchange", openFromHash);
  openFromHash();
})();

// Builds the page from data.js. You normally only edit data.js (and demos.js for demos).
(function () {
  const $ = (id) => document.getElementById(id);
  const esc = (s) =>
    String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  const STATUS = { shipped: "Shipped", completed: "Completed", active: "In progress", planned: "Planned" };
  const ORDER = { active: 0, shipped: 1, completed: 1, planned: 2 };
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
          <img src="https://i.ytimg.com/vi/${esc(m.id)}/maxresdefault.jpg" alt="" loading="lazy" onerror="this.onerror=null;this.src=this.src.replace('maxresdefault','hqdefault')">
          <span class="yt-btn"><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M8 5.5v13l11-6.5z" fill="currentColor"/></svg>Watch from ${mm}:${ss}</span>
        </button>
      </div>`;
    }
    if (m && m.type === "video")
      // preload="none": the clip only downloads when its card is opened (see setOpen)
      return `<div class="media"><video src="${esc(m.src)}" ${m.poster ? `poster="${esc(m.poster)}"` : ""} preload="none" muted loop playsinline></video></div>`;
    if (m && m.type === "image")
      // scroll: true shows a tall screenshot that scrolls on hover; click opens it full size.
      return `<a class="media${m.scroll ? " scroll" : ""}" href="${esc(m.src)}" target="_blank" rel="noopener">
        <img src="${esc(m.src)}" alt="${esc(m.alt || p.title)}" loading="lazy"></a>`;
    return `<div class="media"><div class="ph"><svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m10 9.5 4.5 2.5-4.5 2.5z"/></svg><span>Screenshot or clip coming soon</span></div></div>`;
  }

  // Simple line icons for card covers (24x24 grid).
  const ICONS = {
    vr: '<rect x="2.5" y="7" width="19" height="10" rx="3"/><circle cx="8" cy="12" r="2"/><circle cx="16" cy="12" r="2"/><path d="M10 12h4"/>',
    shield: '<path d="M12 3l8 3v6c0 4.5-3.4 8-8 9-4.6-1-8-4.5-8-9V6z"/><path d="M9 12l2 2 4-4"/>',
    hammer: '<path d="M14 6l4 4M5 19l9-9M12 4l6 6 2-2-6-6z"/>',
    critter: '<ellipse cx="12" cy="13" rx="7" ry="5.5"/><circle cx="9.5" cy="12" r="1"/><circle cx="14.5" cy="12" r="1"/><path d="M8 18.5l-1 2M16 18.5l1 2M9 7.5L7.5 4.5M15 7.5l1.5-3"/>',
    bolt: '<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>',
    tree: '<path d="M12 2l5 7h-3l4 6h-4l3 4H7l3-4H6l4-6H7z"/><path d="M12 19v3"/>',
    sparkle: '<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5L18 18M6 18l2.5-2.5M15.5 8.5L18 6"/>',
    chart: '<path d="M4 20V4M4 20h16"/><path d="M7 16l4-5 3 3 5-7"/>',
    controller: '<path d="M6 8h12a4 4 0 0 1 4 4v1a4 4 0 0 1-7 2.6L14 14h-4l-1 1.6A4 4 0 0 1 2 13v-1a4 4 0 0 1 4-4z"/><path d="M7 11v3M5.5 12.5h3"/><circle cx="16" cy="12" r=".8"/><circle cx="18" cy="13.5" r=".8"/>',
    pen: '<path d="M4 20l1-5L16 4l4 4L9 19z"/><path d="M13.5 6.5l4 4"/>',
    timer: '<circle cx="12" cy="13" r="8"/><path d="M12 9v4l3 2M10 2h4"/>',
    chat: '<path d="M4 5h16v11H9l-5 4z"/><path d="M8 10h8M8 13h5"/>',
  };
  const icon = (name, size) =>
    `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name] || ICONS.sparkle}</svg>`;

  // The picture at the top of a card: its image if it has one, otherwise a coloured cover with its icon.
  function cover(p) {
    const pic = p.media && (p.media.type === "image" ? p.media.src : p.media.type === "video" ? p.media.poster : "");
    if (pic) return `<span class="cover cover-img"><img src="${esc(pic)}" alt="" loading="lazy"></span>`;
    const c = p.cover || { color: "sky", icon: "sparkle" };
    return `<span class="cover" data-c="${esc(c.color)}"><span class="cover-big">${icon(c.icon, 72)}</span><span class="cover-small a">${icon(c.icon, 22)}</span><span class="cover-small b">${icon(c.icon, 16)}</span></span>`;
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
        ${g.url ? `<a class="btn" href="${esc(g.url)}" target="_blank" rel="noopener">${g.kind === "download" ? "Download" : "Play in browser"}</a>` : '<span class="soon">Link coming soon</span>'}</li>`)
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
    $("hello").textContent = PROFILE.hello;
    $("headline").textContent = PROFILE.headline;
    $("dream").textContent = PROFILE.dream || "";
    $("sub").textContent = PROFILE.sub;
    $("looking").textContent = PROFILE.looking || "";
    $("photo").src = PROFILE.photo;
    $("cvNav").href = PROFILE.cv;

    // Contact section
    $("contactText").textContent = PROFILE.contactText || "";
    const btns = [
      PROFILE.email && ["Email me", `mailto:${PROFILE.email}`, PROFILE.email, true],
      PROFILE.discord && (PROFILE.discord.startsWith("http")
        ? ["Discord", PROFILE.discord, "Send me a message", false]
        : ["Discord", "", PROFILE.discord, false]),   // a plain username is copied on click
      PROFILE.linkedin && ["LinkedIn", PROFILE.linkedin, "markussulg", false],
      PROFILE.github && ["GitHub", PROFILE.github, "Code and projects", false],
    ].filter(Boolean);
    $("contactButtons").innerHTML = btns
      .map(([label, href, detail, primary]) => href
        ? `<a class="contact-btn${primary ? " primary" : ""}" href="${esc(href)}"${href.startsWith("http") ? ' target="_blank" rel="noopener"' : ""}><b>${label}</b><span>${esc(detail)}</span></a>`
        : `<button class="contact-btn copy" type="button" data-copy="${esc(detail)}"><b>${label}</b><span>${esc(detail)}</span></button>`)
      .join("");
  }

  // Discord has no link: clicking copies the username.
  document.addEventListener("click", (e) => {
    const b = e.target.closest(".contact-btn.copy");
    if (!b) return;
    navigator.clipboard && navigator.clipboard.writeText(b.dataset.copy);
    b.querySelector("span").textContent = "Copied to clipboard";
    setTimeout(() => (b.querySelector("span").textContent = b.dataset.copy), 1600);
  });

  // ---------- Spotlight ----------
  function renderSpotlight() {
    const p = PROJECTS.find((x) => x.featured);
    if (!p) return $("spotlight").remove();
    const fmt = (t) => `${Math.floor(t / 60)}:${String(t % 60).padStart(2, "0")}`;
    const chapters = (p.chapters || [])
      .map((c) => `<button class="chapter" type="button" data-t="${+c.t}"><span class="ch-time">▶ ${fmt(+c.t)}</span>${esc(c.label)}</button>`)
      .join("");
    $("spotlight").innerHTML = `<article class="spot" id="${esc(p.id)}">
      ${media(p)}
      <div class="spot-body">
        <div class="spot-main">
          <div class="meta">${status(p.status)}${p.year ? `<span>${esc(p.year)}</span>` : ""}</div>
          <h2>${esc(p.title)}</h2>
          <p>${esc(p.oneLiner)}</p>
          ${actions(p, true)}
        </div>
        <div class="spot-side">
          ${chapters ? `<p class="spot-label"><span class="arrow-up" aria-hidden="true">↑</span> Spot my work in the trailer</p><div class="chapters">${chapters}</div>${p.chaptersNote ? `<p class="ch-note">${esc(p.chaptersNote)}</p>` : ""}` : ""}
          ${tags(p)}
          ${credit(p)}
        </div>
      </div>
    </article>`;
  }

  // Play a YouTube video in its media box from a given second.
  function playYT(box, id, t) {
    const old = box.querySelector("iframe, .yt-play");
    const f = document.createElement("iframe");
    f.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?start=${+t}&autoplay=1&rel=0&modestbranding=1`;
    f.title = "Video player";
    f.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
    f.allowFullscreen = true;
    old.replaceWith(f);
  }
  document.addEventListener("click", (e) => {
    const c = e.target.closest(".chapter");
    if (!c) return;
    const spot = c.closest(".spot");
    const p = PROJECTS.find((x) => x.id === spot.id);
    playYT(spot.querySelector(".media.yt"), p.media.id, c.dataset.t);
    spot.querySelector(".media.yt").scrollIntoView({ behavior: "smooth", block: "center" });
  });

  // Swap a YouTube thumbnail for the real player when clicked.
  document.addEventListener("click", (e) => {
    const b = e.target.closest(".yt-play");
    if (!b) return;
    playYT(b.parentElement, b.dataset.yt, b.dataset.start);
  });

  // ---------- Work: one grid per group ----------
  function card(p) {
    const hasDemo = p.demo && window.DEMOS && DEMOS[p.demo];
    const side = hasDemo || p.media;
    return `<article class="card" id="${esc(p.id)}" data-s="${esc(p.status)}">
      <button class="card-toggle" aria-expanded="false" aria-controls="d-${esc(p.id)}">
        ${cover(p)}
        <span class="card-top"><span class="meta">${status(p.status)}${p.year ? `<span>${esc(p.year)}</span>` : ""}${hasDemo ? '<span class="badge-demo">Live demo</span>' : ""}${p.games ? '<span class="badge-demo">Playable</span>' : ""}</span>${PLUS}</span>
        <h4>${esc(p.title)}</h4>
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
      return `<div class="group${g.style ? " " + esc(g.style) : ""}" id="group-${esc(g.id)}" data-c="${esc(g.theme || "sky")}">
        <div class="group-head">
          <span class="group-icon">${icon(g.icon || "sparkle", 26)}</span>
          <div><h3>${esc(g.title)}</h3>${g.hint ? `<p class="hint">${esc(g.hint)}</p>` : ""}</div>
          <span class="group-count">${list.length}</span>
        </div>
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
      card.querySelectorAll("video").forEach((v) => v.play().catch(() => {}));
      history.replaceState(null, "", `#${card.id}`);
      if (scroll) requestAnimationFrame(() => card.scrollIntoView({ behavior: "smooth", block: "start" }));
    } else {
      card.querySelectorAll("video").forEach((v) => v.pause());
    }
    if (!open && location.hash === `#${card.id}`) {
      history.replaceState(null, "", location.pathname + location.search);
    }
  }

  $("groups").addEventListener("click", (e) => {
    const t = e.target.closest(".card-toggle");
    if (!t) return;
    const card = t.closest(".card");
    setOpen(card, !card.classList.contains("open"), true);
  });

  // ---------- Game jams ----------
  function renderJams() {
    const p = PROJECTS.find((x) => x.group === "jams");
    if (!p) return document.getElementById("jams").remove();
    const tiles = (p.games || [])
      .map((g, i) => `<article class="jam-game" data-c="${["peach", "lilac", "mint", "rose"][i % 4]}">
        <span class="jam-cover">${icon("controller", 56)}</span>
        <h3>${esc(g.title)}</h3>
        ${g.blurb ? `<p>${esc(g.blurb)}</p>` : ""}
        ${g.url
          ? `<a class="btn${g.kind === "download" ? "" : " primary"}" href="${esc(g.url)}" target="_blank" rel="noopener">${g.kind === "download" ? "Download" : "Play in browser"}</a>`
          : '<span class="soon">Link coming soon</span>'}
      </article>`)
      .join("");
    $("jamsInner").innerHTML = `
      <div class="jams-text">
        <p class="jams-kicker">Side quest</p>
        <h2 id="jamsTitle">${esc(p.title === "Game jam games" ? "Game jams" : p.title)}</h2>
        <p>${esc(p.intro || p.oneLiner)}</p>
        ${p.others && p.others.length ? `<p class="jams-others">Also made: ${p.others.map(esc).join(", ")}</p>` : ""}
        ${tags(p)}
        ${actions(p, false)}
      </div>
      <div class="jam-games">${tiles}</div>`;
  }

  // ---------- Writing ----------
  function renderPosts() {
    const local = ["localhost", "127.0.0.1", ""].includes(location.hostname);
    const posts = POSTS.filter((p) => !p.draft || local);
    if (!posts.length) {
      $("writing").remove();
      document.querySelector('nav a[href="#writing"]')?.remove();
      return;
    }
    $("posts").innerHTML = posts.map(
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
  renderJams();
  renderPosts();

  // A link like yoursite/#doc-assistant opens that project: handy for job applications.
  function openFromHash() {
    const el = location.hash && document.getElementById(decodeURIComponent(location.hash.slice(1)));
    if (el && el.classList.contains("card")) setOpen(el, true, true);
  }
  window.addEventListener("hashchange", openFromHash);
  openFromHash();
})();

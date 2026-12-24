// ============================================================
//  PLAYFUL BITS
//  1. Stickers around the photo: drag them around, click one to see its photo.
//  2. Critters that wander, run from the cursor and talk when poked:
//     a lizard in the hero and a crab in the game jam section.
//  Everything stays still for visitors who prefer reduced motion.
// ============================================================
(function () {
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

  // ---------- 1. Stickers ----------
  const stage = document.getElementById("portrait");
  const photo = document.getElementById("photo");
  const caption = document.getElementById("photoCaption");
  // The default sticker (e.g. VR systems) owns the starting portrait and starts selected.
  // Clicking the selected sticker again goes back to the default.
  let defaultEl = null, defaultSt = null, shown = null;

  function select(st, el) {
    document.querySelectorAll(".sticker.on").forEach((s) => s.classList.remove("on"));
    el.classList.add("on");
    el.setAttribute("aria-pressed", "true");
    document.querySelectorAll(".sticker").forEach((s) => s !== el && s.setAttribute("aria-pressed", "false"));
    if (photo.getAttribute("src") !== st.photo) {
      photo.classList.add("swap");
      setTimeout(() => { photo.src = st.photo; photo.classList.remove("swap"); }, 180);
    }
    caption.textContent = st.caption || st.text;
    shown = el;
  }
  function showPhoto(st, el) {
    if (shown === el && defaultEl && el !== defaultEl) select(defaultSt, defaultEl);
    else select(st, el);
  }

  // Positions around the photo (% of the stage) and tilt. The bottom centre stays free for the caption.
  const spots = [[-6, 2, -8], [28, -7, 4], [66, -4, -3], [86, 24, 6], [86, 52, -4], [74, 80, 5], [-16, 30, 4], [-16, 56, -6], [-8, 82, 5]];
  const colors = ["sky", "mint", "lilac", "peach", "butter", "rose", "sky", "lilac", "peach", "mint"];
  (PROFILE.stickers || []).slice(0, spots.length).forEach((raw, i) => {
    const st = typeof raw === "string" ? { text: raw } : raw;
    const el = document.createElement("button");
    el.type = "button";
    el.className = "sticker" + (st.photo ? " has-photo" : "");
    el.dataset.c = colors[i % colors.length];
    el.innerHTML = (st.photo ? '<svg class="cam" viewBox="0 0 24 24" width="13" height="13" aria-hidden="true"><path d="M4 8h3l2-3h6l2 3h3v11H4z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><circle cx="12" cy="13" r="3.2" fill="none" stroke="currentColor" stroke-width="2"/></svg>' : "") + st.text.replace(/[<>&]/g, "");
    if (st.photo) { el.setAttribute("aria-label", `${st.text}: show photo`); el.setAttribute("aria-pressed", "false"); }
    if (st.default && st.photo) { defaultEl = el; defaultSt = st; }
    const [x, y, r] = spots[i];
    el.dataset.x = x;
    el.style.left = x + "%";
    el.style.top = y + "%";
    el.style.setProperty("--r", r + "deg");
    stage.appendChild(el);

    let startX, startY, moved;
    el.addEventListener("pointerdown", (e) => {
      el.setPointerCapture(e.pointerId);
      const box = stage.getBoundingClientRect();
      const dx = e.clientX - el.offsetLeft - box.left, dy = e.clientY - el.offsetTop - box.top;
      startX = e.clientX; startY = e.clientY; moved = false;
      const move = (ev) => {
        if (!moved && Math.hypot(ev.clientX - startX, ev.clientY - startY) < 5) return;
        moved = true;
        el.dataset.dragged = "1";        // the visitor placed it: keepInView leaves it alone
        el.classList.add("held");
        el.style.left = ev.clientX - box.left - dx + "px";
        el.style.top = ev.clientY - box.top - dy + "px";
      };
      const up = () => {
        el.classList.remove("held");
        el.removeEventListener("pointermove", move);
        el.removeEventListener("pointerup", up);
      };
      el.addEventListener("pointermove", move);
      el.addEventListener("pointerup", up);
    });
    el.addEventListener("click", () => {
      if (moved) return;               // it was a drag, not a click
      if (st.photo) showPhoto(st, el);
      else { el.classList.remove("wiggle"); void el.offsetWidth; el.classList.add("wiggle"); }
    });
  });

  if (defaultEl) { photo.src = defaultSt.photo; select(defaultSt, defaultEl); }

  // On narrower screens the outer stickers can poke past the window edge: nudge them back in.
  function keepInView() {
    const pad = 12, W = document.documentElement.clientWidth;
    stage.querySelectorAll(".sticker").forEach((el) => {
      if (el.dataset.dragged) return;
      el.style.left = el.dataset.x + "%";
      if (getComputedStyle(el).position !== "absolute") return;   // phones: stickers wrap under the photo
      const b = el.getBoundingClientRect();
      const shift = b.right > W - pad ? W - pad - b.right : b.left < pad ? pad - b.left : 0;
      if (shift) el.style.left = el.offsetLeft + shift + "px";
    });
  }
  keepInView();
  // Re-fit after the layout settles, whenever the window or the photo area changes size.
  let fitQueued = false;
  const queueFit = () => { if (fitQueued) return; fitQueued = true; requestAnimationFrame(() => { fitQueued = false; keepInView(); }); };
  addEventListener("resize", queueFit);
  if (window.ResizeObserver) new ResizeObserver(queueFit).observe(stage);
  document.fonts && document.fonts.ready.then(keepInView);

  // ---------- 2. Critters ----------
  let mouseX = -9999, mouseY = -9999;
  document.addEventListener("pointermove", (e) => { mouseX = e.clientX; mouseY = e.clientY; });

  // A slim, sandy lizard like the one at 0:23 in the Bootstrap Island trailer:
  // small pointed head, thin splayed legs with toes and a very long tail.
  const LIZARD = (() => {
    // hip, knee, foot for each leg; toes fan out from the foot
    const leg = (hx, hy, kx, ky, fx, fy, cls) => `
      <g class="liz-legset ${cls}" style="transform-origin:${hx}px ${hy}px">
        <polyline points="${hx},${hy} ${kx},${ky} ${fx},${fy}" class="liz-leg"/>
        <path d="M${fx} ${fy} l2.6 .4 M${fx} ${fy} l1.6 1.6 M${fx} ${fy} l-.6 1.9 M${fx} ${fy} l-2 .9" class="liz-toe"/>
      </g>`;
    return `
    <svg viewBox="0 0 120 38" width="150" height="48">
      <ellipse cx="62" cy="35.5" rx="30" ry="2" class="c-shadow"/>
      <g class="bobber">
        ${leg(68, 23.5, 66, 29, 69, 33, "far pair-b")}${leg(55, 23.5, 52, 29, 54, 33, "far pair-a")}
        <g class="tail">
          <path d="M47 19.8 Q37 20.2 26 21.6 L26 23.6 Q37 24.6 47 25 Z" class="liz-skin"/>
          <path d="M44 21 l-2 1.6 l2 1.6 M38 21.4 l-2 1.3 l2 1.3 M32 21.8 l-1.6 1 l1.6 1" class="liz-band"/>
          <g class="tail-tip">
            <path d="M26.6 21.6 Q14 22.8 2 24.6 Q14 24 26.6 23.6 Z" class="liz-skin"/>
            <path d="M22 22.1 l-1.4 .8 l1.4 .7 M16 22.6 l-1.2 .6 l1.2 .5" class="liz-band"/>
          </g>
        </g>
        <path d="M45 22.4 Q49 15.6 62 15.4 Q73 15.6 79 18.8 L79 26 Q71 29.2 60 28.8 Q49 28.4 45 22.4 Z" class="liz-skin"/>
        <path d="M49 26 Q60 29 75 26.2" class="liz-belly"/>
        <path d="M50 18.6 Q62 14.8 77 17.8" class="liz-stripe"/>
        <circle cx="56" cy="20.6" r=".9" class="liz-dot"/><circle cx="63" cy="19.6" r="1" class="liz-dot"/><circle cx="70" cy="20.4" r=".9" class="liz-dot"/>
        <path d="M76 18.6 Q85 15.6 92.6 20 Q93.8 21.6 91.6 22.6 Q85 25 76 25.8 Z" class="liz-skin"/>
        <path d="M80 18.6 Q85 17.6 89 19.6" class="liz-stripe thin"/>
        <circle cx="84.6" cy="20" r="1.6" class="c-eye pupil" data-cx="84.6" data-cy="20"/>
        <circle cx="85.1" cy="19.4" r=".5" class="c-shine"/>
        <path d="M86 22.6 q2.6 .5 4.6-.3" class="c-mouth thin"/>
        ${leg(72, 24, 76, 28.5, 74, 33, "near pair-a")}${leg(57, 24, 53, 28.5, 50, 33, "near pair-b")}
      </g>
    </svg>`;
  })();

  // A maroon land crab, like the one at 0:42 in the Bootstrap Island trailer.
  // Drawn from the left side and mirrored. Every moving part pivots on its real joint
  // (transform-origin in SVG units). The right claw is a bit smaller, like a real crab's.
  const CRAB = (() => {
    const W = 100, m = (x) => W - x;
    const P = (x, mir) => (mir ? m(x) : x);
    const pts = (arr, mir) => arr.map(([x, y]) => `${P(x, mir)},${y}`).join(" ");
    const legs = [                                   // hip, knee, ankle, foot (left side)
      [[33, 31], [21, 25], [12, 31], [8, 39]],
      [[32, 35], [19, 32], [10, 39], [8, 48]],
      [[33, 39], [22, 40], [15, 47], [14, 55]],
      [[36, 42], [29, 46], [25, 53], [25, 60]],
    ];
    // Alternating gait: left 1 and 3 move with right 2 and 4, then the other four.
    const leg = (l, i, mir) => {
      const set = (i + (mir ? 1 : 0)) % 2 ? "set-b" : "set-a";
      return `<g class="crab-legset ${mir ? "leg-r" : "leg-l"} ${set}" style="transform-origin:${P(l[0][0], mir)}px ${l[0][1]}px">
        <polyline points="${pts(l.slice(0, 3), mir)}" class="crab-leg"/>
        <polyline points="${pts(l.slice(2), mir)}" class="crab-foot"/>
        <circle cx="${P(l[1][0], mir)}" cy="${l[1][1]}" r="1.6" class="crab-joint"/>
      </g>`;
    };
    const claw = (mir) => {
      const X = (x) => P(x, mir), f = mir ? -1 : 1;
      const size = mir ? `transform="translate(${X(34)} 27) scale(.84) translate(${-X(34)} -27)"` : "";
      return `<g class="claw ${mir ? "claw-r" : "claw-l"}" style="transform-origin:${X(34)}px 27px"><g ${size}>
        <polyline points="${pts([[34, 27], [24, 21], [19, 14]], mir)}" class="crab-arm"/>
        <circle cx="${X(24)}" cy="21" r="2" class="crab-joint"/>
        <!-- Two curved fingers with a gap between them; their tips meet when the claw is shut. -->
        <path d="M${X(7)} 6 C${X(3.5)} -1 ${X(5.5)} -6.5 ${X(10.5)} -8.5 C${X(9)} -4.5 ${X(9.3)} 0 ${X(11.5)} 5 Z" class="crab-pincer"/>
        <path d="M${X(20.5)} 5 C${X(22.5)} -1.5 ${X(18.5)} -7.5 ${X(11.8)} -8.6 C${X(15)} -4.5 ${X(16.2)} 0 ${X(15)} 5.5 Z" class="crab-pincer finger" style="transform-origin:${X(18.5)}px 5px"/>
        <path d="M${X(23)} 15 q0 -11 ${-10 * f} -11 q${-9 * f} 0 ${-9 * f} 8 q${1 * f} 7 ${10 * f} 7z" class="crab-palm"/>
        <path d="M${X(9)} 8 q${3 * f} -3 ${8 * f} -2" class="crab-shine"/>
      </g></g>`;
    };
    return `
    <svg viewBox="0 -10 ${W} 74" width="104" height="77">
      <ellipse cx="50" cy="61" rx="32" ry="3.4" class="c-shadow"/>
      <g class="legs">${legs.map((l, i) => leg(l, i, false) + leg(l, i, true)).join("")}</g>
      ${claw(false)}${claw(true)}
      <g class="body">
        <line x1="45" y1="21" x2="43" y2="12" class="crab-stalk"/><line x1="55" y1="21" x2="57" y2="12" class="crab-stalk"/>
        <circle cx="43" cy="10" r="3.4" class="c-eyewhite"/><circle cx="57" cy="10" r="3.4" class="c-eyewhite"/>
        <circle cx="43" cy="10" r="1.8" class="c-eye pupil" data-cx="43" data-cy="10"/>
        <circle cx="57" cy="10" r="1.8" class="c-eye pupil" data-cx="57" data-cy="10"/>
        <path d="M29 31 q2-13 21-14 q19 1 21 14 q-1 11-21 13 q-20-2-21-13z" class="crab-shell"/>
        <path d="M32 28 q4-9 18-9.5 q14 .5 18 9.5 q-18-4.5-36 0z" class="crab-top"/>
        <path d="M31 34 q19 9 38 0" class="crab-rim"/>
        <circle cx="40" cy="28" r="1.3" class="crab-bump"/><circle cx="60" cy="28" r="1.3" class="crab-bump"/>
        <circle cx="50" cy="25" r="1.1" class="crab-bump"/><circle cx="45" cy="32" r="1" class="crab-bump"/><circle cx="55" cy="32" r="1" class="crab-bump"/>
        <path d="M45 38 q5 2.5 10 0" class="c-mouth"/>
      </g>
    </svg>`;
  })();

  function critter(trackId, svg, width, lines, opts = {}) {
    const track = document.getElementById(trackId);
    if (!track) return;
    track.innerHTML = `<button class="critter ${opts.cls || ""}" type="button" aria-label="${opts.label || "A small critter"}">${svg}</button><span class="bubble" role="status"></span>`;
    const el = track.querySelector(".critter");
    const pupils = [...el.querySelectorAll(".pupil")];
    const bubble = track.querySelector(".bubble");
    let x = opts.startX || 60, dir = 1, speed = 0, target = 300, pause = 0, idx = 0, timer;

    el.addEventListener("click", () => {
      el.classList.remove("hop"); void el.offsetWidth; el.classList.add("hop");
      bubble.textContent = lines[idx++ % lines.length];
      bubble.classList.add("show");
      clearTimeout(timer);
      timer = setTimeout(() => bubble.classList.remove("show"), 3000);
    });

    const place = () => {
      // Sideways walkers (the crab) never turn around; the lizard faces where it goes.
      el.style.transform = `translateX(${x}px)` + (opts.sideways ? "" : ` scaleX(${dir})`);
      // Bubble sits beside the critter, on whichever side has room.
      const right = x + width + 260 < track.clientWidth;
      bubble.style.left = (right ? x + width + 8 : Math.max(0, x - 258)) + "px";
      bubble.classList.toggle("left", !right);
    };
    if (calm) { place(); return; }

    // A small state machine: wander -> flee -> (cornered) dodge -> wander.
    // Direction is only decided when the state changes, so the critter never flickers.
    let state = "wander", stateT = 0, v = 0;
    const fleeSpeed = opts.fleeSpeed || 5, walk = opts.speed || 1.2;
    const setState = (s, t = 0) => { state = s; stateT = t; };
    // After an escape, don't wander straight back: carry on a bit further, rest,
    // then keep picking spots on the far side of where the cursor was for a while.
    let wary = 0, threatX = 0;
    const calmDown = () => {
      const w = track.clientWidth - width;
      threatX = mouseX - track.getBoundingClientRect().left;
      target = Math.max(0, Math.min(w, x + dir * (120 + Math.random() * 160)));
      pause = 0; wary = 420;                   // about 7 seconds
      setState("wander");
    };
    const pickTarget = (w) => {
      if (wary > 0) {                          // only spots away from the threat
        const away = threatX < x + width / 2 ? [Math.min(w, x + 40), w] : [0, Math.max(0, x - 40)];
        return away[0] + Math.random() * Math.max(0, away[1] - away[0]);
      }
      return Math.random() * w;
    };

    (function tick() {
      const w = track.clientWidth - width;
      const tr = track.getBoundingClientRect();
      const cx = tr.left + x + width / 2, cy = tr.top + tr.height / 2;
      const dx = mouseX - cx, dist = Math.hypot(dx, mouseY - cy);
      let want = 0; // target speed

      if (state === "dodge") {                 // cornered: leap past the cursor
        want = fleeSpeed * 1.6;
        if (--stateT <= 0) calmDown();
      } else if (state === "flee") {
        want = fleeSpeed;
        if (dist > 180) calmDown();             // safe again (wider than the trigger: no flapping)
        else if ((dir < 0 && x <= 0) || (dir > 0 && x >= w)) {
          dir = -dir;                            // turn once and dash the other way
          setState("dodge", 40);
          el.classList.remove("hop"); void el.offsetWidth; el.classList.add("hop");
        }
      } else if (dist < 110) {                  // start fleeing, away from the cursor
        dir = Math.abs(dx) > 8 ? (dx < 0 ? 1 : -1) : (x < w / 2 ? 1 : -1);
        setState("flee");
      } else {                                   // wander and idle
        if (pause > 0) pause--;
        else {
          if (Math.abs(target - x) < 4) { target = pickTarget(w); pause = 50 + Math.random() * 170; }
          else { dir = target > x ? 1 : -1; want = walk; }
        }
      }
      v += (want - v) * 0.18;                    // ease speed up and down
      x = Math.max(0, Math.min(w, x + dir * v));
      if (state === "wander" && (x <= 0 || x >= w)) target = pickTarget(w);
      if (wary > 0) wary--;
      // Eyes follow the cursor when it's close, otherwise look where the critter is going.
      // Eyes look where the critter is heading (the lizard's drawing is already mirrored,
      // so "ahead" is always +x for it; the crab looks left or right as it scuttles).
      const moving = v > 0.3;
      const lx = opts.sideways ? (moving ? dir : 0) : (moving ? 1 : 0.4);
      pupils.forEach((p) => p.setAttribute("cx", +p.dataset.cx + lx * (opts.look || 1)));
      el.classList.toggle("scared", state !== "wander");
      el.classList.toggle("walking", v > 0.3);
      place();
      requestAnimationFrame(tick);
    })();
  }

  critter("lizardTrack", LIZARD, 150, [
    "Hi! I'm a lizard. Markus built the AI for creatures like me in Bootstrap Island.",
    "Spot my cousin in the trailer at 0:22.",
    "Idle, wander, flee. That's my whole state machine. Mostly flee.",
    "The work is just below. I'll wait here.",
    "No game engine here. Just plain JavaScript and a lot of courage.",
  ], { cls: "lizard", label: "A small lizard", speed: 1.4, fleeSpeed: 6.5, look: 0.5 });

  critter("crabTrack", CRAB, 104, [
    "I'm the game jam crab. I walk sideways, like every jam schedule.",
    "A theme, a deadline, a team, a game. Repeat.",
    "Markus didn't make the first crab, but he taught it new tricks.",
    "Two of these games you can play right now. Go on.",
  ], { cls: "crab", label: "A small crab", sideways: true, speed: 1.6, fleeSpeed: 5, startX: 200, look: 1.5 });
})();

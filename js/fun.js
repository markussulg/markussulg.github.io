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
  const mainPhoto = PROFILE.photo;
  let shown = null; // sticker whose photo is showing

  function showPhoto(st, el) {
    const back = shown === el || !st.photo;
    document.querySelectorAll(".sticker.on").forEach((s) => s.classList.remove("on"));
    photo.classList.add("swap");
    setTimeout(() => {
      photo.src = back ? mainPhoto : st.photo;
      caption.textContent = back ? "" : st.caption || st.text;
      photo.classList.remove("swap");
    }, 180);
    shown = back ? null : el;
    if (!back) el.classList.add("on");
  }

  const spots = [[0, 8, -8], [62, 0, 6], [80, 30, -4], [78, 62, 5], [62, 86, 7], [-2, 84, 5], [-8, 58, -6], [-6, 32, 4]];
  const colors = ["peach", "mint", "sky", "lilac", "butter", "rose", "mint", "peach"];
  (PROFILE.stickers || []).slice(0, spots.length).forEach((raw, i) => {
    const st = typeof raw === "string" ? { text: raw } : raw;
    const el = document.createElement("button");
    el.type = "button";
    el.className = "sticker" + (st.photo ? " has-photo" : "");
    el.dataset.c = colors[i % colors.length];
    el.innerHTML = (st.photo ? '<svg class="cam" viewBox="0 0 24 24" width="13" height="13" aria-hidden="true"><path d="M4 8h3l2-3h6l2 3h3v11H4z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><circle cx="12" cy="13" r="3.2" fill="none" stroke="currentColor" stroke-width="2"/></svg>' : "") + st.text.replace(/[<>&]/g, "");
    if (st.photo) el.setAttribute("aria-label", `${st.text}: show photo`);
    const [x, y, r] = spots[i];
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

  // ---------- 2. Critters ----------
  let mouseX = -9999, mouseY = -9999;
  document.addEventListener("pointermove", (e) => { mouseX = e.clientX; mouseY = e.clientY; });

  const LIZARD = `
    <svg viewBox="0 0 92 40" width="124" height="54">
      <ellipse cx="48" cy="36" rx="26" ry="2.5" class="c-shadow"/>
      <g class="tail">
        <path d="M33 20.5 Q24 21 16 22.4 L16 25.2 Q24 26.2 33 26.5 Z" class="liz-skin"/>
        <g class="tail-tip"><path d="M16.6 22.4 Q9 23.4 2 25.6 Q9 25.6 16.6 25.2 Z" class="liz-skin"/></g>
      </g>
      <!-- Diagonal pairs move together, like a real lizard: near-front with far-back, then far-front with near-back. -->
      <path d="M53 24 v8 h3" class="liz-leg back pair-b"/><path d="M41 24 v8 h3" class="liz-leg back pair-a"/>
      <path d="M57 24 v8 h3" class="liz-leg pair-a"/><path d="M37 24 v8 h3" class="liz-leg pair-b"/>
      <g class="body">
        <ellipse cx="46" cy="23" rx="17" ry="6.5" class="liz-skin"/>
        <ellipse cx="46" cy="26" rx="13" ry="3" class="liz-belly"/>
        <circle cx="40" cy="20" r="1.6" class="liz-spot"/><circle cx="47" cy="19" r="1.8" class="liz-spot"/><circle cx="54" cy="20.5" r="1.4" class="liz-spot"/>
        <ellipse cx="67" cy="20" rx="9" ry="5.5" class="liz-skin"/>
        <circle cx="70" cy="18" r="1.9" class="c-eye pupil" data-cx="70" data-cy="18"/><circle cx="70.6" cy="17.4" r=".6" class="c-shine"/>
        <path d="M71 22.5 q3 .6 5-.6" class="c-mouth"/>
      </g>
    </svg>`;

  // The crab is drawn from one side and mirrored, so both halves always match.
  // Every moving part pivots on its real joint (transform-origin in SVG units).
  const CRAB = (() => {
    const W = 84, m = (x) => W - x;
    const P = (x, mir) => (mir ? m(x) : x);
    const pts = (arr, mir) => arr.map(([x, y]) => `${P(x, mir)},${y}`).join(" ");
    const legs = [                                   // hip, knee, foot (left side)
      [[27, 34], [16, 28], [8, 38]],
      [[26, 38], [14, 36], [8, 47]],
      [[28, 42], [18, 44], [13, 53]],
      [[31, 45], [24, 49], [21, 57]],
    ];
    // Alternating gait: left 1 and 3 move with right 2 and 4, then the other four.
    const leg = (l, i, mir) =>
      `<polyline points="${pts(l, mir)}" class="crab-leg ${mir ? "leg-r" : "leg-l"} ${(i + (mir ? 1 : 0)) % 2 ? "set-b" : "set-a"}" style="transform-origin:${P(l[0][0], mir)}px ${l[0][1]}px"/>`;
    const claw = (mir) => {
      const X = (x) => P(x, mir), f = mir ? -1 : 1;
      return `<g class="claw ${mir ? "claw-r" : "claw-l"}" style="transform-origin:${X(28)}px 29px">
        <polyline points="${pts([[28, 29], [19, 24], [14, 17]], mir)}" class="crab-arm"/>
        <path d="M${X(4)} 10 q${-4 * f} -6 ${-1 * f} -10 q${3 * f} 3 ${5 * f} 8z" class="crab-shell"/>
        <path d="M${X(10)} 6 q0 -6 ${5 * f} -7 q${1 * f} 4 ${-2 * f} 8z" class="crab-shell finger" style="transform-origin:${X(11)}px 6px"/>
        <path d="M${X(14)} 18 q${-9 * f} 1 ${-10 * f} -6 q0 -6 ${7 * f} -7 q${6 * f} 0 ${7 * f} 6 q${1 * f} 5 ${-4 * f} 7z" class="crab-shell"/>
        <path d="M${X(7)} 9 q${3 * f} -3 ${7 * f} -1" class="crab-shine"/>
        <circle cx="${X(10)}" cy="13" r="1.2" class="crab-spot"/>
      </g>`;
    };
    return `
    <svg viewBox="0 -4 ${W} 64" width="96" height="73">
      <ellipse cx="42" cy="58" rx="26" ry="2.5" class="c-shadow"/>
      <g class="legs">${legs.map((l, i) => leg(l, i, false) + leg(l, i, true)).join("")}</g>
      ${claw(false)}${claw(true)}
      <g class="body">
        <line x1="37" y1="25" x2="35" y2="14" class="crab-arm thin"/><line x1="47" y1="25" x2="49" y2="14" class="crab-arm thin"/>
        <circle cx="35" cy="12" r="3.8" class="c-eyewhite"/><circle cx="49" cy="12" r="3.8" class="c-eyewhite"/>
        <circle cx="35" cy="12" r="1.9" class="c-eye pupil" data-cx="35" data-cy="12"/>
        <circle cx="49" cy="12" r="1.9" class="c-eye pupil" data-cx="49" data-cy="12"/>
        <path d="M22 36 q0-14 20-14 q20 0 20 14 q-2 9-20 10 q-18-1-20-10z" class="crab-shell"/>
        <path d="M24 37 q18 9 36 0" class="crab-rim"/>
        <path d="M30 28 q12-5 24 0" class="crab-shine"/>
        <circle cx="33" cy="33" r="1.6" class="crab-spot"/><circle cx="51" cy="33" r="1.6" class="crab-spot"/>
        <circle cx="42" cy="30" r="1.3" class="crab-spot"/><circle cx="38" cy="36" r="1" class="crab-spot"/><circle cx="46" cy="36" r="1" class="crab-spot"/>
        <path d="M38 39 q4 3 8 0" class="c-mouth"/>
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

    (function tick() {
      const w = track.clientWidth - width;
      const tr = track.getBoundingClientRect();
      const cx = tr.left + x + width / 2, cy = tr.top + tr.height / 2;
      const dx = mouseX - cx, dist = Math.hypot(dx, mouseY - cy);
      let want = 0; // target speed

      if (state === "dodge") {                 // cornered: leap past the cursor
        want = fleeSpeed * 1.6;
        if (--stateT <= 0) setState("wander");
      } else if (state === "flee") {
        want = fleeSpeed;
        if (dist > 180) setState("wander");     // safe again (wider than the trigger: no flapping)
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
          if (Math.abs(target - x) < 4) { target = Math.random() * w; pause = 50 + Math.random() * 170; }
          else { dir = target > x ? 1 : -1; want = walk; }
        }
      }
      v += (want - v) * 0.18;                    // ease speed up and down
      x = Math.max(0, Math.min(w, x + dir * v));
      if (state === "wander" && (x <= 0 || x >= w)) target = Math.random() * w;
      // Eyes follow the cursor when it's close, otherwise look where the critter is going.
      // The lizard's drawing is mirrored when it faces left, so cursor directions are flipped
      // into its own frame; "ahead" is always +x in that frame.
      const near = dist < 360, k = opts.sideways ? 1 : dir;
      const lx = near ? (dx / Math.max(dist, 1)) * k : (opts.sideways ? 0 : 1);
      const ly = near ? ((mouseY - cy) / Math.max(dist, 1)) : 0;
      pupils.forEach((p) => {
        p.setAttribute("cx", +p.dataset.cx + lx * (opts.look || 1));
        p.setAttribute("cy", +p.dataset.cy + ly * (opts.look || 1));
      });
      el.classList.toggle("scared", state !== "wander");
      el.classList.toggle("walking", v > 0.3);
      place();
      requestAnimationFrame(tick);
    })();
  }

  critter("lizardTrack", LIZARD, 124, [
    "Hi! I'm a lizard. Markus built the AI for creatures like me in Bootstrap Island.",
    "Spot my cousin in the trailer at 0:22.",
    "Idle, wander, flee. That's my whole state machine. Mostly flee.",
    "The work is just below. I'll wait here.",
    "No game engine here. Just plain JavaScript and a lot of courage.",
  ], { cls: "lizard", label: "A small lizard", speed: 1.3, fleeSpeed: 6, look: 0.7 });

  critter("crabTrack", CRAB, 96, [
    "I'm the game jam crab. I walk sideways, like every jam schedule.",
    "A theme, a deadline, a team, a game. Repeat.",
    "Markus didn't make the first crab, but he taught it new tricks.",
    "Two of these games you can play right now. Go on.",
  ], { cls: "crab", label: "A small crab", sideways: true, speed: 1.6, fleeSpeed: 5, startX: 200, look: 1.5 });
})();

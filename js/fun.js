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
      <g class="tail"><path d="M31 21 Q16 21 3 29 Q17 27 31 27 Z" class="liz-skin"/></g>
      <!-- Diagonal pairs move together, like a real lizard: near-front with far-back, then far-front with near-back. -->
      <path d="M53 24 v8 h3" class="liz-leg back pair-b"/><path d="M41 24 v8 h3" class="liz-leg back pair-a"/>
      <path d="M57 24 v8 h3" class="liz-leg pair-a"/><path d="M37 24 v8 h3" class="liz-leg pair-b"/>
      <g class="body">
        <ellipse cx="46" cy="23" rx="17" ry="6.5" class="liz-skin"/>
        <ellipse cx="46" cy="26" rx="13" ry="3" class="liz-belly"/>
        <circle cx="40" cy="20" r="1.6" class="liz-spot"/><circle cx="47" cy="19" r="1.8" class="liz-spot"/><circle cx="54" cy="20.5" r="1.4" class="liz-spot"/>
        <ellipse cx="67" cy="20" rx="9" ry="5.5" class="liz-skin"/>
        <circle cx="70" cy="18" r="1.9" class="c-eye"/><circle cx="70.6" cy="17.4" r=".6" class="c-shine"/>
        <path d="M71 22.5 q3 .6 5-.6" class="c-mouth"/>
      </g>
    </svg>`;

  const CRAB = `
    <svg viewBox="0 0 64 42" width="84" height="55">
      <ellipse cx="32" cy="39" rx="20" ry="2.5" class="c-shadow"/>
      <g class="legs-a"><path d="M20 28 l-8 6 M20 25 l-10 3 M44 28 l8 6 M44 25 l10 3" class="crab-leg"/></g>
      <g class="claw-l"><path d="M19 22 l-7-7" class="crab-leg"/><path d="M12 15 q-6-3-4-9 q4 2 4 5 q2-4 6-3 q-1 6-6 7z" class="crab-shell"/></g>
      <g class="claw-r"><path d="M45 22 l7-7" class="crab-leg"/><path d="M52 15 q6-3 4-9 q-4 2-4 5 q-2-4-6-3 q1 6 6 7z" class="crab-shell"/></g>
      <g class="body">
        <path d="M27 17 v-6 M37 17 v-6" class="crab-leg"/>
        <circle cx="27" cy="10" r="3" class="c-eyewhite"/><circle cx="37" cy="10" r="3" class="c-eyewhite"/>
        <circle cx="27.5" cy="10.5" r="1.5" class="c-eye"/><circle cx="37.5" cy="10.5" r="1.5" class="c-eye"/>
        <ellipse cx="32" cy="25" rx="14" ry="9" class="crab-shell"/>
        <path d="M28 27 q4 3 8 0" class="c-mouth"/>
      </g>
    </svg>`;

  function critter(trackId, svg, width, lines, opts = {}) {
    const track = document.getElementById(trackId);
    if (!track) return;
    track.innerHTML = `<button class="critter ${opts.cls || ""}" type="button" aria-label="${opts.label || "A small critter"}">${svg}</button><span class="bubble" role="status"></span>`;
    const el = track.querySelector(".critter");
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
  ], { cls: "lizard", label: "A small lizard", speed: 1.3, fleeSpeed: 6 });

  critter("crabTrack", CRAB, 84, [
    "I'm the game jam crab. I walk sideways, like every jam schedule.",
    "A theme, a deadline, a team, a game. Repeat.",
    "Markus didn't make the first crab, but he taught it new tricks.",
    "Two of these games you can play right now. Go on.",
  ], { cls: "crab", label: "A small crab", sideways: true, speed: 1.6, fleeSpeed: 5, startX: 200 });
})();

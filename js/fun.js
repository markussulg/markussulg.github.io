// ============================================================
//  PLAYFUL BITS
//  1. Stickers around the photo that visitors can drag around.
//  2. A small critter that wanders along the hero, runs from the cursor
//     and says something when you poke it.
//  Both stay still for visitors who prefer reduced motion.
// ============================================================
(function () {
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

  // ---------- 1. Draggable stickers ----------
  const stage = document.getElementById("portrait");
  const spots = [ // starting positions around the photo, in % of the stage, plus a tilt
    [2, 8, -8], [64, 2, 6], [76, 40, -4], [66, 80, 7], [0, 74, 5], [-4, 42, -6],
  ];
  const colors = ["peach", "mint", "sky", "lilac", "butter", "rose"];
  (PROFILE.stickers || []).slice(0, spots.length).forEach((text, i) => {
    const el = document.createElement("span");
    el.className = "sticker";
    el.dataset.c = colors[i % colors.length];
    el.textContent = text;
    const [x, y, r] = spots[i];
    el.style.left = x + "%";
    el.style.top = y + "%";
    el.style.setProperty("--r", r + "deg");
    stage.appendChild(el);

    el.addEventListener("pointerdown", (e) => {
      e.preventDefault();
      el.setPointerCapture(e.pointerId);
      el.classList.add("held");
      const box = stage.getBoundingClientRect();
      const dx = e.clientX - el.offsetLeft - box.left, dy = e.clientY - el.offsetTop - box.top;
      const move = (ev) => {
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
  });

  // ---------- 2. The critter ----------
  const track = document.getElementById("critterTrack");
  if (!track) return;
  track.innerHTML = `
    <button class="critter" type="button" aria-label="A small critter">
      <svg viewBox="0 0 60 48" width="60" height="48">
        <ellipse cx="30" cy="44" rx="18" ry="3" class="c-shadow"/>
        <g class="c-body">
          <path d="M20 12 L15 2 L25 9 Z M40 12 L45 2 L35 9 Z" class="c-ear"/>
          <ellipse cx="30" cy="26" rx="20" ry="15" class="c-fur"/>
          <ellipse cx="30" cy="31" rx="11" ry="7" class="c-belly"/>
          <g class="c-eyes"><circle cx="23" cy="22" r="3.2"/><circle cx="37" cy="22" r="3.2"/></g>
          <circle cx="24" cy="21" r="1" class="c-shine"/><circle cx="38" cy="21" r="1" class="c-shine"/>
          <path d="M27 28 q3 2.5 6 0" class="c-mouth"/>
        </g>
        <g class="c-legs"><rect x="18" y="38" width="5" height="6" rx="2.5"/><rect x="37" y="38" width="5" height="6" rx="2.5"/></g>
      </svg>
    </button>
    <span class="bubble" role="status"></span>`;
  const critter = track.querySelector(".critter");
  const bubble = track.querySelector(".bubble");
  const lines = [
    "Hi! Markus built critters like me for a VR game.",
    "I run away from cursors. It's a whole state machine.",
    "Behaviour tree says: idle, wander, flee. Mostly flee.",
    "Have you seen the Work section? I'm not in it. Rude.",
    "Psst. The CV button is up top.",
    "I was made with plain JavaScript. No engine. Respect.",
  ];
  let x = 40, dir = 1, speed = 0, target = 200, pause = 0, lineIdx = 0, bubbleTimer;

  function say(text) {
    bubble.textContent = text;
    bubble.classList.add("show");
    clearTimeout(bubbleTimer);
    bubbleTimer = setTimeout(() => bubble.classList.remove("show"), 2800);
  }

  critter.addEventListener("click", () => {
    critter.classList.remove("hop");
    void critter.offsetWidth; // restart the hop animation
    critter.classList.add("hop");
    say(lines[lineIdx++ % lines.length]);
  });

  let mouseX = -9999, mouseY = -9999;
  document.addEventListener("pointermove", (e) => { mouseX = e.clientX; mouseY = e.clientY; });

  function place() {
    critter.style.transform = `translateX(${x}px) scaleX(${dir})`;
    bubble.style.left = Math.max(0, Math.min(x - 40, track.clientWidth - 230)) + "px";
  }

  if (calm) { place(); return; }

  function tick() {
    const w = track.clientWidth - 60;
    const r = critter.getBoundingClientRect();
    const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
    const near = Math.hypot(mouseX - cx, mouseY - cy) < 110;

    if (near) {                       // flee
      dir = mouseX < cx ? 1 : -1;
      speed = 4.5;
      critter.classList.add("scared");
    } else {
      critter.classList.remove("scared");
      if (pause > 0) { pause--; speed = 0; }
      else {
        if (Math.abs(target - x) < 4) { target = Math.random() * w; pause = 60 + Math.random() * 160; }
        dir = target > x ? 1 : -1;
        speed = 1.1;
      }
    }
    x = Math.max(0, Math.min(w, x + dir * speed));
    if (x <= 0 || x >= w) target = Math.random() * w;
    critter.classList.toggle("walking", speed > 0);
    place();
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
})();

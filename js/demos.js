// ============================================================
//  LIVE DEMOS
//  Each demo is a function that receives an empty container element and fills it.
//  Attach one to a project in data.js with:  demo: "economy"
// ============================================================

window.DEMOS = {};

// ------------------------------------------------------------
// Economy optimiser (concept)
// A tiny idle-game economy: every tick you earn 1 + (upgrades) gold.
// Each upgrade costs more than the last. You're scored on gold held at the end.
// Default strategy: buy every upgrade as soon as you can afford it.
// Optimiser: tries every "stop after k upgrades" strategy and keeps the best one.
// ------------------------------------------------------------
DEMOS.economy = function (root) {
  root.insertAdjacentHTML(
    "beforeend",
    `<label>Game length (ticks)<input type="range" min="60" max="200" step="10" value="120" data-k="T"><output></output></label>
     <label>Upgrade price growth<input type="range" min="1.15" max="1.5" step="0.05" value="1.2" data-k="g"><output></output></label>
     <svg viewBox="0 0 320 150" role="img" aria-label="Gold over time for both strategies"></svg>
     <div class="legend"><span><i style="background:var(--faint)"></i>Buy whenever affordable</span><span><i style="background:var(--accent)"></i>Optimised</span></div>
     <p class="demo-result" aria-live="polite"></p>`
  );
  const svg = root.querySelector("svg");
  const out = root.querySelector(".demo-result");
  const inputs = root.querySelectorAll("input");

  function sim(T, g, cap) {
    let gold = 0, lvl = 0, cost = 10, buys = 0, lastBuy = 0;
    const hist = [];
    for (let t = 0; t < T; t++) {
      gold += 1 + lvl;
      while (gold >= cost && buys < cap) {
        gold -= cost; lvl++; buys++; cost *= g; lastBuy = t;
      }
      hist.push(gold);
    }
    return { gold, buys, lastBuy, hist };
  }

  function path(hist, max) {
    const n = hist.length - 1;
    return hist
      .map((v, i) => `${i ? "L" : "M"}${((i / n) * 316 + 2).toFixed(1)},${(146 - (v / max) * 140).toFixed(1)}`)
      .join("");
  }

  function update() {
    const T = +inputs[0].value, g = +inputs[1].value;
    inputs[0].nextElementSibling.textContent = T;
    inputs[1].nextElementSibling.textContent = "×" + g.toFixed(2);

    const greedy = sim(T, g, Infinity);
    let best = greedy;
    for (let k = 0; k <= greedy.buys; k++) {
      const r = sim(T, g, k);
      if (r.gold > best.gold) best = r;
    }
    const max = Math.max(...best.hist, ...greedy.hist, 1);
    svg.innerHTML = `
      <line x1="2" y1="146" x2="318" y2="146" stroke="var(--line-strong)" stroke-width="1"/>
      <path d="${path(greedy.hist, max)}" fill="none" stroke="var(--faint)" stroke-width="2"/>
      <path d="${path(best.hist, max)}" fill="none" stroke="var(--accent)" stroke-width="2.5"/>`;

    const ratio = best.gold / Math.max(greedy.gold, 1);
    out.innerHTML =
      best === greedy
        ? "Here the default strategy is already the best one."
        : `Stop after <b>${best.buys} upgrades</b> (tick ${best.lastBuy + 1}) and end with <b>${ratio >= 10 ? Math.round(ratio) : ratio.toFixed(1)}× more gold</b>: ${Math.round(best.gold).toLocaleString("en")} vs ${Math.round(greedy.gold).toLocaleString("en")}. Late upgrades don't pay for themselves before the game ends.`;
  }

  inputs.forEach((i) => i.addEventListener("input", update));
  update();
};

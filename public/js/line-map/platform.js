// The platform: panels of one grid in a wide main track and a narrower side track, packed so that no
// hole is left under a short one. The panels stay where their screen put them in the page, so reading
// order, focus and redraws are untouched; only their lane and their height in rows are set from here.
const STEP = 8;
const WIDE = 1100;

// Given [{ settings, height }], the lane of each: the first is always in the main track, long ones
// follow it, and the side track takes what keeps the two lanes level.
export function lanesFor(panels) {
  let main = 0;
  let side = 0;
  return panels.map((p, i) => {
    const toMain = i === 0 || main + p.height * (p.settings > 3 ? 0.5 : 1) <= side + p.height;
    if (toMain) main += p.height;
    else side += p.height;
    return toMain ? "main" : "side";
  });
}

const cards = (grid) => [...grid.children].filter((el) => !el.hidden && el.offsetParent !== null);
// A panel that needs width stays in the main track; a grid of only those keeps its own columns.
const broad = (el) => Boolean(el.querySelector("table, canvas, .tbl, .grid2"));

export function watchPlatform(root) {
  const seen = new Set();
  let queued = false;
  const ask = () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => { queued = false; lay(); });
  };
  const size = globalThis.ResizeObserver ? new ResizeObserver(ask) : null;
  const watch = (el) => { if (!seen.has(el)) { seen.add(el); size?.observe(el); } };

  function lay() {
    for (const grid of root.querySelectorAll(".page > .grid2")) {
      const list = cards(grid);
      const on = grid.clientWidth >= 900 && globalThis.innerWidth >= WIDE && list.length > 1 && !list.some(broad);
      if (grid.classList.contains("lm-two") !== on) grid.classList.toggle("lm-two", on);
      watch(grid);
      list.forEach(watch);
      if (!on) {
        for (const el of list) el.classList.remove("lm-main", "lm-side");
        continue;
      }
      // Lanes are chosen once for a set of panels, so one that grows when opened does not jump across.
      if (grid.lmCount !== list.length) {
        grid.lmCount = list.length;
        grid.lmLanes = lanesFor(list.map((el) => ({ settings: el.querySelectorAll(".setting").length, height: el.offsetHeight })));
      }
      const gap = 16;
      list.forEach((el, i) => {
        const lane = grid.lmLanes[i];
        if (!el.classList.contains(`lm-${lane}`)) {
          el.classList.remove("lm-main", "lm-side");
          el.classList.add(`lm-${lane}`);
        }
        const span = String(Math.ceil((el.offsetHeight + gap) / STEP));
        if (el.style.getPropertyValue("--lm-span") !== span) el.style.setProperty("--lm-span", span);
      });
    }
    for (const el of seen) if (!el.isConnected) { size?.unobserve(el); seen.delete(el); }
  }
  const changes = new MutationObserver(ask);
  changes.observe(root, { childList: true, subtree: true });
  window.addEventListener("resize", ask);
  ask();
  return () => { changes.disconnect(); size?.disconnect(); window.removeEventListener("resize", ask); };
}

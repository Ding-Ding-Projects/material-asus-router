// The train: a small car at the current station of the rail. The rail is drawn again when the
// person moves, so the car is slid from where it was to where it is.
import { motionOf, movesNow } from "./tile.js";

let last = null;

export function slideTrain(root) {
  const now = root?.querySelector(".mar-tab.on, .navi.on");
  if (!now || !now.offsetParent) return;
  const box = now.closest(".navgroup, .mar-gtabs") ?? root;
  const y = now.getBoundingClientRect().top - box.getBoundingClientRect().top;
  const key = box.getAttribute("aria-label") ?? "";
  const before = last;
  last = { key, y, id: now.dataset.id };
  if (!before || before.key !== key || before.id === last.id || Math.abs(before.y - y) < 2 || !movesNow()) return;
  const { duration, easing } = motionOf("tab-change", 420, "cubic-bezier(.45,.05,.2,1)");
  if (!duration) return;
  // The car leans into the move and settles at the platform.
  try {
    now.animate([{ transform: `translateY(${before.y - y}px)` }, { transform: "none" }], { duration, easing, pseudoElement: "::after" });
  } catch {
    /* A browser without animated pseudo-elements shows the car at the station. */
  }
}

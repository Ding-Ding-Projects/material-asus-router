// Redraws a part of the page without making it flicker.
//
// Screens that refresh themselves used to empty a box and fill it again every
// few seconds. That replays every entry animation, restarts transitions and
// throws away focus, typed text, scroll position and open sections.
//
// patch(box, ...children) gives the box the same content, changing only what
// differs:
//   - plain display elements stay where they are; their text and attributes
//     are updated in place, so nothing flashes and meters glide;
//   - elements that do something (a listener, a form field, a canvas) are
//     swapped for the new ones, so they always act on the newest data. What the
//     person typed, the focus and scroll positions move across, and the swap
//     does not replay the entry animation;
//   - rows that are genuinely new still animate in.
//
// A listener must only reach other elements that also do something. A plain
// element it needs (an error line, a read-out) can be marked data-fresh so it
// is swapped together with the listener.
//
// A button whose listener depends on nothing but one fixed name (a sort column,
// a tab, a device address) can say so with data-stable="that name": it then
// stays too, with its first listener, and only its look is updated.
//
// Elements another feature added to a box (marked data-keep) are left alone.

const FIELDS = new Set(["input", "select", "textarea", "canvas", "video", "iframe"]);
const HANDLERS = ["onclick", "onchange", "oninput", "onkeydown", "onpointerdown"];
// Set from outside the screen that draws, so a redraw must not take them away.
const KEPT_ATTRIBUTES = new Set(["data-lock-key", "data-vx-hidden", "inert", "aria-disabled"]);
const KEPT_CLASSES = ["el-locked", "flash"];

// Every listener added after this file loads marks its element.
const proto = globalThis.Element?.prototype;
if (proto && typeof proto.addEventListener === "function" && !proto.addEventListener.marksListeners) {
  const original = proto.addEventListener;
  proto.addEventListener = function (...args) {
    this.marBound = true;
    return original.apply(this, args);
  };
  proto.addEventListener.marksListeners = true;
}

const isElement = (node) => typeof node?.tagName === "string";
const tagOf = (node) => node.tagName.toLowerCase();
const attributeNames = (el) => el.getAttributeNames();
const has = (el, name) => el.getAttribute(name) !== null;

// True when an element does something itself, so it has to be the newly drawn one.
export function acts(el) {
  return Boolean(el.marBound) || FIELDS.has(tagOf(el)) || has(el, "data-fresh") || HANDLERS.some((name) => typeof el[name] === "function");
}

const stable = (a, b) => b.getAttribute("data-stable") !== null && a.getAttribute("data-stable") === b.getAttribute("data-stable");

const anyActs = (el) => isElement(el) && (acts(el) || [...el.childNodes].some(anyActs));

const compatible = (a, b) =>
  isElement(a)
    ? isElement(b) && tagOf(a) === tagOf(b) && a.getAttribute("data-key") === b.getAttribute("data-key")
    : !isElement(b);

// Whether a details element should be open: the person's choice wins until the screen asks for something new.
function openState(from, to) {
  const asked = has(to, "open");
  return asked === Boolean(from.marAsked ?? false) ? has(from, "open") : asked;
}

function setOpen(el, open, asked) {
  if (open) el.setAttribute("open", "");
  else el.removeAttribute("open");
  el.marAsked = asked;
}

function syncStyle(from, to) {
  if (!has(to, "style") || !from.style || !to.style) return;
  // Property by property: the content security policy does not allow writing the style attribute.
  const wanted = Array.from(to.style);
  for (const name of Array.from(from.style)) if (!wanted.includes(name)) from.style.removeProperty(name);
  for (const name of wanted) {
    const value = to.style.getPropertyValue(name);
    if (from.style.getPropertyValue(name) !== value) from.style.setProperty(name, value, to.style.getPropertyPriority(name));
  }
}

function syncElement(from, to) {
  const details = tagOf(from) === "details";
  const open = details ? openState(from, to) : false;
  const asked = details ? has(to, "open") : false;
  const keptClasses = KEPT_CLASSES.filter((name) => from.classList?.contains(name));
  for (const name of attributeNames(from)) {
    if (name === "style" || name === "class" || KEPT_ATTRIBUTES.has(name) || has(to, name)) continue;
    from.removeAttribute(name);
  }
  for (const name of attributeNames(to)) {
    if (name === "style" || name === "class") continue;
    const value = to.getAttribute(name);
    if (from.getAttribute(name) !== value) from.setAttribute(name, value);
  }
  const wanted = [...new Set([...(to.getAttribute("class") ?? "").split(/\s+/).filter(Boolean), ...keptClasses])].join(" ");
  if ((from.getAttribute("class") ?? "") !== wanted) {
    if (wanted) from.setAttribute("class", wanted);
    else from.removeAttribute("class");
  }
  syncStyle(from, to);
  if (details) setOpen(from, open, asked);
  if (from.hidden !== undefined && typeof to.hidden === "boolean" && from.hidden !== to.hidden) from.hidden = to.hidden;
  if (typeof to.disabled === "boolean" && from.disabled !== to.disabled) from.disabled = to.disabled;
}

// Moves what the person did on the old elements (typing, focus, scrolling, opening) onto the new ones.
function carry(from, to, later) {
  if (!isElement(from) || !isElement(to) || tagOf(from) !== tagOf(to)) return;
  const tag = tagOf(from);
  const focused = globalThis.document?.activeElement === from;
  if (tag === "input" || tag === "textarea" || tag === "select") {
    const toggle = from.type === "checkbox" || from.type === "radio";
    // Typed but not yet saved, and the screen is not asking for a new value: keep the typing.
    if (!toggle && from.type !== "file" && from.marValue !== undefined && from.value !== from.marValue && to.marValue === from.marValue) to.value = from.value;
    if (focused && !toggle && typeof from.selectionStart === "number") {
      const [start, end] = [from.selectionStart, from.selectionEnd];
      later.push(() => to.setSelectionRange?.(start, end));
    }
  }
  if (tag === "details") setOpen(to, openState(from, to), has(to, "open"));
  if (focused) later.unshift(() => to.focus?.({ preventScroll: true }));
  if (from.scrollTop || from.scrollLeft) {
    const [top, left] = [from.scrollTop, from.scrollLeft];
    later.push(() => Object.assign(to, { scrollTop: top, scrollLeft: left }));
  }
  const olds = [...from.childNodes];
  const news = [...to.childNodes];
  for (let i = 0; i < Math.min(olds.length, news.length); i += 1) carry(olds[i], news[i], later);
}

// Jumps entry animations and transitions to their end. Endless ones (spinners, pulses) keep running.
export function settle(node) {
  for (const animation of node.getAnimations?.({ subtree: true }) ?? []) {
    if (animation.effect?.getComputedTiming?.().iterations === Infinity) continue;
    try {
      animation.finish();
    } catch {
      /* An animation that cannot finish is left to run. */
    }
  }
}

function morphChildren(box, next, swapped, later) {
  const kept = (node) => isElement(node) && has(node, "data-keep");
  let at = 0;
  const current = () => {
    while (box.childNodes[at] && kept(box.childNodes[at])) at += 1;
    return box.childNodes[at] ?? null;
  };
  for (const node of next) {
    const old = current();
    if (old === node) {
      at += 1;
      continue;
    }
    if (!old) {
      box.append(node);
    } else if (!compatible(old, node) || (isElement(node) && (acts(node) || acts(old)) && !stable(old, node))) {
      carry(old, node, later);
      old.replaceWith(node);
      swapped.push(node);
    } else if (!isElement(node)) {
      if (old.textContent !== node.textContent) old.data = node.textContent;
    } else if (anyActs(node) || anyActs(old) || !old.isEqualNode?.(node)) {
      syncElement(old, node);
      morphChildren(old, [...node.childNodes], swapped, later);
    }
    at += 1;
  }
  for (let extra = current(); extra; extra = current()) extra.remove();
}

const flatten = (kids) =>
  kids
    .flat(Infinity)
    .filter((kid) => kid !== null && kid !== undefined && kid !== false)
    .map((kid) => (typeof kid === "object" ? kid : globalThis.document.createTextNode(String(kid))));

// Gives `box` these children, changing only what differs. Returns the box.
export function patch(box, ...kids) {
  const swapped = [];
  const later = [];
  morphChildren(box, flatten(kids), swapped, later);
  for (const task of later) task();
  for (const node of swapped) settle(node);
  return box;
}

// Puts elements a screen keeps between readings into the wanted order, moving only the ones out of
// place: moving an element restarts its animations, so the ones already right are not touched.
export function arrange(box, nodes) {
  nodes.forEach((node, i) => {
    if (box.children[i] !== node) box.insertBefore(node, box.children[i] ?? null);
  });
}

// A fingerprint of a reading, without the clock fields that change on every read.
// A screen that gets the same fingerprint again has nothing to redraw.
export function fingerprint(value, ignore = ["at", "now", "readAt"]) {
  return JSON.stringify(value, (key, item) => (ignore.includes(key) ? undefined : item));
}

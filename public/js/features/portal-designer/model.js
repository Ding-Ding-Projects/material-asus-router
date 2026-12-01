// The portal creator's plain data, shared by the editor, the server and the
// tests: what blocks there are, what a design may hold, tree edits, templates,
// and one description of a page that the editor draws and the server writes out
// as HTML. Nothing here trusts its input: cleanDesign() is the only way in.

export const PAGES = [
  ["welcome", { en: "Welcome", yue: "歡迎" }],
  ["terms", { en: "Terms", yue: "條款" }],
  ["online", { en: "You are online", yue: "已經上網" }],
  ["problem", { en: "Problem", yue: "有問題" }],
];
export const PAGE_IDS = PAGES.map(([id]) => id);
export const DEVICES = { phone: 390, tablet: 768, desktop: 1180 };
export const MAX_BLOCKS = 120;
export const MAX_IMAGE = 260000;
export const MAX_DESIGN = 900000;

const L = (en, yue) => ({ en, yue });
// type: [icon, name, default content, default style]
export const BLOCKS = {
  section: { icon: "crop_square", name: L("Section", "區塊"), holds: true, content: {}, style: { pad: 24, gap: 14, radius: 20, bg: "#ffffff", width: 100 } },
  columns: { icon: "view_column", name: L("Columns", "分欄"), holds: true, content: {}, style: { gap: 16, pad: 0, width: 100 } },
  heading: { icon: "title", name: L("Heading", "標題"), content: { text: "Welcome" }, style: { size: 36, weight: 800, align: "center" } },
  text: { icon: "notes", name: L("Text", "文字"), content: { text: "Enjoy the Wi-Fi." }, style: { size: 17, weight: 400, align: "center" } },
  button: { icon: "smart_button", name: L("Button", "按鈕"), content: { text: "Get online", go: "online", url: "" }, style: { size: 18, weight: 700, color: "#ffffff", bg: "#0b7285", radius: 14, pad: 16, width: 100, align: "center" } },
  image: { icon: "image", name: L("Image", "圖片"), content: { src: "", alt: "" }, style: { width: 100, radius: 16, align: "center" } },
  icon: { icon: "star", name: L("Icon", "圖示"), content: { text: "☕" }, style: { size: 64, align: "center" } },
  wifi: { icon: "wifi", name: L("Wi-Fi name", "Wi-Fi 名"), content: { text: "You are on {wifi}" }, style: { size: 16, weight: 600, align: "center" } },
  list: { icon: "format_list_bulleted", name: L("List", "清單"), content: { text: "Free for guests\nBe kind to the neighbours" }, style: { size: 16, weight: 400, align: "left" } },
  tick: { icon: "check_box", name: L("Terms tick", "條款剔格"), content: { text: "I agree to the house rules" }, style: { size: 16, weight: 500, align: "left" } },
  divider: { icon: "horizontal_rule", name: L("Divider", "分隔線"), content: {}, style: { color: "#c9d3d6", pad: 8, width: 100 } },
  spacer: { icon: "height", name: L("Spacer", "空位"), content: {}, style: { size: 32 } },
};
const STYLE = { size: [8, 200], weight: [300, 900], pad: [0, 120], gap: [0, 80], radius: [0, 80], width: [10, 100], shadow: [0, 40], mt: [-40, 120] };
const COLOURS = ["color", "bg", "bg2"];
const HEX = /^#[0-9a-f]{6}$/i;
const ID = /^[a-z][a-z0-9]{3,11}$/;
const IMG = /^data:image\/(png|jpeg|webp|gif);base64,[A-Za-z0-9+/]+={0,2}$/;

let counter = 0;
export const newId = () => `b${(Date.now() % 60466176).toString(36)}${((counter += 1) % 1296).toString(36)}`.slice(0, 11).padEnd(5, "0");
export const bad = (message) => Object.assign(new Error(message), { status: 400, code: "PORTAL_DESIGN" });
const str = (v, max) => String(v ?? "").replace(/[\x00-\x08\x0b-\x1f]/g, "").slice(0, max);
export const safeUrl = (v) => (/^https?:\/\/[^\s<>"']{3,300}$/i.test(String(v ?? "")) ? String(v) : "");

export function newBlock(type, kids = 0) {
  const d = Object.hasOwn(BLOCKS, type) ? BLOCKS[type] : null;
  if (!d) throw bad("That kind of block does not exist.");
  return { id: newId(), type, content: { ...d.content }, style: { ...d.style }, ...(d.holds ? { kids: Array.from({ length: kids }, () => ({ ...newBlock("section"), style: { pad: 12, gap: 10, radius: 14, width: 100 } })) } : {}) };
}

function cleanStyle(raw) {
  const out = {};
  for (const [k, [lo, hi]] of Object.entries(STYLE)) if (raw?.[k] !== undefined && raw[k] !== "" && Number.isFinite(Number(raw[k]))) out[k] = Math.min(hi, Math.max(lo, Math.round(Number(raw[k]))));
  for (const k of COLOURS) if (HEX.test(raw?.[k] ?? "")) out[k] = raw[k].toLowerCase();
  if (["left", "center", "right"].includes(raw?.align)) out.align = raw.align;
  return out;
}
function cleanBlock(raw, seen, depth) {
  if (!raw || !Object.hasOwn(BLOCKS, String(raw.type))) throw bad("The design holds a block that does not exist.");
  if (depth > 6) throw bad("Blocks can be six levels deep.");
  let id = String(raw.id ?? "");
  if (!ID.test(id) || seen.has(id)) id = newId();
  while (seen.has(id)) id = newId();
  seen.add(id);
  if (seen.size > MAX_BLOCKS) throw bad(`A design can hold ${MAX_BLOCKS} blocks.`);
  const c = raw.content ?? {};
  const content = {};
  if ("text" in BLOCKS[raw.type].content) content.text = str(c.text, 600);
  if (raw.type === "button") Object.assign(content, { go: PAGE_IDS.includes(c.go) ? c.go : "link" === c.go ? "link" : "online", url: safeUrl(c.url) });
  if (raw.type === "image") {
    const src = String(c.src ?? "");
    if (src && (!IMG.test(src) || src.length > MAX_IMAGE)) throw bad("An image must be a PNG, JPEG, WebP or GIF of up to about 190 KB.");
    Object.assign(content, { src, alt: str(c.alt, 160) });
  }
  return { id, type: raw.type, content, style: cleanStyle(raw.style), ...(BLOCKS[raw.type].holds ? { kids: (Array.isArray(raw.kids) ? raw.kids : []).map((k) => cleanBlock(k, seen, depth + 1)) } : {}) };
}
// Returns a design that holds only what is known, or throws a sentence saying what is wrong.
export function cleanDesign(raw) {
  if (!raw || typeof raw !== "object") throw bad("That is not a portal design.");
  const seen = new Set();
  const out = { v: 1, name: str(raw.name, 60).trim() || "Guest portal", pages: {} };
  for (const id of PAGE_IDS) {
    const p = raw.pages?.[id] ?? {};
    const s = p.style ?? {};
    out.pages[id] = { style: { bg: HEX.test(s.bg ?? "") ? s.bg : "#eef4f5", bg2: HEX.test(s.bg2 ?? "") ? s.bg2 : "", color: HEX.test(s.color ?? "") ? s.color : "#12282c", max: Math.min(1180, Math.max(280, Math.round(Number(s.max)) || 480)), pad: Math.min(80, Math.max(0, Math.round(Number(s.pad ?? 20)) || 0)), font: ["sans", "serif", "round", "mono"].includes(s.font) ? s.font : "sans" }, blocks: (Array.isArray(p.blocks) ? p.blocks : []).map((b) => cleanBlock(b, seen, 0)) };
  }
  if (JSON.stringify(out).length > MAX_DESIGN) throw bad("The design is too large. Use fewer or smaller images.");
  return out;
}

// ---- tree edits (each returns a new page list, never changing the old one) -----------------

export function find(blocks, id, parent = null) {
  for (let i = 0; i < blocks.length; i += 1) {
    if (blocks[i].id === id) return { block: blocks[i], parent, list: blocks, index: i };
    const inside = blocks[i].kids && find(blocks[i].kids, id, blocks[i]);
    if (inside) return inside;
  }
  return null;
}
export const copy = (v) => JSON.parse(JSON.stringify(v));
export function remove(blocks, id) {
  const next = copy(blocks);
  const at = find(next, id);
  if (at) at.list.splice(at.index, 1);
  return next;
}
// where: { parent: id or null, index }
export function insert(blocks, block, where = {}) {
  const next = copy(blocks);
  const list = where.parent ? find(next, where.parent)?.block.kids : next;
  if (!list) return next;
  list.splice(Math.min(Math.max(where.index ?? list.length, 0), list.length), 0, copy(block));
  return next;
}
export function move(blocks, id, where) {
  const at = find(blocks, id);
  if (!at) return blocks;
  // A block never goes inside itself.
  if (where.parent && (where.parent === id || (at.block.kids && find(at.block.kids, where.parent)))) return blocks;
  let index = where.index ?? Infinity;
  if ((at.parent?.id ?? null) === (where.parent ?? null) && at.index < index) index -= 1;
  return insert(remove(blocks, id), at.block, { parent: where.parent ?? null, index });
}
export function renew(block) {
  return { ...copy(block), id: newId(), ...(block.kids ? { kids: block.kids.map(renew) } : {}) };
}
export function duplicate(blocks, id) {
  const at = find(blocks, id);
  return at ? insert(blocks, renew(at.block), { parent: at.parent?.id ?? null, index: at.index + 1 }) : blocks;
}
export const count = (blocks) => blocks.reduce((n, b) => n + 1 + (b.kids ? count(b.kids) : 0), 0);

// ---- what a block looks like ------------------------------------------------------------------

export const FONTS = { sans: "system-ui, 'Segoe UI', Roboto, sans-serif", serif: "Georgia, 'Times New Roman', serif", round: "'Trebuchet MS', 'Nunito', system-ui, sans-serif", mono: "ui-monospace, Consolas, monospace" };
const paint = (s) => (s.bg && s.bg2 ? `linear-gradient(145deg, ${s.bg}, ${s.bg2})` : s.bg || "");
export function styleOf(block) {
  const s = block.style ?? {};
  const o = {};
  const put = (k, v) => { if (v !== "" && v !== undefined) o[k] = v; };
  if (block.type === "spacer") return { height: `${s.size ?? 32}px` };
  put("width", s.width !== undefined ? `${s.width}%` : "");
  if (s.width !== undefined && s.width < 100) put("align-self", { left: "flex-start", right: "flex-end" }[s.align] ?? "center");
  put("margin-top", s.mt ? `${s.mt}px` : "");
  if (block.type === "divider") return { ...o, "border-top": `2px solid ${s.color ?? "#c9d3d6"}`, "margin-top": `${s.pad ?? 8}px`, "margin-bottom": `${s.pad ?? 8}px` };
  put("font-size", s.size !== undefined ? `${s.size}px` : "");
  put("font-weight", s.weight !== undefined ? String(s.weight) : "");
  put("color", s.color);
  put("background", paint(s));
  put("border-radius", s.radius !== undefined ? `${s.radius}px` : "");
  put("padding", s.pad !== undefined ? (block.type === "button" ? `${s.pad}px ${s.pad * 1.5}px` : `${s.pad}px`) : "");
  put("gap", s.gap !== undefined ? `${s.gap}px` : "");
  put("text-align", s.align);
  put("box-shadow", s.shadow ? `0 ${Math.round(s.shadow / 3)}px ${s.shadow}px rgba(0,0,0,.22)` : "");
  return o;
}
export const pageStyle = (page) => ({ background: paint(page.style) || "#eef4f5", color: page.style.color, "font-family": FONTS[page.style.font], padding: `${page.style.pad}px` });

// One description of a block, for the editor's DOM and for the HTML the server writes.
export function nodeOf(block, { wifi = "Guest Wi-Fi", hrefOf = (id) => `/portal/${id}` } = {}) {
  const text = (v) => String(v ?? "").replaceAll("{wifi}", wifi);
  const c = block.content ?? {};
  const kids = () => (block.kids ?? []).map((k) => nodeOf(k, { wifi, hrefOf }));
  const base = { block, cls: `pb pb-${block.type}` };
  switch (block.type) {
    case "section":
    case "columns": return { ...base, tag: "div", kids: kids() };
    case "heading": return { ...base, tag: "h1", text: text(c.text) };
    case "icon": return { ...base, tag: "div", text: c.text, attrs: { "aria-hidden": "true" } };
    case "button": return c.go === "link" ? { ...base, tag: "a", text: text(c.text), attrs: { href: safeUrl(c.url) || "#", rel: "noopener noreferrer" } } : { ...base, tag: "button", text: text(c.text), attrs: { type: "submit", formaction: hrefOf(c.go) } };
    case "image": return c.src ? { ...base, tag: "img", attrs: { src: c.src, alt: c.alt ?? "" } } : { ...base, tag: "div", cls: `${base.cls} pb-noimage`, text: "" };
    case "list": return { ...base, tag: "ul", kids: text(c.text).split("\n").filter((l) => l.trim()).map((l) => ({ tag: "li", text: l })) };
    case "tick": return { ...base, tag: "label", kids: [{ tag: "input", attrs: { type: "checkbox", required: "" } }, { tag: "span", text: text(c.text) }] };
    case "divider":
    case "spacer": return { ...base, tag: "div", attrs: { "aria-hidden": "true" } };
    default: return { ...base, tag: "p", text: text(c.text) };
  }
}

// ---- the page as HTML ----------------------------------------------------------------------------

const esc = (v) => String(v).replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[ch]);
const VOID = new Set(["img", "input"]);
export const BASE_CSS = "*{box-sizing:border-box}html,body{margin:0;min-height:100%}body{display:grid;place-items:center;min-height:100vh}form{display:flex;flex-direction:column;gap:16px;width:100%}.pb{margin:0;line-height:1.35;overflow-wrap:anywhere;max-width:100%}.pb-section{display:flex;flex-direction:column}.pb-columns{display:flex;flex-wrap:wrap}.pb-columns>.pb{flex:1 1 200px;width:auto!important}.pb-button{display:block;border:0;cursor:pointer;font-family:inherit;text-decoration:none;min-height:48px}.pb-image{display:block;height:auto}.pb-list{padding-left:1.3em!important}.pb-tick{display:flex;gap:12px;align-items:center;min-height:48px;cursor:pointer}.pb-tick input{width:24px;height:24px;flex:none}.pb-button:focus-visible,.pb-tick input:focus-visible{outline:3px solid currentColor;outline-offset:3px}";
const cssOf = (o) => Object.entries(o).map(([k, v]) => `${k}:${v}`).join(";");
function html(node, css) {
  if (node.block) css.push(`#${node.block.id}{${cssOf(styleOf(node.block))}}`);
  const attrs = Object.entries(node.attrs ?? {}).map(([k, v]) => (v === "" && k !== "alt" ? ` ${k}` : ` ${k}="${esc(v)}"`)).join("");
  const open = `<${node.tag}${node.block ? ` id="${node.block.id}"` : ""}${node.cls ? ` class="${esc(node.cls)}"` : ""}${attrs}>`;
  return VOID.has(node.tag) ? open : `${open}${node.kids ? node.kids.map((k) => html(k, css)).join("") : esc(node.text ?? "").replace(/\n/g, "<br>")}</${node.tag}>`;
}
export function renderPage(design, id, { wifi, nonce = "", hrefOf } = {}) {
  const page = design.pages[id] ?? design.pages.welcome;
  const css = [BASE_CSS, `body{${cssOf(pageStyle(page))}}form{max-width:${page.style.max}px}`];
  const body = page.blocks.map((b) => html(nodeOf(b, { wifi, hrefOf }), css)).join("\n");
  return `<!doctype html>\n<html lang="en">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width,initial-scale=1">\n<title>${esc(design.name)}</title>\n<style${nonce ? ` nonce="${esc(nonce)}"` : ""}>${css.join("")}</style>\n</head>\n<body>\n<form method="get">\n${body}\n</form>\n</body>\n</html>\n`;
}

// ---- templates ---------------------------------------------------------------------------------------

const B = (type, content = {}, style = {}, kids) => ({ ...newBlock(type), content: { ...BLOCKS[type].content, ...content }, style: { ...BLOCKS[type].style, ...style }, ...(kids ? { kids } : {}) });
const look = {
  cafe: { name: L("Cafe", "咖啡店"), bg: "#f3e3d0", bg2: "#c98f5e", ink: "#3b2314", card: "#fff8ef", btn: "#7a3e12", icon: "☕", font: "serif", hi: "Coffee is on. So is the Wi-Fi.", sub: "Stay a while. The password is your smile." },
  home: { name: L("Home", "屋企"), bg: "#e3f4f1", bg2: "#8cc7c9", ink: "#12343a", card: "#ffffff", btn: "#0b7285", icon: "🏠", font: "round", hi: "Make yourself at home", sub: "Please do not wake the brother." },
  event: { name: L("Event", "活動"), bg: "#2b1055", bg2: "#d53369", ink: "#ffffff", card: "#3d1a6e", btn: "#ff5c8a", icon: "🎉", font: "sans", hi: "Glad you made it", sub: "Get online and share the fun." },
  night: { name: L("Night", "夜晚"), bg: "#0d1526", bg2: "#1f3557", ink: "#e7eefc", card: "#16233d", btn: "#4c7dff", icon: "🌙", font: "sans", hi: "Quiet hours", sub: "Wi-Fi yes, noise no." },
  plain: { name: L("Plain", "簡單"), bg: "#ffffff", bg2: "", ink: "#1a1a1a", card: "#f3f5f6", btn: "#1a1a1a", icon: "📶", font: "sans", hi: "Guest Wi-Fi", sub: "Tap the button to get online." },
};
export const TEMPLATES = Object.entries(look).map(([id, l]) => ({ id, name: l.name }));
export function template(id) {
  const l = look[id] ?? look.plain;
  const style = { bg: l.bg, bg2: l.bg2, color: l.ink, max: 460, pad: 20, font: l.font };
  const card = (...kids) => [B("section", {}, { bg: l.card, pad: 28, radius: 26, shadow: 24 }, kids)];
  const go = (text, to) => B("button", { text, go: to }, { bg: l.btn });
  return cleanDesign({ name: l.name.en, pages: {
    welcome: { style, blocks: card(B("icon", { text: l.icon }), B("heading", { text: l.hi }), B("text", { text: l.sub }), B("wifi"), B("tick"), go("Get online", "online")) },
    terms: { style, blocks: card(B("heading", { text: "House rules" }, { size: 30 }), B("list", { text: "Be kind to the neighbours\nNothing illegal\nThe Wi-Fi may stop at any time" }), go("Back", "welcome")) },
    online: { style, blocks: card(B("icon", { text: "✅" }), B("heading", { text: "You are online" }), B("text", { text: "Enjoy {wifi}.".replace("{wifi}", "{wifi}") })) },
    problem: { style, blocks: card(B("icon", { text: "🛠️" }), B("heading", { text: "Something went wrong" }, { size: 30 }), B("text", { text: "Please ask your host." }), go("Try again", "welcome")) },
  } });
}

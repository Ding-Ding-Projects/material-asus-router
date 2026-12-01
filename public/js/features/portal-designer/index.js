// The portal creator: a page builder for the guest welcome page, worked the way
// web designers work. Blocks on the left, a device on a canvas in the middle,
// what is selected on the right; drag, resize, layers, pages, templates, undo,
// versions, preview and publish. What a page may hold is in model.js, which the
// server checks again before anything is kept or shown to a guest.
import { BLOCKS, DEVICES, MAX_BLOCKS, PAGES, TEMPLATES, cleanDesign, copy, count, duplicate, find, insert, move, newBlock, nodeOf, pageStyle, remove, renew, styleOf, template } from "./model.js";

const ID = "portal-designer";
const API = `/api/x/${ID}`;
const label = { en: "Portal creator", yue: "歡迎頁設計" };
const lede = { en: "Design the guest welcome page by hand: drag blocks, change how they look, see it on a phone, then publish it.", yue: "親手設計訪客歡迎頁：拖放區塊、改樣式、睇手機效果，然後發佈。" };
const HISTORY = 100;

// Draws one node of model.js as an element. Styles go through the style object, never as markup.
function draw(h, node, onBlock) {
  const el = h(node.tag === "button" || node.tag === "a" ? "span" : node.tag, { class: node.cls ?? "", ...(node.tag === "img" ? { src: node.attrs.src, alt: node.attrs.alt, draggable: "false" } : {}), ...(node.tag === "input" ? { type: "checkbox", tabindex: "-1", disabled: true } : {}) });
  if (node.block) {
    for (const [k, v] of Object.entries(styleOf(node.block))) el.style.setProperty(k, v);
    onBlock(el, node.block);
  }
  if (node.kids) el.append(...node.kids.map((k) => draw(h, k, onBlock)));
  else if (node.text) String(node.text).split("\n").forEach((line, i) => { if (i) el.append(h("br", {})); el.append(line); });
  return el;
}

// Shrinks a picture in the browser so it fits the design, and forgets everything else about the file.
async function pictureOf(file) {
  const bmp = await createImageBitmap(file);
  for (const [max, q] of [[900, 0.85], [700, 0.75], [520, 0.65], [380, 0.6]]) {
    const k = Math.min(1, max / Math.max(bmp.width, bmp.height));
    const c = Object.assign(document.createElement("canvas"), { width: Math.max(1, Math.round(bmp.width * k)), height: Math.max(1, Math.round(bmp.height * k)) });
    c.getContext("2d").drawImage(bmp, 0, 0, c.width, c.height);
    for (const url of [c.toDataURL("image/webp", q), c.toDataURL("image/jpeg", q)]) if (url.length < 200000 && /^data:image\/(webp|jpeg)/.test(url)) return url;
  }
  throw new Error("too big");
}

async function render(ctx) {
  const { api, h, icon, t, tt, toast, clear, openDialog, bus } = ctx;
  const owner = ctx.state.me?.role === "owner";
  let state = await api.get(`${API}/state`);
  const ed = { design: copy(state.design), page: "welcome", sel: null, hover: null, device: "phone", zoom: "fit", tab: "add", side: "content", undo: [], redo: [], dirty: false, preview: false, clip: null, sheet: "" };
  const blocks = () => ed.design.pages[ed.page].blocks;
  const total = () => Object.values(ed.design.pages).reduce((n, p) => n + count(p.blocks), 0);
  const selected = () => (ed.sel ? find(blocks(), ed.sel) : null);

  // ---- changing things ------------------------------------------------------------------
  let lastKey = "";
  function change(fn, key = "") {
    // Dragging a slider is one step back, not fifty.
    if (!key || key !== lastKey) { ed.undo.push(JSON.stringify(ed.design)); ed.undo.length > HISTORY && ed.undo.shift(); }
    lastKey = key;
    ed.redo = [];
    fn();
    ed.dirty = true;
    paint();
  }
  const setBlocks = (next, sel = ed.sel) => { ed.design.pages[ed.page].blocks = next; ed.sel = sel; };
  function step(from, to) {
    if (!from.length) return;
    to.push(JSON.stringify(ed.design));
    ed.design = JSON.parse(from.pop());
    lastKey = "";
    if (ed.sel && !selected()) ed.sel = null;
    ed.dirty = true;
    paint();
  }
  const undo = () => step(ed.undo, ed.redo);
  const redo = () => step(ed.redo, ed.undo);
  const add = (type, where = null, kids = 0) => {
    if (total() + 1 + kids > MAX_BLOCKS) return toast(t("This design is full.", "呢個設計已經滿。"), "bad");
    const b = newBlock(type, kids);
    const at = where ?? placeAfterSelection();
    change(() => setBlocks(insert(blocks(), b, at), b.id));
  };
  function placeAfterSelection() {
    const s = selected();
    if (!s) return { parent: null, index: Infinity };
    if (s.block.kids && s.block.type === "section") return { parent: s.block.id, index: Infinity };
    return { parent: s.parent?.id ?? null, index: s.index + 1 };
  }
  const del = () => ed.sel && change(() => setBlocks(remove(blocks(), ed.sel), selected()?.parent?.id ?? null));
  const dup = () => ed.sel && change(() => setBlocks(duplicate(blocks(), ed.sel)));
  const nudge = (by) => {
    const s = selected();
    if (!s) return;
    const index = by < 0 ? s.index - 1 : s.index + 2;
    if (index < 0 || index > s.list.length) return;
    change(() => setBlocks(move(blocks(), ed.sel, { parent: s.parent?.id ?? null, index })));
  };
  const select = (id) => { ed.sel = id; lastKey = ""; paint(); };
  // `fresh` looks the block up again, because an undo replaces the whole design.
  const edit = (part, key, value) => change(() => { const s = selected(); if (!s) return; if (value === "" || value === null) delete s.block[part][key]; else s.block[part][key] = value; }, `${ed.sel}.${part}.${key}`);

  // ---- saving -------------------------------------------------------------------------------
  async function call(path, body, done) {
    try {
      state = await api.post(`${API}/${path}`, body);
      if (done) toast(done);
      return true;
    } catch (error) {
      toast(error.message, "bad");
      return false;
    }
  }
  const save = async () => { if (await call("save", { design: ed.design }, t("Saved.", "已儲存。"))) { ed.dirty = false; paint(); return true; } return false; };
  async function publish() {
    if (ed.dirty && !(await save())) return;
    const wifi = ctx.state.catalog?.entries?.find((e) => e.id === "wl0.1.ssid")?.value || ctx.state.catalog?.entries?.find((e) => e.id === "wl0.ssid")?.value || "";
    if (await call("publish", { wifi }, t("Published.", "已發佈。"))) { paint(); published(); }
  }
  const url = () => `${location.origin}/portal`;
  function published() {
    openDialog((close) => [
      h("h2", { class: "h2" }, icon("rocket_launch", "sm"), " ", t("The page is live", "歡迎頁已經上線")),
      h("p", {}, t("Anybody on the home network can open it here:", "屋企網絡入面任何人都可以喺呢度打開：")),
      h("p", {}, h("a", { class: "mono", href: url(), target: "_blank", rel: "noopener" }, url())),
      h("div", { class: "note" }, icon("info"), h("div", {}, t("The router does not send guests here by itself yet. Share the link, or export the page for a router or server that takes its own portal page.", "路由器暫時唔會自己帶訪客嚟呢度。分享條連結，或者匯出畀接受自訂歡迎頁嘅路由器或者伺服器。"))),
      h("div", { class: "actions" }, h("button", { class: "btn o", onClick: async () => { await call("unpublish", {}, t("The page is off.", "歡迎頁已經關咗。")); close(true); paint(); } }, t("Take it down", "落架")), h("button", { class: "btn o", onClick: () => navigator.clipboard?.writeText(url()).then(() => toast(t("Copied.", "已複製。")), () => {}) }, icon("content_copy", "sm"), t("Copy link", "複製連結")), h("button", { class: "btn f", onClick: () => close(true) }, t("Done", "完成"))),
    ], { label: t("Published", "已發佈") });
  }
  const file = (name, type, text) => { const a = h("a", { href: URL.createObjectURL(new Blob([text], { type })), download: name }); a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); };
  async function more() {
    const pick = h("input", { type: "file", accept: "application/json,.json", hidden: true, onChange: async (e) => {
      try {
        const next = cleanDesign(JSON.parse(await e.target.files[0].text()));
        change(() => { ed.design = next; ed.sel = null; });
        toast(t("Design imported. Save it to keep it.", "已匯入，記得儲存。"));
      } catch (error) { toast(error.message, "bad"); }
    } });
    const dlg = openDialog((close) => [
      h("h2", { class: "h2" }, t("Files and versions", "檔案同版本")),
      h("div", { class: "actions pd-files" },
        h("button", { class: "btn o", onClick: async () => { try { const out = await api.post(`${API}/export`, { design: ed.design, page: ed.page }); file(`${ed.page}.html`, "text/html", out.html); } catch (error) { toast(error.message, "bad"); } } }, icon("html", "sm"), t("Export this page as HTML", "匯出呢頁做 HTML")),
        h("button", { class: "btn o", onClick: () => file("portal-design.json", "application/json", JSON.stringify(ed.design, null, 2)) }, icon("download", "sm"), t("Export the design", "匯出設計")),
        h("button", { class: "btn o", onClick: () => pick.click() }, icon("upload", "sm"), t("Import a design", "匯入設計")), pick),
      h("h3", { class: "h3" }, t("Saved versions", "已存版本")),
      h("div", { class: "pd-versions" }, state.versions.length ? state.versions.map((v) => h("div", { class: "row" }, h("span", { class: "grow mono" }, new Date(v.at).toLocaleString([], { hour12: false })), h("button", { class: "btn o sm", onClick: async () => { try { const out = await api.get(`${API}/version/${v.id}`); change(() => { ed.design = out.design; ed.sel = null; }); toast(t("Opened. Undo brings back what you had.", "已打開，可以還原。")); close(true); } catch (error) { toast(error.message, "bad"); } } }, t("Open", "打開")))) : h("p", { class: "muted" }, t("Nothing saved yet.", "未儲存過。"))),
      h("div", { class: "actions" }, h("button", { class: "btn f", onClick: () => close(true) }, t("Close", "關閉"))),
    ], { label: t("Files and versions", "檔案同版本") });
    return dlg.closed;
  }

  // ---- the shell: built once ------------------------------------------------------------------
  const bar = h("div", { class: "pd-bar", role: "toolbar", "aria-label": t("Portal creator", "歡迎頁設計") });
  const left = h("aside", { class: "pd-left", "aria-label": t("Blocks, layers, pages and templates", "區塊、圖層、頁面同範本") });
  const stage = h("div", { class: "pd-stage" });
  const right = h("aside", { class: "pd-right", "aria-label": t("What is selected", "揀咗嘅嘢") });
  const foot = h("div", { class: "pd-foot", role: "status" });
  const root = h("section", { class: "pd", tabindex: "-1" }, bar, h("div", { class: "pd-main" }, left, stage, right), foot);
  ctx.root.append(ctx.page(label, lede, owner ? null : h("div", { class: "note warn" }, icon("visibility"), t("Only the owner can save or publish. You can try things out here.", "只有擁有人可以儲存或者發佈。你可以喺度試。")), root));

  const btn = (ic, text, onClick, props = {}) => h("button", { type: "button", class: `pd-b ${props.cls ?? ""}`, title: text, "aria-label": text, ...props.more, onClick }, icon(ic, "sm"), props.text ? h("span", {}, text) : null);
  const seg = (name, list, value, pick) => h("div", { class: "pd-seg", role: "radiogroup", "aria-label": name }, list.map(([id, ic, text]) => h("button", { type: "button", role: "radio", "aria-checked": String(value === id), "aria-label": text, title: text, class: value === id ? "on" : "", onClick: () => pick(id) }, ic ? icon(ic, "sm") : null, ic ? null : text)));

  function drawBar() {
    clear(bar).append(
      h("select", { class: "pd-page", "aria-label": t("Page", "頁面"), onChange: (e) => { ed.page = e.target.value; ed.sel = null; paint(); } }, PAGES.map(([id, name]) => h("option", { value: id, selected: id === ed.page }, tt(name)))),
      btn("undo", t("Undo", "還原"), undo, { more: { disabled: !ed.undo.length } }), btn("redo", t("Redo", "重做"), redo, { more: { disabled: !ed.redo.length } }),
      seg(t("Device", "裝置"), [["phone", "smartphone", t("Phone", "手機")], ["tablet", "tablet", t("Tablet", "平板")], ["desktop", "desktop_windows", t("Desktop", "電腦")]], ed.device, (v) => { ed.device = v; paint(); }),
      seg(t("Zoom", "縮放"), [["fit", null, t("Fit", "啱晒")], [0.5, null, "50%"], [1, null, "100%"]], ed.zoom, (v) => { ed.zoom = v; paint(); }),
      h("span", { class: "grow" }),
      btn(ed.preview ? "edit" : "play_arrow", ed.preview ? t("Back to editing", "返去編輯") : t("Preview", "預覽"), () => { ed.preview = !ed.preview; ed.sel = null; paint(); }, { text: true }),
      btn("folder_open", t("Files and versions", "檔案同版本"), more),
      btn("save", ed.dirty ? t("Save", "儲存") : t("Saved", "已儲存"), save, { text: true, more: { disabled: !owner || !ed.dirty } }),
      btn("rocket_launch", state.published && !ed.dirty && state.published.same ? t("Live", "上線中") : t("Publish", "發佈"), () => (state.published && !ed.dirty && state.published.same ? published() : publish()), { text: true, cls: "go", more: { disabled: !owner } }),
    );
  }

  // ---- left: add, layers, pages, templates ----------------------------------------------------------
  const TABS = [["add", "add_box", t("Add", "加")], ["layers", "layers", t("Layers", "圖層")], ["pages", "draft", t("Page", "頁面")], ["templates", "palette", t("Templates", "範本")]];
  function palette() {
    const items = [...Object.entries(BLOCKS).filter(([id]) => id !== "columns").map(([id, b]) => [id, b.icon, tt(b.name), 0]), ["columns", "view_column_2", t("Two columns", "兩欄"), 2], ["columns", "view_column", t("Three columns", "三欄"), 3]];
    return h("div", { class: "pd-palette" }, items.map(([type, ic, name, kids]) => h("button", { type: "button", class: "pd-tile", onPointerdown: (e) => grab(e, { type, kids, name }), onClick: (e) => { if (!e.detail || !dragged) add(type, null, kids); } }, icon(ic), h("span", {}, name))));
  }
  function layers(list = blocks(), depth = 0) {
    return list.flatMap((b) => {
      const row = h("button", { type: "button", class: `pd-layer ${b.id === ed.sel ? "on" : ""}`, "aria-pressed": String(b.id === ed.sel), onClick: () => select(b.id), onPointerenter: () => mark(b.id), onPointerleave: () => mark(null) }, icon(BLOCKS[b.type].icon, "sm"), h("span", { class: "grow" }, b.content?.text ? b.content.text.split("\n")[0].slice(0, 28) : tt(BLOCKS[b.type].name)));
      row.style.setProperty("--d", String(depth));
      return [row, ...(b.kids ? layers(b.kids, depth + 1) : [])];
    });
  }
  function pagePanel() {
    const p = ed.design.pages[ed.page];
    const put = (k, v) => change(() => { ed.design.pages[ed.page].style[k] = v; }, `page.${ed.page}.${k}`);
    return [
      colour(t("Background", "背景"), p.style.bg, (v) => put("bg", v)),
      colour(t("Second colour (gradient)", "第二隻色（漸變）"), p.style.bg2, (v) => put("bg2", v), true),
      colour(t("Text", "文字"), p.style.color, (v) => put("color", v)),
      range(t("Widest", "最闊"), p.style.max, 280, 1180, (v) => put("max", v), "px"),
      range(t("Edge", "邊位"), p.style.pad, 0, 80, (v) => put("pad", v), "px"),
      h("label", { class: "pd-f" }, h("span", {}, t("Lettering", "字體")), h("select", { onChange: (e) => put("font", e.target.value) }, [["sans", t("Clean", "清爽")], ["serif", t("Classic", "古典")], ["round", t("Friendly", "親切")], ["mono", t("Typewriter", "打字機")]].map(([id, n]) => h("option", { value: id, selected: id === p.style.font }, n)))),
      h("button", { type: "button", class: "btn o sm", onClick: () => change(() => { for (const id of Object.keys(ed.design.pages)) ed.design.pages[id].style = copy(p.style); }) }, t("Use this look on every page", "每頁都用呢個樣")),
    ];
  }
  function templates() {
    return TEMPLATES.map((x) => {
      const d = template(x.id);
      const mini = h("span", { class: "pd-mini", "aria-hidden": "true" }, d.pages.welcome.blocks.map((b) => draw(h, nodeOf(b), () => {})));
      for (const [k, v] of Object.entries(pageStyle(d.pages.welcome))) mini.style.setProperty(k, v);
      return h("button", { type: "button", class: "pd-template", onClick: () => { change(() => { ed.design = template(x.id); ed.sel = null; }); toast(t("Template used. Undo brings back your page.", "已套用範本，可以還原。")); } }, mini, h("b", {}, tt(x.name)));
    });
  }
  function drawLeft() {
    clear(left).append(
      h("div", { class: "pd-tabs", role: "tablist" }, TABS.map(([id, ic, name]) => h("button", { type: "button", role: "tab", title: name, "aria-label": name, "aria-selected": String(ed.tab === id), class: ed.tab === id ? "on" : "", onClick: () => { ed.tab = id; drawLeft(); } }, icon(ic, "sm"), h("span", {}, name)))),
      h("div", { class: "pd-panel" }, ed.tab === "add" ? palette() : ed.tab === "layers" ? (blocks().length ? layers() : h("p", { class: "muted" }, t("Nothing on this page yet.", "呢頁未有嘢。"))) : ed.tab === "pages" ? pagePanel() : templates()));
  }

  // ---- right: the inspector -----------------------------------------------------------------------------
  const range = (name, value, min, max, put, unit = "") => { const out = h("output", {}, `${value ?? "–"}${value === undefined ? "" : unit}`); return h("label", { class: "pd-f" }, h("span", {}, name, " ", out), h("input", { type: "range", min: String(min), max: String(max), value: String(value ?? min), onInput: (e) => { out.textContent = `${e.target.value}${unit}`; put(Number(e.target.value)); } })); };
  const colour = (name, value, put, none = false) => h("div", { class: "pd-f pd-c" }, h("span", {}, name), h("input", { type: "color", value: value || "#ffffff", "aria-label": name, onInput: (e) => put(e.target.value) }), h("code", {}, value || t("none", "無")), none || value === undefined ? (value ? h("button", { type: "button", class: "pd-b", "aria-label": t(`Clear ${name}`, `清除${name}`), onClick: () => put("") }, icon("close", "sm")) : null) : null);
  function content(b) {
    const out = [];
    if ("text" in BLOCKS[b.type].content) out.push(h("label", { class: "pd-f" }, h("span", {}, b.type === "list" ? t("Lines", "每行一項") : t("Text", "文字")), h(["list", "text"].includes(b.type) ? "textarea" : "input", { rows: "4", maxlength: "600", value: b.content.text, id: "pd-text", onInput: (e) => edit("content", "text", e.target.value || " ") })), b.type === "wifi" ? h("p", { class: "t2" }, t("{wifi} becomes the Wi-Fi name.", "{wifi} 會變成 Wi-Fi 名。")) : null);
    if (b.type === "button") out.push(h("label", { class: "pd-f" }, h("span", {}, t("Goes to", "去邊")), h("select", { onChange: (e) => edit("content", "go", e.target.value) }, [...PAGES.map(([id, n]) => [id, tt(n)]), ["link", t("A web address", "一個網址")]].map(([id, n]) => h("option", { value: id, selected: b.content.go === id }, n)))), b.content.go === "link" ? h("label", { class: "pd-f" }, h("span", {}, t("Address (https)", "網址（https）")), h("input", { type: "url", value: b.content.url, placeholder: "https://example.com", onInput: (e) => edit("content", "url", e.target.value || null) })) : null);
    if (b.type === "image") {
      const pick = h("input", { type: "file", accept: "image/png,image/jpeg,image/webp,image/gif", hidden: true, onChange: async (e) => { try { const src = await pictureOf(e.target.files[0]); edit("content", "src", src); } catch { toast(t("That picture could not be used.", "呢張圖用唔到。"), "bad"); } } });
      out.push(h("button", { type: "button", class: "btn f", onClick: () => pick.click() }, icon("add_photo_alternate", "sm"), b.content.src ? t("Change the picture", "換圖") : t("Choose a picture", "揀圖")), pick, h("label", { class: "pd-f" }, h("span", {}, t("What it shows, for people who cannot see it", "圖入面係乜，畀睇唔到嘅人")), h("input", { type: "text", maxlength: "160", value: b.content.alt ?? "", onInput: (e) => edit("content", "alt", e.target.value || " ") })));
    }
    if (b.type === "tick") out.push(h("p", { class: "t2" }, t("Guests tick this before a button works. Nothing is stored.", "訪客要剔咗先撳到掣。唔會記錄任何嘢。")));
    return out.length ? out : [h("p", { class: "muted" }, t("This block has no words. Look under Style and Layout.", "呢個區塊冇字，睇「樣式」同「版面」。"))];
  }
  function inspector() {
    const s = selected();
    if (!s) return h("div", { class: "pd-none" }, icon("ads_click", "lg"), h("p", {}, t("Choose something on the page to change it.", "喺頁面揀一樣嘢嚟改。")), h("p", { class: "t2" }, t("Arrow keys move the choice, Alt and an arrow moves the block, Delete removes it.", "方向鍵轉選擇，Alt 加方向鍵移區塊，Delete 刪除。")));
    const b = s.block;
    const st = b.style;
    const put = (k) => (v) => edit("style", k, v);
    const has = (...types) => types.includes(b.type);
    const panels = {
      content: () => content(b),
      style: () => [
        has("section", "columns", "image", "divider", "spacer") ? null : range(t("Size", "大細"), st.size, 8, has("icon") ? 200 : 96, put("size"), "px"),
        has("spacer") ? range(t("Height", "高度"), st.size, 8, 200, put("size"), "px") : null,
        has("heading", "text", "button", "wifi", "list", "tick") ? range(t("Weight", "粗幼"), st.weight, 300, 900, (v) => edit("style", "weight", Math.round(v / 100) * 100)) : null,
        has("image", "spacer", "section", "columns") ? null : colour(has("divider") ? t("Line", "線") : t("Text colour", "字色"), st.color, put("color")),
        has("spacer", "divider", "image") ? null : colour(t("Background", "背景"), st.bg, put("bg")),
        has("section", "button", "columns") ? colour(t("Second colour (gradient)", "第二隻色（漸變）"), st.bg2, put("bg2")) : null,
        has("spacer", "divider") ? null : range(t("Corners", "圓角"), st.radius, 0, 80, put("radius"), "px"),
        has("spacer", "divider", "icon", "heading", "text") ? null : range(t("Shadow", "陰影"), st.shadow, 0, 40, put("shadow"), "px"),
      ],
      layout: () => [
        has("spacer") ? null : range(t("Width", "闊度"), st.width, 10, 100, put("width"), "%"),
        h("div", { class: "pd-f" }, h("span", {}, t("Line up", "對齊")), seg(t("Line up", "對齊"), [["left", "format_align_left", t("Left", "左")], ["center", "format_align_center", t("Middle", "中")], ["right", "format_align_right", t("Right", "右")]], st.align, put("align"))),
        has("spacer", "image") ? null : range(t("Space inside", "內距"), st.pad, 0, 120, put("pad"), "px"),
        b.kids ? range(t("Space between", "間距"), st.gap, 0, 80, put("gap"), "px") : null,
        range(t("Space above", "上面空位"), st.mt, -40, 120, put("mt"), "px"),
      ],
    };
    return [
      h("div", { class: "pd-what" }, icon(BLOCKS[b.type].icon), h("b", { class: "grow" }, tt(BLOCKS[b.type].name)), s.parent ? btn("arrow_upward", t("Choose what holds it", "揀外面嗰個"), () => select(s.parent.id)) : null),
      h("div", { class: "pd-tabs", role: "tablist" }, [["content", t("Content", "內容")], ["style", t("Style", "樣式")], ["layout", t("Layout", "版面")]].map(([id, n]) => h("button", { type: "button", role: "tab", "aria-selected": String(ed.side === id), class: ed.side === id ? "on" : "", onClick: () => { ed.side = id; drawRight(); } }, n))),
      h("div", { class: "pd-panel" }, panels[ed.side]()),
      h("div", { class: "pd-acts" }, btn("keyboard_arrow_up", t("Move up", "移上"), () => nudge(-1)), btn("keyboard_arrow_down", t("Move down", "移落"), () => nudge(1)), btn("content_copy", t("Duplicate", "複製"), dup), btn("delete", t("Delete", "刪除"), del, { cls: "bad" })),
    ];
  }
  const drawRight = () => { const kids = inspector(); clear(right).append(...(Array.isArray(kids) ? kids : [kids])); };

  // ---- the canvas ---------------------------------------------------------------------------------------------
  const paper = h("div", { class: "pd-paper" });
  const guide = h("div", { class: "pd-drop", hidden: true });
  const els = new Map();
  function mark(id) {
    for (const [k, el] of els) el.classList.toggle("pd-hover", k === id);
  }
  function drawStage() {
    els.clear();
    const p = ed.design.pages[ed.page];
    paper.className = `pd-paper ${ed.preview ? "trying" : ""}`;
    paper.removeAttribute("style");
    for (const [k, v] of Object.entries(pageStyle(p))) paper.style.setProperty(k, v);
    const sheet = h("div", { class: "pd-sheet" });
    sheet.style.setProperty("max-width", `${p.style.max}px`);
    const wifi = ctx.state.catalog?.entries?.find((e) => e.id === "wl0.1.ssid")?.value || t("Guest Wi-Fi", "訪客 Wi-Fi");
    sheet.append(...p.blocks.map((b) => draw(h, nodeOf(b, { wifi }), (el, block) => {
      els.set(block.id, el);
      if (ed.preview) {
        if (block.type === "button") el.addEventListener("click", () => { if (block.content.go !== "link") { ed.page = block.content.go; paint(); } });
        return;
      }
      el.dataset.b = block.id;
      if (block.kids && !block.kids.length) el.classList.add("pd-hollow");
      if (block.id === ed.sel) el.classList.add("pd-on");
    })));
    if (!p.blocks.length) sheet.append(h("div", { class: "pd-empty" }, icon("dashboard_customize", "lg"), h("p", {}, t("Drag a block here, or start from a template.", "拖一個區塊嚟，或者由範本開始。"))));
    clear(paper).append(sheet);
    const frame = h("div", { class: `pd-frame ${ed.device}` }, h("div", { class: "pd-notch", "aria-hidden": "true" }, icon("wifi", "sm")), paper);
    frame.style.setProperty("--w", `${DEVICES[ed.device]}px`);
    const z = ed.zoom === "fit" ? Math.min(1, Math.max(0.2, (stage.clientWidth - 48) / (DEVICES[ed.device] + 20))) : ed.zoom;
    frame.style.setProperty("--z", String(z));
    clear(stage).append(h("div", { class: "pd-ruler", "aria-hidden": "true" }, `${DEVICES[ed.device]} px · ${Math.round(z * 100)}%`), frame, guide);
    if (!ed.preview && ed.sel) outline();
  }
  // The frame round what is selected: its name, its tools and a handle that changes its width.
  function outline() {
    const el = els.get(ed.sel);
    const s = selected();
    if (!el || !s) return;
    const a = el.getBoundingClientRect();
    const o = stage.getBoundingClientRect();
    const box = h("div", { class: "pd-box" }, h("div", { class: "pd-tools" }, h("b", {}, tt(BLOCKS[s.block.type].name)), btn("drag_indicator", t("Drag", "拖"), () => {}, { more: { onPointerdown: (e) => grab(e, { id: ed.sel, name: tt(BLOCKS[s.block.type].name) }) } }), btn("content_copy", t("Duplicate", "複製"), dup), btn("delete", t("Delete", "刪除"), del)));
    for (const [k, v] of [["left", a.left - o.left + stage.scrollLeft], ["top", a.top - o.top + stage.scrollTop], ["width", a.width], ["height", a.height]]) box.style.setProperty(k, `${v}px`);
    if (s.block.style.width !== undefined) {
      const handle = h("button", { type: "button", class: "pd-handle", "aria-label": t("Change the width", "改闊度") });
      handle.addEventListener("pointerdown", (e) => {
        e.preventDefault();
        e.stopPropagation();
        const room = el.parentNode.getBoundingClientRect().width;
        const start = e.clientX;
        const from = el.getBoundingClientRect().width;
        const centre = !["left", "right"].includes(s.block.style.align);
        const go = (ev) => { const w = Math.round(Math.min(100, Math.max(10, ((from + (ev.clientX - start) * (centre ? 2 : 1)) / room) * 100)) / 5) * 5; edit("style", "width", w); };
        const stop = () => { window.removeEventListener("pointermove", go); window.removeEventListener("pointerup", stop); };
        window.addEventListener("pointermove", go);
        window.addEventListener("pointerup", stop);
      });
      box.append(handle);
    }
    stage.append(box);
  }

  // ---- dragging: from the palette or on the page --------------------------------------------------------------
  let dragged = false;
  function dropAt(x, y, moving) {
    const under = document.elementFromPoint(x, y);
    if (!under || !paper.contains(under)) return null;
    const hit = under.closest("[data-b]");
    if (!hit) return { parent: null, index: Infinity, at: paper, side: "in" };
    const id = hit.dataset.b;
    const f = find(blocks(), id);
    if (!f || (moving && (id === moving || find([find(blocks(), moving)?.block ?? { id: "" }], id)))) return null;
    const r = hit.getBoundingClientRect();
    const rel = (y - r.top) / Math.max(1, r.height);
    if (f.block.kids && (!f.block.kids.length || (rel > 0.2 && rel < 0.8))) return { parent: id, index: f.block.kids.length, at: hit, side: "in" };
    const row = f.parent?.type === "columns";
    const after = row ? x > r.left + r.width / 2 : rel > 0.5;
    return { parent: f.parent?.id ?? null, index: f.index + (after ? 1 : 0), at: hit, side: row ? (after ? "right" : "left") : after ? "bottom" : "top" };
  }
  function grab(e, what) {
    if (e.button > 0 || ed.preview) return;
    const x0 = e.clientX;
    const y0 = e.clientY;
    dragged = false;
    let ghost = null;
    let spot = null;
    const go = (ev) => {
      if (!dragged && Math.hypot(ev.clientX - x0, ev.clientY - y0) < 6) return;
      if (!dragged) { dragged = true; ghost = h("div", { class: "pd-ghost" }, icon("drag_indicator", "sm"), what.name); document.body.append(ghost); root.classList.add("dragging"); }
      // Near the top or the bottom the page scrolls along.
      const view = stage.getBoundingClientRect();
      if (ev.clientX > view.left && ev.clientX < view.right) stage.scrollTop += ev.clientY < view.top + 50 ? -14 : ev.clientY > view.bottom - 50 ? 14 : 0;
      ghost.style.setProperty("left", `${ev.clientX + 12}px`);
      ghost.style.setProperty("top", `${ev.clientY + 12}px`);
      spot = dropAt(ev.clientX, ev.clientY, what.id);
      guide.hidden = !spot;
      if (!spot) return;
      const a = spot.at.getBoundingClientRect();
      const o = stage.getBoundingClientRect();
      const side = { left: spot.side === "right" ? a.right - 2 : a.left, top: spot.side === "bottom" ? a.bottom - 2 : a.top, width: ["left", "right"].includes(spot.side) ? 4 : a.width, height: spot.side === "in" ? a.height : ["left", "right"].includes(spot.side) ? a.height : 4 };
      guide.className = `pd-drop ${spot.side}`;
      for (const [k, v] of [["left", side.left - o.left + stage.scrollLeft], ["top", side.top - o.top + stage.scrollTop], ["width", side.width], ["height", side.height]]) guide.style.setProperty(k, `${v}px`);
    };
    const stop = (ev) => {
      window.removeEventListener("pointermove", go);
      window.removeEventListener("pointerup", stop);
      window.removeEventListener("pointercancel", stop);
      ghost?.remove();
      guide.hidden = true;
      root.classList.remove("dragging");
      if (!dragged || ev.type === "pointercancel" || !spot) return void setTimeout(() => { dragged = false; }, 0);
      const where = { parent: spot.parent, index: spot.index };
      if (what.type) add(what.type, where, what.kids);
      else change(() => setBlocks(move(blocks(), what.id, where)));
      setTimeout(() => { dragged = false; }, 0);
    };
    window.addEventListener("pointermove", go);
    window.addEventListener("pointerup", stop);
    window.addEventListener("pointercancel", stop);
  }
  paper.addEventListener("pointerdown", (e) => {
    if (ed.preview) return;
    const id = e.target.closest?.("[data-b]")?.dataset.b ?? null;
    e.preventDefault();
    root.focus({ preventScroll: true });
    if (id !== ed.sel) select(id);
    if (id && e.pointerType !== "touch") grab(e, { id, name: tt(BLOCKS[find(blocks(), id).block.type].name) });
  });
  paper.addEventListener("pointermove", (e) => { if (!ed.preview && !dragged) mark(e.target.closest?.("[data-b]")?.dataset.b ?? null); });
  paper.addEventListener("pointerleave", () => mark(null));
  paper.addEventListener("dblclick", () => { ed.side = "content"; drawRight(); right.querySelector("#pd-text")?.focus(); });

  // ---- the keyboard --------------------------------------------------------------------------------------------------
  const order = (list = blocks()) => list.flatMap((b) => [b.id, ...(b.kids ? order(b.kids) : [])]);
  root.addEventListener("keydown", (e) => {
    const typing = /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName) && !["range", "color"].includes(e.target.type);
    if (typing || ed.preview) return;
    const mod = e.ctrlKey || e.metaKey;
    const k = e.key.toLowerCase();
    const onPage = e.target === root || stage.contains(e.target);
    const run = mod && k === "z" ? (e.shiftKey ? redo : undo) : mod && k === "y" ? redo : mod && k === "d" ? dup : mod && k === "s" ? (owner ? save : null) : mod && k === "c" && onPage ? () => { const s = selected(); if (s) { ed.clip = copy(s.block); toast(t("Copied.", "已複製。")); } } : mod && k === "v" && onPage ? () => ed.clip && change(() => { const b = renew(ed.clip); setBlocks(insert(blocks(), b, placeAfterSelection()), b.id); }) : !onPage ? null : k === "delete" || k === "backspace" ? del : k === "escape" ? () => select(selected()?.parent?.id ?? null) : e.altKey && k === "arrowup" ? () => nudge(-1) : e.altKey && k === "arrowdown" ? () => nudge(1) : k === "arrowdown" || k === "arrowup" ? () => { const ids = order(); const i = ids.indexOf(ed.sel); select(ids[Math.min(ids.length - 1, Math.max(0, i + (k === "arrowdown" ? 1 : -1)))] ?? null); } : null;
    if (!run) return;
    e.preventDefault();
    e.stopPropagation();
    run();
  });

  function paint() {
    // A redraw keeps the field somebody is typing in: only the page is drawn again then.
    const inField = right.contains(document.activeElement) && /^(INPUT|TEXTAREA)$/.test(document.activeElement.tagName);
    const inLeft = left.contains(document.activeElement) && document.activeElement.tagName === "INPUT";
    root.classList.toggle("preview", ed.preview);
    drawBar();
    if (!inLeft) drawLeft();
    if (!inField || !selected()) drawRight();
    drawStage();
    foot.textContent = [t(`${count(blocks())} blocks`, `${count(blocks())} 個區塊`), ed.dirty ? t("not saved", "未儲存") : t("saved", "已儲存"), state.published ? (state.published.same && !ed.dirty ? t("live at /portal", "上線中：/portal") : t("an older copy is live at /portal", "/portal 係舊版")) : t("not published", "未發佈"), ed.preview ? t("preview: press a button to follow it", "預覽：撳掣會跟住去") : ""].filter(Boolean).join(" · ");
  }
  paint();
  // The page is drawn to fit the room there is, so it is drawn again when the room changes.
  let room = stage.clientWidth;
  const sizes = globalThis.ResizeObserver ? new ResizeObserver(() => { if (stage.clientWidth !== room) { room = stage.clientWidth; drawStage(); } }) : null;
  sizes?.observe(stage);
  const warn = (e) => { if (ed.dirty && owner) e.preventDefault(); };
  window.addEventListener("beforeunload", warn);
  // What is not saved survives leaving the screen: it comes back in this tab.
  const kept = render.kept;
  if (kept) { ed.design = kept.design; ed.undo = kept.undo; ed.dirty = true; paint(); }
  return () => {
    render.kept = ed.dirty ? { design: ed.design, undo: ed.undo } : null;
    sizes?.disconnect();
    window.removeEventListener("beforeunload", warn);
    void bus;
  };
}

export default {
  id: ID,
  screens: [{ id: ID, group: { en: "Wi-Fi", yue: "Wi-Fi" }, icon: "web", label, keepsItself: true, render }],
  commands: [{ id: "portal-designer.open", icon: "web", label: { en: "Open the portal creator", yue: "打開歡迎頁設計" }, keywords: "captive portal designer creator web page builder guest welcome 歡迎 設計 訪客", run: (ctx) => ctx.navigate(ID) }],
};

// Full history: everything the recorder keeps, as one manager. A timeline of the
// five-minute commits, one setting over time with a way to put a value back, two
// points compared, the internet addresses, the devices, the logs, and the
// recorder itself. Live parts change in place; nothing is ever drawn again.
import { WanBar, dayStrip, syncStrip } from "./charts.js";
import { groupLogs, humanSpan, matchesWords, reportText } from "./model.js";

const label = { en: "Full history", yue: "完整歷史" };
const BASE = "/api/x/full-history";
const TABS = [["timeline", "timeline", "Timeline", "時間線"], ["setting", "tune", "One setting", "單一設定"], ["compare", "compare_arrows", "Compare", "比較"], ["wan", "public", "Internet addresses", "互聯網地址"], ["devices", "devices", "Devices seen", "見過嘅裝置"], ["logs", "receipt_long", "Logs", "記錄檔"], ["recorder", "radio_button_checked", "Recorder", "記錄器"]];
const when = (iso) => (iso ? new Date(iso).toLocaleString([], { hour12: false, year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", second: "2-digit" }) : "");
const clock = (iso) => new Date(iso).toLocaleTimeString([], { hour12: false, hour: "2-digit", minute: "2-digit" });
const bytes = (n) => (n >= 1e9 ? `${(n / 1e9).toFixed(2)} GB` : n >= 1e6 ? `${(n / 1e6).toFixed(1)} MB` : n >= 1e3 ? `${(n / 1e3).toFixed(1)} KB` : `${n} B`);
const EVENTS = {
  setting: ["tune", "Setting changed", "設定改咗", ""], "address-changed": ["public", "Internet address changed", "互聯網地址變咗", "warn"], "internet-lost": ["wifi_off", "Internet lost", "斷咗網", "bad"], "internet-back": ["public", "Internet back", "返到網", "good"],
  "router-restarted": ["restart_alt", "Router restarted", "路由器重啟咗", "warn"], "device-joined": ["login", "Device joined", "裝置加入", "good"], "device-left": ["logout", "Device left", "裝置離開", ""], unreadable: ["error", "The router could not be read", "讀唔到路由器", "bad"], "first-reading": ["flag", "First reading", "第一次讀取", ""],
};

async function render(ctx) {
  const { api, h, icon, t, tt, patch, clear, toast } = ctx;
  const view = { tab: "timeline", day: new Date().toISOString().slice(0, 10), onlyChanges: false, type: "", level: "", source: "", a: null, b: null, key: "" };
  const get = (path, params = {}) => { const q = new URLSearchParams(Object.entries(params).filter(([, v]) => v !== "" && v !== null && v !== undefined)); return api.get(`${BASE}${path}${q.size ? `?${q}` : ""}`); };
  const tabs = h("div", { class: "seg fh-tabs", role: "tablist", "aria-label": t("History views", "歷史檢視") });
  const body = h("div", { class: "fh-body" });
  ctx.root.append(ctx.page(label, { en: "Every setting, the line, the addresses, the devices and the logs, kept in a local repository every five minutes.", yue: "每項設定、線路、地址、裝置同記錄檔，每五分鐘存入本地倉庫。" }, tabs, body));
  let refresh = null;
  let token = 0;

  const fail = (error) => h("section", { class: "card bad" }, h("h2", { class: "h2" }, t("The history could not be read", "讀唔到歷史")), h("p", {}, error.message), h("div", { class: "actions" }, h("button", { class: "btn f", onClick: () => open(view.tab) }, t("Try again", "再試"))));
  const empty = (text) => h("div", { class: "empty" }, icon("history", "lg"), text);
  const searchBox = (id, name, onChange) => {
    const input = h("input", { class: "field", type: "search", "data-search-id": id, "aria-label": name, placeholder: name });
    let timer;
    input.addEventListener("input", () => { clearTimeout(timer); timer = setTimeout(onChange, 250); });
    return input;
  };
  const queryOf = (input) => { const rx = globalThis.marNav?.regex?.stateOf?.(input); return rx?.mode === "regex" ? { regex: input.value } : { q: input.value.trim() }; };
  const shown = (v) => (v === null || v === undefined ? t("(not set)", "（未設定）") : v === "" ? t("(empty)", "（空白）") : /^\(hidden #/.test(v) ? t("hidden value", "隱藏嘅值") : String(v));
  const dayPicker = (onChange) => h("input", { type: "date", class: "field fh-day", value: view.day, max: new Date().toISOString().slice(0, 10), "aria-label": t("Day", "日子"), onChange: (e) => { if (e.target.value) { view.day = e.target.value; onChange(); } } });

  function eventRow(e) {
    const [ic, en, yue, tone] = EVENTS[e.type] ?? ["info", e.type, e.type, ""];
    const detail = e.type === "setting"
      ? h("div", { class: "fh-diff" }, h("span", { class: "was" }, shown(e.old)), icon("arrow_forward", "sm"), h("span", { class: "now" }, shown(e.new)))
      : h("div", { class: "t2" }, [e.name, e.ip, e.link, e.detail, e.old || e.new ? `${e.old ?? "—"} → ${e.new ?? "—"}` : null].filter(Boolean).join(" · "));
    return h("div", { class: "fh-row", "data-key": `${e.at}${e.type}${e.key ?? e.mac ?? ""}` },
      h("span", { class: `fh-ic ${tone}` }, icon(ic, "sm")),
      h("div", { class: "grow" }, h("div", { class: "t1" }, e.type === "setting" ? (e.label ? tt(e.label) : e.key) : t(en, yue), e.type === "setting" ? h("span", { class: `tag ${e.by?.app ? "good" : "warn"}` }, e.by?.app ? t(`This app${e.by.user ? `, ${e.by.user}` : ""}`, `呢個程式${e.by.user ? `，${e.by.user}` : ""}`) : t("Outside this app", "呢個程式以外")) : null), e.type === "setting" ? h("div", { class: "t2 mono" }, e.key) : null, detail),
      h("time", { class: "t2", datetime: e.at }, when(e.at)),
      e.type === "setting" ? h("button", { class: "btn t sm", "data-stable": `over-${e.key}`, onClick: () => { view.key = e.key; open("setting"); } }, t("Over time", "睇變化")) : null);
  }

  // ---- views: each builds once, then only changes what differs -----------------

  const VIEWS = {
    async timeline() {
      const strip = h("div", { class: "fh-strip" });
      const list = h("div", { class: "fh-list" });
      const note = h("p", { class: "muted", role: "status" });
      const search = searchBox("full-history", t("Search what changed", "搜尋改咗啲乜"), () => load());
      const only = h("button", { class: "chip", "aria-pressed": "false", onClick: () => { view.onlyChanges = !view.onlyChanges; only.classList.toggle("on", view.onlyChanges); only.setAttribute("aria-pressed", String(view.onlyChanges)); load(); } }, t("Only settings", "只睇設定"));
      const busyOn = () => { try { return localStorage.getItem("mar.history.busy") !== "show"; } catch { return true; } };
      const busy = h("button", { class: `chip ${busyOn() ? "on" : ""}`, "aria-pressed": String(busyOn()), title: "sys_uptime_now, app_login_timestamp, cfg_device_list, asus_device_list", onClick: () => { const on = !busyOn(); try { localStorage.setItem("mar.history.busy", on ? "hide" : "show"); } catch {} busy.classList.toggle("on", on); busy.setAttribute("aria-pressed", String(on)); load(); } }, t("Hide busy settings", "收埋成日變嘅設定"));
      let shownPrint = null;
      async function load() {
        const since = new Date(`${view.day}T00:00:00`).toISOString();
        const until = new Date(`${view.day}T23:59:59.999`).toISOString();
        const [commits, events] = await Promise.all([get("/commits", { since, until }), get("/events", { since, until, type: view.onlyChanges ? "setting" : "", limit: 300, busy: busyOn() ? "hide" : "", ...queryOf(search) })]);
        const print = ctx.fingerprint([view.day, commits.items, events.items, events.hidden ?? 0]);
        if (print === shownPrint) return;
        shownPrint = print;
        syncStrip(strip, () => dayStrip(h, commits.items, { since, label: t(`${commits.total} commits this day`, `今日 ${commits.total} 次提交`), onPick: (c) => { if (!view.a || view.b) { view.a = c; view.b = null; toast(t("First point picked. Pick another to compare.", "揀咗第一點，再揀一點去比較。")); } else { view.b = c; open("compare"); } } }));
        note.textContent = t(`${commits.total} commits, ${events.items.length}${events.more ? "+" : ""} events${events.hidden ? `, ${events.hidden} busy ones hidden (still recorded)` : ""}`, `${commits.total} 次提交，${events.items.length}${events.more ? "+" : ""} 件事${events.hidden ? `，收埋咗 ${events.hidden} 件成日變嘅（照樣有記錄）` : ""}`);
        patch(list, ...(events.items.length ? events.items.map(eventRow) : [empty(t("Nothing changed in this period. Commits are still made every five minutes.", "呢段時間冇改變。每五分鐘仍然會提交一次。"))]));
      }
      body.append(h("section", { class: "card rise" }, h("div", { class: "fh-tools" }, dayPicker(load), search, only, busy), strip, note, list));
      await load();
      refresh = () => view.day === new Date().toISOString().slice(0, 10) && load();
    },

    async setting() {
      const { keys } = await get("/keys");
      const pick = searchBox("full-history-key", t("Find a setting by name", "按名稱搵設定"), () => names());
      const hits = h("div", { class: "chips" });
      const out = h("div", { class: "fh-list" });
      pick.value = view.key;
      function names() {
        const q = queryOf(pick);
        let re = null;
        try { re = q.regex ? new RegExp(q.regex, "i") : null; } catch { re = /$^/; }
        const found = keys.filter((k) => (re ? re.test(k) : matchesWords(k, q.q ?? ""))).slice(0, 24);
        clear(hits).append(...(found.length ? found.map((k) => h("button", { class: `chip mono ${k === view.key ? "on" : ""}`, onClick: () => { view.key = k; names(); load(); } }, k)) : [h("span", { class: "t2" }, t("No setting has that name.", "冇呢個設定。"))]));
      }
      async function load() {
        if (!view.key) return void patch(out, empty(t("Pick a setting to see its value over time.", "揀一項設定睇佢嘅變化。")));
        const s = await get("/setting", { key: view.key });
        patch(out,
          h("div", { class: "fh-now" }, h("div", { class: "grow" }, h("div", { class: "t1" }, s.label ? tt(s.label) : s.key), h("div", { class: "t2 mono" }, s.key)), h("div", { class: "big" }, shown(s.now))),
          s.changes.length ? h("ol", { class: "fh-lane" }, s.changes.map((c) => h("li", { "data-key": c.at }, h("time", { class: "t2" }, when(c.at)), h("div", { class: "fh-diff" }, h("span", { class: "was" }, shown(c.old)), icon("arrow_forward", "sm"), h("span", { class: "now" }, shown(c.new))), h("span", { class: "t2" }, c.by?.app ? t("This app", "呢個程式") : t("Outside this app", "呢個程式以外")),
            s.entryId && c.old !== null && !/^\(hidden/.test(c.old) && ctx.state.canWrite ? h("button", { class: "btn t sm", onClick: () => putBack(s.entryId, c.old) }, icon("undo", "sm"), t("Put this value back", "還原呢個值")) : null))) : empty(t(`No change since ${when(s.since)}.`, `由 ${when(s.since)} 起冇改過。`)));
      }
      const putBack = (id, value) => {
        const entry = ctx.state.catalog.entries.find((x) => x.id === id);
        if (!entry) return toast(t("This setting has no control on this router.", "呢部路由器冇呢項設定嘅控件。"), "bad");
        ctx.dock.setEntry(entry, value);
        toast(t("The old value is waiting in the changes bar. Review it there.", "舊值已經放喺改動列，去嗰度檢視。"));
      };
      body.append(h("section", { class: "card rise" }, pick, hits, out));
      names();
      await load();
      refresh = load;
    },

    async compare() {
      const { items } = await get("/commits", { limit: 5000 });
      const day = (c) => c.at.slice(0, 10);
      const picker = (which, name) => {
        const days = [...new Set(items.map(day))].reverse();
        view[which] ??= which === "a" ? items[0] : items.at(-1);
        const time = h("select", { class: "field", "aria-label": `${name}: ${t("time", "時間")}`, onChange: (e) => { view[which] = items.find((c) => c.oid === e.target.value); load(); } });
        const fill = (d) => { time.replaceChildren(...items.filter((c) => day(c) === d).reverse().map((c) => h("option", { value: c.oid, selected: c.oid === view[which]?.oid }, `${clock(c.at)}${c.changed ? ` · ${c.changed}` : ""}`))); };
        const date = h("select", { class: "field", "aria-label": `${name}: ${t("day", "日子")}`, onChange: (e) => { fill(e.target.value); view[which] = items.find((c) => c.oid === time.value); load(); } }, days.map((d) => h("option", { value: d, selected: view[which] && day(view[which]) === d }, d)));
        if (view[which]) fill(day(view[which]));
        return h("div", { class: "fh-point" }, h("span", { class: "k" }, name), date, time);
      };
      const out = h("div", { class: "fh-list" });
      const search = searchBox("full-history-compare", t("Filter the differences", "篩選分別"), () => draw());
      let changes = [];
      const draw = () => {
        const q = search.value.trim();
        const rows = changes.filter((c) => matchesWords(`${c.key} ${c.old} ${c.new}`, q));
        patch(out, h("p", { class: "muted" }, t(`${changes.length} settings differ`, `${changes.length} 項設定唔同`)), ...rows.slice(0, 400).map((c) => h("div", { class: "fh-row", "data-key": c.key }, h("div", { class: "grow" }, h("div", { class: "t1 mono" }, c.key), h("div", { class: "fh-diff" }, h("span", { class: "was" }, shown(c.old)), icon("arrow_forward", "sm"), h("span", { class: "now" }, shown(c.new)))), h("button", { class: "btn t sm", onClick: () => { view.key = c.key; open("setting"); } }, t("Over time", "睇變化")))));
      };
      async function load() {
        if (!view.a || !view.b) return;
        patch(out, h("div", { class: "row" }, h("div", { class: "spin" }), t("Comparing…", "比較緊…")));
        ({ changes } = await get("/compare", { a: view.a.oid, b: view.b.oid }));
        draw();
      }
      if (!items.length) return void body.append(h("section", { class: "card" }, empty(t("There is no commit yet.", "未有提交。"))));
      body.append(h("section", { class: "card rise" }, h("div", { class: "fh-tools" }, picker("a", t("Before", "之前")), icon("arrow_forward"), picker("b", t("After", "之後")), search), out));
      await load();
    },

    async wan() {
      const now = h("div", { class: "fh-wan-now" });
      const bar = h("div", {});
      const list = h("div", { class: "fh-list" });
      async function load() {
        const { items } = await get("/addresses");
        const cur = items[0];
        if (!cur) return void patch(now, empty(t("No address has been recorded yet.", "未有地址記錄。")));
        patch(now,
          h("div", {}, h("div", { class: "k" }, cur.connected ? (cur.address ? t("Your internet address now", "而家嘅互聯網地址") : t("The router's address now", "路由器而家嘅地址")) : t("Not connected", "未連線")), h("div", { class: "big" }, cur.address ?? cur.held ?? "—"), h("div", { class: "t2" }, t(`Since ${when(cur.first)}, ${humanSpan(cur.first, cur.last)}`, `由 ${when(cur.first)} 起，${humanSpan(cur.first, cur.last)}`))),
          cur.shared ? h("div", { class: "note warn" }, icon("info", "sm"), h("div", {}, cur.address ? t(`The provider shares addresses. The router holds ${cur.held}; the address above is the one it learned from outside.`, `供應商共用地址。路由器用緊 ${cur.held}，上面嗰個係佢由外面得知嘅。`) : t("The provider shares this address with other homes, and the router does not report a public one. Nothing outside is asked to find it.", "供應商將呢個地址俾好多屋企共用，路由器又冇報公開地址。程式唔會問外面嘅服務。"))) : null);
        if (bar.dataset.n !== String(items.length)) { bar.dataset.n = String(items.length); bar.replaceChildren(WanBar(h, items, { label: t("Addresses over the last 30 days", "過去三十日嘅地址") })); }
        patch(list, ...items.map((x) => h("div", { class: "fh-row", "data-key": x.first }, h("span", { class: `fh-ic ${x.connected ? "good" : "bad"}` }, icon(x.connected ? "public" : "wifi_off", "sm")), h("div", { class: "grow" }, h("div", { class: "t1 mono" }, x.connected ? x.address ?? x.held : t("No internet", "冇互聯網")), h("div", { class: "t2" }, `${when(x.first)} → ${when(x.last)} · ${humanSpan(x.first, x.last)}`), x.connected ? h("div", { class: "t2" }, `${x.proto ?? ""} · ${t("gateway", "閘道")} ${x.gateway || "—"} · DNS ${(x.dns ?? []).join(", ") || "—"}`) : null), x.connected ? h("button", { class: "btn t sm", "data-stable": `copy-${x.first}`, onClick: () => navigator.clipboard?.writeText(x.address ?? x.held).then(() => toast(t("Copied.", "已複製。"))) }, icon("content_copy", "sm"), t("Copy", "複製")) : null)));
      }
      const save = async () => { const { items } = await get("/addresses"); const a = h("a", { href: URL.createObjectURL(new Blob([JSON.stringify(items, null, 2)], { type: "application/json" })), download: "internet-addresses.json" }); a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 3000); };
      body.append(h("section", { class: "card rise" }, now, bar), h("section", { class: "card rise" }, h("div", { class: "ov-head" }, h("h2", { class: "h2 grow" }, t("Every address", "所有地址")), h("button", { class: "btn t sm", onClick: save }, icon("download", "sm"), t("Export", "匯出"))), list));
      await load();
      refresh = load;
    },

    async devices() {
      const list = h("div", { class: "fh-list" });
      const search = searchBox("full-history-devices", t("Search devices", "搜尋裝置"), () => load());
      async function load() {
        const [j, l] = await Promise.all([get("/events", { type: "device-joined", limit: 500, ...queryOf(search) }), get("/events", { type: "device-left", limit: 500, ...queryOf(search) })]);
        const rows = [...j.items, ...l.items].sort((a, b) => b.at.localeCompare(a.at));
        patch(list, ...(rows.length ? rows.map(eventRow) : [empty(t("No device has joined or left since the recorder started.", "記錄器開始之後未有裝置加入或者離開。"))]));
      }
      body.append(h("section", { class: "card rise" }, search, list));
      await load();
      refresh = load;
    },

    async logs() {
      const list = h("div", { class: "fh-list" });
      const note = h("p", { class: "muted", role: "status" });
      const search = searchBox("full-history-logs", t("Search the logs", "搜尋記錄檔"), () => load());
      const seg = h("div", { class: "seg", role: "radiogroup", "aria-label": t("Level", "級別") });
      const sources = h("select", { class: "field fh-day", "aria-label": t("Source", "來源"), onChange: (e) => { view.source = e.target.value; load(); } }, [["", t("Every source", "所有來源")], ["router log", t("Router log", "路由器記錄")], ["router command", t("Router commands", "路由器指令")], ["command totals", t("Command totals", "指令統計")], ["request", t("Requests", "請求")], ["request totals", t("Request totals", "請求統計")], ["browser", t("Browser faults", "瀏覽器問題")], ["server", t("Server faults", "伺服器問題")], ["recorder", t("Recorder", "記錄器")], ["app", t("App", "程式")]].map(([v, n]) => h("option", { value: v, selected: v === view.source }, n)));
      let groups = [];
      async function load() {
        for (const b of seg.children) { b.classList.toggle("on", b.dataset.v === view.level); b.setAttribute("aria-checked", String(b.dataset.v === view.level)); }
        const out = await get("/logs", { day: view.day, level: view.level, source: view.source, limit: 2000, ...queryOf(search) });
        // The totals are many and calm: they show when asked for.
        groups = groupLogs(out.items.filter((r) => view.source || !/ totals$/.test(r.source)));
        note.textContent = t(`${groups.reduce((n, g) => n + g.n, 0)}${out.more ? "+" : ""} lines in ${groups.length} groups`, `${groups.reduce((n, g) => n + g.n, 0)}${out.more ? "+" : ""} 行，${groups.length} 組`);
        patch(list, ...(groups.length ? groups.slice(0, 200).map((g) => h("div", { class: "fh-row", "data-key": g.key }, h("span", { class: `fh-ic ${g.level === "error" ? "bad" : g.level === "warn" ? "warn" : ""}` }, icon(g.level === "error" ? "error" : g.level === "warn" ? "warning" : "notes", "sm")), h("div", { class: "grow" }, h("div", { class: "fh-msg" }, g.message), h("div", { class: "t2" }, `${g.source} · ${when(g.last)}${g.stack ? ` · ${g.stack}` : ""}`)), g.n > 1 ? h("span", { class: "tag" }, `× ${g.n}`) : null)) : [empty(t("No line matches.", "冇符合嘅行。"))]));
      }
      for (const [v, n] of [["", t("All", "全部")], ["error", t("Errors", "錯誤")], ["warn", t("Warnings", "警告")], ["info", t("Info", "資訊")]]) seg.append(h("button", { role: "radio", "data-v": v, onClick: () => { view.level = v; load(); } }, n));
      body.append(h("section", { class: "card rise" }, h("div", { class: "fh-tools" }, dayPicker(load), seg, sources, search, h("button", { class: "btn t", onClick: () => navigator.clipboard?.writeText(reportText(groups, { day: view.day })).then(() => toast(t("Copied for a bug report.", "已複製，可以貼去問題報告。"))) }, icon("content_copy", "sm"), t("Copy for a bug report", "複製做問題報告"))), note, list));
      await load();
      refresh = () => !list.matches(":hover") && load();
    },

    async recorder() {
      const ring = h("div", { class: "fh-ring", role: "img" }, h("span", {}));
      const facts = h("div", { class: "facts" });
      const problem = h("div", {});
      const fact = (name, value) => h("div", { class: "fact" }, h("span", { class: "k" }, name), h("span", { class: "fact-v" }, value));
      let s = null;
      const paint = () => {
        if (!s) return;
        const left = Math.max(0, Date.parse(s.nextAt) - Date.now());
        ring.style.setProperty("--p", String(Math.min(1, 1 - left / s.everyMs)));
        ring.firstChild.textContent = `${Math.floor(left / 60000)}:${String(Math.floor((left % 60000) / 1000)).padStart(2, "0")}`;
        ring.setAttribute("aria-label", t("Time to the next commit", "距離下次提交"));
      };
      async function load() {
        s = await get("/status");
        patch(facts, fact(t("Last commit", "上次提交"), s.last ? `${when(s.last.at)} · ${s.last.oid?.slice(0, 8) ?? ""}` : t("Not yet", "未有")), fact(t("Settings in it", "入面嘅設定"), String(s.settings)), fact(t("Commits", "提交次數"), String(s.commits)), fact(t("Every", "每隔"), `${Math.round(s.everyMs / 1000)} s`), fact(t("Size", "大小"), `${bytes(s.size.bytes)} · ${s.size.files}`), fact(t("Log lines waiting", "等緊嘅記錄行"), String(s.waiting)), fact(t("Sent anywhere", "有冇傳出去"), t("No", "冇")));
        patch(problem, s.lastError ? h("div", { class: "note bad" }, icon("error", "sm"), `${when(s.lastError.at)}: ${s.lastError.message}`) : null);
        paint();
      }
      const act = (path, text) => async (e) => { const b = e.currentTarget; b.disabled = true; try { await api.post(`${BASE}${path}`, {}); toast(text); } catch (error) { toast(error.message, "bad"); } b.disabled = false; load(); };
      body.append(h("section", { class: "card rise fh-rec" }, h("div", { class: "fh-ringbox" }, ring, h("div", { class: "t2" }, t("to the next commit", "之後再提交"))), h("div", { class: "grow" }, facts, problem, h("div", { class: "actions" }, h("button", { class: "btn o", onClick: act("/pack", t("Packed.", "已壓縮。")) }, icon("inventory_2", "sm"), t("Pack now", "而家壓縮")), h("button", { class: "btn f", onClick: act("/now", t("Committed.", "已提交。")) }, icon("save", "sm"), t("Commit now", "而家提交"))))),
        h("section", { class: "card rise" }, h("h2", { class: "h2" }, t("What is kept, and what is not", "記低啲咩，唔記低啲咩")), h("p", {}, t("Every setting the router reports, by name. A value that is or may hold a secret (passwords, keys, sign-in lists, certificates, pins, accounts) is kept only as a fingerprint: you can see that it changed, never what it is. Commands and requests are kept by shape, without their data.", "路由器報嘅每項設定都會記低名稱。凡係可能有秘密嘅值（密碼、鎖匙、登入名單、證書、PIN、帳戶）只會記指紋：睇到有冇改，睇唔到係咩。指令同請求只記形狀，唔記內容。")), h("div", { class: "fp" }, "")));
      await load();
      body.querySelector(".fp").textContent = s.folder;
      const tick = setInterval(paint, 1000);
      stopTab = () => clearInterval(tick);
      refresh = load;
    },
  };
  let stopTab = null;

  async function open(id) {
    view.tab = id;
    const mine = ++token;
    stopTab?.();
    stopTab = refresh = null;
    for (const b of tabs.children) { b.classList.toggle("on", b.dataset.v === id); b.setAttribute("aria-selected", String(b.dataset.v === id)); if (b.dataset.v === id) b.scrollIntoView({ block: "nearest", inline: "center" }); }
    clear(body);
    try {
      await VIEWS[id]();
    } catch (error) {
      if (mine === token) body.replaceChildren(fail(error));
    }
  }
  for (const [id, ic, en, yue] of TABS) tabs.append(h("button", { role: "tab", "data-v": id, onClick: () => open(id) }, icon(ic, "sm"), t(en, yue)));
  await open("timeline");
  const timer = setInterval(() => { if (!document.hidden && refresh) Promise.resolve(refresh()).catch(() => {}); }, 15000);
  return () => { clearInterval(timer); stopTab?.(); };
}

// Faults in the page itself go to the same log.
function watchFaults(ctx) {
  const seen = new Set();
  const send = (message, where, stack) => {
    const key = `${message}${where}`;
    if (seen.has(key) || seen.size > 40) return;
    seen.add(key);
    ctx.api.post(`${BASE}/client-error`, { message, where, stack, screen: ctx.state.route, width: innerWidth }).catch(() => {});
  };
  const onError = (e) => send(e.message ?? "Error", `${String(e.filename ?? "").split("/").slice(3).join("/")}:${e.lineno ?? 0}`, e.error?.stack);
  const onReject = (e) => send(e.reason?.message ?? String(e.reason), "promise", e.reason?.stack);
  window.addEventListener("error", onError);
  window.addEventListener("unhandledrejection", onReject);
  return () => { window.removeEventListener("error", onError); window.removeEventListener("unhandledrejection", onReject); };
}

export default {
  id: "full-history",
  screens: [{ id: "full-history", group: { en: "Records", yue: "記錄" }, icon: "history_edu", label, render }],
  overlays: [{ id: "full-history.faults", mount: watchFaults }],
  commands: [{ id: "full-history.open", icon: "history_edu", label: { en: "Open the full history", yue: "打開完整歷史" }, keywords: "recorder log wan ip address setting commit fault", run: (ctx) => ctx.navigate("full-history") }],
};

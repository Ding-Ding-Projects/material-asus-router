// Data folders: where the app keeps its own data, how much there is, its local
// history, and how to choose the place.
const label = { en: "Data folders", yue: "資料資料夾" };
const size = (n) => (n >= 1e9 ? `${(n / 1e9).toFixed(1)} GB` : n >= 1e6 ? `${(n / 1e6).toFixed(1)} MB` : n >= 1e3 ? `${(n / 1e3).toFixed(1)} KB` : `${n} B`);
const NAMES = {
  "state.json": ["Settings and records", "設定同記錄"],
  "vault.json": ["Encrypted vault", "加密保險庫"],
  "vault.key": ["Vault key", "保險庫鎖匙"],
  "sessions.json": ["Sign-ins (hashes only)", "登入（只有雜湊）"],
  history: ["Change and version history", "改動同版本記錄"],
  ".git": ["Local history of this folder", "呢個資料夾嘅本地歷史"],
  ".gitignore": ["What the history leaves out", "歷史唔記錄嘅嘢"],
};
const when = (iso) => new Date(iso).toLocaleString([], { hour12: false, year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit" });

async function render(ctx) {
  const { api, h, icon, t, toast, clear } = ctx;
  const body = h("div", { class: "grid2" });
  ctx.root.append(ctx.page(label, { en: "Where this app keeps its own data, how much there is, and its history.", yue: "程式自己嘅資料放喺邊、有幾多，同埋佢嘅歷史。" }, body));
  const fact = (name, value) => h("div", { class: "fact" }, h("span", { class: "k" }, name), h("span", { class: "fact-v" }, value));

  function where(d) {
    const how = d.fixed
      ? t("This copy runs in a container, so the folder is a volume fixed at /data. To keep it somewhere else, point the router-data volume at another place when you deploy, then copy the old volume's files across before starting. The old volume stays untouched until you remove it.", "呢個版本喺容器入面運行，資料夾係固定喺 /data 嘅 volume。想放喺其他位置，部署時將 router-data volume 指去另一個位置，再喺啟動之前複製舊 volume 嘅檔案過去。舊 volume 會保留，直到你自己移除。")
      : t("Set DATA_DIR before starting the app to use another folder. Stop the app, copy this folder there, start it again, and delete the old one only after you have checked the new one.", "啟動之前設定 DATA_DIR 就可以用另一個資料夾。先停程式，複製成個資料夾過去，再啟動，確認冇問題先刪舊嘅。");
    return h("section", { class: "card rise" }, h("h2", { class: "h2" }, t("Where it is", "位置")),
      h("div", { class: "fp" }, d.folder),
      h("div", { class: "facts" },
        fact(t("Chosen by", "由邊個決定"), d.chosenBy === "DATA_DIR" ? "DATA_DIR" : t("Default", "預設")),
        fact(t("Everything in it", "總共"), `${size(d.usage.total)} · ${t(`${d.usage.files} files`, `${d.usage.files} 個檔案`)}`),
        d.usage.disk ? fact(t("Free on this disk", "磁碟剩餘"), size(d.usage.disk.free)) : null),
      h("div", { class: "note" }, icon("info", "sm"), h("div", {}, how)));
  }

  function contents(d) {
    const largest = Math.max(1, ...d.usage.groups.map((g) => g.size));
    return h("section", { class: "card rise" }, h("h2", { class: "h2" }, t("What is in it", "入面有咩")),
      d.usage.groups.map((g) => {
        const bar = h("i");
        bar.style.setProperty("--w", `${Math.max(1, (g.size / largest) * 100)}%`);
        return h("div", { class: "df-row" },
          h("div", { class: "grow" }, h("div", { class: "t1" }, NAMES[g.name] ? t(...NAMES[g.name]) : g.name, g.secret ? h("span", { class: "tag" }, icon("key", "sm"), t("Private", "私人")) : null), h("div", { class: "t2 mono" }, g.name), h("div", { class: "meter" }, bar)),
          h("span", { class: "fact-v" }, size(g.size)));
      }));
  }

  function history(d) {
    const save = async (e) => {
      e.currentTarget.disabled = true;
      try {
        const { id } = await api.post("/api/x/data-folders/commit", {});
        toast(id ? t("Saved to the local history.", "已存入本地歷史。") : t("Nothing has changed since the last save.", "上次之後冇改過。"));
      } catch (error) {
        toast(error.message, "bad");
      }
      load();
    };
    return h("section", { class: "card rise" },
      h("div", { class: "ov-head" }, h("h2", { class: "h2 grow" }, t("Local history", "本地歷史")), h("button", { class: "btn t sm", onClick: save }, icon("save", "sm"), t("Save now", "而家儲存"))),
      h("p", { class: "muted" }, t("Settled changes are saved here a few seconds after the last one. It stays in this folder: nothing is sent anywhere. Sign-ins, caches and the two other histories are left out.", "改動停低幾秒之後會存喺度。只留喺呢個資料夾，唔會傳去任何地方。登入、快取同另外兩份歷史唔會記錄。")),
      d.history.error ? h("div", { class: "note bad" }, icon("error", "sm"), d.history.error) : null,
      d.history.commits.length
        ? d.history.commits.map((c) => h("div", { class: "df-row" }, h("div", { class: "grow" }, h("div", { class: "t1" }, c.subject), h("div", { class: "t2" }, c.files.join(", "))), h("div", { class: "t2" }, when(c.at), h("div", { class: "mono" }, c.id.slice(0, 8)))))
        : h("div", { class: "empty" }, t("The first save happens a few seconds after the next change.", "下次改動之後幾秒會第一次儲存。")));
  }

  async function load() {
    try {
      const d = await api.get("/api/x/data-folders/status");
      clear(body).append(where(d), contents(d), history(d));
    } catch (error) {
      clear(body).append(h("section", { class: "card bad" }, h("h2", { class: "h2" }, t("The folder could not be read", "讀唔到資料夾")), h("p", {}, error.message), h("div", { class: "actions" }, h("button", { class: "btn f", onClick: load }, t("Try again", "再試")))));
    }
  }
  await load();
}

export default {
  id: "data-folders",
  screens: [{ id: "data-folders", group: { en: "System", yue: "系統" }, icon: "folder_data", label, render }],
  commands: [{ id: "data-folders.open", icon: "folder_data", label: { en: "Open data folders", yue: "打開資料資料夾" }, keywords: "data folder storage profile history DATA_DIR", run: (ctx) => ctx.navigate("data-folders") }],
};

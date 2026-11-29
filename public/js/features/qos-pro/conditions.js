import { deviceTerms, searchableDevice } from "../../device-search.js";
const path = "/api/x/qos-pro/limit-conditions";

export async function limitConditions({ h, api, t }) {
  const box = h("section", { class: "qp-speedwrap" });
  box.append(h("h3", {}, t("Automatic per-device limits", "自動裝置限速")));
  const message = h("p", { role: "status" });
  try {
    const data = await api.get(path);
    const devices = [...new Set([...data.devices, ...Object.keys(data.rules)])];
    if (!devices.length) {
      box.append(t("Apply a per-device limit first, then reopen this screen to set its conditions.", "先套用裝置限速，再重新開啟此頁設定條件。"));
      return box;
    }
    const field = (label, input) => h("label", { class: "field" }, h("span", {}, label), input);
    const device = h("select", { "aria-label": t("Saved device limit", "已儲存嘅裝置限速") }, devices.map(id => h("option", { value: id }, id)));
    api.get("/api/domain/devices").then(({ devices: known }) => {
      for (const option of device.options) {
        const match = known.find(d => d.ip === option.value || d.mac?.toUpperCase() === option.value);
        if (match) {
          option.dataset.terms = deviceTerms(match);
          option.textContent = [match.customName || match.name || match.hostname, option.value].filter(Boolean).join(" · ");
        }
      }
    }).catch(() => { /* Saved addresses remain selectable while device discovery is offline. */ });
    const start = h("input", { type: "time" });
    const end = h("input", { type: "time" });
    const names = [t("Sun","日"),t("Mon","一"),t("Tue","二"),t("Wed","三"),t("Thu","四"),t("Fri","五"),t("Sat","六")];
    const checks = names.map(() => h("input", { type: "checkbox" }));
    const entity = h("input", { placeholder: "input_boolean.quiet_time", list: "limit-entity-options" });
    const entities = h("datalist", { id: "limit-entity-options" });
    const discover = h("button", { type: "button", class: "btn o", async onClick() {
      try {
        const result = await api.get("/api/household/homeassistant/entities");
        entities.replaceChildren(...result.entities.map(e => h("option", { value: e.entityId }, e.name)));
        entity.focus();
        message.textContent = t("Type to find a Home Assistant entity.", "輸入文字搜尋 Home Assistant 實體。");
      } catch (error) { message.textContent = error.message; }
    } }, t("Load Home Assistant entities", "載入 Home Assistant 實體"));
    const expected = h("input", { placeholder: "on" });
    const load = () => {
      const rule = data.rules[device.value] ?? {};
      start.value = rule.start ?? "";
      end.value = rule.end ?? "";
      entity.value = rule.entity ?? "";
      expected.value = rule.expected ?? "";
      checks.forEach((c,i) => { c.checked = (rule.days ?? [0,1,2,3,4,5,6]).includes(i); });
    };
    device.addEventListener("change", load);
    async function save(remove) {
      const id = device.value;
      const rule = { device: id, start: start.value, end: end.value, days: checks.flatMap((c,i) => c.checked ? [i] : []), entity: entity.value.trim(), expected: expected.value.trim() };
      try {
        await api.post(path, { ...rule, remove });
        if (remove) delete data.rules[id];
        else data.rules[id] = rule;
        load();
        message.textContent = remove ? t("Conditions removed. The current On switch stays as it is.", "已移除條件，現有開關狀態維持不變。") : t("Saved. The server checks every 30 seconds.", "已儲存，伺服器每三十秒檢查一次。");
      } catch (error) { message.textContent = error.message; }
    }
    box.append(field(t("Saved device limit","已儲存嘅裝置限速"), searchableDevice(device, h, t)),
      h("p", {}, t("Set a time window, a Home Assistant state, or both. The limit switches on only when all selected conditions match. Keep this server running.", "可設定時段、Home Assistant 狀態或兩者。所有條件符合時先開啟限速。請保持伺服器運作。")),
      h("fieldset", {}, h("legend", {}, t("Start days","開始日子")), names.map((name,i) => field(name, checks[i]))),
      field(t("Start","開始") + " (" + data.zone + ")", start), field(t("End","結束"), end),
      field(t("Home Assistant entity ID","Home Assistant 實體 ID"), entity), entities, discover, field(t("Exact state","確切狀態"), expected),
      h("div", { class: "actions" }, h("button", { class: "btn f", onClick: () => save(false) }, t("Save conditions","儲存條件")),
      h("button", { class: "btn o", onClick: () => save(true) }, t("Remove conditions","移除條件"))), message);
    message.textContent = data.status;
    load();
  } catch (error) { message.textContent = error.message; box.append(message); }
  return box;
}

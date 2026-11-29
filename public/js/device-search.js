import { matcherFor, stateOf } from "./features/regex-search/index.js";

let sequence = 0;

export function deviceTerms(device) {
  return [device.customName, device.name, device.hostname, device.ip, device.mac].filter(Boolean).join("\n");
}

export function matchesDevice(text, query) {
  const lower = text.toLowerCase();
  return query.toLowerCase().trim().split(/\s+/).every(term => {
    if (lower.includes(term)) return true;
    const hex = term.replace(/[:-]/g, "");
    return /^[a-f0-9]{4,12}$/.test(hex) && (lower.match(/(?:[a-f0-9]{2}[:-]){5}[a-f0-9]{2}/g) ?? [])
      .some(mac => mac.replace(/[:-]/g, "").includes(hex));
  });
}

// Keep the original control and its selected value intact while searching.
export function searchableDevice(select, h, t) {
  const id = "device-search-" + ++sequence;
  const label = t("Search devices", "搜尋裝置");
  const search = h("input", { class: "field", type: "search", autocomplete: "off", disabled: select.disabled,
    "aria-label": label, "aria-controls": id, "data-search-id": id,
    placeholder: t("Search by name, IP or MAC", "按名稱、IP 或 MAC 搜尋") });
  const results = h("select", { class: "field", id, hidden: true, "aria-label": t("Matching devices", "符合嘅裝置") });
  const status = h("small", { class: "muted", role: "status" });
  function filter() {
    const query = search.value.trim();
    results.hidden = !query;
    select.hidden = Boolean(query);
    status.textContent = "";
    if (!query) return;
    const regex = stateOf(search).mode === "regex" ? matcherFor(search) : null;
    const found = Array.from(select.options).filter(option => {
      const text = [option.textContent, option.value, option.dataset.terms].filter(Boolean).join("\n");
      return option.value && !option.disabled && (regex ? regex.test(text) : matchesDevice(text, query));
    });
    results.replaceChildren(h("option", { value: "" }, t("Pick a device…", "揀裝置…")), ...found.map(option => option.cloneNode(true)));
    results.selectedIndex = 0;
    results.disabled = !found.length || select.disabled;
    status.textContent = regex?.error ? t("Check the search pattern.", "請檢查搜尋模式。") : found.length
      ? t(`${found.length} matching devices`, `符合嘅裝置：${found.length}`) : t("No matching devices", "搵唔到符合嘅裝置");
  }
  function choose(value) {
    if (!value || select.disabled) return;
    select.value = value;
    if (select.value !== value) return;
    search.value = "";
    search.dispatchEvent(new Event("input", { bubbles: true }));
    select.focus();
    select.dispatchEvent(new Event("change", { bubbles: true }));
  }
  results.addEventListener("change", () => choose(results.value));
  search.addEventListener("input", filter);
  search.addEventListener("keydown", event => {
    if (!search.value || event.isComposing) return;
    if (event.key === "Escape") {
      event.preventDefault();
      event.stopPropagation();
      search.value = "";
      search.dispatchEvent(new Event("input", { bubbles: true }));
    } else if (event.key === "Enter" || event.key === "ArrowDown") {
      event.preventDefault();
      if (event.key === "Enter" && results.options.length === 2) choose(results.options[1].value);
      else if (!results.disabled) results.focus();
    }
  });
  new MutationObserver(filter).observe(select, { childList: true, subtree: true });
  return h("div", { class: "device-search" }, search, select, results, status);
}

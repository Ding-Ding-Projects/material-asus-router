// Text written by somebody else (release notes, change descriptions) shown as
// the Markdown it is. It is parsed to plain data and drawn as DOM nodes, so it
// can never run anything, and images are never fetched.
import { h, t } from "./core.js";
import { parseMarkdown, renderBlocks } from "./features/offline-docs/markdown.js";

const EMOJI = { tada: "🎉", rocket: "🚀", bug: "🐛", sparkles: "✨", warning: "⚠️", white_check_mark: "✅", x: "❌", lock: "🔒", wrench: "🔧", memo: "📝", zap: "⚡", fire: "🔥", hammer: "🔨", package: "📦", art: "🎨", heart: "❤️", eyes: "👀", construction: "🚧" };
export const emojify = (text) => String(text).replace(/:([a-z0-9_+-]{1,40}):/g, (all, name) => EMOJI[name] ?? all);

export function markdownView(text, { label, max = 20000 } = {}) {
  const source = emojify(String(text ?? "").slice(0, max)).trim();
  if (!source) return h("p", { class: "muted" }, t("No notes were provided.", "冇提供說明。"));
  return h("div", { class: "mdv", role: "region", "aria-label": label ?? t("Notes", "說明") }, renderBlocks(h, parseMarkdown(source, "start/welcome"), () => {}));
}

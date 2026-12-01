// The small toolbox a feature folder may import. It only re-exports modules
// that never import the feature registry, so a feature can use it without
// creating an import cycle. Features must import nothing else from server/
// (see server/features/README.md).
export { quote, nvramKey, isIpv4, isMac, hostTarget, macAddress } from "../router/shell.mjs";
export { parseRows, formatRows, cleanText } from "../router/editors.mjs";

// L("English", "廣東話"): a bilingual label, the same shape the catalogue uses.
export const L = (en, yue) => ({ en, yue });
// The usual on/off values for a switch stored as 1 or 0.
export const ON_OFF = { on: "1", off: "0" };
export const DAY = 86400;
// A schedule entry's text in the form its router setting is stored in.
export { fromRouter, toRouter } from "../router/schedules.mjs";
// App preferences: a feature's own settings, saved by the app and never written to the router.
export { appPrefs, checkPref, samplePref } from "./app-prefs.mjs";

// The recorded settings revisions, shared by Version history and the audit page.
// A bounded search pattern.
export { compileRegex } from "../changes/history-repo.mjs";

// The data folder as a local repository.
export { repoOf } from "../data-repo.mjs";

export { diffSnapshots, flattenSettings, maskSetting, readHistoryFile, historyDirOf, historyFileOf } from "./history-kit.mjs";

// Change safety in the browser: Live and Review mode, the undo toast, undo and
// redo, the four-key confirmation, the Level 3 warning, the reboot launch
// sequence, the live progress timeline and quiet apply. The pieces that need no
// browser live in model.js; the pictures live in sims/.
import { api, bus, clear, getLang, h, icon, openDialog, patch, t, tt, toast } from "../../core.js";
import { OUTAGE_SECONDS, PERMANENT, buildProof, chipText, chordMatches, keyState, levelOf, outageText, refusalText, SHORTCUTS } from "./model.js";
import { PATIENCE_SECONDS, enoughLine, enoughNote, isNuclear, loadRecord, lots, pastBlock, record, tooLong, whyLine } from "./record.js";
import { l4, minutesLeft, setL4, warPrevented } from "./war-prevented.js";
import { brotherStatus, vault } from "./five-keys.js";
import { narcissismGain } from "./narcissism.js";
import { pointsOf } from "./narcissism-model.js";
import { madMeter } from "./mad-meter.js";
import { afterLine } from "./purpose.js";
import { riceLine } from "./rice.js";
import { nextTurn, pickWords, someoneAtWork, thinkFirst, wordsOn } from "./words.js";
import { simulateChange } from "./sims/index.js";

// The original post, kept before the app-wide guard below wraps api.post for everyone else.
const RAW_POST = api.post;
export const rawPost = (url, body) => RAW_POST(url, body);

export const safety = { owner: false, live: true, loaded: false, undo: [], redo: [], allowance: null, presence: null, impact: null, busy: false };

export const reducedMotion = () => {
  try {
    return matchMedia("(prefers-reduced-motion: reduce)").matches;
  } catch {
    return false;
  }
};
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const errorText = (error) => {
  const r = refusalText(error);
  return r ? t(r.en, r.yue) : error.data?.yue && getLang() !== "en" ? (getLang() === "yue" ? error.data.yue : `${error.message}\n${error.data.yue}`) : error.message;
};

// ---- load and refresh --------------------------------------------------------------

export async function loadSafety(me = null) {
  if (me) safety.owner = me.role === "owner";
  try {
    const [settings, undo] = await Promise.all([api.get("/api/safety/settings"), api.get("/api/safety/undo-state")]);
    safety.live = settings.liveMode !== false;
    safety.undo = undo.undo ?? [];
    safety.redo = undo.redo ?? [];
    safety.loaded = true;
    loadRecord();
  } catch {
    safety.loaded = false;
  }
  bus.emit("safety");
  return safety;
}
export async function refreshUndo() {
  try {
    const state = await api.get("/api/safety/undo-state");
    safety.undo = state.undo ?? [];
    safety.redo = state.redo ?? [];
  } catch {}
  bus.emit("safety");
}
export async function refreshAllowance() {
  try {
    const [allowance, presence] = await Promise.all([api.get("/api/household/allowance"), api.get("/api/household/presence")]);
    safety.allowance = allowance;
    safety.presence = presence;
  } catch {}
  bus.emit("safety");
  return safety.allowance;
}
export async function setLiveMode(on) {
  try {
    const out = await rawPost("/api/safety/settings", { liveMode: on });
    safety.live = out.liveMode !== false;
    toast(safety.live ? t("Live mode on: changes apply as you make them.", "即時模式已開：改動會即刻套用。") : t("Review mode: you check every change before it applies.", "檢查模式：每項改動都要先檢查先套用。"));
  } catch (error) {
    toast(errorText(error), "bad");
  }
  bus.emit("safety");
}

// In Live mode one click is enough when the change needs no keys and the household allows it
// right now. Anything else (keys, a refusal, Review mode) still shows what will change first.
export const oneClick = (preview) => safety.live && preview?.confirmation?.required === false && ((preview.impact?.level ?? 0) < 1 || preview.allowance?.ok === true);

// ---- badges --------------------------------------------------------------------------

export function levelBadge(level, { label = true, size = "sm" } = {}) {
  const info = levelOf(level);
  return h("span", { class: `lvl lv${info.level}`, title: `${tt(info.name)}: ${tt(info.about)}`, "data-level": String(info.level) }, icon(info.icon, size), h("b", {}, info.level === 0 ? "0" : `L${info.level}`), label ? h("span", { class: "lvl-name" }, tt(info.name)) : null);
}

// ---- the guarded call: four keys, allowance and owner override --------------------------

// `call(extra)` makes the request with `{ confirmation?, override? }` merged in.
// 428 asks for the four keys, 403 ALLOWANCE for the household's say.
export async function guarded(call, context = {}, firstError = null) {
  const extra = {};
  let seed = firstError;
  for (let round = 0; round < 5; round += 1) {
    try {
      if (seed) { const e = seed; seed = null; throw e; }
      return await call(extra, context);
    } catch (error) {
      if (error.code === "CONFIRM_REQUIRED") {
        const detail = error.data?.detail ?? {};
        if (detail.previewId) context.previewId = detail.previewId;
        const proof = await confirmDialog(detail.confirmation ?? detail, context);
        if (!proof) return null;
        extra.confirmation = proof;
        continue;
      }
      if (error.code === "L4_LOCKED") {
        // His devices came on after the question: the server said no, so the same scene answers.
        if (error.data?.detail?.previewId) context.previewId = error.data.detail.previewId;
        if ((await passL4({ state: error.data?.detail?.l4 ?? null })) !== true) return null;
        continue;
      }
      if (error.code === "ALLOWANCE") {
        if (error.data?.detail?.previewId) context.previewId = error.data.detail.previewId;
        const ok = await allowanceDialog(error.data?.detail ?? {});
        if (!ok) return null;
        extra.override = true;
        continue;
      }
      if (/^CONFIRM_/.test(error.code ?? "")) {
        toast(errorText(error), "bad");
        delete extra.confirmation;
        continue;
      }
      throw error;
    }
  }
  throw new Error(t("The confirmation did not go through. Try again.", "確認唔成功，請再試。"));
}

// ---- the brother mad warnings ---------------------------------------------------------------

// Who is home, as far as the household knows, for the warning to name.
const homeNow = () => {
  const c = chipText(safety.allowance, safety.presence);
  return safety.allowance?.configured === false ? "" : t(c.en, c.yue);
};
// The network line as the warning shows it: from the internet to the house, cut in the middle.
const cutLine = () => h("div", { class: "mad-line", "aria-hidden": "true" }, icon("public"), h("i"), icon("router"), h("i", { class: "cut" }), icon("home"));

// The words somebody may make up, each with its stamp. Nothing when the person hid them.
function madeUp(level) {
  if (!wordsOn()) return null;
  const list = pickWords(level, { atWork: Boolean(someoneAtWork(safety.allowance)), turn: nextTurn() });
  return h("div", { class: `l4-words w${level}`, role: "note", "aria-label": t("Words he may make up", "佢可能作出嚟嘅嘢") },
    list.map((word, i) => { const b = h("span", { class: "l4-word" }, h("b", {}, tt(word)), h("em", {}, t("made up", "作出嚟"))); b.style.setProperty("--i", String(i)); return b; }));
}
// What is really worth a thought, and whose working hours it is now.
function think(level) {
  const worker = someoneAtWork(safety.allowance);
  return h("div", { class: "think-first" },
    h("b", {}, icon("psychology_alt", "sm"), t("Think first", "諗清楚先")),
    worker ? h("p", { class: "think-work" }, icon("work", "sm"), t(`${worker.name}: the schedule says working hours now, ${worker.block.from} to ${worker.block.to}. A meeting may be going on.`, `${worker.nameYue ?? worker.name}：時間表話而家係返工時間，${worker.block.from} 至 ${worker.block.to}，可能開緊會。`)) : null,
    h("ul", {}, thinkFirst(level, Boolean(worker)).map((q) => h("li", {}, tt(q)))));
}

// One look at what is coming before anything is sent: how bad it is, what is on the record, and
// what he may bring up. Resolves false when the person backs out or chooses to wait instead.
// Level 4 while his devices are on: nothing is asked of the change itself until the lock is open.
// Resolves true when it is open, "later" when the person would rather wait, or false.
export async function passL4({ state = null, name = "", later = null } = {}) {
  try {
    setL4(state ?? (await api.get("/api/safety/l4")));
  } catch {
    return true; // the server refuses a locked Level 4 by itself
  }
  if (!l4.locked) return true;
  const answer = await warPrevented({ devices: l4.devices, known: l4.known, owner: safety.owner === true, name, later: Boolean(later), still: reducedMotion() });
  if (answer !== "unlock") return answer;
  return (await unlockL4()) === true;
}
// The five keys, then ten minutes. A confirmation that is cancelled changes nothing.
export async function unlockL4(kind = "unlock") {
  try {
    const out = await guarded((extra) => rawPost(`/api/safety/l4/${kind}`, extra), { warned: true, level: 4 });
    if (!out) return false;
    setL4(out);
    toast(kind === "off" ? t("The Level 4 lock is off.", "第 4 級嘅鎖已經關咗。") : t("Level 4 is unlocked for 10 minutes.", "第 4 級解鎖咗 10 分鐘。"));
    return true;
  } catch (error) {
    toast(errorText(error), "bad");
    return false;
  }
}
export async function lockL4(kind = "lock") {
  try {
    setL4(await rawPost(`/api/safety/l4/${kind}`));
    toast(t("Level 4 is locked again while his devices are on.", "佢啲裝置開緊嗰陣，第 4 級再鎖返。"));
  } catch (error) {
    toast(errorText(error), "bad");
  }
}

export async function gate(query, { level = 0, name = "", later = null, onLater = null } = {}) {
  let ahead = null;
  try {
    ahead = await rawPost("/api/safety/ahead", query);
    if (ahead.standing) { record.standing = ahead.standing; bus.emit("record"); }
  } catch {
    // The router or the preview may be gone: the request itself says so, and the server keeps its own keys.
  }
  if (Math.max(level, ahead?.level ?? 0) >= PERMANENT) {
    const open = await passL4({ state: ahead?.l4 ?? null, name: name || ahead?.name || "", later });
    if (open === "later") {
      const out = await scheduleDialog(later);
      if (out) onLater?.();
      return false;
    }
    if (open !== true) return false;
  }
  const answer = await warnBrother(Math.max(level, ahead?.level ?? 0), { l4Passed: true, name: name || ahead?.name || "", past: ahead?.past ?? [], later, repeat: Boolean(query.action) });
  if (answer === "later") {
    const out = await scheduleDialog(later);
    if (out) onLater?.();
    return false;
  }
  return answer === true;
}
// Waits until nobody is on the Wi-Fi, instead of doing it now.
const laterButton = (later, closeIt) => (later ? h("button", { class: "btn o rec-later", onClick: () => closeIt("later") }, icon("nights_stay", "sm"), t("Wait until nobody is on the Wi-Fi", "等到冇人用 Wi-Fi 先")) : null);
const recordLine = (level) => { const line = enoughLine(level, record.standing.state); return line ? h("p", { class: `rec-enough ${record.standing.state}` }, icon("gavel", "sm"), tt(line)) : null; };

// Level 1 is a small sheet (only with lots of warnings), Level 2 is a card that shakes, Level 3 fills the screen,
// Level 4 is for what stays changed: the house goes dark and the invented words arrive.
let warned = { at: 0, level: 0, name: "", any: false };
export async function warnBrother(level, { name = "", past = null, later = null, chain = false, keys = [], repeat = false, l4Passed = false } = {}) {
  if (level < 1) return true;
  // The same decision is not asked twice: the two keys asked first pass their yes to the change that
  // follows, once, and one action sent to several things asks once. Everything else gets its own
  // warning, however soon it comes (an undo too: it is a second drop).
  if (level <= warned.level && Date.now() - warned.at < 60000 && (warned.any || (repeat && warned.name === name))) {
    if (warned.any) warned = { at: 0, level: 0, name: "", any: false };
    return true;
  }
  if (level >= PERMANENT && !l4Passed && (await passL4({ name })) !== true) return false;
  past ??= (await rawPost("/api/safety/ahead", { keys }).catch(() => null))?.past ?? [];
  // Working hours decide which words come first, so they are read when missing, but never waited for long.
  if (level >= 2 && !safety.allowance) await Promise.race([refreshAllowance(), wait(700)]);
  const scene = { name, past, later };
  let answer = level >= PERMANENT ? await warnLevel4(scene) : level === 3 ? await warnLevel3(scene) : level === 2 ? await warnLevel2(scene) : lots() ? await warnLevel1(scene) : true;
  if (answer === true && isNuclear(level, record.standing.state, lots())) answer = await warnNuclear(level, scene);
  if (answer === true) warned = { at: Date.now(), level, name, any: chain };
  return answer;
}

// The nuclear warning. One soft glow and slow rings, never a strobe. Launching stays locked for a
// three second count; backing out is there from the first moment.
const NUKE_SECONDS = 3;
export async function warnNuclear(level, { name = "", later = null, seconds = null } = {}) {
  let timer = null;
  const cut = seconds ?? OUTAGE_SECONDS[Math.min(level, 4)];
  const forever = level >= PERMANENT;
  const dlg = openDialog((closeIt) => {
    const still = reducedMotion();
    const left = h("span", {}, String(NUKE_SECONDS));
    const label = h("span", {}, t("Launch anyway", "照樣發射"));
    const go = h("button", { class: "btn d nuke-go", disabled: true, onClick: () => closeIt(true) }, icon("rocket_launch", "sm"), label, left);
    let n = NUKE_SECONDS;
    timer = setInterval(() => { n -= 1; left.textContent = n > 0 ? String(n) : ""; if (n <= 0) { clearInterval(timer); go.disabled = false; } }, 1000);
    return [
      h("div", { class: `nuke ${still ? "still" : ""}`, role: "alertdialog", "aria-labelledby": "nuke-title", "aria-describedby": "nuke-line" },
        h("div", { class: "nuke-core" },
          h("div", { class: "nuke-top", "aria-hidden": "true" }, h("div", { class: "nuke-waves" }, h("i"), h("i"), h("i")), h("div", { class: "nuke-sign" }, h("i"), h("i"), h("i"), h("b"))),
          h("h1", { id: "nuke-title", class: "disp nuke-title" }, t("World War 3 warning", "第三次世界大戰警告")),
          h("p", { id: "nuke-line", class: "nuke-line" }, t("0.1 seconds offline is enough for World War 3.", "斷 0.1 秒就夠打第三次世界大戰。")),
          name ? h("p", { class: "nuke-name" }, name) : null,
          h("dl", { class: "nuke-meter" },
            h("div", {}, h("dt", {}, t("He puts up with", "佢忍到")), h("dd", {}, `${PATIENCE_SECONDS} s`)),
            h("div", { class: "over" }, h("dt", {}, t("This takes about (an estimate)", "呢個大約要（估計）")), h("dd", {}, forever ? t("for good", "永久") : `${cut} s`)),
            h("div", { class: "over" }, h("dt", {}, t("Too long by", "長咗")), h("dd", {}, forever ? "∞" : t(`${tooLong(cut)} times`, `${tooLong(cut)} 倍`)))),
          h("div", { class: "nuke-bar", "aria-hidden": "true" }, h("i"), h("b")),
          recordLine(level),
          riceLine(),
          madMeter(level),
          narcissismGain(level),
          whyLine(safety.owner === true),
          homeNow() ? h("p", { class: "nuke-name" }, homeNow()) : null,
          h("div", { class: "actions" }, h("button", { class: "btn f nuke-back", onClick: () => closeIt(false) }, icon("arrow_back", "sm"), t("Stand down", "收手")), laterButton(later, closeIt), go))),
    ];
  }, { label: t("World War 3 warning", "第三次世界大戰警告") });
  dlg.sheet.parentNode.classList.add("fs-warning");
  dlg.sheet.classList.add("fs", "nk");
  dlg.sheet.querySelector(".nuke-back")?.focus({ preventScroll: true });
  const answer = (await dlg.closed) ?? false;
  clearInterval(timer);
  return answer;
}

export async function warnLevel1({ name = "", past = [], later = null } = {}) {
  const dlg = openDialog((closeIt) => [
    h("div", { class: `warn1 ${record.standing.state}`, role: "alertdialog", "aria-labelledby": "warn1-title" },
      h("div", { class: "warn1-head" }, h("span", { class: "warn1-icon", "aria-hidden": "true" }, icon("bolt")), h("h2", { id: "warn1-title", class: "h2" }, t("A small blip is enough", "閃一閃都夠"))),
      name ? h("p", { class: "t2" }, name) : null,
      recordLine(1),
      riceLine(),
      madMeter(1),
      narcissismGain(1),
      h("p", {}, t("A call, a game or a film can stop for a moment, and that moment is the one he remembers.", "通話、遊戲或者影片可能會停一停，而佢記住嘅就係嗰一下。")),
      pastBlock(past.slice(0, 3)),
      whyLine(safety.owner === true),
      homeNow() ? h("p", { class: "warn2-home" }, icon("family_restroom", "sm"), homeNow()) : null,
      h("div", { class: "actions" }, h("button", { class: "btn f", onClick: () => closeIt(false) }, icon("close", "sm"), t("Not now", "而家唔好")), laterButton(later, closeIt), h("button", { class: "btn o", onClick: () => closeIt(true) }, icon("arrow_forward", "sm"), t("Do it anyway", "照做")))),
  ], { label: t("A small blip is enough", "閃一閃都夠") });
  dlg.sheet.classList.add("warn1-sheet");
  dlg.sheet.querySelector(".actions .btn")?.focus({ preventScroll: true });
  return (await dlg.closed) ?? false;
}

export async function warnLevel2({ past = [], later = null } = {}) {
  const dlg = openDialog((closeIt) => {
    const still = reducedMotion();
    const go = h("button", { class: "btn d", disabled: !still, onClick: () => closeIt(true) }, icon("arrow_forward", "sm"), t("They will notice, continue", "佢哋會留意到，繼續"));
    if (!still) setTimeout(() => { go.disabled = false; }, 800);
    const home = homeNow();
    return [
      h("div", { class: `warn2 ${still ? "still" : ""}`, role: "alertdialog", "aria-labelledby": "warn2-title" },
        h("div", { class: "warn2-face", "aria-hidden": "true" }, h("i"), h("i"), icon("sentiment_extremely_dissatisfied")),
        h("h2", { id: "warn2-title", class: "warn2-title" }, t("Your brother will notice this", "你兄弟會留意到")),
        h("p", {}, t("Wi-Fi may drop for a moment. Calls, games and streams can stop until devices come back.", "Wi-Fi 可能會斷一陣。通話、遊戲同影片可能要等裝置連返先得。")),
        recordLine(2),
        riceLine(),
        madMeter(2),
        narcissismGain(2),
        pastBlock(past.slice(0, 3)),
        madeUp(2),
        think(2),
        home ? h("p", { class: "warn2-home" }, icon("family_restroom", "sm"), home) : null,
        cutLine(),
        h("div", { class: "actions" }, h("button", { class: "btn f", onClick: () => closeIt(false) }, icon("close", "sm"), t("Not now", "而家唔好")), laterButton(later, closeIt), go)),
    ];
  }, { label: t("Your brother will notice this", "你兄弟會留意到") });
  dlg.sheet.classList.add("warn2-sheet");
  dlg.sheet.querySelector(".actions .btn")?.focus({ preventScroll: true });
  return (await dlg.closed) ?? false;
}

export async function warnLevel3({ past = [], later = null } = {}) {
  const dlg = openDialog((closeIt) => {
    const still = reducedMotion();
    const go = h("button", { class: "btn d", disabled: !still, onClick: () => closeIt(true) }, icon("arrow_forward", "sm"), t("I understand, continue", "我明白，繼續"));
    if (!still) setTimeout(() => { go.disabled = false; }, 1600);
    return [
      h("div", { class: `warn3 ${still ? "still" : ""}`, role: "alertdialog", "aria-labelledby": "warn3-title" },
        h("div", { class: "warn3-stripes", "aria-hidden": "true" }),
        h("div", { class: "warn3-rings", "aria-hidden": "true" }, h("i"), h("i"), h("i")),
        h("div", { class: "warn3-core" },
          h("div", { class: "warn3-icon", "aria-hidden": "true" }, icon("emergency_home", "lg"), icon("crisis_alert", "lg"), icon("emergency_home", "lg")),
          h("h1", { id: "warn3-title", class: "disp warn3-title" }, t("Prepare for brother mad", "預備你兄弟發火")),
          h("p", { class: "warn3-sub" }, t("This change can take the internet or the router down. Devices may need to be reconnected by hand.", "呢個改動可能令上網或路由器停頓，裝置可能要人手重新連線。")),
          recordLine(3),
          riceLine(),
          madMeter(3),
          narcissismGain(3),
          pastBlock(past.slice(0, 4)),
          madeUp(3),
          think(3),
          homeNow() ? h("p", { class: "warn3-sub" }, homeNow()) : null,
          cutLine(),
          h("div", { class: "actions" }, h("button", { class: "btn o", onClick: () => closeIt(false) }, icon("close", "sm"), t("Cancel, take me back", "取消，返轉頭")), laterButton(later, closeIt), go))),
    ];
  }, { label: t("Prepare for brother mad", "預備你兄弟發火") });
  dlg.sheet.parentNode.classList.add("fs-warning");
  dlg.sheet.classList.add("fs", "l3");
  dlg.sheet.querySelector(".actions .btn")?.focus({ preventScroll: true });
  return (await dlg.closed) ?? false;
}

// Level 4. Three things in order: the devices go dark and stay dark, the words he may make up
// slam in (each clearly stamped as made up), and what really stays changed. Going back is one
// press; going on is a four second hold.
const L4_HOLD_MS = 4000;
export async function warnLevel4({ name = "", past = [], later = null } = {}) {
  let timer = null;
  const dlg = openDialog((closeIt) => {
    const still = reducedMotion();
    const fill = h("span", { class: "hold-fill" });
    const text = h("span", { class: "hold-text" }, icon("touch_app", "sm"), t("Hold 4 seconds to go on", "撳住 4 秒先繼續"));
    const go = h("button", { class: "btn d hold l4-go", type: "button" }, fill, text);
    let from = 0;
    const stop = () => { clearInterval(timer); timer = null; from = 0; fill.style.setProperty("--p", "0"); go.classList.remove("going"); };
    const start = (e) => {
      if (from || (e.type === "keydown" && (e.repeat || ![" ", "Enter"].includes(e.key)))) return;
      e.preventDefault();
      from = performance.now();
      go.classList.add("going");
      timer = setInterval(() => {
        const done = Math.min(1, (performance.now() - from) / L4_HOLD_MS);
        fill.style.setProperty("--p", String(done));
        if (done >= 1) { stop(); closeIt(true); }
      }, 50);
    };
    go.addEventListener("pointerdown", start);
    go.addEventListener("keydown", start);
    for (const ev of ["pointerup", "pointerleave", "pointercancel", "keyup", "blur"]) go.addEventListener(ev, stop);
    const devices = ["smartphone", "tv", "stadia_controller", "laptop_mac", "print", "speaker"].map((n, i) => { const d = h("span", {}, icon(n, "lg")); d.style.setProperty("--i", String(i)); return d; });
    return [
      h("div", { class: `warn4 ${still ? "still" : ""}`, role: "alertdialog", "aria-labelledby": "warn4-title", "aria-describedby": "warn4-about" },
        h("div", { class: "l4-crack", "aria-hidden": "true" }, h("i"), h("i"), h("i")),
        h("div", { class: "warn4-core" },
          h("div", { class: "l4-house", "aria-hidden": "true" }, icon("router", "lg"), h("i"), devices),
          h("div", { class: "l4-badge" }, icon("sentiment_extremely_dissatisfied"), t("Level 4, permanent", "第 4 級，永久")),
          h("h1", { id: "warn4-title", class: "disp warn4-title" }, t("He will make things up about this", "呢鑊佢會作嘢鬧你")),
          h("p", { id: "warn4-about", class: "warn3-sub" }, name ? t(`${name} stays changed until somebody changes it back.`, `「${name}」會一直係改咗嘅樣，直到有人改返。`) : t("This stays changed until somebody changes it back.", "呢項會一直係改咗嘅樣，直到有人改返。")),
          recordLine(4),
          riceLine(),
          madMeter(4),
          narcissismGain(4),
          pastBlock(past),
          madeUp(4),
          h("div", { class: "l4-facts" }, think(4), h("ul", { class: "l4-ledger" },
            h("li", {}, icon("devices", "sm"), t("Every device has to be joined again by hand", "所有裝置要逐部人手重新連線")),
            h("li", {}, icon("schedule", "sm"), t("Waiting does not fix it", "等幾耐都唔會自己好返")),
            h("li", {}, icon("undo", "sm"), t("Undo puts the setting back, but the devices drop a second time", "還原可以改返設定，但裝置會再斷一次")))),
          homeNow() ? h("p", { class: "warn3-sub" }, homeNow()) : null,
          h("div", { class: "actions" }, h("button", { class: "btn f l4-back", onClick: () => closeIt(false) }, icon("arrow_back", "sm"), t("Back out, keep the peace", "返轉頭，求其平靜")), laterButton(later, closeIt), go))),
    ];
  }, { label: t("He will make things up about this", "呢鑊佢會作嘢鬧你") });
  dlg.sheet.parentNode.classList.add("fs-warning");
  dlg.sheet.classList.add("fs", "l4");
  dlg.sheet.querySelector(".l4-back")?.focus({ preventScroll: true });
  const yes = (await dlg.closed) ?? false;
  clearInterval(timer);
  return yes;
}

// ---- the four keys ----------------------------------------------------------------------------

// Resolves with the proof to send, or null when the person cancels.
export async function confirmDialog(detail, context = {}) {
  const level = detail.impact ?? context.level ?? 1;
  if (!context.skipWarning && !context.warned && (await warnBrother(level, { name: detail.steps?.typeName?.shortName ?? "" })) !== true) return null;
  const people = detail.steps?.acknowledge?.people ?? [];
  const input = { acked: [], typed: "", holdMs: 0, chord: false, permanent: false, tapNext: 1, noPeopleAck: people.length > 0 };
  const minMs = detail.steps?.hold?.minMs ?? 1500;
  const combo = detail.steps?.chord?.keys ?? SHORTCUTS.confirm;
  const five = Boolean(detail.steps?.permanent);
  const ORDER = ["acknowledge", "typeName", "hold", "chord", ...(five ? ["permanent"] : [])];
  const scene = vault(ORDER.length);
  const brother = brotherStatus(safety, level);
  const shortName = keyState(detail, input).shortName;
  let holdStart = 0;
  let holdTimer = null;

  // Everything is built once; update() only changes what state it is in, so no animation restarts.
  const box = (checked, text, onChange) => h("label", { class: "fk-tick" }, h("input", { type: "checkbox", checked, onChange: (e) => { onChange(e.target.checked); update(); } }), h("span", {}, text));
  const card = (n, ic, title, ...kids) => {
    const head = h("button", { type: "button", class: "fk-head", "aria-expanded": "true", onClick: () => { el.classList.toggle("reopened"); update(); } }, h("span", { class: "fk-n", "aria-hidden": "true" }, h("i", {}, String(n)), icon("check", "sm")), h("span", { class: "fk-t" }, h("small", {}, t(`Key ${n}`, `第 ${n} 把`)), h("b", {}, title)), icon(ic));
    const el = h("section", { class: `fk-card ${n === 5 ? "fk-5" : ""}` }, head, h("div", { class: "fk-body" }, h("div", {}, kids)));
    return Object.assign(el, { head });
  };
  const holdFill = h("span", { class: "hold-fill" });
  const holdText = h("span", {}, t("Press and hold", "撳住唔好放"));
  const holdBtn = h("button", { class: "btn hold", type: "button", "aria-describedby": "hold-help" }, holdFill, h("span", { class: "hold-text" }, icon("touch_app", "sm"), holdText));
  const name = h("input", { type: "text", class: "field", autocomplete: "off", spellcheck: "false", "aria-label": t(`Type ${shortName}`, `輸入 ${shortName}`), placeholder: shortName, onInput: (e) => { input.typed = e.target.value; nameWrong.hidden = true; update(); }, onChange: () => { if (input.typed.trim() && !keyState(detail, input).keys.typeName) { nameWrong.hidden = false; cards[1].classList.remove("wrong"); void cards[1].offsetWidth; cards[1].classList.add("wrong"); } } });
  const nameWrong = h("p", { class: "fk-wrong", role: "alert", hidden: true }, icon("error", "sm"), t("That is not the name. Type it exactly.", "個名唔啱，要原字輸入。"));
  const taps = [3, 1, 2].map((n) => h("button", { type: "button", class: "btn o", "aria-label": t(`Tap ${n}`, `撳 ${n}`), onClick: () => { if (n === input.tapNext) input.tapNext += 1; else input.tapNext = n === 1 ? 2 : 1; if (input.tapNext > 3) input.chord = true; update(); } }, String(n)));
  const cards = [
    card(1, "groups", t("Who it touches", "影響到邊個"), people.length
      ? people.map((p) => box(false, p.id === "household" ? t("I know every device at home will be affected.", "我知道屋企所有裝置都會受影響。") : t(`I know ${p.name.replace(/^Your /, "your ").replace(/^My /, "my ")}'s devices will be affected.`, `我知道${p.nameYue ?? p.name}嘅裝置會受影響。`), (on) => { input.acked = on ? [...input.acked, p.id] : input.acked.filter((x) => x !== p.id); }))
      : box(false, t("I know everyone at home may be affected.", "我知道屋企所有人都可能受影響。"), (on) => { input.noPeopleAck = on; })),
    card(2, "keyboard", t("Type the name", "輸入名稱"), h("p", { class: "t2" }, t("Type exactly:", "請原字輸入："), " ", h("span", { class: "mono" }, shortName)), name, nameWrong),
    card(3, "touch_app", t("Hold", "撳住"), h("p", { id: "hold-help", class: "t2" }, t(`Hold for ${(minMs / 1000).toFixed(1)} seconds.`, `撳住 ${(minMs / 1000).toFixed(1)} 秒。`)), holdBtn),
    card(4, "keyboard_command_key", t("Key combination", "組合鍵"), h("p", { class: "t2" }, t("Press", "撳"), " ", h("kbd", {}, combo), t(" together.", " 一齊。")),
      // A phone has no keyboard: tapping 1, 2 and 3 in order is the touch form of the same key.
      // A wrong tap starts the sequence again, so it still takes a deliberate effort.
      h("div", { class: "tap-seq", role: "group", "aria-label": t("On a touch screen: tap 1, 2 and 3 in order", "觸控螢幕：順序撳 1、2、3") }, h("span", { class: "t2" }, t("No keyboard? Tap in order:", "冇鍵盤？順序撳：")), taps)),
    ...(five ? [card(5, "all_inclusive", t("It stays changed", "會一直存在"), box(false, t("I know this stays changed until somebody changes it back, and I will hear about it.", "我知道呢項會一直存在，直到有人改返，而且我一定會俾人鬧。"), (on) => { input.permanent = on; }))] : []),
  ];
  const status = h("p", { class: "fk-status", role: "status" });
  const pips = ORDER.map(() => h("i", {}));
  const go = h("button", { class: `btn fk-go ${level >= 3 ? "d" : "f"}`, disabled: true }, icon("lock_open", "sm"), five ? t("Turn all five keys", "五把匙一齊轉") : t("Turn all four keys", "四把匙一齊轉"));

  function update() {
    const s = keyState(detail, input);
    const done = ORDER.map((k) => s.keys[k] === true);
    const current = done.indexOf(false);
    let lost = false;
    scene.set(done);
    pips.forEach((p, n) => p.classList.toggle("on", done[n]));
    cards.forEach((c, n) => {
      c.classList.toggle("done", done[n]);
      c.classList.toggle("now", n === current);
      if (!done[n]) c.classList.remove("reopened");
      c.head.setAttribute("aria-expanded", String(!done[n] || c.classList.contains("reopened")));
      c.head.setAttribute("aria-label", `${t(`Key ${n + 1}`, `第 ${n + 1} 把`)}, ${done[n] ? t("turned", "轉咗") : t("not turned", "未轉")}`);
      // A folded card's controls are out of reach of the Tab key too.
      const body = c.querySelector(".fk-body");
      const fold = done[n] && !c.classList.contains("reopened");
      // Focus never falls out of the dialog when the card it was in folds: it goes to the next key.
      if (fold && body.contains(document.activeElement)) lost = true;
      body.inert = fold;
    });
    taps.forEach((b, n) => b.classList.toggle("ok", input.tapNext > [3, 1, 2][n] || input.chord));
    holdText.textContent = s.keys.hold ? t("Held long enough", "撳得夠耐") : t("Press and hold", "撳住唔好放");
    holdBtn.classList.toggle("ok", s.keys.hold);
    go.disabled = !s.ready;
    if (lost) (current < 0 ? go : cards[current].head).focus({ preventScroll: true });
    const left = done.filter((x) => !x).length;
    status.textContent = left ? t(`${left} ${left === 1 ? "key" : "keys"} to go`, `仲有 ${left} 把匙`) : t("Every key is turned. It is your call.", "所有匙都轉咗，你話事。");
  }

  const dlg = openDialog((close) => {
    go.addEventListener("click", () => { if (keyState(detail, input).ready) close(buildProof(detail, input)); });
    return [
      h("div", { class: "fk-top" }, levelBadge(level), h("h2", { class: "h2" }, five ? t("Five keys to turn", "要轉五把匙") : t("Four keys to turn", "要轉四把匙"))),
      h("div", { class: `fk ${reducedMotion() ? "still" : ""} lv${level}` },
        h("div", { class: "fk-left" }, brother.el, madMeter(level), narcissismGain(level), scene.el, h("p", { class: "t2 fk-out" }, icon("timer", "sm"), tt(outageText(level, detail.target === "action:reboot")))),
        h("div", { class: "fk-cards" }, detail.steps ? null : h("div", { class: "note warn" }, icon("info"), h("div", {}, t("The router did not ask for any keys.", "路由器冇要求任何匙。"))), cards, simulateChange ? simulationHost(context) : null)),
      h("div", { class: `fk-foot lv${level}` }, h("div", { class: "fk-say" }, h("span", { class: "fk-pips", "aria-hidden": "true" }, pips), status), h("div", { class: "actions" }, h("button", { class: "btn o", onClick: () => close(null) }, icon("close", "sm"), t("Cancel", "取消")), go)),
    ];
  }, { label: t("Confirm the change", "確認改動") });
  const dialog = dlg.sheet.parentNode;
  dlg.sheet.classList.add("keys-sheet");
  update();
  if (!safety.allowance || !safety.presence) refreshAllowance();

  const endHold = () => {
    if (!holdStart) return;
    clearInterval(holdTimer);
    input.holdMs = Math.max(input.holdMs, performance.now() - holdStart);
    holdStart = 0;
    holdBtn.classList.remove("going");
    if (input.holdMs < minMs) { scene.hold(0); holdFill.style.setProperty("--p", "0"); }
    update();
  };
  const beginHold = () => {
    if (holdStart || input.holdMs >= minMs) return;
    holdStart = performance.now();
    holdBtn.classList.add("going");
    holdTimer = setInterval(() => {
      const ratio = Math.min((performance.now() - holdStart) / minMs, 1);
      holdFill.style.setProperty("--p", String(ratio));
      scene.hold(ratio);
      if (ratio >= 1) endHold();
    }, 50);
  };
  holdBtn.addEventListener("pointerdown", (e) => { e.preventDefault(); beginHold(); });
  for (const ev of ["pointerup", "pointerleave", "pointercancel", "blur"]) holdBtn.addEventListener(ev, endHold);
  holdBtn.addEventListener("keydown", (e) => { if ((e.key === " " || e.key === "Enter") && !e.ctrlKey) { e.preventDefault(); if (!e.repeat) beginHold(); } });
  holdBtn.addEventListener("keyup", (e) => { if (e.key === " " || e.key === "Enter") endHold(); });
  const onKey = (e) => { if (dialog.open && chordMatches(e, combo)) { e.preventDefault(); input.chord = true; update(); } };
  document.addEventListener("keydown", onKey);
  const result = await dlg.closed;
  document.removeEventListener("keydown", onKey);
  clearInterval(holdTimer);
  brother.stop();
  return result ?? null;
}

export function simulationHost(context) {
  const wrap = h("div", { class: "sim-wrap" });
  const items = context.preview?.items ?? context.items ?? [];
  if (!items.length) {
    wrap.hidden = true;
    return wrap;
  }
  const stage = h("div", { class: "sim-host" });
  const show = (i) => {
    clear(stage);
    try {
      simulateChange(stage, items[i], { all: items });
    } catch (error) {
      stage.append(h("div", { class: "muted" }, error.message));
    }
  };
  if (items.length > 1)
    wrap.append(h("label", { class: "field" }, h("span", {}, t("Picture for", "圖解對象")), h("select", { onChange: (e) => show(Number(e.target.value)) }, items.map((item, i) => h("option", { value: String(i) }, tt(item.label ?? { en: item.key, yue: item.key }))))));
  wrap.append(stage);
  show(0);
  return wrap;
}

// ---- the household's say: allowance refusal -----------------------------------------------------

async function allowanceDialog(detail) {
  const owner = safety.owner === true;
  const dlg = openDialog((close) => [
    h("div", { class: "sheet-head" }, levelBadge(detail.impact ?? 1), h("h2", { class: "h2" }, t("Your call, but not a calm moment", "你話事，不過而家唔係好時候"))),
    whyLine(owner),
    h("div", { class: "note warn" }, icon("family_restroom"), h("div", {}, t(`To keep the peace, the house stays at Level ${detail.allowed ?? 0} right now, and this change is Level ${detail.impact ?? "?"}.`, `為咗太平，屋企依家守住級數 ${detail.allowed ?? 0}，而呢個改動係級數 ${detail.impact ?? "?"}。`))),
    detail.record ? h("div", { class: "note bad" }, icon("swords"), h("div", {}, h("b", {}, tt(detail.record.state === "war" ? { en: "There is a war on the record.", yue: "記錄上面開緊戰。" } : detail.record.state === "settling" ? { en: "Peace is new.", yue: "啱啱先和解。" } : { en: "The record can not be read.", yue: "讀唔到記錄。" })), " ", t("Make peace first, or let the change wait until nobody is on the Wi-Fi.", "先和解，或者等到冇人用 Wi-Fi 先做。"))) : null,
    enoughNote(detail.impact ?? 1),
    h("div", {}, (detail.people ?? []).map((p) => h("div", { class: "row" }, icon(p.presence === "home" ? "home" : p.presence === "away" ? "directions_walk" : "help", "sm"), h("div", { class: "grow" }, h("b", {}, tt({ en: p.name, yue: p.nameYue ?? p.name })), h("div", { class: "t2" }, p.reason ? tt(p.reason) : "")), levelBadge(p.allowed, { label: false })))),
    h("div", { class: "actions" }, h("button", { class: "btn f", onClick: () => close(false) }, t("Wait, do it later", "等陣，遲啲先做")),
      owner ? h("button", { class: "btn d", onClick: () => close(true) }, icon("gavel", "sm"), t("I am in control, go past it", "我話事，照做")) : h("span", { class: "muted" }, t("Ask the owner: the owner can go past it.", "問擁有人：擁有人可以越過。"))),
  ], { label: t("Your call, but not a calm moment", "你話事，不過而家唔係好時候") });
  return (await dlg.closed) === true;
}

// ---- progress timeline ------------------------------------------------------------------------------

// A timeline that keeps refreshing until the run is really finished.
export function progressTimeline(runId, { onEnd } = {}) {
  const list = h("ol", { class: "timeline", "aria-live": "polite" });
  const head = h("div", { class: "tl-head" });
  const box = h("div", { class: "tl" }, head, list);
  let stopped = false;
  let finished = false;
  const draw = (run) => {
    const status = run.status ?? "running";
    patch(head, h("span", { class: `tag ${status === "done" ? "good" : status === "failed" || status === "timeout" ? "bad" : "warn"}` }, icon(status === "done" ? "check_circle" : status === "running" ? "sync" : "error", "sm"), t(status === "running" ? "Working" : status === "done" ? "Finished" : status, status === "running" ? "進行緊" : status === "done" ? "完成" : status)), h("b", {}, run.title ? tt(run.title) : ""));
    patch(list, ...(run.steps ?? []).map((s) => h("li", { class: `tl-step ${s.state}` }, h("span", { class: "tl-dot", "aria-hidden": "true" }, icon(s.state === "done" ? "check" : s.state === "failed" ? "close" : s.state === "waiting" ? "hourglass_top" : s.state === "info" ? "info" : "sync", "sm")), h("div", { class: "grow" }, h("div", { class: "t1" }, tt(s.label)), s.detail ? h("div", { class: "t2" }, s.detail) : null), h("span", { class: "muted" }, new Date(s.at).toLocaleTimeString([], { hour12: false })))));
    if (run.status && run.status !== "running" && !finished) {
      finished = true;
      onEnd?.(run);
    }
  };
  const poll = async () => {
    while (!stopped && !finished) {
      try {
        draw(await api.get(`/api/safety/runs/${runId}`));
      } catch (error) {
        if (error.status === 404) break;
      }
      if (!finished) await wait(finished ? 0 : 600);
    }
  };
  poll();
  return { el: box, stop: () => { stopped = true; }, get finished() { return finished; } };
}

export function openProgress(runId, title, preview = null) {
  if (runId) markSeen(runId);
  let line;
  const dlg = openDialog((close) => {
    line = progressTimeline(runId, { onEnd: () => { refreshUndo(); bus.emit("changed"); doneBtn.disabled = false; } });
    const doneBtn = h("button", { class: "btn f", onClick: () => close(true) }, t("Close", "關閉"));
    return [h("h2", { class: "h2" }, title ?? t("What is happening", "而家發生緊乜")), h("p", { class: "muted" }, t("This keeps updating until the router has answered and its settings have been read back.", "呢度會不斷更新，直至路由器有回應同埋設定讀返出嚟。")), line.el, preview?.items?.length ? simulationHost({ preview }) : null, h("div", { class: "actions" }, h("button", { class: "btn o", onClick: () => close(false) }, t("Hide", "收埋")), doneBtn)];
  }, { label: t("Progress", "進度") });
  dlg.closed.then(() => line?.stop());
  return dlg;
}

// ---- applying -------------------------------------------------------------------------------------------

export function recordSummary(record) {
  return { applied: t("Applied", "已套用"), "reverted-by-guard": t("Put back by the safety net", "安全機制已還原"), failed: t("Failed", "失敗"), unreachable: t("Router not reachable", "路由器連唔到"), guarded: t("Waiting for the router", "等緊路由器") }[record.status] ?? record.status;
}

// Live apply: preview and apply in one step.
export async function applyLive(body, { preview = null, title, later = null, onLater = null } = {}) {
  safety.busy = true;
  bus.emit("safety");
  try {
    if (!(await gate(body.previewId ? { previewId: body.previewId } : {}, { level: preview?.impact?.level ?? 0, later, onLater }))) return null;
    const call = () => guarded((extra) => rawPost("/api/changes/live", { ...body, ...extra }), { preview, warned: true });
    // A change under the router's safety timer can take a while, so its steps are shown while it runs.
    const record = preview?.guard?.armed ? await withProgress(call, { previewId: body.previewId ?? null, title, preview }) : await call();
    if (!record) return null;
    await afterApply(record, preview, title);
    return record;
  } catch (error) {
    toast(errorText(error), "bad");
    return null;
  } finally {
    safety.busy = false;
    bus.emit("safety");
  }
}

export async function applyPreviewId(previewId, { verifyHost, preview = null, title } = {}) {
  safety.busy = true;
  bus.emit("safety");
  try {
    if (!(await gate({ previewId }, { level: preview?.impact?.level ?? 0 }))) return null;
    const record = await guarded((extra) => rawPost("/api/changes/apply", { previewId, verifyHost, ...extra }), { preview, previewId, warned: true });
    if (!record) return null;
    await afterApply(record, preview, title);
    return record;
  } catch (error) {
    toast(errorText(error), "bad");
    return null;
  } finally {
    safety.busy = false;
    bus.emit("safety");
  }
}

async function afterApply(record, preview, title) {
  await refreshUndo();
  bus.emit("changed");
  // The picture comes from the preview when there is one, and from the record's own old and new values otherwise (undo, redo, restore).
  // A change that simply worked gets the Undo toast and nothing to close. The steps are shown when it did not.
  if (record.runId && record.status !== "applied" && !seen.has(record.runId)) openProgress(record.runId, title, preview ?? { items: record.items ?? [] });
  if (record.status === "applied") undoToast(record, preview);
}

const record_level = (rec, preview) => Math.max(rec?.impact ?? 0, preview?.impact?.level ?? 0);
// Opens the record with the form filled in. Nothing is added until the person says so.
export function reportIncident(draft) {
  reportIncident.draft = draft;
  location.hash = "#/brother-record";
  bus.emit("record:draft");
}

// A toast with an Undo button, kept for eight seconds.
export function undoToast(record, preview) {
  const host = document.querySelector("#toasts");
  if (!host) return;
  const el = h("div", { class: "toast undo-toast", role: "status" }, icon("check_circle", "sm"), h("span", { class: "grow" }, tt(record_level(record, preview) >= 1 ? afterLine(Date.now() / 1000) : { en: "Applied.", yue: "已套用。" }), record_level(record, preview) >= 1 ? h("b", { class: "nm-toast" }, t(` Narcissism +${pointsOf(record_level(record, preview))}, for good.`, ` 自戀 +${pointsOf(record_level(record, preview))}，永久。`)) : null, preview?.items?.length ? ` ${tt(preview.items[0].label)}${preview.items.length > 1 ? ` +${preview.items.length - 1}` : ""}` : ""),
    h("button", { class: "btn t sm", onClick: async () => { el.remove(); await undo(); } }, icon("undo", "sm"), t("Undo", "還原"), h("kbd", {}, SHORTCUTS.undo)));
  const level = record_level(record, preview);
  // It dropped something. If that started anything, it goes on the record while it is fresh.
  if (level >= 2) el.append(h("button", { class: "btn t sm", onClick: () => { el.remove(); reportIncident({ level, keys: (preview?.items ?? record.items ?? []).map((i) => i.key) }); } }, icon("gavel", "sm"), t("It started something", "搞出事")));
  el.dataset.ttl = String(level >= 2 ? 25000 : 8000);
  host.append(el);
  setTimeout(() => el.remove(), level >= 2 ? 25000 : 8000);
}

// ---- undo and redo --------------------------------------------------------------------------------------

export async function stackStep(kind) {
  if (safety.busy) return null;
  const list = kind === "undo" ? safety.undo : safety.redo;
  if (!list.length) {
    toast(kind === "undo" ? t("Nothing to undo.", "冇嘢可以還原。") : t("Nothing to redo.", "冇嘢可以重做。"));
    return null;
  }
  safety.busy = true;
  bus.emit("safety");
  try {
    if (safety.live) {
      if (!(await gate({ keys: list[0].items.map((i) => i.key) }, { level: list[0].impact ?? 0, name: list[0].items.map((i) => tt(i.label)).slice(0, 2).join(", ") }))) return null;
      const record = await guarded((extra, ctx) => (ctx.previewId ? rawPost("/api/changes/apply", { previewId: ctx.previewId, ...extra }) : rawPost(`/api/safety/${kind}`, { apply: true, ...extra })), { warned: true });
      if (!record) return null;
      await afterApply(record, null, kind === "undo" ? t("Undoing", "還原緊") : t("Redoing", "重做緊"));
      return record;
    }
    const preview = await rawPost(`/api/safety/${kind}`, { apply: false });
    const { reviewPreview } = await import("../../dock.js");
    return reviewPreview(preview, { title: kind === "undo" ? t("Undo this change", "還原呢項改動") : t("Redo this change", "重做呢項改動"), applyVia: (extra) => rawPost(`/api/safety/${kind}`, { previewId: preview.id, ...extra }) });
  } catch (error) {
    toast(errorText(error), "bad");
    return null;
  } finally {
    safety.busy = false;
    bus.emit("safety");
  }
}
export const undo = () => stackStep("undo");
export const redo = () => stackStep("redo");

// ---- quiet apply and apply later -------------------------------------------------------------------------

export async function scheduleDialog(body, { preview = null } = {}) {
  const input = { mode: "quiet", at: "", notBefore: "", notAfter: "" };
  const dlg = openDialog((close, render) => [
    h("h2", { class: "h2" }, t("Apply later", "遲啲再套用")),
    h("div", { class: "seg", role: "radiogroup", "aria-label": t("When", "幾時") },
      [["quiet", t("When the house is quiet", "屋企冇人用嗰陣")], ["at", t("At a set time", "喺指定時間")]].map(([id, label]) => h("button", { role: "radio", "aria-checked": String(input.mode === id), class: input.mode === id ? "on" : "", onClick: () => { input.mode = id; render(); } }, label))),
    input.mode === "at"
      ? h("label", { class: "field" }, h("span", {}, t("Time", "時間")), h("input", { type: "datetime-local", value: input.at, onInput: (e) => (input.at = e.target.value) }))
      : [h("p", { class: "muted" }, t("The change waits until nobody's devices are on the home Wi-Fi, then applies by itself. Nothing is stored about who was home.", "改動會等到冇人嘅裝置連住屋企 Wi-Fi，然後自動套用。唔會記錄邊個喺屋企。")),
        h("div", { class: "grid2" }, h("label", { class: "field" }, h("span", {}, t("Not before", "唔早過")), h("input", { type: "datetime-local", value: input.notBefore, onInput: (e) => (input.notBefore = e.target.value) })), h("label", { class: "field" }, h("span", {}, t("Not after", "唔遲過")), h("input", { type: "datetime-local", value: input.notAfter, onInput: (e) => (input.notAfter = e.target.value) })))],
    input.mode === "at" ? enoughNote(Math.max(2, preview?.impact?.level ?? 0)) : h("div", { class: "rec-note peace" }, icon("nights_stay", "sm"), h("span", {}, t("The peaceful way. This one is allowed even during a war, because nobody is on the Wi-Fi when it happens.", "最太平嘅做法。就算開緊戰都得，因為做嗰陣冇人用緊 Wi-Fi。"))),
    h("div", { class: "actions" }, h("button", { class: "btn o", onClick: () => close(null) }, t("Cancel", "取消")), h("button", { class: "btn f", onClick: () => close({ ...input }) }, icon("schedule", "sm"), t("Schedule it", "安排"))),
  ], { label: t("Apply later", "遲啲再套用") });
  const chosen = await dlg.closed;
  if (!chosen) return null;
  const when = chosen.mode === "at" ? { at: new Date(chosen.at).toISOString() } : { quiet: true, ...(chosen.notBefore ? { notBefore: new Date(chosen.notBefore).toISOString() } : {}), ...(chosen.notAfter ? { notAfter: new Date(chosen.notAfter).toISOString() } : {}) };
  if (chosen.mode === "at" && !chosen.at) return void toast(t("Pick a time first.", "請先揀時間。"), "bad");
  try {
    const out = await guarded(async (extra) => {
      // The four keys are asked for when the change is scheduled, as the server checks them then.
      const begin = await rawPost("/api/safety/confirm/begin", { schedule: body });
      if (begin.required && !extra.confirmation) throw Object.assign(new Error("keys"), { code: "CONFIRM_REQUIRED", data: { detail: { confirmation: begin } } });
      return rawPost("/api/safety/pending", { ...body, when, ...extra });
    }, { preview, warned: chosen.mode === "quiet" });
    if (out) toast(t("Scheduled. You can cancel it from History.", "已安排，可以喺「改動記錄」取消。"));
    bus.emit("safety");
    return out;
  } catch (error) {
    toast(errorText(error), "bad");
    return null;
  }
}

// ---- actions with an impact (restart a service, and so on) -------------------------------------------------

export async function runAction(name, body = {}, { title } = {}) {
  try {
    if (name !== "reboot" && !(await gate({ action: name, body }))) return null;
    const out = await guarded((extra) => rawPost(`/api/actions/${name}`, { ...body, ...extra }), { warned: true });
    if (out?.runId) openProgress(out.runId, title);
    return out;
  } catch (error) {
    if (error.code === "LAUNCH_REQUIRED") return launchSequence();
    toast(errorText(error), "bad");
    return null;
  }
}

// ---- the reboot: a missile launch -------------------------------------------------------------------------

export async function launchSequence() {
  let begin;
  try {
    begin = await rawPost("/api/safety/confirm/begin", { action: "reboot" });
  } catch (error) {
    toast(errorText(error), "bad");
    return null;
  }
  let proof = null;
  if (begin.required) {
    proof = await confirmDialog(begin, { level: 3 });
    if (!proof) return null;
  }
  let seq;
  try {
    seq = await rawPost("/api/safety/launch/begin", { confirmation: proof });
  } catch (error) {
    toast(errorText(error), "bad");
    return null;
  }
  return runLaunch(seq);
}

// What decides which buttons the countdown shows.
const countdownShape = (view) => `${view.state}:${view.countdownLeftMs != null && Math.ceil(view.countdownLeftMs / 1000) === 0}`;

function cdFill(view) {
  const fill = h("span", { class: "cd-fill" });
  const total = view.countdownMs || 10000;
  fill.style.setProperty("--p", String(Math.min(Math.max(1 - (view.countdownLeftMs ?? total) / total, 0), 1)));
  return fill;
}

function runLaunch(first) {
  return new Promise((resolve) => {
    let view = first;
    let code = "";
    let typed = "";
    let down = { 1: false, 2: false };
    let timer = null;
    let readyTimer = null;
    let runId = null;
    const base = `/api/safety/launch/${view.id}`;
    const step = async (path, body) => {
      try {
        view = { ...view, ...(await rawPost(`${base}/${path}`, body ?? {})) };
        if (view.code) code = view.code;
        dlg.render();
        return view;
      } catch (error) {
        toast(errorText(error), "bad");
        if (["LAUNCH_ABORTED", "LAUNCH_DONE", "LAUNCH_GONE"].includes(error.code)) finish(null);
        else if (error.code === "LAUNCH_CODE") { typed = ""; view = { ...view, attemptsLeft: error.data?.detail?.attemptsLeft ?? Math.max((view.attemptsLeft ?? 3) - 1, 0) }; dlg.render(); }
        return null;
      }
    };
    const finish = (value) => { clearInterval(timer); clearInterval(readyTimer); dlg.close(value); };
    const keyChange = async (which, state) => {
      if (down[which] === (state === "down")) return;
      down[which] = state === "down";
      try { view = { ...view, ...(await rawPost(`${base}/key`, { key: which, state })) }; } catch (error) { toast(errorText(error), "bad"); }
      dlg.render({ live: true });
      if (down[1] && down[2] && !readyTimer) {
        // The server wants both keys held together for a moment, so ask again until it agrees or a key is let go.
        readyTimer = setInterval(async () => {
          if (!(down[1] && down[2]) || view.state !== "code-ok") { clearInterval(readyTimer); readyTimer = null; return; }
          try { view = { ...view, ...(await rawPost(`${base}/keys-ready`)) }; clearInterval(readyTimer); readyTimer = null; dlg.render({ live: true }); } catch (error) { if (error.code !== "LAUNCH_KEYS") { clearInterval(readyTimer); readyTimer = null; toast(errText(error), "bad"); } }
        }, 400);
      }
    };
    const keyButton = (which) => h("button", { class: `launch-key ${down[which] ? "down" : ""}`, type: "button", "aria-pressed": String(down[which]), "aria-label": t(`Key ${which}: hold`, `匙 ${which}：撳住`),
      onPointerdown: (e) => { e.preventDefault(); keyChange(which, "down"); }, onPointerup: () => keyChange(which, "up"), onPointerleave: () => keyChange(which, "up"), onPointercancel: () => keyChange(which, "up"),
      onKeydown: (e) => { if ((e.key === " " || e.key === "Enter") && !e.repeat) { e.preventDefault(); keyChange(which, "down"); } }, onKeyup: (e) => { if (e.key === " " || e.key === "Enter") keyChange(which, "up"); } },
      icon("key", "lg"), h("span", {}, t(`KEY ${which}`, `匙 ${which}`)));
    const dlg = openDialog((close) => {
      const st = view.state;
      const left = view.countdownLeftMs != null ? Math.ceil(view.countdownLeftMs / 1000) : null;
      return [
        h("div", { class: "launch" },
          h("div", { class: "launch-head" }, h("span", { class: "launch-led on" }), h("h2", { class: "h2 disp" }, t("Router reboot: launch control", "路由器重啟：發射控制")), h("span", { class: `launch-state` }, st)),
          enoughNote(3),
          whyLine(safety.owner === true),
          h("div", { class: "launch-board", "aria-live": "polite" },
            h("div", { class: `panel-cover ${st === "covered" ? "closed" : "open"}` }, h("div", { class: "cover-plate" }, st === "covered" ? t("SAFETY COVER", "安全蓋") : t("COVER OPEN", "蓋已打開")),
              st === "covered" ? h("button", { class: "btn d", onClick: () => step("open-cover") }, icon("lock_open", "sm"), t("Lift the cover", "打開安全蓋")) : null),
            st === "cover-open" ? h("div", { class: "arm" }, h("button", { class: "arm-switch", onClick: () => step("arm"), "aria-label": t("Arm", "武裝") }, h("span", { class: "arm-knob" }), h("b", {}, t("ARM", "武裝"))), h("p", { class: "muted" }, t("Flip the switch to get the launch code.", "撥動開關攞發射密碼。"))) : null,
            st === "armed" ? h("div", { class: "code-card" }, h("div", { class: "k" }, t("Launch code", "發射密碼")), h("div", { class: "code-show mono" }, code), h("label", { class: "field" }, h("span", {}, t("Type the code back", "輸入返密碼")), h("input", { type: "text", autocomplete: "off", spellcheck: "false", value: typed, maxlength: "12", onInput: (e) => (typed = e.target.value.toUpperCase()) })), h("button", { class: "btn f", onClick: () => step("code", { code: typed }) }, icon("password", "sm"), t("Enter code", "輸入密碼")), view.attemptsLeft != null ? h("div", { class: "t2" }, t(`${view.attemptsLeft} tries left`, `仲有 ${view.attemptsLeft} 次機會`)) : null) : null,
            st === "code-ok" || st === "keys-held" ? h("div", { class: "keys-row" }, h("p", { class: "muted" }, t("Hold both keys at the same time.", "同時撳住兩把匙。")), h("div", { class: "keys-pair" }, keyButton(1), keyButton(2)), st === "keys-held" ? h("button", { class: "btn d", onClick: () => step("countdown") }, icon("timer", "sm"), t("Start the countdown", "開始倒數")) : null) : null,
            st === "countdown" ? h("div", { class: "countdown-big", role: "timer" }, h("div", { class: "cd-num" }, left == null ? "" : String(left)), h("div", { class: "cd-bar" }, cdFill(view)), h("button", { class: "btn abort", onClick: async () => { try { await rawPost(`${base}/abort`); } catch {} finish(null); } }, icon("front_hand", "lg"), t("ABORT", "中止")), left === 0 ? h("button", { class: "big-red", onClick: async () => { const out = await step("launch"); if (out) { runId = out.runId; finish(runId); } } }, t("LAUNCH", "發射")) : h("button", { class: "big-red", disabled: true }, t("LAUNCH", "發射"))) : null),
          st === "covered" || st === "cover-open" || st === "armed" || st === "code-ok" || st === "keys-held" ? h("div", { class: "actions" }, h("button", { class: "btn o", onClick: async () => { try { await rawPost(`${base}/abort`); } catch {} finish(null); } }, t("Stand down", "取消發射"))) : null),
      ];
    }, { label: t("Reboot launch control", "重啟發射控制") });
    dlg.sheet.classList.add("launch-sheet");
    timer = setInterval(async () => {
      if (view.state !== "countdown") return;
      const before = countdownShape(view);
      try { view = { ...view, ...(await api.get(base)) }; } catch {}
      // While only the number moves, change just the number and the bar, so Abort stays put under
      // the pointer and a press on it is never lost to a redraw.
      const number = dlg.sheet.querySelector(".cd-num");
      if (!number || countdownShape(view) !== before) return void dlg.render({ live: true });
      number.textContent = view.countdownLeftMs == null ? "" : String(Math.ceil(view.countdownLeftMs / 1000));
      patch(dlg.sheet.querySelector(".cd-bar"), cdFill(view));
    }, 500);
    dlg.closed.then(async (value) => {
      clearInterval(timer);
      if (typeof value === "string" || view.runId) {
        const id = typeof value === "string" ? value : view.runId;
        const progress = openProgress(id, t("Router reboot", "路由器重啟"));
        await progress.closed;
        resolve(id);
      } else resolve(null);
    });
  });
}

// ---- the top bar: Live or Review, undo and redo, the allowance chip ------------------------------------------

export function mountBar(host, { onOpenHistory } = {}) {
  const live = h("div", { class: "seg live-switch", role: "radiogroup", "aria-label": t("Change mode", "改動模式") });
  const undoBtn = h("button", { class: "icb", "aria-label": t("Undo (Ctrl+Z)", "還原（Ctrl+Z）"), title: t(`Undo (${SHORTCUTS.undo})`, `還原（${SHORTCUTS.undo}）`), onClick: undo }, icon("undo"));
  const redoBtn = h("button", { class: "icb", "aria-label": t("Redo (Ctrl+Shift+Z)", "重做（Ctrl+Shift+Z）"), title: t(`Redo (${SHORTCUTS.redo} or ${SHORTCUTS.redoAlt})`, `重做（${SHORTCUTS.redo} 或 ${SHORTCUTS.redoAlt}）`), onClick: redo }, icon("redo"));
  const chip = h("button", { class: "chip allow-chip", onClick: () => onOpenHistory?.("household"), title: t("Open the household", "開啟屋企設定") });
  let shown = "";
  const draw = () => {
    undoBtn.disabled = !safety.undo.length || safety.busy;
    redoBtn.disabled = !safety.redo.length || safety.busy;
    const c = chipText(safety.allowance, safety.presence);
    const level = safety.allowance?.configured === false ? 0 : (safety.allowance?.allowed ?? 0);
    // The allowance is re-read every half minute: redraw only when something on the bar changed.
    const now = JSON.stringify([safety.live, level, t(c.en, c.yue), c.tone, t("Live", "即時"), t("Review", "檢查")]);
    if (now === shown) return;
    shown = now;
    patch(live, ...[[true, t("Live", "即時"), "bolt"], [false, t("Review", "檢查"), "fact_check"]].map(([on, label, ic]) => h("button", { role: "radio", "aria-checked": String(safety.live === on), class: safety.live === on ? "on" : "", onClick: () => setLiveMode(on) }, icon(ic, "sm"), label)));
    patch(chip, levelBadge(level, { label: false }), h("span", {}, t(c.en, c.yue)));
    chip.dataset.state = c.tone;
  };
  draw();
  host.append(chip, live, undoBtn, redoBtn);
  const off = [bus.on("safety", draw), bus.on("lang", draw), bus.on("changed", refreshAllowance)];
  refreshAllowance();
  // Level 4 opened for a while: how long is left, and one press to lock it again.
  const opened = h("button", { class: "chip l4-open", hidden: true, title: t("Lock Level 4 again now", "而家鎖返第 4 級"), onClick: () => lockL4() });
  host.prepend(opened);
  const drawL4 = () => {
    const open = l4.unlockedUntil && Date.parse(l4.unlockedUntil) > Date.now();
    opened.hidden = !open;
    if (open) opened.replaceChildren(icon("lock_open", "sm"), h("span", {}, t(`Level 4 open ${minutesLeft(l4.unlockedUntil)}, lock now`, `第 4 級開緊 ${minutesLeft(l4.unlockedUntil)}，而家鎖`)));
    else if (l4.unlockedUntil) setL4({ unlockedUntil: null });
  };
  const l4Tick = setInterval(drawL4, 1000);
  off.push(bus.on("l4", drawL4), () => clearInterval(l4Tick));
  api.get("/api/safety/l4").then(setL4, () => {});
  const poll = setInterval(refreshAllowance, 30000);
  return () => { off.forEach((f) => f()); clearInterval(poll); };
}

// ---- finding the run a change started ---------------------------------------------------------------------

// Watches the list of runs for the one this change creates (it appears once the keys pass).
export function watchRun({ previewId = null, since = Date.now() - 1500, onFound }) {
  let stopped = false;
  (async () => {
    while (!stopped) {
      try {
        const { items } = await api.get("/api/safety/runs");
        const run = items.find((r) => (previewId ? r.meta?.previewId === previewId : Date.parse(r.startedAt) >= since) && !seen.has(r.id));
        if (run) { seen.add(run.id); stopped = true; onFound(run); return; }
      } catch {}
      await wait(250);
    }
  })();
  return () => { stopped = true; };
}
const seen = new Set();
export const markSeen = (id) => seen.add(id);

// Runs `fn`; the progress dialog opens by itself as soon as the change has really started.
export async function withProgress(fn, { previewId = null, title, preview = null } = {}) {
  const stop = watchRun({ previewId, onFound: (run) => openProgress(run.id, title, preview) });
  try {
    return await fn();
  } finally {
    stop();
  }
}

// ---- every other screen: the same keys, with no change to those screens ----------------------------------------

// Wraps api.post so a feature that posts a change, an action or a reboot gets the four keys, the
// household's say and the launch sequence without knowing about them.
export function installApiGuard() {
  if (api.__guarded) return;
  api.__guarded = true;
  api.post = async (url, body = {}) => {
    if (/^\/api\/(safety|changes\/(live|preview)|login|logout|setup)/.test(url)) return RAW_POST(url, body);
    const action = /^\/api\/actions\/([^/?]+)$/.exec(url)?.[1];
    const query = url === "/api/changes/apply" && body.previewId ? { previewId: body.previewId } : action && action !== "reboot" ? { action: decodeURIComponent(action), body } : null;
    if (query && !(await gate(query))) throw Object.assign(new Error(t("Cancelled.", "已取消。")), { code: "CANCELLED" });
    try {
      const out = await RAW_POST(url, body);
      if (/^\/api\/(changes\/apply|actions\/)/.test(url)) refreshUndo();
      return out;
    } catch (error) {
      if (error.code === "LAUNCH_REQUIRED") {
        const id = await launchSequence();
        if (id) return { ok: true, runId: id, message: t("Reboot sent.", "已送出重啟。") };
        throw Object.assign(new Error(t("Cancelled.", "已取消。")), { code: "CANCELLED" });
      }
      if (!["CONFIRM_REQUIRED", "ALLOWANCE", "L4_LOCKED"].includes(error.code)) throw error;
      const out = await withProgress(() => guarded((extra) => RAW_POST(url, { ...body, ...extra }), { previewId: body.previewId, warned: Boolean(query) }, error), { previewId: body.previewId ?? null });
      if (out === null) throw Object.assign(new Error(t("Cancelled.", "已取消。")), { code: "CANCELLED" });
      refreshUndo();
      return out;
    }
  };
}

// ---- a level badge on every rated control, on every screen ------------------------------------------------------

// Watches the page for setting rows and adds the entry's impact badge beside its name.
export function mountBadges(entries) {
  const decorate = (root) => {
    const rows = root.matches?.(".setting[id^='s-']") ? [root] : [...(root.querySelectorAll?.(".setting[id^='s-']") ?? [])];
    if (!rows.length) return;
    const byId = new Map(entries().map((e) => [e.id, e]));
    for (const row of rows) {
      const title = row.querySelector(".t1");
      const entry = byId.get(row.id.slice(2));
      if (!title || !entry?.impact) continue;
      if (!title.querySelector(".lvl")) title.append(" ", levelBadge(entry.impact.level, { label: entry.impact.level > 0 }));
      // The warning under the setting itself, before anybody touches it.
      const at = title.parentNode;
      const old = at.querySelector(":scope > .rec-note");
      const note = lots() || entry.impact.level >= 2 ? enoughNote(entry.impact.level, { keys: [entry.key] }) : null;
      if (note) note.dataset.keep = "";
      if (old && note && old.textContent === note.textContent) continue;
      old?.remove();
      if (note) at.append(note);
    }
  };
  const observer = new MutationObserver((records) => {
    for (const r of records) for (const n of r.addedNodes) if (n.nodeType === 1) decorate(n);
  });
  observer.observe(document.body, { childList: true, subtree: true });
  decorate(document.body);
  const off = bus.on("record", () => decorate(document.body));
  return () => { observer.disconnect(); off(); };
}

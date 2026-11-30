// What somebody at home may make up about you, and what to think about first.
// Nobody really said any of these words; every one is shown with a "made up" stamp.
// Needs no browser except for the one switch at the end.

const w = (en, yue) => ({ en, yue });

// A meeting that dies in the middle of work.
export const WORK_WORDS = [
  w("You cut my meeting off.", "你搞到我開會斷線。"),
  w("My boss saw me freeze.", "老細見住我個畫面停咗。"),
  w("I was presenting.", "我正喺度做緊簡報。"),
  w("You cost me my job.", "你累我冇咗份工。"),
  w("I was about to speak.", "我啱啱先想開口。"),
  w("The client hung up because of you.", "個客收線都係因為你。"),
  w("They think I walked out.", "佢哋以為我走咗。"),
  w("I lost the whole document.", "成份文件冇晒。"),
  w("You picked this minute.", "你專登揀呢一分鐘。"),
  w("Now I have to work all night.", "搞到我要做通宵。"),
  w("You don't respect my work.", "你唔尊重我份工。"),
  w("You are never the one on a call.", "要開會嗰個次次都唔係你。"),
];

// Level 2: a short drop, big words.
export const SHORT_WORDS = [
  w("Again?", "又嚟？"),
  w("You always do this.", "次次都係你。"),
  w("I was winning.", "我就贏㗎喇。"),
  w("You can't leave anything alone.", "你乜都要搞一餐。"),
  w("It was one minute from finished.", "差一分鐘就搞掂。"),
  w("You could have asked.", "問聲都得啩。"),
  w("The film was at the best part.", "套戲啱啱最好睇。"),
  w("You are bored, so we all suffer.", "你悶，我哋就要陪你受罪。"),
];

// Level 3: everything stops.
export const STOP_WORDS = [
  w("You broke the whole house.", "你搞冧晒成間屋。"),
  w("You never tell anyone.", "你從來唔會講聲。"),
  w("You think the house is your toy.", "你當間屋係你嘅玩具。"),
  w("Nothing works when you are here.", "有你喺度就乜都壞。"),
  w("It was fine until you woke up.", "你未起身之前乜都好好地。"),
  w("You like it when we wait.", "你最鍾意睇住我哋等。"),
  w("I am telling everyone.", "我話畀所有人知。"),
  w("You should pay for my data.", "我啲數據錢你畀。"),
];

// Level 4: it stays changed, so the words are about who you are.
export const STAY_WORDS = [
  w("Selfish!", "自私！"),
  w("You only think of yourself.", "你淨係諗自己。"),
  w("You never asked anyone.", "冇問過人。"),
  w("Control freak.", "控制狂。"),
  w("Everything worked before you touched it.", "你未掂之前乜都好好地。"),
  w("You did it on purpose.", "你特登㗎。"),
  w("You think you own the internet.", "你以為個網係你嘅。"),
  w("Inconsiderate.", "唔識為人諗。"),
  w("You ruined my whole week.", "你搞衰我成個禮拜。"),
  w("I can't live with you.", "同你住唔到。"),
  w("You never say sorry.", "你從來唔認錯。"),
  w("You locked me out of my own house.", "我自己屋企你都鎖我出去。"),
  w("You did it because you hate me.", "你憎我先咁做。"),
  w("You care more about the router than me.", "部路由器都緊要過我。"),
];

export const WORD_SETS = { 2: SHORT_WORDS, 3: STOP_WORDS, 4: STAY_WORDS };
export const WORDS_SHOWN = { 2: 3, 3: 5, 4: 8 };

// True things to think about. These are questions, not words anybody invented.
export const THINK = {
  meeting: w("Could he be in a meeting right now?", "佢而家會唔會開緊會？"),
  wait: w("Can this wait until he finishes work?", "可唔可以等佢放工先？"),
  told: w("Did you tell him first?", "你有冇講聲先？"),
  restore: w("Who puts it back if it goes wrong?", "如果出事，邊個改返？"),
  devices: w("Who joins every device again, and when?", "邊個逐部裝置連返，幾時做？"),
};
const THINK_FOR = { 2: ["meeting", "told"], 3: ["meeting", "wait", "restore"], 4: ["told", "devices", "restore"] };
const THINK_AT_WORK = { 2: ["meeting", "wait"], 3: ["meeting", "wait", "told"], 4: ["meeting", "wait", "devices"] };
export const thinkFirst = (level, atWork = false) => ((atWork ? THINK_AT_WORK : THINK_FOR)[level] ?? []).map((id) => THINK[id]);

// Somebody's working hours, from the weekly schedule that was read and nothing else.
export const someoneAtWork = (allowance) => (allowance?.people ?? []).find((p) => p.block?.kind === "work") ?? null;

// The words for one warning. During work the meeting leads; otherwise one meeting
// line comes along on Level 2 and 3, because a call can be at any time. `turn`
// moves through the pool so the next warning does not repeat the last one.
export function pickWords(level, { atWork = false, turn = 0 } = {}) {
  const own = WORD_SETS[level];
  if (!own) return [];
  const n = WORDS_SHOWN[level];
  const meeting = atWork ? Math.ceil(n * 0.6) : level === 4 ? 0 : 1;
  const take = (list, count) => Array.from({ length: count }, (_, i) => list[(turn * count + i) % list.length]);
  return [...take(WORK_WORDS, meeting), ...take(own, n - meeting)];
}

const KEY = "mar.madeupwords";
const TURN = "mar.madeupwords.turn";
export const wordsOn = () => { try { return localStorage.getItem(KEY) !== "off"; } catch { return true; } };
export const setWordsOn = (on) => { try { localStorage.setItem(KEY, on ? "on" : "off"); } catch {} };
export const nextTurn = () => { try { const n = (Number(localStorage.getItem(TURN)) || 0) % 1000; localStorage.setItem(TURN, String(n + 1)); return n; } catch { return 0; } };

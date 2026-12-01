// A copy of the data in public/js/features/change-safety/narcissism-model.js, taken while that file was on
// its way to main. Once it is there, replace this with an import, as words.mjs does.
const w = (en, yue) => ({ en, yue });

// How much of it you get, per level of madness.
export const POINTS = [0, 1, 5, 20, 100];
export const pointsOf = (level) => POINTS[Math.min(Math.max(Math.trunc(Number(level)) || 0, 0), 4)];

export const METER_TITLE = w("Narcissism meter", "自戀表");
export const METER_PERMANENT = w("Truly permanent. Undo puts the setting back, never this: he brings up the past from years ago.", "真係永久。還原到設定，還原唔到呢個：幾年前嘅嘢佢都會翻出嚟講。");
export const METER_GUESS = w("a household joke, not a diagnosis", "屋企講笑，唔係診斷");

// From, icon, what you get at that height. The last one has no end.
export const RANKS = [
  [0, "bedtime", w("Nothing yet. He has not started talking.", "未有。佢仲未開口。")],
  [1, "campaign", w("It comes up at breakfast.", "食早餐會提起。")],
  [10, "record_voice_over", w("It comes up at every meal.", "餐餐都提。")],
  [50, "theater_comedy", w("Full speeches, with the dates.", "成篇演講，連日期。")],
  [150, "crown", w("The house has a king, and it is not you.", "屋企有個皇帝，唔係你。")],
  [400, "public", w("The world turns around him, and you stopped it.", "個世界圍住佢轉，而你整停咗。")],
  [1000, "rocket_launch", w("The universe is his Wi-Fi.", "宇宙就係佢嘅 Wi-Fi。")],
];
export function rankOf(total) {
  const n = Math.max(0, Number(total) || 0);
  let i = 0;
  while (i + 1 < RANKS.length && n >= RANKS[i + 1][0]) i += 1;
  const next = RANKS[i + 1]?.[0] ?? null;
  return { index: i, icon: RANKS[i][1], text: RANKS[i][2], next, part: next === null ? 1 : (n - RANKS[i][0]) / (next - RANKS[i][0]) };
}
export const gainText = (level) => w(`Narcissism you will get: +${pointsOf(level)}, for good. Undo does not take it back.`, `你會食到嘅自戀：+${pointsOf(level)}，永久。還原都收唔返。`);

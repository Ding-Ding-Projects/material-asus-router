// The network: every task group is a line, every screen is a station. Built from the one
// navigation map (nav-model.js), so the rail, the sign, the full map and the phone bar agree.
// Plain data and pure functions: no page access.
import { INTERCHANGES, NAV_GROUPS, groupOf } from "../nav-model.js";

// [{ group, items }] from nav-model's sections() into lines with numbered stations.
export function buildNetwork(sections) {
  const lines = sections.map(({ group, items }) => ({
    id: group.id,
    letter: group.line,
    icon: group.icon,
    label: group.label,
    stations: items.map((d, i) => ({ id: d.id, icon: d.icon, label: d.label, line: group.id, letter: group.line, n: i + 1, code: `${group.line}${i + 1}` })),
  }));
  const byId = new Map(lines.flatMap((l) => l.stations.map((s) => [s.id, s])));
  return { lines, byId };
}

let net = buildNetwork([]);
export const setNetwork = (sections) => (net = buildNetwork(sections));
export const network = () => net;
export const stationOf = (id) => net.byId.get(id) ?? null;
export const lineOf = (id) => net.lines.find((l) => l.id === stationOf(id)?.line) ?? null;
export const codeOf = (id) => stationOf(id)?.code ?? "";

// The line a screen is on even before the network is known (sign-in, loading).
export const lineIdOf = (id, declared) => stationOf(id)?.line ?? groupOf(id, declared);
export const letterOf = (lineId) => NAV_GROUPS.find((g) => g.id === lineId)?.line ?? "";

// The stations before and after, and at a terminus the next line's end, so the ends of the sign always lead somewhere.
export function neighbours(id, from = net) {
  const all = from.lines.flatMap((l) => l.stations);
  const i = all.findIndex((s) => s.id === id);
  if (i < 0 || all.length < 2) return { previous: null, next: null };
  return { previous: all[(i - 1 + all.length) % all.length], next: all[(i + 1) % all.length] };
}

// Screens on other lines that go with this one; never itself, never its own line.
export function interchanges(id, from = net) {
  const here = from.byId.get(id);
  if (!here) return [];
  return (INTERCHANGES[here.line] ?? []).map((x) => from.byId.get(x)).filter((s) => s && s.line !== here.line);
}

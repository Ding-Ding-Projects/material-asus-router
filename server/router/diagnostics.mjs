import { performance } from "node:perf_hooks";
import { parsePing } from "../features/latency-monitor/ping.mjs";
import { readDomain } from "./domains.mjs";
import { hostTarget } from "./shell.mjs";

const TARGETS = ["1.1.1.1", "8.8.8.8"];
const LOG_LINES = 50;
const MIN_INTERVAL_MS = 5000;

async function probe(ctx, target) {
  try {
    const { stdout, code } = await ctx.exec("ping -c 3 -W 2 " + hostTarget(target), { timeoutMs: 12000 });
    const { sent, got, loss, min, avg, max, error } = parsePing(stdout, { code });
    if (!error) return { target, available: true, sent, received: got, lossPercent: loss, minMs: min, avgMs: avg, maxMs: max };
  } catch {
    // Keep the other observations usable when a single command cannot run.
  }
  return { target, available: false };
}

export function createRouterDiagnostics(getContext) {
  let running = false;
  let nextAllowedAt = 0;

  return async function readDiagnostics() {
    if (running || performance.now() < nextAllowedAt) {
      throw Object.assign(new Error("Diagnostics are busy. Try again in a few seconds."), { status: 429, code: "DIAGNOSTICS_BUSY" });
    }
    running = true;
    try {
      const ctx = await getContext();
      const startedAt = new Date().toISOString();
      const [logs, ...latency] = await Promise.all([
        readDomain("logs", ctx, { lines: LOG_LINES }).catch(() => ({ available: false, lines: [] })),
        ...TARGETS.map((target) => probe(ctx, target)),
      ]);
      return {
        source: "router",
        startedAt,
        finishedAt: new Date().toISOString(),
        latency,
        logs: { available: logs.available, limit: LOG_LINES, lines: logs.lines },
      };
    } finally {
      nextAllowedAt = performance.now() + MIN_INTERVAL_MS;
      running = false;
    }
  };
}

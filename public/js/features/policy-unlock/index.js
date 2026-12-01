// The ten-minute opening. The router is locked by policy; the owner can open it
// for exactly ten minutes by winning a short whack-a-mole round and then passing
// the two-key super confirmation. The server holds the timer, so the opening
// ends even if this page is closed, and a restart always comes back locked.
const NAV = (globalThis.marNav ??= {});

const asSuper = (ctx, detail) =>
  new Promise((resolve) => {
    const request = { ...detail, claimed: false, respond: resolve };
    ctx.bus.emit("superconfirm:ask", request);
    if (!request.claimed) resolve(null);
  });

// A short, deliberately physical round: six moles in thirty seconds. The server
// checks both the count and the elapsed time, so a bare POST does not pass.
function play(ctx, challenge) {
  const { h, icon, t } = ctx;
  return new Promise((resolve) => {
    const TOTAL = challenge.windowMs;
    const state = { hits: 0, mole: -1, started: 0, running: false, left: TOTAL, done: false };
    let timers = [];
    let settled = false;
    let onKey = null;
    let close = null;

    const clearTimers = () => {
      for (const id of timers) clearInterval(id);
      timers = [];
    };
    const settle = (value) => {
      if (settled) return;
      settled = true;
      clearTimers();
      if (onKey) document.removeEventListener("keydown", onKey);
      resolve(value);
    };

    const dialog = ctx.openDialog((closer) => {
      close = closer;
      const status = h("p", { class: "pw-status", role: "status" });
      const meter = h("div", { class: "pw-meter" }, h("i", {}));
      const count = h("span", {}, "0");
      const score = h("strong", { class: "pw-score" }, count, ` / ${challenge.requiredHits}`);
      const clock = h("span", { class: "pw-clock" }, `${Math.ceil(TOTAL / 1000)}s`);
      const grid = h("div", { class: "pw-grid", role: "grid", "aria-label": t("Whack-a-mole board", "扑傻瓜板") });

      const holes = Array.from({ length: challenge.holes }, (_, index) =>
        h("button", { type: "button", class: "pw-hole", role: "gridcell", "aria-label": `${t("Hole", "洞")} ${index + 1}`, onClick: () => hit(index) }));

      const setMole = (index) => {
        state.mole = index;
        holes.forEach((hole, i) => {
          hole.classList.toggle("up", i === index);
          hole.setAttribute("aria-label", i === index ? `${t("Hole", "洞")} ${i + 1}, ${t("mole", "傻瓜")}` : `${t("Hole", "洞")} ${i + 1}`);
        });
        status.textContent = index >= 0 ? t(`Mole up in hole ${index + 1}.`, `傻瓜喺第 ${index + 1} 個洞。`) : "";
      };

      const end = (value) => {
        if (state.done) return;
        state.done = true;
        state.running = false;
        clearTimers();
        setMole(-1);
        close(value);
      };

      const tick = () => {
        state.left = Math.max(0, TOTAL - (Date.now() - state.started));
        clock.textContent = `${Math.ceil(state.left / 1000)}s`;
        meter.firstChild.style.width = `${Math.max(0, Math.min(100, (state.left / TOTAL) * 100))}%`;
        if (state.left <= 0) end({ hits: state.hits, timedOut: true });
      };

      function hit(index) {
        if (!state.running || state.done || index !== state.mole) return;
        state.hits += 1;
        count.textContent = String(state.hits);
        setMole(-1);
        if (state.hits >= challenge.requiredHits) {
          status.textContent = t("Enough. Finishing.", "夠數。完成。");
          end({ hits: state.hits, elapsedMs: Date.now() - state.started });
        }
      }

      const startBtn = h("button", { class: "btn f", onClick: start }, icon("play_arrow", "sm"), t("Start", "開始"));

      function start() {
        if (state.running || state.done) return;
        state.running = true;
        state.hits = 0;
        state.started = Date.now();
        state.left = TOTAL;
        count.textContent = "0";
        startBtn.hidden = true;
        status.textContent = t("Go. Click a hole with a mole, or press its number.", "開始。見到傻瓜就撳個洞，或者按號碼。");
        setMole(Math.floor(Math.random() * challenge.holes));
        timers.push(
          setInterval(() => {
            if (!state.running) return;
            const next = Math.floor(Math.random() * challenge.holes);
            setMole(next === state.mole ? (next + 1) % challenge.holes : next);
          }, 900),
        );
        timers.push(setInterval(tick, 200));
        grid.querySelector(".pw-hole")?.focus();
      }

      onKey = (event) => {
        if (!state.running || state.done || event.repeat) return;
        const n = Number(event.key);
        if (!Number.isInteger(n) || n < 1 || n > challenge.holes) return;
        event.preventDefault();
        hit(n - 1);
      };
      document.addEventListener("keydown", onKey);

      grid.append(...holes);

      return [
        h("h2", { class: "h2" }, icon("sports_esports", "sm"), " ", t("Wake up check", "清醒測試")),
        h("p", { class: "muted" }, t(
          `This opens every restriction on the router for 10 minutes. Hit ${challenge.requiredHits} moles within ${Math.round(TOTAL / 1000)} seconds to show you meant it.`,
          `呢個會開放路由器所有限制 10 分鐘。${Math.round(TOTAL / 1000)} 秒內扑中 ${challenge.requiredHits} 隻傻瓜，證明你係認真。`,
        )),
        h("div", { class: "pw-head" }, score, clock),
        meter,
        grid,
        status,
        h("div", { class: "actions" }, h("button", { class: "btn o", onClick: () => close(null) }, t("Cancel", "取消")), startBtn),
      ];
    }, { label: ctx.t("Wake up check", "清醒測試") });

    dialog.closed.then((value) => settle(value ?? null));
  });
}

function applyPolicy(ctx, policy) {
  ctx.state.policy = policy;
  ctx.navigate(ctx.state.route ?? "overview", { replace: true, keepScroll: true });
}

async function open(ctx) {
  const { api, t, toast } = ctx;
  if (ctx.state.me?.role !== "owner") return toast(t("Only the owner can unlock the router.", "只有擁有者可以解鎖路由器。"), "bad");
  if (ctx.state.policy?.unlock?.active) return toast(t("The router is already unlocked.", "路由器已經解鎖。"), "warn");

  let challenge;
  try {
    challenge = await api.get("/api/policy/challenge");
  } catch (error) {
    return toast(error.message, "bad");
  }

  let round = await play(ctx, challenge);
  while (round && round.hits < challenge.requiredHits) {
    const again = await ctx.confirmDialog({
      title: t("Not enough moles", "傻瓜唔夠數"),
      body: t(`You hit ${round.hits} of ${challenge.requiredHits}. Play another round, or stop here.`, `你扑中咗 ${round.hits} 隻，要 ${challenge.requiredHits} 隻。可以再玩一局，或者喺度停。`),
      confirm: t("Play again", "再玩一局"),
    });
    if (!again) return toast(t("Nothing was unlocked.", "冇解鎖任何嘢。"));
    try {
      challenge = await api.get("/api/policy/challenge");
    } catch (error) {
      return toast(error.message, "bad");
    }
    round = await play(ctx, challenge);
  }
  if (!round) return toast(t("Nothing was unlocked.", "冇解鎖任何嘢。"));

  const token = await asSuper(ctx, {
    action: "policy:unlock",
    title: t("Unlock the router for 10 minutes", "解鎖路由器 10 分鐘"),
    affects: [
      t("These locks have one purpose: so your brother doesn't get mad. Nothing else. You are in control.", "呢啲鎖得一個用途：唔好畀你兄弟嬲，冇第二樣。話事嘅係你。"),
      t("Every router setting becomes changeable for 10 minutes, including the ones that can slow the Wi-Fi or the internet.", "10 分鐘內所有路由器設定都改得，包括會拖慢 Wi-Fi 或者上網嘅設定。"),
      t("Every change still gets a preview, a read-back and one-click undo, and it is recorded with your name.", "每次改動照樣有預覽、讀返同埋一鍵還原，亦會記錄你個名。"),
      t("The opening ends by itself after 10 minutes. A restart locks it at once.", "10 分鐘後自動結束。程式重開即刻上鎖。"),
    ],
  });
  if (!token) return toast(t("Cancelled. Nothing was unlocked.", "已取消，冇解鎖任何嘢。"));

  try {
    const out = await api.post("/api/policy/unlock", { token, challengeId: challenge.id, hits: round.hits, elapsedMs: round.elapsedMs });
    applyPolicy(ctx, out.policy);
    toast(t("Unlocked for 10 minutes. Every restriction is off until it ends.", "已解鎖 10 分鐘。完之前所有限制都關咗。"));
  } catch (error) {
    toast(error.message, "bad");
  }
}

async function lock(ctx) {
  const { api, t, toast } = ctx;
  if (ctx.state.me?.role !== "owner") return toast(t("Only the owner can lock the router.", "只有擁有者可以鎖路由器。"), "bad");
  try {
    const out = await api.post("/api/policy/lock", {});
    applyPolicy(ctx, out.policy);
    toast(t("Locked now. Every restriction is back, so your brother doesn't get mad.", "已經上鎖，所有限制返晒嚟，等你兄弟唔好嬲。"));
  } catch (error) {
    toast(error.message, "bad");
  }
}

// When the clock runs out, the page is told without needing a reload.
function watch(ctx) {
  return setInterval(async () => {
    const opening = ctx.state.policy?.unlock;
    if (!opening?.active || Date.now() < opening.until) return;
    try {
      const out = await ctx.api.get("/api/policy");
      applyPolicy(ctx, out.policy);
      ctx.toast(ctx.t("The 10 minutes are over. The router is locked again.", "10 分鐘完咗，路由器已經再上鎖。"));
    } catch {}
  }, 5000);
}

export default {
  id: "policy-unlock",
  overlays: [
    {
      id: "policy-unlock.api",
      mount(ctx) {
        NAV.policyUnlock = { open: () => open(ctx), lock: () => lock(ctx) };
        const timer = watch(ctx);
        return () => {
          clearInterval(timer);
          delete NAV.policyUnlock;
        };
      },
    },
  ],
  toolbar: [{ id: "policy-unlock.toggle", icon: "lock_open", label: { en: "Unlock or lock the router", yue: "解鎖或者鎖住路由器" }, onClick: (ctx) => (ctx.state.policy?.unlock?.active ? lock(ctx) : open(ctx)) }],
  commands: [
    { id: "policy-unlock.open", icon: "lock_open", label: { en: "Unlock the router for 10 minutes", yue: "解鎖路由器 10 分鐘" }, keywords: "unlock policy read-only restrictions whack mole", run: (ctx) => open(ctx) },
    { id: "policy-unlock.lock", icon: "lock", label: { en: "Lock the router now", yue: "而家鎖住路由器" }, keywords: "lock policy read-only", run: (ctx) => lock(ctx) },
  ],
};

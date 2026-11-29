import assert from "node:assert/strict";
import { test } from "node:test";
import { startApp } from "../helpers.mjs";

test("overnight limits follow the start day and exact entity state", async () => {
  const t = await startApp();
  try {
    const device = "198.51.100.103";
    const path = "/api/x/qos-pro/limit-conditions";
    t.router.nvram.qos_type = "2";
    t.router.nvram.qos_enable = "1";
    let actual = "Quiet";
    t.app.safety.household.haState = async id => {
      assert.equal(id, "sensor.mode");
      return actual;
    };
    const saved = await t.owner.post(path, { device, days: [1], start: "22:00", end: "07:00", entity: "sensor.mode", expected: "Quiet" });
    assert.equal(saved.status, 200, saved.text);
    async function check(day, hour, on) {
      await t.app.limitConditions.tick(new Date(2024, 0, day, hour));
      assert.equal(t.router.nvram.qos_bw_rulelist, "<" + on + ">" + device + ">20000>5000", (await t.owner.get(path)).data.status);
    }
    await check(1, 21, 0);
    await check(1, 22, 1);
    actual = "unknown";
    await check(2, 1, 1);
    actual = "quiet";
    await check(2, 1, 0);
    actual = "Quiet";
    await check(2, 6, 1);
    await check(2, 7, 0);
    assert.equal((await t.owner.post(path, { device, remove: true })).status, 200);
    await check(8, 22, 0);
  } finally { await t.stop(); }
});

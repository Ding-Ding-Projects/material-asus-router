// Data folders: where the app keeps its own data, how big it is, its local
// history, and how the place is chosen. In a container the folder is a fixed
// volume, so the choice is made when it is deployed and this screen says where
// and how; run directly, DATA_DIR decides.
import { repoOf } from "../kit.mjs";

const ID = "data-folders";

const ownerOnly = (who) => {
  if (who?.role !== "owner") throw Object.assign(new Error("Only the owner can see where the data is kept."), { status: 403 });
};

export default {
  id: ID,
  domainMeta: [],
  routes(api) {
    api.get("/status", async ({ app, who }) => {
      ownerOnly(who);
      const repo = repoOf(app);
      const [usage, log] = [await repo.usage(), await repo.log()];
      const env = process.env.DATA_DIR ?? null;
      return {
        folder: app.store.dir,
        chosenBy: env ? "DATA_DIR" : "default",
        fixed: process.platform === "linux" && app.store.dir === "/data",
        defaults: { container: "/data", direct: "./data" },
        usage,
        history: { commits: log, error: repo.error, ignored: ["history/", "sessions.json", "*.tmp", "*.lock", "*.log", "cache/"], pushesAnywhere: false },
      };
    });
    api.post("/commit", async ({ app, who }) => {
      ownerOnly(who);
      return { id: await repoOf(app).commit("Saved by hand") };
    });
  },
};

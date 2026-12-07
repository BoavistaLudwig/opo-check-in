import { defineTask } from "nitro/task";

export default defineTask({
  meta: {
    name: "checkins:refresh",
    description: "Retired. The Porto Startup Visitors & Events bot appends the board.",
  },
  async run() {
    return { result: { ok: true, skipped: true, now: 0, past: 0 } };
  },
});

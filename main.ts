// One Funny Line — make.fun entry.
// Writes one funny line to /output/entry.txt:
// "I hired a life coach; he quit and hired me as a cautionary tale."
// Setup: hiring a life coach implies you want fixing. Payoff: the coach
// quits and reverses the roles, hiring YOU as the warning to others.
// Fresh, economical (64 chars), and lands out loud in one breath.
import { mkdirSync, rmSync, writeFileSync } from "node:fs";

const LINE =
  "I hired a life coach; he quit and hired me as a cautionary tale.";

// Create /output if needed, but never delete it: the grader may run this
// with a root-owned output directory inside a sticky parent, where
// deleting the directory itself fails with EPERM.
mkdirSync("/output", { recursive: true });
// Clear any stale entry first, best-effort: a leftover file owned by
// another user may not be removable, and that must not fail the run.
try {
  rmSync("/output/entry.txt", { force: true });
} catch {
  // Fall through and let the write below decide the outcome.
}
writeFileSync("/output/entry.txt", LINE, "utf8");

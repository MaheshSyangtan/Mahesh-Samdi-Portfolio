import { execFileSync } from "node:child_process";

function git(...args) {
  return execFileSync("git", args, { encoding: "utf8" }).trim();
}

const branch = git("branch", "--show-current");
if (branch !== "main") {
  console.error(`check-deploy: deploy from main only (current: ${branch || "detached HEAD"}).`);
  process.exit(1);
}

const status = git("status", "--porcelain");
if (status) {
  console.error(`check-deploy: working tree is not clean:\n${status}`);
  process.exit(1);
}

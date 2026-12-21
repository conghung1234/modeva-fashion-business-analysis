import { spawnSync } from "node:child_process";
for (const args of [["compose", "up", "-d", "--wait", "mongo"], ["compose", "run", "--rm", "mongo-init"]]) {
  const result = spawnSync("docker", args, { stdio: "inherit" });
  if (result.error || result.status !== 0) {
    console.error("MongoDB setup stopped. Start Docker Desktop (Linux containers), then run pnpm db:up again.");
    process.exit(1);
  }
}

import { spawn } from "node:child_process";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";

const targetArg = process.argv[2];
const target =
  targetArg === "browser" || targetArg === "server" ? targetArg : "both";

const env = {
  ...process.env,
  ANALYZE: "true",
  ANALYZE_TARGET: target,
  OPEN_ANALYZER: process.env.OPEN_ANALYZER ?? "true",
};

const command = process.platform === "win32" ? "pnpm.cmd" : "pnpm";
const args = ["exec", "next", "build", "--webpack"];

const child = spawn(command, args, {
  stdio: "inherit",
  env,
  cwd: resolve(fileURLToPath(new URL("..", import.meta.url))),
});

child.on("exit", (code, signal) => {
  if (signal) {
    process.kill(process.pid, signal);
    return;
  }

  process.exit(code ?? 1);
});

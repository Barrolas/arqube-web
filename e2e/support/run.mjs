import { existsSync } from "node:fs";
import { spawn } from "node:child_process";
import path from "node:path";

if (!existsSync(path.join("out", "index.html"))) {
  console.error(
    "No está el export estático en out/. Corre GITHUB_PAGES=true npm run build.",
  );
  process.exit(1);
}

const cucumberBin = path.resolve("node_modules", "@cucumber", "cucumber", "bin", "cucumber.js");
const child = spawn(process.execPath, [cucumberBin, "--config", "cucumber.mjs"], {
  stdio: "inherit",
  env: process.env,
});

child.on("exit", (code) => {
  process.exit(code ?? 1);
});

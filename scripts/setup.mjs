#!/usr/bin/env node
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const major = Number(process.versions.node.split(".")[0]);
if (major < 18) {
  console.error(`Node.js >= 18 is required (found ${process.versions.node}).`);
  process.exit(1);
}

const npmCmd = process.platform === "win32" ? "npm.cmd" : "npm";
const installArgs = (dir) => (fs.existsSync(path.join(dir, "package-lock.json")) ? ["ci"] : ["install"]);

console.log("Installing library dependencies...");
const rootRes = spawnSync(npmCmd, installArgs(root), { stdio: "inherit", shell: process.platform === "win32" });
if (rootRes.status !== 0) process.exit(rootRes.status ?? 1);

const demoDir = path.join(root, "demo");
if (fs.existsSync(path.join(demoDir, "package.json"))) {
  console.log("Installing demo dependencies (demo/)...");
  const demoRes = spawnSync(npmCmd, installArgs(demoDir), {
    cwd: demoDir,
    stdio: "inherit",
    shell: process.platform === "win32",
  });
  if (demoRes.status !== 0) process.exit(demoRes.status ?? 1);
}

console.log("\nEnvironment check:");
for (const [cmd, args, note] of [
  ["cargo", ["--version"], "Optional: required to test/build contracts/escrow"],
  ["stellar", ["--version"], "Optional: required to deploy contracts/escrow to Testnet"],
]) {
  const res = spawnSync(cmd, args, { encoding: "utf-8", shell: process.platform === "win32" });
  if (res.status === 0) {
    const versionLine = (res.stdout || res.stderr || "").trim().split(/\r?\n/)[0];
    console.log(`  [ok] ${cmd}: ${versionLine}`);
  } else {
    console.log(`  [missing] ${cmd}: ${note}`);
  }
}

console.log("\nSetup complete. Run `npm test`, `npm run build`, or `npm run demo:dev`.");

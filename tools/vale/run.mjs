#!/usr/bin/env node
// Runs Vale on SecureLiving articles with the project's .vale.ini.
// Finds vale.exe even in shells opened before winget updated PATH, and puts
// node_modules/.bin on PATH so Vale can find mdx2vast for .mdx files.
//
// Usage:
//   node tools/vale/run.mjs                       # every article
//   node tools/vale/run.mjs <file.mdx> [...]      # specific files
//   node tools/vale/run.mjs --output=JSON <file>  # any extra args pass through to vale
import { spawnSync } from "node:child_process";
import { existsSync, readdirSync } from "node:fs";
import { delimiter, dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "../..");

function findVale() {
  const probe = spawnSync(process.platform === "win32" ? "where" : "which", ["vale"], { encoding: "utf8" });
  if (probe.status === 0 && probe.stdout.trim()) return probe.stdout.trim().split(/\r?\n/)[0];
  const local = process.env.LOCALAPPDATA;
  if (local) {
    const links = join(local, "Microsoft", "WinGet", "Links", "vale.exe");
    if (existsSync(links)) return links;
    const pkgs = join(local, "Microsoft", "WinGet", "Packages");
    if (existsSync(pkgs)) {
      for (const dir of readdirSync(pkgs)) {
        if (dir.toLowerCase().startsWith("errata-ai.vale")) {
          const exe = join(pkgs, dir, "vale.exe");
          if (existsSync(exe)) return exe;
        }
      }
    }
  }
  return null;
}

const vale = findVale();
if (!vale) {
  console.error("Vale not found. Install it with: winget install errata-ai.Vale");
  process.exit(2);
}

const args = process.argv.slice(2);
const hasTarget = args.some((a) => !a.startsWith("-"));
if (!hasTarget) args.push("src/content/articles");

const env = { ...process.env };
const pathKey = Object.keys(env).find((k) => k.toUpperCase() === "PATH") ?? "PATH";
env[pathKey] = join(root, "node_modules", ".bin") + delimiter + (env[pathKey] ?? "");

const result = spawnSync(vale, ["--config", join(root, ".vale.ini"), ...args], {
  cwd: root,
  env,
  stdio: "inherit",
});
process.exit(result.status ?? 1);

#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const skipDirs = new Set(["node_modules", ".git", "target", "dist"]);

function walkMarkdown(dir) {
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (skipDirs.has(entry.name)) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walkMarkdown(full));
    } else if (entry.name.endsWith(".md")) {
      results.push(full);
    }
  }
  return results;
}

const mdFiles = walkMarkdown(root);
const linkRe = /(?<!!)\[[^\]]+\]\(([^)]+)\)/g;
const broken = [];

for (const file of mdFiles) {
  const raw = fs.readFileSync(file, "utf-8").replace(/```[\s\S]*?```/g, "");
  let match;
  while ((match = linkRe.exec(raw)) !== null) {
    const target = match[1].trim().split(/\s+/)[0];
    if (
      !target ||
      target.startsWith("#") ||
      target.startsWith("http://") ||
      target.startsWith("https://") ||
      target.startsWith("mailto:")
    ) {
      continue;
    }
    const cleanTarget = target.split("#")[0];
    if (!cleanTarget) continue;
    const resolved = path.resolve(path.dirname(file), cleanTarget);
    if (!fs.existsSync(resolved)) {
      broken.push(`${path.relative(root, file)} -> ${target}`);
    }
  }
}

if (broken.length > 0) {
  console.error("Broken documentation links found:");
  for (const item of broken) console.error(`  - ${item}`);
  process.exit(1);
}

console.log(`Checked ${mdFiles.length} Markdown files: all relative links valid.`);

import { readFileSync } from "node:fs";
const target = process.argv[2];
if (!target) process.exit(2);
const lines = readFileSync(target, "utf-8").split(/\r?\n/).filter(Boolean);
const filtered = lines.filter((l) => !l.startsWith("//") && l.length < 67);
console.log(JSON.stringify({ tool: "bundle-sz-fast", kind: "tsconfig aliases", count: filtered.length }));
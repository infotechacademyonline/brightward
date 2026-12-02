#!/usr/bin/env node
/**
 * copy-lint: keeps website copy human and launch-ready.
 *
 * Checks text files (and optionally a Sanity export) for:
 *   - em dashes (U+2014)
 *   - spaced hyphens or en dashes used as dashes (" - ", " – ")
 *   - banned "AI-sounding" words and phrases
 *   - [[ ]] placeholders (only fails in --strict mode, i.e. before production)
 *
 * Usage:
 *   node scripts/copy-lint.mjs [paths...] [--strict]
 *   Default paths: src/i18n/messages docs/01_Website_Content.md
 *   Also reads a Sanity export if SANITY_EXPORT=path/to/export.ndjson is set.
 *
 * Ignore a block of text with:
 *   <!-- copy-lint-disable -->  ...  <!-- copy-lint-enable -->
 * Ignore one line by adding: copy-lint-ignore
 */
import { readFileSync, readdirSync, statSync, existsSync } from "node:fs";
import { join, extname } from "node:path";

const args = process.argv.slice(2);
const strict = args.includes("--strict");
const inputPaths = args.filter((a) => !a.startsWith("--"));
const paths = inputPaths.length
  ? inputPaths
  : ["src/i18n/messages", "docs/01_Website_Content.md"];

const TEXT_EXT = new Set([
  ".md",
  ".mdx",
  ".json",
  ".ndjson",
  ".txt",
  ".ts",
  ".tsx",
]);

const BANNED = [
  "empower",
  "empowering",
  "empowerment",
  "unlock",
  "unlocking",
  "journey",
  "seamless",
  "seamlessly",
  "leverage",
  "leveraging",
  "cutting-edge",
  "game-changer",
  "game changer",
  "transformative",
  "holistic",
  "robust",
  "elevate",
  "elevating",
  "delve",
  "thrive",
  "thriving",
  "embark",
  "tapestry",
  "in today's world",
  "fast-paced",
  "navigate the landscape",
  "landscape of",
];

const rules = [
  {
    id: "em-dash",
    re: /\u2014/g,
    msg: "Em dash found. Use a period, comma or colon.",
  },
  {
    id: "spaced-dash",
    re: / [–-] (?=\S)/g,
    msg: "Spaced hyphen or en dash used as a dash. Rewrite the sentence.",
  },
  ...BANNED.map((w) => ({
    id: "banned-word",
    re: new RegExp(`\\b${w.replace(/[-']/g, (c) => `\\${c}`)}\\b`, "gi"),
    msg: `Banned word: "${w}".`,
  })),
];
const placeholderRule = {
  id: "placeholder",
  re: /\[\[[^\]]*\]\]/g,
  msg: "Placeholder still present.",
};

function collect(p) {
  if (!existsSync(p)) return [];
  const s = statSync(p);
  if (s.isFile()) return TEXT_EXT.has(extname(p)) ? [p] : [];
  return readdirSync(p).flatMap((f) =>
    f === "node_modules" || f.startsWith(".") ? [] : collect(join(p, f)),
  );
}

const files = paths.flatMap(collect);
if (process.env.SANITY_EXPORT) files.push(process.env.SANITY_EXPORT);

let errors = 0;
let placeholders = 0;

for (const file of files) {
  const lines = readFileSync(file, "utf8").split("\n");
  let disabled = false;
  let inCode = false;
  lines.forEach((line, i) => {
    if (line.includes("copy-lint-disable")) disabled = true;
    if (line.includes("copy-lint-enable")) {
      disabled = false;
      return;
    }
    if (line.trimStart().startsWith("```")) inCode = !inCode;
    if (disabled || inCode || line.includes("copy-lint-ignore")) return;
    // Skip markdown table divider rows and horizontal rules.
    if (/^\s*\|?[\s:-]+\|[\s|:-]*$/.test(line) || /^\s*-{3,}\s*$/.test(line))
      return;

    for (const r of rules) {
      for (const m of line.matchAll(r.re)) {
        errors++;
        console.error(`${file}:${i + 1}:${m.index + 1}  [${r.id}] ${r.msg}`);
      }
    }
    for (const m of line.matchAll(placeholderRule.re)) {
      placeholders++;
      if (strict) {
        errors++;
        console.error(`${file}:${i + 1}:${m.index + 1}  [placeholder] ${m[0]}`);
      }
    }
  });
}

console.log(
  `copy-lint: ${files.length} file(s), ${errors} problem(s), ${placeholders} placeholder(s)` +
    (strict ? " (strict)" : ""),
);
process.exit(errors > 0 ? 1 : 0);

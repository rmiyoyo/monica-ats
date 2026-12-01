#!/usr/bin/env node
import { scoreFile } from "../src/node.js";

const args = process.argv.slice(2);
const asJson = args.includes("--json");
const files = args.filter((arg) => !arg.startsWith("--"));

if (!files.length || args.includes("--help")) {
  console.log("Usage: monica-ats <cv.pdf | cv.docx>... [--json]\n\nScores each CV out of 100 and lists what to fix, with the text each finding is based on.");
  process.exit(files.length ? 0 : 2);
}

const pad = (text, width) => String(text).padEnd(width);
let failed = false;

for (const file of files) {
  let result;
  try {
    result = await scoreFile(file);
  } catch (error) {
    console.error(`${file}: ${error.message}`);
    failed = true;
    continue;
  }
  if (asJson) {
    console.log(JSON.stringify({
      file,
      score: result.score,
      readable: result.readable,
      stats: result.stats,
      categories: result.categories,
      checks: result.checks.map(({ category, id, label, max, earned, status, detail, fix, refs }) => ({
        category, id, label, max, earned, status, detail, fix, lines: refs.map((ref) => result.lines[ref]?.text),
      })),
      lines: result.lines.map(({ id, page, text }) => ({ id, page, text })),
    }, null, 2));
    continue;
  }
  const { stats } = result;
  console.log(`\n${file}\n${result.score}/100  ${stats.format?.toUpperCase() ?? "PDF"}, ${stats.pages} page(s), ${stats.words} words, ${stats.lines} lines${stats.columns ? ", two columns" : ""}`);
  if (!result.readable) {
    console.log("  No readable text. This is probably a scan or a photo, and most recruitment software can't read it either.");
    continue;
  }
  console.log("");
  for (const category of result.categories) console.log(`  ${pad(category.name, 36)} ${category.max ? `${category.earned}/${category.max}` : category.earned}`);
  const missed = result.checks.filter((c) => c.status !== "pass").sort((a, b) => (b.max - b.earned) - (a.max - a.earned));
  if (missed.length) console.log("\nWhat to fix, biggest first:");
  for (const check of missed) {
    console.log(`  ${pad(`+${check.max - check.earned}`, 5)} ${check.label}: ${check.detail}`);
    if (check.fix) console.log(`        ${check.fix}`);
  }
}

process.exit(failed ? 1 : 0);

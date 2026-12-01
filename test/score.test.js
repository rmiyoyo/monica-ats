import assert from "node:assert/strict";
import { test } from "node:test";
import { headingOf, isActionVerb, judgePoint, parseRange } from "../src/index.js";
import { scoreFile } from "../src/node.js";

const today = new Date(2026, 11, 1);
const score = (name) => scoreFile(new URL(`./fixtures/${name}`, import.meta.url), { today });
const check = (result, id) => result.checks.find((c) => c.id === id);
const missed = (result) => result.checks.filter((c) => c.status !== "pass").map((c) => c.id).sort();

test("a clean single-column CV loses points only for what it lacks", async () => {
  const result = await score("single-column.pdf");
  assert.equal(result.score, 96);
  assert.deepEqual(missed(result), ["link", "referees"]);
  assert.equal(result.profile.name.text, "FAITH CHEBET");
  assert.equal(result.jobs.length, 3);
  assert.deepEqual(result.jobs.map((j) => j.range?.text), ["2022 - Present", "2020 - 2022", "2019"]);
});

test("two columns are read column by column and flagged", async () => {
  const result = await score("two-columns.pdf");
  assert.equal(result.stats.columns, 1);
  assert.equal(check(result, "columns").earned, 1);
  assert.equal(result.jobs.length, 3);
  assert.equal(result.skills.length, 7);
});

test("letter-spaced headings are understood but cost points", async () => {
  const result = await score("letter-spaced-headings.pdf");
  assert.equal(check(result, "headings").earned, 0);
  assert.equal(check(result, "clean").earned, 0);
  assert.match(check(result, "clean").detail, /E X P E R I E N C E/);
  assert.equal(result.jobs.length, 3);
});

test("small capitals that split words are flagged", async () => {
  const result = await score("small-caps.pdf");
  assert.equal(check(result, "clean").earned, 1.5);
  assert.equal(result.jobs.length, 3);
});

test("a heading on the same line as content is split off and flagged", async () => {
  const result = await score("inline-headings.pdf");
  assert.equal(check(result, "clean").earned, 0);
  assert.ok(result.sections.sections.some((s) => s.key === "work" && s.heading.inline));
});

test("bullets drawn as shapes are found by their indent", async () => {
  const result = await score("shape-bullets.pdf");
  assert.equal(result.jobs[0].points.length, 5);
  assert.equal(check(result, "bullets").earned, 4);
});

test("weak bullet points lose points with the phrases quoted", async () => {
  const result = await score("weak-points.pdf");
  assert.equal(result.score, 58);
  assert.match(check(result, "weak").detail, /responsible for/);
  assert.equal(check(result, "verbs").earned, 0);
});

test("a scan has no readable text", async () => {
  const result = await score("scanned.pdf");
  assert.equal(result.readable, false);
  assert.equal(result.score, 0);
});

test("a Word file is read, laid out and penalised", async () => {
  const result = await score("word-good.docx");
  assert.equal(result.stats.format, "docx");
  assert.equal(check(result, "word").earned, -15);
  assert.equal(result.score, 83);
});

test("tracked changes, comments and text boxes in Word cost more", async () => {
  const result = await score("word-messy.docx");
  assert.equal(check(result, "word").earned, -20);
  assert.match(check(result, "word").detail, /tracked changes/);
  assert.match(check(result, "word").detail, /text box/);
  assert.ok(!result.lines.some((l) => l.text.includes("Lazy")), "deleted text is ignored");
  assert.equal(result.lines.filter((l) => l.text.includes("Kiswahili")).length, 1, "a text box is read once");
  assert.equal(check(result, "personal").earned, 0);
});

test("a Word table becomes two columns", async () => {
  const result = await score("word-table.docx");
  assert.equal(result.stats.columns, 1);
  assert.equal(result.jobs[0].points.length, 3);
});

test("headings, verbs, dates and points", () => {
  assert.equal(headingOf("WORK EXPERIENCE").key, "work");
  assert.equal(headingOf("E X P E R I E N C E").spaced, true);
  assert.equal(headingOf("Academic qualifications").key, "education");
  assert.equal(headingOf("EDUCATION CERTIFICATIONS").key, "education");
  assert.ok(isActionVerb("Led") && isActionVerb("planned") && isActionVerb("Triaged") && isActionVerb("Coordinating"));
  assert.ok(!isActionVerb("Responsible"));
  const range = parseRange("Jan 2022 - Present", 2026 * 12 + 11);
  assert.equal(range.end - range.start + 1, 60);
  const point = judgePoint("• Cut stock-outs by 30% across 4 branches");
  assert.ok(point.marks.verb && point.marks.number && point.strong);
  assert.equal(judgePoint("Duties included answering calls").marks.weak, "Duties included");
});

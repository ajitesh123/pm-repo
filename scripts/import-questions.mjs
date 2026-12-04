// Imports Lewis C. Lin's PM Question Bank into content/question-bank.json.
// Usage: npm run import:questions -- path/to/export.csv
// Safe to re-run: earlier imported rows are replaced, our own questions are kept.
import fs from "node:fs";

const OUT = "content/question-bank.json";
const SOURCE = "lewis-lin";
const file = process.argv[2];
if (!file) {
  console.error("Usage: npm run import:questions -- path/to/export.csv");
  process.exit(1);
}

function parseCsv(text) {
  const rows = [[]];
  let cell = "";
  let quoted = false;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (quoted) {
      if (ch === '"' && text[i + 1] === '"') cell += text[++i];
      else if (ch === '"') quoted = false;
      else cell += ch;
    } else if (ch === '"') quoted = true;
    else if (ch === ",") {
      rows.at(-1).push(cell);
      cell = "";
    } else if (ch === "\n") {
      rows.at(-1).push(cell);
      cell = "";
      rows.push([]);
    } else if (ch !== "\r") cell += ch;
  }
  rows.at(-1).push(cell);
  return rows;
}

const clean = (s = "") => s.replace(/\s+/g, " ").trim();
const key = (s) => s.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim();

const COMPANY_ALIASES = { facebook: "Meta", fb: "Meta", "meta facebook": "Meta", "facebook meta": "Meta" };

// The sheet's type column is free text, and "Execution" covers both metrics and root cause.
function classify(type, q) {
  const t = type.toLowerCase();
  if (/behavio|leadership|culture|\bfit\b/.test(t)) return "Behavioral";
  if (/a\/?b.?test|experiment/.test(t)) return "A/B tests";
  if (/estimat|guess|market siz/.test(t)) return "Estimation";
  if (/technical|system design|coding|machine learning|\b(ai|ml)\b/.test(t)) return "Technical & AI";
  if (/execution|metric|analy|root cause|goal/.test(t)) {
    if (/\b(a\/b|ab) test/i.test(q)) return "A/B tests";
    return /\b(drop|dropp|declin|decreas|fell|went down|is down|are down|spike)/i.test(q) ? "Root cause" : "Metrics";
  }
  if (/sense|design|improve/.test(t)) return "Product sense";
  if (/strateg|pric|growth|market/.test(t)) return "Strategy & pricing";
  if (/product/.test(t)) return "Product sense";
  return "Other";
}

const [header, ...rows] = parseCsv(fs.readFileSync(file, "utf8").replace(/^﻿/, ""));
const column = (pattern) => {
  const i = header.findIndex((h) => pattern.test(h));
  if (i < 0) throw new Error(`No column matching ${pattern} in: ${header.join(" | ")}`);
  return i;
};
const COL = { company: column(/^\s*company/i), q: column(/interview question/i), type: column(/question type/i) };

const bank = new Map();
for (const { reports: _, ...row } of JSON.parse(fs.readFileSync(OUT, "utf8"))) {
  if (row.source !== SOURCE) bank.set(key(row.q), row);
}
const own = bank.size;

const companyNames = new Map();
let skipped = 0;
let duplicates = 0;
for (const r of rows) {
  const q = clean(r[COL.q]);
  if (!q) continue;
  // Anyone can submit to the sheet, so drop links and fragments.
  if (q.length < 12 || /https?:\/\//i.test(q)) {
    skipped++;
    continue;
  }
  const existing = bank.get(key(q));
  if (existing) {
    existing.reports = (existing.reports ?? (existing.source ? 1 : 0)) + 1;
    duplicates++;
    continue;
  }
  const rawCompany = clean(r[COL.company]);
  const companyKey = key(rawCompany);
  if (companyKey && !companyNames.has(companyKey)) companyNames.set(companyKey, COMPANY_ALIASES[companyKey] ?? rawCompany);
  const company = companyNames.get(companyKey);
  bank.set(key(q), { q, type: classify(clean(r[COL.type]), q), ...(company ? { company } : {}), source: SOURCE });
}

const out = [...bank.values()].sort((a, b) => (b.reports ?? 1) - (a.reports ?? 1));
fs.writeFileSync(OUT, `[\n${out.map((row) => `  ${JSON.stringify(row)}`).join(",\n")}\n]\n`);
console.log(`${out.length} questions: ${own} ours, ${out.length - own} imported. ${duplicates} duplicates merged, ${skipped} rows skipped.`);

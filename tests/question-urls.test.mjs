import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import ts from "typescript";

// Compile the standalone helper so these tests also run on supported Node 20.
const source = await readFile(new URL("../lib/question-url.ts", import.meta.url), "utf8");
const { outputText } = ts.transpileModule(source, { compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ES2022 } });
const { questionSlug, questionPath, questionIdFromSlug } = await import(`data:text/javascript;base64,${Buffer.from(outputText).toString("base64")}`);
const questions = JSON.parse(await readFile(new URL("../content/question-bank.json", import.meta.url), "utf8"));

test("every question has a unique, readable URL that resolves to its original ID", () => {
  const paths = new Set();
  for (const question of questions) {
    const slug = questionSlug(question);
    assert.match(slug, /^[a-z0-9]+(?:-[a-z0-9]+)*$/);
    assert.ok(slug.length <= 99);
    assert.notEqual(slug, question.id);
    assert.equal(questionIdFromSlug(slug), question.id);
    assert.equal(questionIdFromSlug(question.id), question.id);
    paths.add(questionPath(question));
  }
  assert.equal(paths.size, questions.length);
});

test("normalizes punctuation, possessives, accents and meaningful symbols", () => {
  assert.equal(questionSlug({ id: "q-0123456789abcdef", q: "Café’s traffic & revenue fell 5%. Why?" }), "cafes-traffic-and-revenue-fell-5-percent-why-q-0123456789abcdef");
});

test("the ID keeps similar or truncated question wording distinct", () => {
  const q = "How would you improve " + "a product with many constraints ".repeat(10);
  const first = questionSlug({ id: "q-0123456789abcdef", q });
  const second = questionSlug({ id: "q-fedcba9876543210", q });
  assert.notEqual(first, second);
  assert.match(first, /^how-would-you-improve-/);
  assert.ok(first.length <= 99);
});

test("old readable wording still resolves for a canonical redirect", () => {
  assert.equal(questionIdFromSlug("previous-question-wording-q-0123456789abcdef"), "q-0123456789abcdef");
  assert.equal(questionIdFromSlug("q-0123456789abcdef"), "q-0123456789abcdef");
});

test("rejects malformed IDs and uses a safe fallback for non-Latin wording", () => {
  for (const slug of ["", "lewis-lin", "q-123", "q-0123456789abcdeg", "q-0123456789abcdef-extra", "xq-0123456789abcdef"]) assert.equal(questionIdFromSlug(slug), undefined);
  assert.equal(questionSlug({ id: "q-0123456789abcdef", q: "设计一个产品？" }), "pm-interview-question-q-0123456789abcdef");
});

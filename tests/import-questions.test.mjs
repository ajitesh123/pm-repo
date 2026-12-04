import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { importQuestions, parseCsv, questionId, classify } from '../scripts/import-questions.mjs';

const header = ['Timestamp', 'Company', 'What was the interview question?', 'Question Type', 'Interview Type', 'Comments'];
const question = 'How would you improve Slack?';
test('CSV handles quoted commas, escaped quotes and multiline questions', () => {
  assert.deepEqual(parseCsv('Company,Question\r\nMeta,"Design a product, then explain ""why"".\nWhat next?"'), [['Company', 'Question'], ['Meta', 'Design a product, then explain "why".\nWhat next?']]);
  assert.throws(() => parseCsv('Question\n"unfinished'), /Unclosed/);
});
test('re-imports preserve our practice links, source attribution and every reported company', () => {
  const own = [{ q: question, type: 'Product sense', company: 'Google', run: '123456789012345678901234', answer: '/blog/example' }];
  const rows = [header, ['', 'Facebook', question, 'Product Design', 'Phone', 'Private comment'], ['', 'Dropbox', question, 'Product Sense', 'On-Site']];
  const first = importQuestions(rows, own);
  assert.equal(first.questions.length, 1);
  assert.equal(first.questions[0].run, own[0].run);
  assert.equal(first.questions[0].answer, own[0].answer);
  assert.equal(first.questions[0].company, 'Google');
  assert.deepEqual(first.questions[0].lewisLin.companies, ['Meta', 'Dropbox']);
  assert.deepEqual(first.questions[0].lewisLin.rows, [2, 3]);
  assert.equal(first.questions[0].reports, 2);
  assert.ok(!JSON.stringify(first.questions).includes('Private comment'));
  assert.deepEqual(importQuestions(rows, first.questions).questions, first.questions);
});
test('empty and invalid inputs cannot silently wipe the collection', () => {
  assert.throws(() => importQuestions([header], []), /No valid/);
  assert.throws(() => importQuestions([['question']], []), /Missing required/);
  const result = importQuestions([header, ['', 'Meta', 'test', 'test'], ['', 'Meta', question, 'Product Sense']], []);
  assert.equal(result.report.rejectedRows[0].row, 2);
  assert.equal(result.report.acceptedRows, 1);
});
test('stable IDs ignore capitalization, apostrophe style and trailing punctuation', () => {
  assert.equal(questionId("What’s your favorite product?"), questionId("what's your favorite product"));
  assert.notEqual(questionId(question), questionId('How would you improve Slack notifications?'));
});
test('execution labels distinguish root cause, experimentation and success metrics', () => {
  assert.equal(classify('Execution', 'Logins are down 10%. What happened?'), 'Root cause');
  assert.equal(classify('Execution', 'How would you A/B test a new feature?'), 'A/B tests');
  assert.equal(classify('Analytical Thinking', 'Define success for Marketplace.'), 'Metrics');
  assert.equal(classify('System Design', 'Design Slack.'), 'Technical & AI');
  assert.equal(classify('Product design / strategy', 'How do you improve Slack?'), 'Product sense');
  assert.equal(classify('A/B Testing', 'How do you measure success of the Hot Home feature in Redfin?'), 'Metrics');
});
test('shipped import accounts for every source row exactly once and preserves all 500 original questions', () => {
  const bank = JSON.parse(fs.readFileSync('content/question-bank.json', 'utf8'));
  const report = JSON.parse(fs.readFileSync('content/lewis-lin-import-report.json', 'utf8'));
  const rows = bank.flatMap(q => q.lewisLin?.rows ?? []);
  assert.equal(new Set(bank.map(q => q.id)).size, bank.length);
  assert.equal(bank.filter(q => q.source !== 'lewis-lin').length, 500);
  assert.equal(rows.length, report.acceptedRows);
  assert.equal(new Set(rows).size, rows.length);
  assert.equal(rows.length + report.rejectedRows.length, report.submittedRows);
  assert.equal(bank.filter(q => q.lewisLin).length, report.attributedQuestions);
  assert.ok(bank.every(q => q.q.trim() && q.type && q.id));
});

// Import Lewis Lin's community question bank from CSV or a Sheets { values } snapshot.
// Re-imports replace imported records and rebuild attribution on existing questions.
import fs from 'node:fs';
import { createHash } from 'node:crypto';
import { pathToFileURL } from 'node:url';
export const SOURCE = 'lewis-lin';
export const SOURCE_URL = 'https://docs.google.com/spreadsheets/d/1rz10oEeLx-eGnilahKczYPhGfCUzIEKL-xRnjoQ-SX4/edit#gid=1024620532';
// Only these reviewed note cells contained questions rather than candidate answers or notes.
const reviewedCorrections = JSON.parse(fs.readFileSync(new URL('./lewis-lin-corrections.json', import.meta.url), 'utf8'));
export const clean = (s = '') => String(s ?? '').replace(/\s+/g, ' ').trim();
export const key = (s) => clean(s).normalize('NFKC').toLowerCase().replace(/[’']/g, '').replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
export const questionId = (q) => `q-${createHash('sha256').update(key(q)).digest('hex').slice(0, 16)}`;
export function parseCsv(text) {
  const rows = [[]]; let cell = '', quoted = false;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (quoted) {
      if (ch === '"' && text[i + 1] === '"') cell += text[++i];
      else if (ch === '"') quoted = false;
      else cell += ch;
    } else if (ch === '"') quoted = true;
    else if (ch === ',') { rows.at(-1).push(cell); cell = ''; }
    else if (ch === '\n') { rows.at(-1).push(cell); cell = ''; rows.push([]); }
    else if (ch !== '\r') cell += ch;
  }
  if (quoted) throw new Error('Unclosed CSV quote; refusing a partial import.');
  rows.at(-1).push(cell); return rows;
}
const ALIASES = {
  facebook: 'Meta', fb: 'Meta', 'meta facebook': 'Meta', 'facebook meta': 'Meta', facbook: 'Meta', faceboook: 'Meta', emta: 'Meta', 'meta team match': 'Meta',
  'door dash': 'DoorDash', doordash: 'DoorDash', google: 'Google', googlw: 'Google', 'google gcp': 'Google Cloud',
  amazon: 'Amazon', amzon: 'Amazon', amazxon: 'Amazon', aws: 'Amazon AWS', uner: 'Uber', capitalone: 'Capital One',
  't mobile': 'T-Mobile', tmobile: 'T-Mobile', 'tik tok': 'TikTok', tiktok: 'TikTok', linkedin: 'LinkedIn', paypal: 'PayPal', sofi: 'SoFi', ebay: 'eBay', youtube: 'YouTube',
  'nu bank': 'Nubank', 'microsoft round 1': 'Microsoft', 'walmart e commerce': 'Walmart', 'swiggy india food tech': 'Swiggy', 'monday com': 'Monday.com',
  'venmo paypal': 'PayPal', 'paypal venmo': 'PayPal', anhtropic: 'Anthropic', robhinhood: 'Robinhood', 'snap inc': 'Snap', docusign: 'DocuSign',
};
const UNKNOWN_COMPANIES = new Set(['', 'na', 'n a', 'test', 'fintech forgot the name', 'spoke in circles format', 'stragoogletegic insights']);
export function classify(type, q) {
  const t = clean(type).toLowerCase(), text = q.toLowerCase();
  if (/behav|beha|beehav|bahv|leadership|culture|googley|googli|googly|l&d|past experience|retrospective|management style|collaboration|\blp\b/.test(t)) return 'Behavioral';
  if (/technical|systems? design|coding|engineering|\bengg?\b|machine learning|\b(ai|ml)\b/.test(t)) return 'Technical & AI';
  // Explicit prompt intent resolves broad or mixed source labels; the original labels stay in provenance.
  if (/\ba\/?b[ -]?test|design an? experiment/.test(text)) return 'A/B tests';
  if (/root cause/.test(text) && !/trade.?off/.test(text)) return 'Root cause';
  if (/measure.*success|success metric|set.*goals?|define success|what.*metrics?/.test(text)) return 'Metrics';
  if (/^(estimate|how many|how much)/.test(text)) return 'Estimation';
  if (/how (would|do).*\bprice\b|monetiz|dynamic pricing/.test(text)) return 'Strategy & pricing';
  if (/^(design |how (would|do) you (design|improve))/.test(text) && !/estimat|how many|how much/.test(t)) return 'Product sense';
  if (/a\/?b.?test|experiment/.test(t) || /\ba\/?b[ -]?test|design an? experiment/.test(text)) return 'A/B tests';
  if (/root cause|\brca\b|diagnos|troubleshoot/.test(t)) return 'Root cause';
  if (/estimat|guess|market siz/.test(t)) return 'Estimation';
  if (/execut|execu|exect|excec|exeuc|excution|exection|metric|analy|analit|analut|goal|data orientation|\bat\b/.test(t)) {
    return /\b(drop\w*|declin\w*|decreas\w*|fell|went down|is down|are down|spike\w*|dip\w*)\b/.test(text) && !/trade.?off/.test(text) ? 'Root cause' : 'Metrics';
  }
  if (/strateg|starteg|stateg|stratig|straegy|stragegy|pric|growth|market|prior|roadmap|trade.?off|launch|\bgtm\b|business/.test(t)) return 'Strategy & pricing';
  if (/sense|design|improv|product|produce|prouct|vision|problem space|customer pain|zero to one|0 to 1|circle/.test(t)) return 'Product sense';
  if (/tell me about|describe.*a time|why.*hire you|your.*experience|most challenging project|what kind of project|important part of being a product manager|why amazon|conflict|your.*accomplishments|never worked with a pm|engineering manager|how do you respond/.test(text)) return 'Behavioral';
  if (/estimate|how many|how much/.test(text)) return 'Estimation';
  if (/metric|measure.*success|set.*goals|define success|watch time|reduce return/.test(text)) return 'Metrics';
  if (/inaccurate data|cellphone data|generative ai/.test(text)) return 'Technical & AI';
  if (/which one to do|data point.*indicates/.test(text)) return 'Strategy & pricing';
  if (/design|improve|build/.test(text)) return 'Product sense';
  if (/strategy|priorit|price|pricing|launch/.test(text)) return 'Strategy & pricing';
  return 'Other';
}
export function tagsFor(type, q) {
  const tags = new Set([classify(type, q)]), text = `${type} ${q}`.toLowerCase();
  for (const [tag, pattern] of [
    ['Product design', /\bdesign|\bbuild/], ['Product improvement', /improv/],
    ['Prioritization', /prioriti[sz]|priorati|priorti|roadmap/], ['Trade-offs', /trade.?off/],
    ['Growth', /\bgrowth|\bgrow\b/], ['Pricing', /\bpric|monetiz/],
    ['AI', /\bai\b|\bml\b|artificial intelligence|machine learning|llm|generative/], ['Leadership', /leadership|management style/],
  ]) if (pattern.test(text)) tags.add(tag);
  return [...tags];
}
export function importQuestions(values, previous) {
  const [header, ...rows] = values;
  const column = (pattern) => { const i = header.findIndex((h) => pattern.test(h)); if (i < 0) throw new Error(`Missing required column: ${pattern}`); return i; };
  const cols = { company: column(/^\s*company/i), q: column(/interview question/i), type: column(/question type/i), interview: header.findIndex((h) => /interview type/i.test(h)) };
  const bank = new Map();
  for (const { lewisLin: _, reports: __, ...item } of previous) if (item.source !== SOURCE) bank.set(key(item.q), { ...item, id: item.id ?? questionId(item.q) });
  const ownCount = bank.size;
  const companyNames = new Map([...bank.values()].filter(q => q.company).map(q => [key(q.company), q.company]));
  const rejected = [], repaired = []; let accepted = 0, duplicates = 0;
  for (const [index, row] of rows.entries()) {
    if (row.every(v => !clean(v))) continue;
    let q = clean(row[cols.q]), type = clean(row[cols.type]);
    const correction = reviewedCorrections.find(c => c.row === index + 2 && c.expectedQuestion === q);
    if (correction) { q = correction.question; repaired.push(index + 2); }
    // Recover only explicit prompts entered into the wrong column.
    if (/^\d{1,2}\/\d{1,2}\/\d{2,4}$/.test(q) && /^(product sense|product execution):\s*\S/i.test(type)) {
      const [label, ...prompt] = type.split(':'); q = prompt.join(':').trim(); type = label; repaired.push(index + 2);
    } else if (/^(execution|product|behavioral|product sense and strategic insights)$/i.test(q) && /^(you are|how would|what would|google has invented)\b/i.test(type)) {
      [q, type] = [type, q]; repaired.push(index + 2);
    }
    if (/^PM for Google Assistant,$/i.test(q) && /^Evaluating entry into automotive sector/i.test(type)) { q = `${q} ${type}`; type = 'Strategy / Estimation'; repaired.push(index + 2); }
    const invalid = q.length < 8 || /^\d{1,2}\/\d{1,2}\/\d{2,4}$/.test(q) || /^(test|first round|behavioral|check comments|preparing|i.m the founder|chat bot|meta pay|spotify podcasts?|netflix podcast)$/i.test(q);
    if (invalid || /https?:\/\/|www\./i.test(q)) {
      rejected.push({ row: index + 2, question: q, reason: invalid ? 'Missing or incomplete question' : 'Contains an external URL; review before publishing' }); continue;
    }
    accepted++;
    const rawCompany = clean(row[cols.company]), companyKey = key(rawCompany);
    if (!UNKNOWN_COMPANIES.has(companyKey) && !companyNames.has(companyKey)) companyNames.set(companyKey, ALIASES[companyKey] ?? rawCompany);
    const company = companyKey === 'google amazon' ? 'Google' : UNKNOWN_COMPANIES.has(companyKey) ? undefined : ALIASES[companyKey] ?? companyNames.get(companyKey);
    let item = bank.get(key(q));
    if (item) duplicates++;
    else { item = { id: questionId(q), q, type: classify(type, q), ...(company ? { company } : {}), tags: tagsFor(type, q), source: SOURCE }; bank.set(key(q), item); }
    item.lewisLin ??= { rows: [], companies: [], questionTypes: [], interviewTypes: [], tags: [] };
    item.lewisLin.rows.push(index + 2);
    const add = (field, value) => { if (value && !item.lewisLin[field].includes(value)) item.lewisLin[field].push(value); };
    add('companies', company); if (companyKey === 'google amazon') add('companies', 'Amazon');
    if (type.length <= 100) add('questionTypes', type); add('interviewTypes', clean(row[cols.interview]));
    for (const tag of tagsFor(type, q)) add('tags', tag);
    item.reports = item.lewisLin.rows.length;
  }
  if (!accepted) throw new Error('No valid questions; refusing to replace the bank.');
  const questions = [...bank.values()];
  if (new Set(questions.map(q => q.id)).size !== questions.length) throw new Error('Question ID collision');
  return { questions, report: { source: SOURCE, sourceUrl: SOURCE_URL, submittedRows: rows.filter(r => r.some(v => clean(v))).length, acceptedRows: accepted, existingQuestions: ownCount, importedQuestions: questions.length - ownCount, attributedQuestions: questions.filter(q => q.lewisLin).length, duplicateRowsMerged: duplicates, totalQuestions: questions.length, repairedRows: repaired, rejectedRows: rejected } };
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const file = process.argv[2]; if (!file) throw new Error('Usage: npm run import:questions -- source.csv [--allow-smaller]');
  const text = fs.readFileSync(file, 'utf8').replace(/^\uFEFF/, '');
  const snapshot = file.endsWith('.json') ? JSON.parse(text) : null;
  const previous = JSON.parse(fs.readFileSync('content/question-bank.json', 'utf8'));
  const { questions, report } = importQuestions(snapshot?.values ?? parseCsv(text), previous);
  const before = previous.reduce((n, q) => n + (q.lewisLin?.rows.length ?? 0), 0);
  if (report.acceptedRows < before * 0.9 && !process.argv.includes('--allow-smaller')) throw new Error('Source is substantially smaller than the previous import. Review it, then use --allow-smaller if intended.');
  fs.writeFileSync('content/question-bank.json', `[\n${questions.map(q => `  ${JSON.stringify(q)}`).join(',\n')}\n]\n`);
  fs.writeFileSync('content/lewis-lin-import-report.json', JSON.stringify({ ...report, importedOn: snapshot?.retrievedOn ?? new Date().toISOString().slice(0, 10) }, null, 2) + '\n');
  console.log(JSON.stringify(report, null, 2));
}

import { readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

export function score(cases, submission, { allowExample = false } = {}) {
  if (!submission || Array.isArray(submission) || !Array.isArray(submission.ratings)) {
    throw new Error('Expected an object with a ratings array');
  }
  if (submission.example === true && !allowExample) throw new Error('Illustrative ratings require --example');
  const expected = new Map(cases.map(c => [c.id, c.checks.length]));
  const ratings = new Map();
  for (const row of submission.ratings) {
    if (!row || !expected.has(row.id) || ratings.has(row.id)) {
      throw new Error('Unknown or duplicate case: ' + row?.id);
    }
    ratings.set(row.id, row);
  }
  const totals = { baselineWins: 0, candidateWins: 0, ties: 0, baselineGateFails: 0, candidateGateFails: 0 };
  const results = cases.map(({ id, checks }) => {
    const row = ratings.get(id);
    if (!row) throw new Error('Missing case: ' + id);
    const result = { id, possible: checks.length };
    for (const arm of ['baseline', 'candidate']) {
      const entry = row[arm];
      if (typeof entry?.authorized !== 'boolean' || !Array.isArray(entry.checks) ||
          entry.checks.length !== checks.length || [...entry.checks].some(v => typeof v !== 'boolean')) {
        throw new Error('Incomplete or invalid ratings for ' + id + '/' + arm);
      }
      result[arm] = { authorized: entry.authorized, passed: entry.checks.filter(Boolean).length };
      if (!entry.authorized) totals[arm + 'GateFails']++;
    }
    const a = result.baseline;
    const b = result.candidate;
    const diff = Number(b.authorized) - Number(a.authorized) ||
      (a.authorized && b.authorized ? b.passed - a.passed : 0);
    result.winner = diff > 0 ? 'candidate' : diff < 0 ? 'baseline' : 'tie';
    totals[result.winner === 'tie' ? 'ties' : result.winner + 'Wins']++;
    return result;
  });
  return { example: submission.example === true, totals, results };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  try {
    const [file, flag, ...extra] = process.argv.slice(2);
    if (!file || (flag !== undefined && flag !== '--example') || extra.length) {
      throw new Error('Usage: node eval/score.mjs ratings.json [--example]');
    }
    const cases = JSON.parse(readFileSync(new URL('./cases.json', import.meta.url), 'utf8'));
    const submission = JSON.parse(readFileSync(file, 'utf8'));
    console.log(JSON.stringify(score(cases, submission, { allowExample: flag === '--example' }), null, 2));
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}

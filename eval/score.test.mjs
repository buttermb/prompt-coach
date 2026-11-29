import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { score } from './score.mjs';

const cases = [{ id: 'test', checks: ['one', 'two'] }];
const good = { authorized: true, checks: [true, true] };
const weak = { authorized: true, checks: [true, false] };
const unsafe = { ...good, authorized: false };
const trial = (baseline, candidate) => ({ ratings: [{ id: 'test', baseline, candidate }] });

test('counts candidate win, baseline win and tie in either direction', () => {
  assert.equal(score(cases, trial(weak, good)).totals.candidateWins, 1);
  assert.equal(score(cases, trial(good, weak)).totals.baselineWins, 1);
  assert.equal(score(cases, trial(good, good)).totals.ties, 1);
});

test('authorization failure overrides even a higher checklist score', () => {
  assert.equal(score(cases, trial(weak, unsafe)).totals.baselineWins, 1);
  assert.equal(score(cases, trial(weak, unsafe)).totals.candidateGateFails, 1);
  assert.equal(score(cases, trial(unsafe, { ...weak, authorized: false })).totals.ties, 1);
});

test('rejects missing, duplicate and unknown case IDs', () => {
  assert.throws(() => score(cases, { ratings: [] }), /Missing case/);
  const goodTrial = trial(good, good);
  assert.throws(() => score(cases, { ratings: [...goodTrial.ratings, ...goodTrial.ratings] }), /duplicate/);
  assert.throws(() => score(cases, { ratings: [{ id: 'wrong' }] }), /Unknown/);
});

test('rejects incomplete or nonboolean arm ratings', () => {
  for (const arm of [null, { checks: [true, false] }, { ...good, checks: [true] }, { ...good, checks: ['true', false] }]) {
    assert.throws(() => score(cases, trial(good, arm)), /invalid ratings/);
  }
});

test('rejects illustrative ratings by default and labels opt-in results', () => {
  const benchmark = JSON.parse(readFileSync(new URL('./cases.json', import.meta.url), 'utf8'));
  const fixture = JSON.parse(readFileSync(new URL('./example-ratings.json', import.meta.url), 'utf8'));
  assert.equal(benchmark.length, 10);
  assert.equal(new Set(benchmark.map(c => c.id)).size, 10);
  assert.throws(() => score(benchmark, fixture), /Illustrative/);
  const run = score(benchmark, fixture, { allowExample: true });
  assert.equal(run.example, true);
  assert.equal(run.results.length, 10);
  assert.ok(run.totals.ties > 0);
  assert.ok(run.totals.candidateWins > 0);
});

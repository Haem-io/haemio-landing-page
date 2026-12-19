import assert from 'node:assert/strict';
import test from 'node:test';
import { cohorts, describeCentile, domains, getComparison, scoreAnswers } from '../src/app/tools/cll-fatigue/scoring.mjs';

// Fictional response patterns for the lowest and highest possible raw scores.
const lowest = [4, 4, 4, 4, 4, 0, 0, 4, 4, 4, 4, 4, 4, 4, 0];
const highest = lowest.map((answer) => 4 - answer);
const zeroScores = { total: 0, physical: 0, recovery: 0, participation: 0, cognitive: 0 };

test('all 15 items contribute in the source direction and to their assigned domain', () => {
  assert.deepEqual(scoreAnswers(lowest), zeroScores);
  assert.deepEqual(scoreAnswers(highest), { total: 60, physical: 24, recovery: 12, participation: 12, cognitive: 12 });
  const itemNumbers = {
    physical: [1, 2, 3, 4, 5, 8],
    recovery: [6, 7, 15],
    participation: [9, 10, 11],
    cognitive: [12, 13, 14],
  };
  for (const [domain, numbers] of Object.entries(itemNumbers)) {
    for (const number of numbers) {
      for (let points = 1; points <= 4; points++) {
        const answers = [...lowest];
        answers[number - 1] = domain === 'recovery' ? points : 4 - points;
        assert.deepEqual(scoreAnswers(answers), { ...zeroScores, total: points, [domain]: points }, `Item ${number}`);
      }
    }
  }
});

test('incomplete and out-of-range responses yield no score', () => {
  for (const input of [null, {}, [], lowest.slice(1), [...lowest, 2], Array(15)]) {
    assert.equal(scoreAnswers(input), null);
  }
  for (const value of [null, undefined, '', '0', false, NaN, Infinity, -1, 2.5, 5]) {
    assert.equal(scoreAnswers([...lowest.slice(0, 14), value]), null);
  }
});

test('the example score of 40 matches the full-precision midrank for each study group', () => {
  const example = [1, 2, 2, 1, 2, 3, 3, 1, 2, 1, 1, 1, 2, 1, 3];
  const { total } = scoreAnswers(example);
  assert.equal(total, 40);
  assert.deepEqual(getComparison('total', total, 'cll'), {
    centile: 36.47540983606557,
    heading: 'Typical levels of fatigue',
    comment: 'Your fatigue is within the typical range experienced by people with CLL, towards the lower end of that range.',
  });
  assert.deepEqual(getComparison('total', total, 'control'), {
    centile: 73.20143884892086,
    heading: 'Typical levels of fatigue',
    comment: 'Your fatigue is within the typical range experienced by people without CLL, towards the higher end of that range.',
  });
});

test('both cohorts have full lookup coverage for each total and domain score', () => {
  assert.deepEqual(cohorts.map(({ id, size }) => [id, size]), [['cll', 732], ['control', 278]]);
  for (const { id: cohort } of cohorts) {
    for (const { id: domain, max } of domains) {
      let previous = 100;
      for (let score = 0; score <= max; score++) {
        const { centile } = getComparison(domain, score, cohort);
        assert.ok(centile >= 0 && centile <= previous, `${cohort} ${domain} ${score}`);
        previous = centile;
      }
    }
  }
  assert.equal(getComparison('total', 0, 'cll').centile, 99.86338797814207);
  assert.equal(getComparison('total', 60, 'cll').centile, 0.7513661202185792);
  assert.equal(getComparison('total', 0, 'control').centile, 100);
  assert.equal(getComparison('total', 60, 'control').centile, 1.618705035971223);
  assert.equal(getComparison('cognitive', 0, 'cll').centile, 97.6775956284153);
  assert.equal(getComparison('physical', 24, 'control').centile, 3.597122302158273);
  assert.equal(getComparison('recovery', 0, 'control').centile, 99.46043165467626);
  assert.equal(getComparison('participation', 12, 'cll').centile, 8.469945355191257);
});

test('each unrounded midrank uses the upper-inclusive fatigue bands', () => {
  const group = 'people with CLL';
  const cases = [
    [0, 'Very low'], [10, 'Very low'], [10.001, 'Low'], [25, 'Low'],
    [25.001, 'Typical'], [50, 'Typical'], [50.001, 'Typical'], [75, 'Typical'],
    [75.001, 'High'], [90, 'High'], [90.001, 'Very high'], [100, 'Very high'],
  ];
  for (const [centile, category] of cases) {
    assert.equal(describeCentile(centile, group).heading, category + ' levels of fatigue');
  }
  assert.match(describeCentile(50, group).comment, /lower end/);
  assert.match(describeCentile(50.001, group).comment, /higher end/);
  // The workbook has values just above 10 that would fall into the wrong band if rounded.
  assert.equal(getComparison('recovery', 10, 'cll').heading, 'Low levels of fatigue');
});

test('unsupported lookup inputs cannot produce comparisons', () => {
  for (const score of [-1, 61, 0.5, '2', undefined]) {
    assert.equal(getComparison('total', score, 'cll'), null);
  }
  assert.equal(getComparison('recovery', 13, 'control'), null);
  assert.equal(getComparison('unrecognised', 0, 'cll'), null);
  assert.equal(getComparison('total', 0, 'unrecognised'), null);
});

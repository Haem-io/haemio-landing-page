import midranks from './midranks.mjs';

// Wording, item order, domains and reverse scoring follow “The question set for CLL 15”.
export const questions = [
  { text: 'I feel fatigued', domain: 'physical', reverse: true },
  { text: 'I feel weak all over', domain: 'physical', reverse: true },
  { text: 'I feel listless ("washed out")', domain: 'physical', reverse: true },
  { text: 'I feel tired', domain: 'physical', reverse: true },
  { text: 'I have trouble starting things because I am tired', domain: 'physical', reverse: true },
  { text: 'I have energy', domain: 'recovery', reverse: false },
  { text: 'I am able to do my usual activities', domain: 'recovery', reverse: false },
  { text: 'I need to sleep during the day', domain: 'physical', reverse: true },
  { text: 'I have to limit my social activity because I am tired', domain: 'participation', reverse: true },
  { text: 'Fatigue has affected my ability to exercise', domain: 'participation', reverse: true },
  { text: 'I am too tired to do the things I enjoy', domain: 'participation', reverse: true },
  { text: 'I struggle to motivate myself', domain: 'cognitive', reverse: true },
  { text: 'Tiredness interferes with my ability to think clearly', domain: 'cognitive', reverse: true },
  { text: 'I have trouble concentrating', domain: 'cognitive', reverse: true },
  { text: 'I feel refreshed after sleeping or resting', domain: 'recovery', reverse: false },
];

export const responseLabels = ['Not at all', 'A little bit', 'Somewhat', 'Quite a bit', 'Very much'];

export const domains = [
  { id: 'total', label: 'Overall', max: 60 },
  { id: 'physical', label: 'Physical', max: 24 },
  { id: 'recovery', label: 'Recovery', max: 12 },
  { id: 'participation', label: 'Participation', max: 12 },
  { id: 'cognitive', label: 'Cognitive', max: 12 },
];

export const cohorts = [
  { id: 'cll', label: 'People with CLL', size: 732 },
  { id: 'control', label: 'People without CLL', size: 278 },
];

export function scoreAnswers(answers) {
  if (!Array.isArray(answers) || answers.length !== questions.length) return null;

  const scores = { total: 0, physical: 0, recovery: 0, participation: 0, cognitive: 0 };
  for (const [index, question] of questions.entries()) {
    const answer = answers[index];
    if (!Number.isInteger(answer) || answer < 0 || answer > 4) return null;
    const points = question.reverse ? 4 - answer : answer;
    scores[question.domain] += points;
    scores.total += points;
  }
  return scores;
}

export function describeCentile(centile, group) {
  if (!Number.isFinite(centile) || centile < 0 || centile > 100) return null;

  if (centile <= 10) {
    return { heading: 'Very low levels of fatigue', comment: `Very few ${group} experience less fatigue than you.` };
  }
  if (centile <= 25) {
    return { heading: 'Low levels of fatigue', comment: `You experience less fatigue than most ${group}.` };
  }
  if (centile <= 75) {
    const end = centile <= 50 ? 'lower' : 'higher';
    return {
      heading: 'Typical levels of fatigue',
      comment: `Your fatigue is within the typical range experienced by ${group}, towards the ${end} end of that range.`,
    };
  }
  if (centile <= 90) {
    return { heading: 'High levels of fatigue', comment: `You experience more fatigue than most ${group}.` };
  }
  return { heading: 'Very high levels of fatigue', comment: `Very few ${group} experience more fatigue than you.` };
}

export function getComparison(domainId, score, cohortId) {
  const cohort = cohorts.find(({ id }) => id === cohortId);
  const domain = domains.find(({ id }) => id === domainId);
  if (!cohort || !domain || !Number.isInteger(score) || score < 0 || score > domain.max) return null;

  const centile = midranks[cohort.id][domain.id][score];
  const group = cohort.label.replace(/^People/, 'people');
  const description = describeCentile(centile, group);
  return description && { centile, ...description };
}

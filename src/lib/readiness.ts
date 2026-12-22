import type { Question } from '../data/shared';
import type { readinessText } from '../data/en';

export type ReadinessText = typeof readinessText;

export type CheckData = {
  questions: Question[];
  services: { id: string; name: string }[];
  copy: {
    incompleteOne: string;
    incompleteMany: string;
    progress: string;
    stepOf: string;
    mailSubject: string;
    meterAria: string;
    kmpLabel: string;
    aiLabel: string;
  };
  text: ReadinessText;
  whatsapp: string;
  email: string;
};

export type Answers = Record<string, string>;
export type Scores = { kmp: number; ai: number };
export type Recommendation = {
  service: 'kmp' | 'legacy' | 'ai' | 'lead';
  reasons: string[];
  kmpBand: string;
  aiBand: string;
};

const pick = (questions: Question[], a: Answers, qid: string) =>
  questions.find((q) => q.id === qid)?.options.find((o) => o.id === a[qid]);

/** Each score is the sum of chosen weights over the maximum possible sum, as 0-100. */
export function scoreAnswers(questions: Question[], a: Answers): Scores {
  let kmp = 0, ai = 0, kmpMax = 0, aiMax = 0;
  for (const q of questions) {
    kmpMax += Math.max(...q.options.map((o) => o.kmp));
    aiMax += Math.max(...q.options.map((o) => o.ai));
    const o = q.options.find((x) => x.id === a[q.id]);
    if (o) { kmp += o.kmp; ai += o.ai; }
  }
  return {
    kmp: kmpMax ? Math.round((kmp / kmpMax) * 100) : 0,
    ai: aiMax ? Math.round((ai / aiMax) * 100) : 0,
  };
}

/** Band index: 0 below 40, 1 from 40 to 69, 2 from 70. */
const band = (v: number) => (v >= 70 ? 2 : v >= 40 ? 1 : 0);

export const fill = (template: string, values: Record<string, string | number>) =>
  template.replace(/\{(\w+)\}/g, (m, k) => (k in values ? String(values[k]) : m));

export function recommend(questions: Question[], a: Answers, s: Scores, t: ReadinessText): Recommendation {
  const r = t.reasons;
  const tags = questions.map((q) => pick(questions, a, q.id)?.tag).filter(Boolean) as string[];
  const legacy = tags.filter((t) => t === 'legacy').length;
  const noLead = tags.includes('nolead');
  const platform = a.platforms;
  const pain = a.pain;
  const reasons: string[] = [];
  let service: Recommendation['service'];

  if (platform === 'cross' || platform === 'none') {
    service = 'lead';
    reasons.push(
      platform === 'cross' ? r.cross : r.none,
    );
  } else if (pain === 'ios') {
    // "Something else often breaks" on a small change means tangled code on its own.
    if (a.change === 'breaks' || (legacy >= 2 && s.kmp < 50)) {
      service = 'legacy';
      reasons.push(r.iosLegacy);
    } else {
      service = 'kmp';
      reasons.push(r.iosReady);
    }
  } else if (pain === 'stability') {
    service = 'legacy';
    reasons.push(r.stability);
  } else if (pain === 'speed') {
    service = s.ai < 50 ? 'ai' : 'legacy';
    reasons.push(
      service === 'ai' ? r.speedAi : r.speedCode,
    );
  } else {
    service = 'lead';
    reasons.push(r.lead);
  }

  if (service !== 'lead' && noLead) {
    reasons.push(r.noLead);
  }
  if (service !== 'kmp' && s.kmp >= 70 && platform === 'two-native') {
    reasons.push(fill(r.kmpHigh, { n: s.kmp }));
  }
  if (service !== 'ai' && s.ai < 40) {
    reasons.push(fill(r.aiLow, { n: s.ai }));
  }
  // A result built mostly on guesses should say so.
  if (Object.values(a).filter((v) => v === 'unsure').length >= 2) {
    reasons.push(r.unsure);
  }

  return { service, reasons, kmpBand: t.kmpBands[band(s.kmp)], aiBand: t.aiBands[band(s.ai)] };
}

export function buildMessage(questions: Question[], a: Answers, s: Scores, recName: string, t: ReadinessText): string {
  const m = t.message;
  const lines = questions.map((q) => `- ${q.text} ${pick(questions, a, q.id)?.label ?? ''}`);
  return [
    m.intro,
    '',
    fill(m.scores, { kmp: s.kmp, ai: s.ai }),
    fill(m.suggested, { rec: recName }),
    '',
    m.answers,
    ...lines,
    '',
    m.outro,
  ].join('\n');
}

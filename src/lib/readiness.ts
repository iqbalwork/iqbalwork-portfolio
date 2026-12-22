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
    productLabel: string;
    aiLabel: string;
  };
  text: ReadinessText;
  whatsapp: string;
  email: string;
};

export type Answers = Record<string, string>;
export type Scores = { product: number; ai: number };
export type Recommendation = {
  service: 'ai-product' | 'product' | 'ai' | 'mobile';
  reasons: string[];
  productBand: string;
  aiBand: string;
};

const pick = (questions: Question[], a: Answers, qid: string) =>
  questions.find((q) => q.id === qid)?.options.find((o) => o.id === a[qid]);

/** Each score is the sum of chosen weights over the maximum possible sum, as 0-100. */
export function scoreAnswers(questions: Question[], a: Answers): Scores {
  let product = 0, ai = 0, productMax = 0, aiMax = 0;
  for (const q of questions) {
    productMax += Math.max(...q.options.map((o) => o.product));
    aiMax += Math.max(...q.options.map((o) => o.ai));
    const o = q.options.find((x) => x.id === a[q.id]);
    if (o) { product += o.product; ai += o.ai; }
  }
  return {
    product: productMax ? Math.round((product / productMax) * 100) : 0,
    ai: aiMax ? Math.round((ai / aiMax) * 100) : 0,
  };
}

/** Band index: 0 below 40, 1 from 40 to 69, 2 from 70. */
const band = (v: number) => (v >= 70 ? 2 : v >= 40 ? 1 : 0);

export const fill = (template: string, values: Record<string, string | number>) =>
  template.replace(/\{(\w+)\}/g, (m, k) => (k in values ? String(values[k]) : m));

/** The first answer ("what to get done first") picks the service; the rest add reasons. */
export function recommend(questions: Question[], a: Answers, s: Scores, t: ReadinessText): Recommendation {
  const r = t.reasons;
  const tags = questions.map((q) => pick(questions, a, q.id)?.tag).filter(Boolean) as string[];
  const reasons: string[] = [];
  let service: Recommendation['service'];

  switch (a.goal) {
    case 'automate': service = 'ai-product'; reasons.push(r.automate); break;
    case 'ai-feature': service = 'ai-product'; reasons.push(r.aiFeature); break;
    case 'team-ai': service = 'ai'; reasons.push(r.teamAi); break;
    case 'mobile': service = 'mobile'; reasons.push(r.mobile); break;
    default: service = 'product'; reasons.push(r.launch);
  }

  const building = service === 'product' || service === 'ai-product';
  if (building && a.stage === 'idea') reasons.push(r.idea);
  if (service === 'ai-product' && tags.includes('scattered')) reasons.push(r.scattered);
  if (service === 'ai-product' && tags.includes('little')) reasons.push(r.little);
  if (building && tags.includes('noteam')) reasons.push(r.noTeam);
  if (tags.includes('nolead')) reasons.push(r.noLead);
  if (service === 'product' && s.ai >= 70) reasons.push(fill(r.aiHigh, { n: s.ai }));
  if (s.product < 40) reasons.push(fill(r.productLow, { n: s.product }));
  // A result built mostly on guesses should say so.
  if (Object.values(a).filter((v) => v === 'unsure' || v === 'open').length >= 2) {
    reasons.push(r.unsure);
  }

  return { service, reasons, productBand: t.productBands[band(s.product)], aiBand: t.aiBands[band(s.ai)] };
}

export function buildMessage(questions: Question[], a: Answers, s: Scores, recName: string, t: ReadinessText): string {
  const m = t.message;
  const lines = questions.map((q) => `- ${q.text} ${pick(questions, a, q.id)?.label ?? ''}`);
  return [
    m.intro,
    '',
    fill(m.scores, { product: s.product, ai: s.ai }),
    fill(m.suggested, { rec: recName }),
    '',
    m.answers,
    ...lines,
    '',
    m.outro,
  ].join('\n');
}

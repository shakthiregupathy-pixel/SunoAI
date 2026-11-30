// Eligibility rules engine — SAMPLE RULES for demonstration.
// Each scheme declares structured conditions; the engine matches a user
// profile against them and returns per-scheme verdicts with reasons.
// Swap the RULES table for a verified dataset without touching the UI.

import { SCHEMES, type SchemeRecord } from '@/lib/schemesData';

export type Verdict = 'potentially-eligible' | 'needs-verification' | 'likely-not-eligible';

export type Occupation =
  | 'student'
  | 'farmer'
  | 'employee'
  | 'self-employed'
  | 'unemployed'
  | 'homemaker'
  | 'retired';

export type DisabilityStatus = 'no' | 'yes' | 'prefer-not-to-say';

export type YesNo = 'yes' | 'no' | 'unknown';

export interface UserProfile {
  state: string;
  district: string;
  ageGroup: 'child' | 'youth' | 'adult' | 'senior';
  age: number | null;
  occupation: Occupation | null;
  incomeBand: 'low' | 'lower-middle' | 'middle' | 'higher' | 'unknown';
  hasPregnantMotherOrInfant: YesNo;
  hasGirlChild: YesNo;
  hasDisability: DisabilityStatus;
  isRural: YesNo;
  ownsLand: YesNo;
  hasPuccaHouse: YesNo;
}

export const DEFAULT_PROFILE: UserProfile = {
  state: '',
  district: '',
  ageGroup: 'adult',
  age: null,
  occupation: null,
  incomeBand: 'unknown',
  hasPregnantMotherOrInfant: 'unknown',
  hasGirlChild: 'unknown',
  hasDisability: 'prefer-not-to-say',
  isRural: 'unknown',
  ownsLand: 'unknown',
  hasPuccaHouse: 'unknown',
};

export interface ConditionResult {
  label: string;
  met: boolean;
  unknown: boolean;
}

export interface SchemeAssessment {
  scheme: SchemeRecord;
  verdict: Verdict;
  metConditions: ConditionResult[];
  unmetConditions: ConditionResult[];
  unknownConditions: ConditionResult[];
  score: number; // 0–100 confidence
}

type ConditionCheck = (p: UserProfile) => ConditionResult;

interface SchemeRule {
  schemeId: string;
  conditions: ConditionCheck[];
}

const yes = (v: YesNo) => v === 'yes';
const no = (v: YesNo) => v === 'no';
const unknown = (v: YesNo) => v === 'unknown';

const LOW_INCOME = new Set(['low']);
const LOWER_BANDS = new Set(['low', 'lower-middle']);

const cond = (label: string, met: boolean, unk = false): ConditionResult => ({ label, met, unknown: unk });

// ---- condition factories (sample rules) ----

const inState = (...states: string[]): ConditionCheck => (p) =>
  cond(
    `Resides in ${states.join(' or ')}`,
    states.includes(p.state),
  );

const allIndia = (label: string): ConditionCheck => () =>
  cond(label, true);

const AGE_MIN: Record<UserProfile['ageGroup'], number> = { child: 0, youth: 18, adult: 36, senior: 60 };
const AGE_MAX: Record<UserProfile['ageGroup'], number> = { child: 17, youth: 35, adult: 59, senior: 120 };

const minAge = (min: number): ConditionCheck => (p) => {
  const lo = AGE_MIN[p.ageGroup];
  const hi = AGE_MAX[p.ageGroup];
  if (lo >= min) return cond(`Age ${min} or above`, true);
  if (hi < min) return cond(`Age ${min} or above`, false);
  return cond(`Age ${min} or above`, false, true);
};

const ageBelow = (max: number): ConditionCheck => (p) => {
  const lo = AGE_MIN[p.ageGroup];
  const hi = AGE_MAX[p.ageGroup];
  if (hi < max) return cond(`Age below ${max}`, true);
  if (lo >= max) return cond(`Age below ${max}`, false);
  return cond(`Age below ${max}`, false, true);
};

const occupationIs = (label: string, ...occ: Occupation[]): ConditionCheck => (p) =>
  cond(label, p.occupation !== null && occ.includes(p.occupation), p.occupation === null);

const incomeIn = (label: string, bands: Set<string>): ConditionCheck => (p) =>
  cond(label, p.incomeBand !== 'unknown' && bands.has(p.incomeBand), p.incomeBand === 'unknown');

const ruralHousehold: ConditionCheck = (p) =>
  cond('Lives in a rural area', unknown(p.isRural) ? false : yes(p.isRural), unknown(p.isRural));

const ownsAgriculturalLand: ConditionCheck = (p) =>
  cond('Has cultivable land', unknown(p.ownsLand) ? false : yes(p.ownsLand), unknown(p.ownsLand));

const noPuccaHouse: ConditionCheck = (p) =>
  cond('Does not own a pucca house', unknown(p.hasPuccaHouse) ? false : no(p.hasPuccaHouse), unknown(p.hasPuccaHouse));

const pregnantOrNursing: ConditionCheck = (p) =>
  cond(
    'Pregnant or nursing mother in the family',
    unknown(p.hasPregnantMotherOrInfant) ? false : yes(p.hasPregnantMotherOrInfant),
    unknown(p.hasPregnantMotherOrInfant),
  );

const girlChildInFamily: ConditionCheck = (p) =>
  cond('Girl child in the family', unknown(p.hasGirlChild) ? false : yes(p.hasGirlChild), unknown(p.hasGirlChild));

const hasDisability40: ConditionCheck = (p) =>
  cond(
    'Certified disability of 40% or more',
    p.hasDisability === 'yes',
    p.hasDisability === 'prefer-not-to-say',
  );

// ---- RULES TABLE (sample) ----
// Conditions listed per scheme; the engine treats them as AND requirements.

const RULES: SchemeRule[] = [
  {
    schemeId: 'pm-kisan',
    conditions: [
      allIndia('Available across India (central scheme)'),
      occupationIs('Farmer occupation', 'farmer'),
      ownsAgriculturalLand,
      incomeIn('Household income in the lower bands', new Set(['low', 'lower-middle', 'middle'])),
    ],
  },
  {
    schemeId: 'enam',
    conditions: [
      allIndia('Available across India (central scheme)'),
      occupationIs('Farmer or produce seller', 'farmer', 'self-employed'),
      ownsAgriculturalLand,
    ],
  },
  {
    schemeId: 'nsp-national-scholarship',
    conditions: [
      allIndia('Available across India (central scheme)'),
      occupationIs('Student occupation', 'student'),
      ageBelow(35),
      incomeIn('Family income in the lower bands', LOWER_BANDS),
    ],
  },
  {
    schemeId: 'state-free-education-tn',
    conditions: [
      inState('Tamil Nadu'),
      occupationIs('Student occupation', 'student'),
      incomeIn('Family income in the lower bands', LOWER_BANDS),
    ],
  },
  {
    schemeId: 'pmjay',
    conditions: [
      allIndia('Available across India (central scheme)'),
      incomeIn('Family income in the lower bands', LOW_INCOME),
    ],
  },
  {
    schemeId: 'state-health-camp-ka',
    conditions: [
      inState('Karnataka'),
      ruralHousehold,
    ],
  },
  {
    schemeId: 'ignoaps',
    conditions: [
      allIndia('Available across India (central scheme)'),
      minAge(60),
      incomeIn('Household in the low-income band', LOW_INCOME),
    ],
  },
  {
    schemeId: 'apy',
    conditions: [
      allIndia('Available across India (central scheme)'),
      minAge(18),
      ageBelow(40),
    ],
  },
  {
    schemeId: 'pmmvy',
    conditions: [
      allIndia('Available across India (central scheme)'),
      pregnantOrNursing,
      minAge(19),
    ],
  },
  {
    schemeId: 'state-girl-child-tn',
    conditions: [
      inState('Tamil Nadu'),
      girlChildInFamily,
      incomeIn('Family income in the lower bands', LOWER_BANDS),
    ],
  },
  {
    schemeId: 'pmay-g',
    conditions: [
      allIndia('Available across India (central scheme)'),
      ruralHousehold,
      noPuccaHouse,
      incomeIn('Household in the low-income band', LOW_INCOME),
    ],
  },
  {
    schemeId: 'mgnrega',
    conditions: [
      allIndia('Available across India (central scheme)'),
      ruralHousehold,
      occupationIs('Willing to do manual work', 'unemployed', 'self-employed', 'farmer', 'homemaker'),
    ],
  },
  {
    schemeId: 'pmjnvm',
    conditions: [
      allIndia('Available across India (central scheme)'),
      occupationIs('Artisan / self-employed craft occupation', 'self-employed'),
      minAge(18),
    ],
  },
  {
    schemeId: 'mudra',
    conditions: [
      allIndia('Available across India (central scheme)'),
      occupationIs('Business or self-employed occupation', 'self-employed', 'unemployed'),
      minAge(18),
    ],
  },
  {
    schemeId: 'standup-india',
    conditions: [
      allIndia('Available across India (central scheme)'),
      occupationIs('Entrepreneur (self-employed or starting up)', 'self-employed', 'unemployed'),
      minAge(18),
    ],
  },
  {
    schemeId: 'pmjdy',
    conditions: [
      allIndia('Available across India (central scheme)'),
      incomeIn('Household in the low-income band', LOW_INCOME),
    ],
  },
  {
    schemeId: 'state-disability-pension-up',
    conditions: [
      inState('Uttar Pradesh'),
      hasDisability40,
      incomeIn('Household in the low-income band', LOW_INCOME),
    ],
  },
];

// ---- engine ----

export function assessProfile(profile: UserProfile): SchemeAssessment[] {
  const results: SchemeAssessment[] = [];

  for (const rule of RULES) {
    const scheme = SCHEMES.find((s) => s.id === rule.schemeId);
    if (!scheme) continue;

    const results0 = rule.conditions.map((check) => check(profile));
    const met = results0.filter((c) => c.met);
    const unmet = results0.filter((c) => !c.met && !c.unknown);
    const unknownC = results0.filter((c) => c.unknown);

    const total = results0.length;
    const metCount = met.length + unknownC.length * 0.5;
    const score = Math.round((metCount / total) * 100);

    let verdict: Verdict;
    if (unmet.length === 0 && unknownC.length === 0) {
      verdict = 'potentially-eligible';
    } else if (unmet.length === 0 && unknownC.length > 0) {
      verdict = 'needs-verification';
    } else if (unmet.length === total) {
      verdict = 'likely-not-eligible';
    } else if (unmet.length === 1 && met.length >= total - 2) {
      verdict = 'needs-verification';
    } else {
      verdict = 'likely-not-eligible';
    }

    results.push({ scheme, verdict, metConditions: met, unmetConditions: unmet, unknownConditions: unknownC, score });
  }

  return results.sort((a, b) => b.score - a.score);
}

export const VERDICT_META: Record<Verdict, { label: string; classes: string; dot: string; note: string }> = {
  'potentially-eligible': {
    label: 'Potentially Eligible',
    classes: 'bg-emerald-400/10 border-emerald-400/25 text-emerald-300',
    dot: 'bg-emerald-400',
    note: 'Based on your answers, you appear to meet the listed conditions. Final approval is always decided by the government department.',
  },
  'needs-verification': {
    label: 'Eligibility Needs Verification',
    classes: 'bg-amber-400/10 border-amber-400/25 text-amber-300',
    dot: 'bg-amber-400',
    note: 'Some conditions could not be confirmed from your answers. Check the details below and verify with the official portal.',
  },
  'likely-not-eligible': {
    label: 'Likely Not Eligible',
    classes: 'bg-rose-400/10 border-rose-400/25 text-rose-300',
    dot: 'bg-rose-400',
    note: 'One or more conditions do not match your current answers. Rules can change — confirm on the official portal if unsure.',
  },
};

export const DISCLAIMER =
  'This is a sample eligibility assessment for demonstration only. It does not guarantee scheme approval. Final eligibility is decided solely by the concerned government department after document verification.';

export const SAMPLE_NOTICE =
  'Sample data for demonstration. Eligibility rules are illustrative and simplified. Always confirm on the official portal before applying.';

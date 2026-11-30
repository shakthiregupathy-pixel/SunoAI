// SAMPLE DATA — for demonstration only.
// Every record below is illustrative. Replace this module with a verified
// scheme database (e.g. Supabase tables) without touching the UI: keep the
// SchemeRecord shape and the searchSchemes/filter helpers.

import type { LucideIcon } from 'lucide-react';
import {
  GraduationCap, HeartPulse, Wheat, Baby, Wallet, Home, Briefcase,
  Store, HandHeart,
} from 'lucide-react';

export const SAMPLE_DATA_NOTICE =
  'Sample data for demonstration. Scheme details are illustrative and must be verified against official sources before any application decision.';

export type SchemeLevel = 'central' | 'state';

export type VerificationStatus = 'official-source' | 'needs-verification';

export interface SchemeRecord {
  id: string;
  name: string;
  department: string;
  categoryId: string;
  description: string;
  benefit: string;
  beneficiaries: string;
  level: SchemeLevel;
  state: string; // 'All India' for central schemes
  eligibilitySummary: string;
  documents: string[];
  applicationProcess: string[];
  officialLink: string;
  source: string;
  sourceUrl: string;
  lastVerified: string;
  verificationStatus: VerificationStatus;
  tags: string[];
}

export interface ExploreCategory {
  id: string;
  icon: LucideIcon;
  name: string;
}

export const EXPLORE_CATEGORIES: ExploreCategory[] = [
  { id: 'agriculture', icon: Wheat, name: 'Agriculture' },
  { id: 'education', icon: GraduationCap, name: 'Education' },
  { id: 'healthcare', icon: HeartPulse, name: 'Healthcare' },
  { id: 'pension', icon: Wallet, name: 'Pension' },
  { id: 'women', icon: Baby, name: 'Women & Child Welfare' },
  { id: 'housing', icon: Home, name: 'Housing' },
  { id: 'employment', icon: Briefcase, name: 'Employment' },
  { id: 'business', icon: Store, name: 'Business & Entrepreneurship' },
  { id: 'social-welfare', icon: HandHeart, name: 'Social Welfare' },
];

export const STATES = [
  'All India', 'Andhra Pradesh', 'Assam', 'Bihar', 'Chhattisgarh', 'Delhi',
  'Gujarat', 'Karnataka', 'Kerala', 'Madhya Pradesh', 'Maharashtra',
  'Odisha', 'Punjab', 'Rajasthan', 'Tamil Nadu', 'Telangana',
  'Uttar Pradesh', 'West Bengal',
];

export const BENEFICIARY_TYPES = [
  'Students', 'Farmers', 'Senior Citizens', 'Women', 'Children',
  'Job Seekers', 'Entrepreneurs', 'Low Income Families', 'Rural Households',
];

export const SCHEMES: SchemeRecord[] = [
  // AGRICULTURE
  {
    id: 'pm-kisan',
    name: 'PM-KISAN Samman Nidhi',
    department: 'Ministry of Agriculture & Farmers Welfare',
    categoryId: 'agriculture',
    description: 'Direct income support to landholding farmer families across India.',
    benefit: '₹6,000 per year paid in three equal instalments directly to the bank account.',
    beneficiaries: 'Small and marginal farmer families with cultivable land',
    level: 'central',
    state: 'All India',
    eligibilitySummary: 'Landholding farmer family; institutional landholders and income-tax payers in the family are excluded.',
    documents: ['Aadhaar card', 'Land records (7/12 or equivalent)', 'Bank passbook'],
    applicationProcess: [
      'Visit the official PM-KISAN portal or your nearest CSC centre.',
      'Fill the farmer registration form with land and bank details.',
      'Verify through Aadhaar and submit for district-level approval.',
    ],
    officialLink: 'https://pmkisan.gov.in',
    source: 'PM-KISAN official portal',
    sourceUrl: 'https://pmkisan.gov.in',
    lastVerified: '2026-10-12',
    verificationStatus: 'official-source',
    tags: ['farmer', 'kisan', 'income support', 'agriculture', 'crop', 'financial support'],
  },
  {
    id: 'enam',
    name: 'eNAM — National Agriculture Market',
    department: 'Ministry of Agriculture & Farmers Welfare',
    categoryId: 'agriculture',
    description: 'A pan-India electronic trading network that connects farmers with buyers across mandis.',
    benefit: 'Better price discovery and access to buyers beyond the local mandi.',
    beneficiaries: 'Farmers, traders and FPOs',
    level: 'central',
    state: 'All India',
    eligibilitySummary: 'Any farmer with produce to sell can register free of cost through a CSC or the portal.',
    documents: ['Aadhaar card', 'Bank passbook', 'Mobile number'],
    applicationProcess: [
      'Register on the eNAM portal or through a nearby CSC.',
      'Get produce lot details added at the linked mandi.',
      'Receive offers from buyers across the network and sell online.',
    ],
    officialLink: 'https://www.enam.gov.in',
    source: 'eNAM official portal',
    sourceUrl: 'https://www.enam.gov.in',
    lastVerified: '2026-09-28',
    verificationStatus: 'official-source',
    tags: ['farmer', 'market', 'mandi', 'price', 'agriculture', 'sell produce'],
  },

  // EDUCATION
  {
    id: 'nsp-national-scholarship',
    name: 'National Scholarship Portal — Central Sector Scheme',
    department: 'Ministry of Education',
    categoryId: 'education',
    description: 'Scholarships for meritorious students from low-income families pursuing college and university studies.',
    benefit: 'Tuition support and a maintenance allowance paid directly to the student’s bank account.',
    beneficiaries: 'Students in classes 9 to 12, undergraduate and postgraduate courses',
    level: 'central',
    state: 'All India',
    eligibilitySummary: 'At least 60% marks in the previous exam; family income below the scheme’s ceiling; enrolled in a recognised institution.',
    documents: ['Aadhaar card', 'Income certificate', 'Previous marksheet', 'Bonafide certificate', 'Bank passbook'],
    applicationProcess: [
      'Register on the National Scholarship Portal as a new user.',
      'Fill academic, bank and document details in the application form.',
      'Submit for verification by the institution and the state.',
    ],
    officialLink: 'https://scholarships.gov.in',
    source: 'National Scholarship Portal',
    sourceUrl: 'https://scholarships.gov.in',
    lastVerified: '2026-10-05',
    verificationStatus: 'official-source',
    tags: ['scholarship', 'student', 'college', 'university', 'education', 'fee', 'study'],
  },
  {
    id: 'state-free-education-tn',
    name: 'Free Education & Special Fee Concession (Sample State Scheme)',
    department: 'Department of School & Higher Education (State)',
    categoryId: 'education',
    description: 'Sample state-level scheme: fee concession for students from government schools joining higher education.',
    benefit: 'Full or partial reimbursement of course fees in participating colleges.',
    beneficiaries: 'Students who studied in government schools',
    level: 'state',
    state: 'Tamil Nadu',
    eligibilitySummary: 'Passed class 12 from a state government school; admitted to a recognised higher education course.',
    documents: ['Aadhaar card', 'Class 12 marksheet', 'School transfer certificate', 'Income certificate', 'Bank passbook'],
    applicationProcess: [
      'Collect the concession form from the college admission office.',
      'Attach the required certificates and income proof.',
      'Submit through the college for state education department approval.',
    ],
    officialLink: 'https://www.tn.gov.in',
    source: 'State education department portal (sample)',
    sourceUrl: 'https://www.tn.gov.in',
    lastVerified: '2026-08-19',
    verificationStatus: 'needs-verification',
    tags: ['student', 'college', 'fee', 'education', 'tamil nadu', 'state'],
  },

  // HEALTHCARE
  {
    id: 'pmjay',
    name: 'Ayushman Bharat PM-JAY',
    department: 'Ministry of Health & Family Welfare',
    categoryId: 'healthcare',
    description: 'Health coverage for secondary and tertiary hospitalisation for eligible low-income families.',
    benefit: 'Cashless treatment cover of up to ₹5 lakh per family per year at empanelled hospitals.',
    beneficiaries: 'Eligible low-income families identified under SECC criteria',
    level: 'central',
    state: 'All India',
    eligibilitySummary: 'Family listed in the SECC database or meeting state-specific inclusion criteria; no income-tax payer in the family.',
    documents: ['Aadhaar card', 'Ration card', 'Mobile number linked to Aadhaar'],
    applicationProcess: [
      'Check family eligibility on the PM-JAY portal or at a CSC / Ayushman centre.',
      'Verify with Aadhaar and collect the e-card.',
      'Show the e-card at any empanelled hospital for cashless treatment.',
    ],
    officialLink: 'https://pmjay.gov.in',
    source: 'PM-JAY official portal',
    sourceUrl: 'https://pmjay.gov.in',
    lastVerified: '2026-10-15',
    verificationStatus: 'official-source',
    tags: ['health', 'medical', 'hospital', 'insurance', 'treatment', 'family'],
  },
  {
    id: 'state-health-camp-ka',
    name: 'Rural Health Camp Programme (Sample State Scheme)',
    department: 'Department of Health & Family Welfare (State)',
    categoryId: 'healthcare',
    description: 'Sample state-level scheme: free screening camps for villagers, including eye, BP and diabetes checks.',
    benefit: 'Free check-ups, basic medicines and referral to district hospitals when needed.',
    beneficiaries: 'Rural households in camp districts',
    level: 'state',
    state: 'Karnataka',
    eligibilitySummary: 'All residents of villages included in the camp calendar; no registration fee.',
    documents: ['Any government ID'],
    applicationProcess: [
      'Check the camp schedule at the village panchayat office or PHC.',
      'Walk in on camp day with a government ID.',
      'Get screened and collect medicines or referral on the spot.',
    ],
    officialLink: 'https://karnataka.gov.in',
    source: 'State health department portal (sample)',
    sourceUrl: 'https://karnataka.gov.in',
    lastVerified: '2026-07-30',
    verificationStatus: 'needs-verification',
    tags: ['health', 'checkup', 'camp', 'village', 'rural', 'karnataka'],
  },

  // PENSION
  {
    id: 'ignoaps',
    name: 'Indira Gandhi National Old Age Pension Scheme',
    department: 'Ministry of Rural Development (NSAP)',
    categoryId: 'pension',
    description: 'Monthly old-age pension for elderly people from below-poverty-line households.',
    benefit: 'A monthly pension credited to the beneficiary’s bank account, with state top-ups in many states.',
    beneficiaries: 'Senior citizens from BPL households',
    level: 'central',
    state: 'All India',
    eligibilitySummary: 'Age 60 or above, household in the BPL / SECC list, not receiving any other national pension.',
    documents: ['Aadhaar card', 'Age proof', 'BPL / SECC reference', 'Bank passbook'],
    applicationProcess: [
      'Apply at the gram panchayat, ward office or through the state social welfare portal.',
      'Attach age, identity and BPL proof.',
      'Verification is done by the local authority and pension starts after sanction.',
    ],
    officialLink: 'https://nsap.nic.in',
    source: 'NSAP official portal',
    sourceUrl: 'https://nsap.nic.in',
    lastVerified: '2026-09-10',
    verificationStatus: 'official-source',
    tags: ['pension', 'parents', 'elderly', 'old age', 'senior citizen', 'monthly'],
  },
  {
    id: 'apy',
    name: 'Atal Pension Yojana',
    department: 'Ministry of Finance (PFRDA)',
    categoryId: 'pension',
    description: 'A voluntary, contribution-based pension scheme for workers in the unorganised sector.',
    benefit: 'A guaranteed monthly pension between ₹1,000 and ₹5,000 from age 60, based on contribution.',
    beneficiaries: 'Unorganised sector workers aged 18–40',
    level: 'central',
    state: 'All India',
    eligibilitySummary: 'Any citizen aged 18–40 with a savings bank account who is not an income-tax payer.',
    documents: ['Aadhaar card', 'Bank account', 'Nominee details'],
    applicationProcess: [
      'Open the scheme through your bank branch or mobile banking app.',
      'Choose the pension amount and start the auto-debit contribution.',
      'Pension begins automatically at age 60.',
    ],
    officialLink: 'https://npscra.npspensions.co.in',
    source: 'PFRDA / NSPRA official site',
    sourceUrl: 'https://npscra.npspensions.co.in',
    lastVerified: '2026-08-22',
    verificationStatus: 'official-source',
    tags: ['pension', 'parents', 'worker', 'savings', 'retirement', 'monthly'],
  },

  // WOMEN & CHILD WELFARE
  {
    id: 'pmmvy',
    name: 'Pradhan Mantri Matru Vandana Yojana',
    department: 'Ministry of Women & Child Development',
    categoryId: 'women',
    description: 'Cash support for pregnant women and nursing mothers to cover health and nutrition needs.',
    benefit: '₹5,000 paid in instalments directly to the mother’s bank account.',
    beneficiaries: 'Pregnant women and nursing mothers (first living child)',
    level: 'central',
    state: 'All India',
    eligibilitySummary: 'Woman aged 19 or above, first living pregnancy, registered at an anganwadi or approved health facility.',
    documents: ['Aadhaar card', 'MCP (mother-child protection) card', 'Bank passbook', 'Registration proof from health centre'],
    applicationProcess: [
      'Register the pregnancy at the nearest anganwadi or health centre.',
      'Fill the PMMVY form 1-A with bank and Aadhaar details.',
      'Instalments are released after each verification milestone.',
    ],
    officialLink: 'https://pmmvy.wcd.gov.in',
    source: 'PMMVY official portal',
    sourceUrl: 'https://pmmvy.wcd.gov.in',
    lastVerified: '2026-09-18',
    verificationStatus: 'official-source',
    tags: ['women', 'mother', 'maternity', 'pregnant', 'child', 'nutrition'],
  },
  {
    id: 'state-girl-child-tn',
    name: 'Girl Child Protection Scheme (Sample State Scheme)',
    department: 'Department of Social Welfare & Nutritious Meal Programme (State)',
    categoryId: 'women',
    description: 'Sample state-level scheme: a deposit kept in the government’s name for the education and marriage of girl children.',
    benefit: 'A maturity amount paid to the girl after she completes class 12 or reaches adulthood.',
    beneficiaries: 'Girl children from low-income families',
    level: 'state',
    state: 'Tamil Nadu',
    eligibilitySummary: 'Family income below the state ceiling; parents with one or two girl children, depending on the variant.',
    documents: ['Birth certificate', 'Parents’ Aadhaar cards', 'Income certificate', 'Sterilisation certificate (where applicable)'],
    applicationProcess: [
      'Apply at the village administrative office or social welfare office.',
      'Attach birth and income certificates.',
      'The deposit is opened after district-level sanction.',
    ],
    officialLink: 'https://www.tn.gov.in',
    source: 'State social welfare department (sample)',
    sourceUrl: 'https://www.tn.gov.in',
    lastVerified: '2026-06-27',
    verificationStatus: 'needs-verification',
    tags: ['women', 'girl child', 'education', 'marriage', 'tamil nadu', 'deposit'],
  },

  // HOUSING
  {
    id: 'pmay-g',
    name: 'Pradhan Mantri Awas Yojana — Gramin',
    department: 'Ministry of Rural Development',
    categoryId: 'housing',
    description: 'Assistance for rural households without a pucca house to build or upgrade a home.',
    benefit: 'Construction assistance paid directly to the beneficiary’s bank account in stages.',
    beneficiaries: 'Rural houseless households and households in kuccha houses',
    level: 'central',
    state: 'All India',
    eligibilitySummary: 'Household included in the permanent waitlist (SECC-based) without a pucca house anywhere in India.',
    documents: ['Job card / SECC reference', 'Aadhaar card', 'Bank account with IFSC', 'Land documents'],
    applicationProcess: [
      'Confirm the household is on the permanent waitlist via the PMAY-G portal or gram panchayat.',
      'Complete the verification and geo-tagging steps.',
      'Funds are released in instalments as construction milestones are verified.',
    ],
    officialLink: 'https://pmayg.nic.in',
    source: 'PMAY-G official portal',
    sourceUrl: 'https://pmayg.nic.in',
    lastVerified: '2026-10-02',
    verificationStatus: 'official-source',
    tags: ['housing', 'house', 'home', 'rural', 'construction', 'pucca'],
  },

  // EMPLOYMENT
  {
    id: 'mgnrega',
    name: 'MGNREGA — Rural Employment Guarantee',
    department: 'Ministry of Rural Development',
    categoryId: 'employment',
    description: 'Guaranteed wage employment for rural households willing to do public work.',
    benefit: 'Up to 100 days of paid work per household per year at the notified daily wage rate.',
    beneficiaries: 'Adult members of rural households',
    level: 'central',
    state: 'All India',
    eligibilitySummary: 'Any rural household whose adult members volunteer for unskilled manual work.',
    documents: ['Aadhaar card', 'Job card', 'Bank / post office account'],
    applicationProcess: [
      'Apply for a job card at the gram panchayat with Aadhaar and address proof.',
      'Submit a written request for work when needed.',
      'Work is allotted within 15 days; wages are paid to the bank account.',
    ],
    officialLink: 'https://nrega.nic.in',
    source: 'NREGA official portal',
    sourceUrl: 'https://nrega.nic.in',
    lastVerified: '2026-09-05',
    verificationStatus: 'official-source',
    tags: ['job', 'work', 'employment', 'rural', 'wages', 'labour'],
  },
  {
    id: 'pmjnvm',
    name: 'PM Vishwakarma (Sample Entry)',
    department: 'Ministry of Micro, Small & Medium Enterprises',
    categoryId: 'employment',
    description: 'Support for traditional artisans and craftspeople, including skill training and tool kits.',
    benefit: 'Skill training with a stipend, a tool-kit e-voucher and collateral-free loans.',
    beneficiaries: 'Traditional artisans and rural craftspeople',
    level: 'central',
    state: 'All India',
    eligibilitySummary: 'Self-employed artisan engaged in one of the 18 listed trades; minimum age 18.',
    documents: ['Aadhaar card', 'Bank account', 'Trade / self-declaration'],
    applicationProcess: [
      'Register on the Vishwakarma portal or at a CSC.',
      'Complete e-KYC and trade selection.',
      'Attend the sanctioned training and receive the toolkit voucher.',
    ],
    officialLink: 'https://pmvishwakarma.gov.in',
    source: 'PM Vishwakarma official portal',
    sourceUrl: 'https://pmvishwakarma.gov.in',
    lastVerified: '2026-08-08',
    verificationStatus: 'official-source',
    tags: ['artisan', 'craft', 'skill', 'employment', 'toolkit', 'worker'],
  },

  // BUSINESS & ENTREPRENEURSHIP
  {
    id: 'mudra',
    name: 'PM MUDRA Yojana',
    department: 'Ministry of Finance (SIDBI)',
    categoryId: 'business',
    description: 'Collateral-free loans for non-farm micro and small enterprises.',
    benefit: 'Loans up to ₹10 lakh across Shishu, Kishor and Tarun categories.',
    beneficiaries: 'Micro-entrepreneurs, shopkeepers and small business owners',
    level: 'central',
    state: 'All India',
    eligibilitySummary: 'Non-farm income-generating activity; applicant aged 18 or above with a valid ID and bank account.',
    documents: ['Aadhaar / PAN card', 'Bank statements', 'Business plan or estimate', 'Address proof'],
    applicationProcess: [
      'Choose the loan category (Shishu / Kishor / Tarun).',
      'Apply at a bank, NBFC or through the MUDRA portal.',
      'Loan is sanctioned after basic credit assessment.',
    ],
    officialLink: 'https://www.mudra.org.in',
    source: 'MUDRA official portal',
    sourceUrl: 'https://www.mudra.org.in',
    lastVerified: '2026-09-01',
    verificationStatus: 'official-source',
    tags: ['business', 'loan', 'shop', 'entrepreneur', 'enterprise', 'startup'],
  },
  {
    id: 'standup-india',
    name: 'Stand Up India',
    department: 'Ministry of Finance (SIDBI)',
    categoryId: 'business',
    description: 'Bank loans for entrepreneurs from Scheduled Castes, Scheduled Tribes and women for greenfield ventures.',
    benefit: 'Loans between ₹10 lakh and ₹1 crore for setting up a new enterprise.',
    beneficiaries: 'SC / ST and women entrepreneurs',
    level: 'central',
    state: 'All India',
    eligibilitySummary: 'SC / ST or woman entrepreneur aged above 18 setting up a new manufacturing, services or trading unit.',
    documents: ['Aadhaar / PAN card', 'Caste certificate (if applicable)', 'Project report', 'Bank details'],
    applicationProcess: [
      'Prepare a short project report for the new venture.',
      'Apply through the Stand Up India portal or a bank branch.',
      'The bank hand-holds through margin money and approvals.',
    ],
    officialLink: 'https://www.standupmitra.in',
    source: 'Stand Up India portal',
    sourceUrl: 'https://www.standupmitra.in',
    lastVerified: '2026-07-14',
    verificationStatus: 'official-source',
    tags: ['business', 'entrepreneur', 'women', 'sc', 'st', 'loan', 'startup'],
  },

  // SOCIAL WELFARE
  {
    id: 'pmjdy',
    name: 'PM Jan Dhan Yojana',
    department: 'Ministry of Finance (DFS)',
    categoryId: 'social-welfare',
    description: 'Universal access to a zero-balance bank account with RuPay card and linked benefits.',
    benefit: 'Zero-balance account, RuPay debit card with accident cover, and direct benefit transfer ready.',
    beneficiaries: 'Unbanked adults, especially in rural and low-income households',
    level: 'central',
    state: 'All India',
    eligibilitySummary: 'Any Indian citizen aged 10 or above without a bank account (minors via guardian).',
    documents: ['Aadhaar card', 'Any other government ID'],
    applicationProcess: [
      'Walk into any bank branch or CSC with Aadhaar.',
      'Open the zero-balance account with e-KYC.',
      'Receive the RuPay card and start receiving benefits.',
    ],
    officialLink: 'https://pmjdy.gov.in',
    source: 'PMJDY official portal',
    sourceUrl: 'https://pmjdy.gov.in',
    lastVerified: '2026-10-01',
    verificationStatus: 'official-source',
    tags: ['bank account', 'financial inclusion', 'family', 'poor', 'low income'],
  },
  {
    id: 'state-disability-pension-up',
    name: 'Disability Pension Scheme (Sample State Scheme)',
    department: 'Department of Social Welfare (State)',
    categoryId: 'social-welfare',
    description: 'Sample state-level scheme: monthly pension and assistive support for persons with disabilities.',
    benefit: 'A monthly pension plus free aids like wheelchairs, hearing aids or spectacles.',
    beneficiaries: 'Persons with certified disability from low-income households',
    level: 'state',
    state: 'Uttar Pradesh',
    eligibilitySummary: 'Certified disability of 40% or more; resident of the state; household income below the state ceiling.',
    documents: ['Disability certificate', 'Aadhaar card', 'Income certificate', 'Bank passbook'],
    applicationProcess: [
      'Get the disability certificate from a government hospital.',
      'Apply at the district social welfare office or online portal.',
      'Pension is sanctioned after verification and paid monthly.',
    ],
    officialLink: 'https://up.gov.in',
    source: 'State social welfare department (sample)',
    sourceUrl: 'https://up.gov.in',
    lastVerified: '2026-07-02',
    verificationStatus: 'needs-verification',
    tags: ['disability', 'pension', 'divyang', 'welfare', 'uttar pradesh'],
  },
];

// ---------- search & filter helpers ----------

const STOPWORDS = new Set([
  'i', 'am', 'a', 'an', 'the', 'looking', 'for', 'my', 'me', 'need', 'want',
  'is', 'there', 'are', 'any', 'to', 'of', 'in', 'on', 'and', 'with', 'get',
  'some', 'please', 'help', 'find', 'show', 'scheme', 'schemes', 'yojana',
  'what', 'which', 'how', 'do', 'does', 'can', 'should', 'have', 'has',
]);

// Natural-language synonyms mapped to categories.
const CATEGORY_HINTS: Record<string, string[]> = {
  education: ['scholarship', 'student', 'study', 'college', 'school', 'tuition', 'fee', 'exam', 'education'],
  agriculture: ['farmer', 'farm', 'crop', 'kisan', 'agriculture', 'mandi', 'harvest'],
  healthcare: ['health', 'medical', 'hospital', 'treatment', 'doctor', 'medicine', 'illness', 'insurance'],
  pension: ['pension', 'old', 'age', 'elderly', 'parents', 'senior', 'retire', 'monthly'],
  women: ['women', 'woman', 'mother', 'maternity', 'pregnant', 'girl', 'child', 'daughter'],
  housing: ['house', 'home', 'housing', 'shelter', 'roof', 'pucca', 'kuccha'],
  employment: ['job', 'work', 'employment', 'labour', 'labor', 'wage', 'unemployed', 'skill'],
  business: ['business', 'loan', 'shop', 'enterprise', 'entrepreneur', 'startup', 'mudra'],
  'social-welfare': ['welfare', 'disability', 'disabled', 'bank', 'account', 'poor', 'bpl', 'inclusion'],
};

const STATE_HINTS: Array<{ state: string; keys: string[] }> = [
  { state: 'Tamil Nadu', keys: ['tamil', 'nadu', 'tn', 'chennai'] },
  { state: 'Karnataka', keys: ['karnataka', 'bangalore', 'bengaluru'] },
  { state: 'Uttar Pradesh', keys: ['uttar', 'pradesh', 'up'] },
  { state: 'Maharashtra', keys: ['maharashtra', 'mumbai', 'pune'] },
  { state: 'Delhi', keys: ['delhi', 'ncr'] },
  { state: 'Kerala', keys: ['kerala', 'kochi'] },
  { state: 'Bihar', keys: ['bihar', 'patna'] },
  { state: 'West Bengal', keys: ['bengal', 'kolkata'] },
];

export interface ExploreFilters {
  level: 'all' | SchemeLevel;
  category: string | null;
  state: string | null; // null / 'All India' meaning no state filter
  beneficiary: string | null;
}

export interface ScoredScheme {
  scheme: SchemeRecord;
  score: number;
}

function tokenize(query: string): string[] {
  return query
    .toLowerCase()
    .replace(/[^a-z\u0900-\u097F\u0B80-\u0BFF\s]/g, ' ')
    .split(/\s+/)
    .filter((t) => t.length > 1 && !STOPWORDS.has(t));
}

function matchCategories(query: string): string[] {
  const q = query.toLowerCase();
  const hits: string[] = [];
  for (const [cat, keys] of Object.entries(CATEGORY_HINTS)) {
    if (keys.some((k) => q.includes(k))) hits.push(cat);
  }
  return hits;
}

function matchStates(query: string): string[] {
  const q = query.toLowerCase();
  return STATE_HINTS.filter((s) => s.keys.some((k) => q.includes(k))).map((s) => s.state);
}

/**
 * Natural-language + keyword search over the sample dataset.
 * Scores each scheme by how many tokens match its fields.
 */
export function searchSchemes(query: string): ScoredScheme[] {
  const trimmed = query.trim();
  if (!trimmed) return SCHEMES.map((s) => ({ scheme: s, score: 0 }));

  const q = trimmed.toLowerCase();
  const tokens = tokenize(trimmed);
  const hintedCats = matchCategories(trimmed);
  const hintedStates = matchStates(trimmed);

  return SCHEMES.map((s) => {
    let score = 0;
    const nameLower = s.name.toLowerCase();
    const hay = [
      s.name, s.description, s.benefit, s.beneficiaries, s.department,
      s.eligibilitySummary, s.state, s.categoryId, ...s.tags,
    ]
      .join(' ')
      .toLowerCase();

    // direct substring match on the full query (e.g. a scheme name)
    if (nameLower.includes(q) || q.includes(nameLower)) score += 8;

    // category hints from natural language
    if (hintedCats.includes(s.categoryId)) score += 6;

    // state hints
    if (hintedStates.length > 0 && hintedStates.includes(s.state)) score += 5;
    if (hintedStates.length > 0 && s.level === 'central') score += 1;

    // token-level matches
    for (const t of tokens) {
      if (nameLower.includes(t)) score += 3;
      else if (hay.includes(t)) score += 1;
    }

    return { scheme: s, score };
  })
    .filter((r) => r.score > 0)
    .sort((a, b) => b.score - a.score);
}

/** Apply the structured filters (level / category / state / beneficiary). */
export function filterSchemes(filters: ExploreFilters): SchemeRecord[] {
  return SCHEMES.filter((s) => {
    if (filters.level !== 'all' && s.level !== filters.level) return false;
    if (filters.category && s.categoryId !== filters.category) return false;
    if (filters.state && filters.state !== 'All India' && s.state !== filters.state) return false;
    if (filters.beneficiary) {
      const b = s.beneficiaries.toLowerCase();
      const t = filters.beneficiary.toLowerCase();
      const singular = t.endsWith('s') ? t.slice(0, -1) : t;
      if (!(b.includes(singular) || b.includes(t))) return false;
    }
    return true;
  });
}

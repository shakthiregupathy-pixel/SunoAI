import type { LucideIcon } from 'lucide-react';
import {
  GraduationCap, HeartPulse, Wheat, Baby, Wallet, Home, Briefcase, Store,
} from 'lucide-react';

export interface SchemeCategory {
  id: string;
  icon: LucideIcon;
  name: string;
  count: string;
  accent: string;
  glow: string;
}

export const CATEGORIES: SchemeCategory[] = [
  { id: 'education', icon: GraduationCap, name: 'Education', count: '120+ schemes', accent: 'from-accent-blue to-accent-cyan', glow: 'rgba(41,121,255,0.3)' },
  { id: 'agriculture', icon: Wheat, name: 'Agriculture', count: '65+ schemes', accent: 'from-accent-cyan to-accent-blue', glow: 'rgba(110,231,255,0.3)' },
  { id: 'pension', icon: Wallet, name: 'Pension', count: '40+ schemes', accent: 'from-accent-teal to-accent-blue', glow: 'rgba(56,189,248,0.3)' },
  { id: 'healthcare', icon: HeartPulse, name: 'Healthcare', count: '80+ schemes', accent: 'from-accent-teal to-accent-cyan', glow: 'rgba(56,189,248,0.3)' },
  { id: 'women', icon: Baby, name: 'Women', count: '50+ schemes', accent: 'from-accent-blue to-accent-teal', glow: 'rgba(41,121,255,0.3)' },
  { id: 'housing', icon: Home, name: 'Housing', count: '35+ schemes', accent: 'from-accent-cyan to-accent-teal', glow: 'rgba(110,231,255,0.3)' },
  { id: 'employment', icon: Briefcase, name: 'Employment', count: '70+ schemes', accent: 'from-accent-blue to-accent-cyan', glow: 'rgba(41,121,255,0.3)' },
  { id: 'business', icon: Store, name: 'Business', count: '45+ schemes', accent: 'from-accent-teal to-accent-cyan', glow: 'rgba(56,189,248,0.3)' },
];

export interface Scheme {
  id: string;
  name: string;
  category: string;
  categoryId: string;
  description: string;
  eligibility: string;
  documents: string[];
  benefit: string;
  match: number;
  deadline: string;
}

export const RECOMMENDED_SCHEMES: Scheme[] = [
  {
    id: 'nss',
    name: 'National Scholarship Scheme',
    category: 'Education',
    categoryId: 'education',
    description: 'Financial support for students from low-income families pursuing higher education.',
    eligibility: 'Household income under ₹4.5 lakh/year, enrolled full-time, first undergraduate degree.',
    documents: ['Aadhaar card', 'Income certificate', 'Latest marksheet', 'Bank passbook'],
    benefit: 'Up to ₹12,000 per year for tuition and books.',
    match: 92,
    deadline: '12 days left',
  },
  {
    id: 'pm-kisan',
    name: 'PM-Kisan Samman Nidhi',
    category: 'Agriculture',
    categoryId: 'agriculture',
    description: 'Income support of ₹6,000 per year for small and marginal farmer families.',
    eligibility: 'Landholding farmer with cultivable land, household income mainly from farming.',
    documents: ['Land records', 'Aadhaar card', 'Bank passbook', 'Citizenship proof'],
    benefit: '₹6,000 per year in three instalments.',
    match: 88,
    deadline: 'Open all year',
  },
  {
    id: 'old-age-pension',
    name: 'Indira Gandhi Old Age Pension',
    category: 'Pension',
    categoryId: 'pension',
    description: 'Monthly pension for elderly citizens belonging to below-poverty-line households.',
    eligibility: 'Age above 60, no other pension, household in the BPL register.',
    documents: ['Aadhaar card', 'Age proof', 'Bank account', 'BPL certificate'],
    benefit: '₹200–₹500 per month, state top-ups may apply.',
    match: 85,
    deadline: 'Open all year',
  },
  {
    id: 'pmjay',
    name: 'Ayushman Bharat Health Cover',
    category: 'Healthcare',
    categoryId: 'healthcare',
    description: 'Up to ₹5 lakh per family per year for secondary and tertiary hospitalisation.',
    eligibility: 'Listed in the SECC 2011 database or eligible as per state criteria.',
    documents: ['Aadhaar card', 'Ration card', 'Family ID', 'Mobile number'],
    benefit: 'Cashless treatment up to ₹5 lakh/year at empanelled hospitals.',
    match: 81,
    deadline: 'Open all year',
  },
  {
    id: 'pmay',
    name: 'Pradhan Mantri Awas Yojana',
    category: 'Housing',
    categoryId: 'housing',
    description: 'Interest subsidy on home loans and assistance for pucca house construction.',
    eligibility: 'No pucca house in the family, household in the EWS/LIG income band.',
    documents: ['Aadhaar card', 'Income proof', 'Land documents', 'Bank details'],
    benefit: 'Subsidy up to ₹2.67 lakh on home loan interest.',
    match: 78,
    deadline: '30 days left',
  },
  {
    id: 'maternity',
    name: 'Maternity Benefit Scheme',
    category: 'Women',
    categoryId: 'women',
    description: 'Cash benefit for pregnant and nursing mothers to support health and nutrition.',
    eligibility: 'Pregnant or nursing mother, first living child, registered at an anganwadi.',
    documents: ['Aadhaar card', 'MCP card', 'Bank passbook', 'Husband’s Aadhaar'],
    benefit: '₹5,000 in three instalments across pregnancy.',
    match: 76,
    deadline: 'Open all year',
  },
];

export interface ActivityItem {
  id: string;
  type: 'question' | 'viewed' | 'conversation';
  title: string;
  detail: string;
  time: string;
  schemeId?: string;
}

export const RECENT_ACTIVITY: ActivityItem[] = [
  { id: 'a1', type: 'question', title: '“Do I qualify for a scholarship?”', detail: '3 schemes matched · 2 eligible', time: '2 hours ago', schemeId: 'nsp-national-scholarship' },
  { id: 'a2', type: 'viewed', title: 'PM-KISAN Samman Nidhi', detail: 'Agriculture scheme viewed', time: 'Yesterday', schemeId: 'pm-kisan' },
  { id: 'a3', type: 'conversation', title: 'Pension for my father', detail: 'Guided conversation completed', time: '2 days ago', schemeId: 'ignoaps' },
  { id: 'a4', type: 'question', title: '“Find housing support”', detail: '2 schemes matched · 1 eligible', time: '3 days ago', schemeId: 'pmay-g' },
  { id: 'a5', type: 'viewed', title: 'Ayushman Bharat Health Cover', detail: 'Healthcare scheme viewed', time: '4 days ago', schemeId: 'pmjay' },
];

// Demo profiles for demonstration mode — judges can try SUNO AI as different users.
// No real personal data. Each profile maps to the UserProfile shape used by the
// eligibility engine so it can also be fed into assessProfile if needed.

import type { UserProfile, Occupation } from '@/lib/eligibility';

export interface DemoProfile {
  id: string;
  name: string;
  avatar: string;
  tagline: string;
  description: string;
  openingLine: string;
  categories: string[];
  profile: UserProfile;
}

export const DEMO_PROFILES: DemoProfile[] = [
  {
    id: 'student',
    name: 'Priya — College Student',
    avatar: 'P',
    tagline: 'Looking for scholarships',
    description: '21-year-old B.Com student from a low-income family in Karnataka. First generation in college.',
    openingLine: 'I am a college student looking for scholarships to help with my fees.',
    categories: ['education', 'financial'],
    profile: {
      state: 'Karnataka',
      district: 'Bengaluru',
      ageGroup: 'youth',
      age: null,
      occupation: 'student' as Occupation,
      incomeBand: 'low',
      hasPregnantMotherOrInfant: 'no',
      hasGirlChild: 'no',
      hasDisability: 'no',
      isRural: 'no',
      ownsLand: 'no',
      hasPuccaHouse: 'yes',
    },
  },
  {
    id: 'farmer',
    name: 'Ramesh — Farmer',
    avatar: 'R',
    tagline: 'Looking for agricultural support',
    description: '48-year-old farmer from Maharashtra with 2 acres of cultivable land. Needs income and crop support.',
    openingLine: 'I am a farmer looking for financial support and schemes for my crops.',
    categories: ['agriculture', 'financial'],
    profile: {
      state: 'Maharashtra',
      district: 'Pune',
      ageGroup: 'adult',
      age: null,
      occupation: 'farmer' as Occupation,
      incomeBand: 'lower-middle',
      hasPregnantMotherOrInfant: 'no',
      hasGirlChild: 'no',
      hasDisability: 'no',
      isRural: 'yes',
      ownsLand: 'yes',
      hasPuccaHouse: 'no',
    },
  },
  {
    id: 'senior',
    name: 'Lakshmi — Senior Citizen',
    avatar: 'L',
    tagline: 'Looking for pension assistance',
    description: '65-year-old retired woman from Tamil Nadu. Lives alone, needs pension and healthcare support.',
    openingLine: 'I need a pension scheme for myself. I am 65 and retired.',
    categories: ['pension', 'healthcare'],
    profile: {
      state: 'Tamil Nadu',
      district: 'Madurai',
      ageGroup: 'senior',
      age: null,
      occupation: 'retired' as Occupation,
      incomeBand: 'low',
      hasPregnantMotherOrInfant: 'no',
      hasGirlChild: 'no',
      hasDisability: 'no',
      isRural: 'no',
      ownsLand: 'no',
      hasPuccaHouse: 'yes',
    },
  },
  {
    id: 'woman-entrepreneur',
    name: 'Sunita — Woman Entrepreneur',
    avatar: 'S',
    tagline: 'Looking for self-employment support',
    description: '32-year-old homemaker from Delhi who wants to start a small tailoring business. Needs a loan.',
    openingLine: 'I am a woman looking for support to start my own small business.',
    categories: ['business', 'women', 'employment'],
    profile: {
      state: 'Delhi',
      district: '',
      ageGroup: 'adult',
      age: null,
      occupation: 'self-employed' as Occupation,
      incomeBand: 'lower-middle',
      hasPregnantMotherOrInfant: 'no',
      hasGirlChild: 'no',
      hasDisability: 'no',
      isRural: 'no',
      ownsLand: 'no',
      hasPuccaHouse: 'no',
    },
  },
];

export const DEMO_MODE_NOTICE =
  'You are in demo mode. Scheme data is illustrative — always verify on official portals. ' +
  'SUNO will never submit an application on your behalf.';

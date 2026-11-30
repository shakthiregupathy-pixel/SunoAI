# Project memory

## Product intent & audience

- **SUNO AI** — an Indian citizen-facing web app that helps users discover and assess eligibility for government welfare schemes.
- Core flows: landing page → dashboard → explore schemes, voice assistant, and eligibility checker.
- Audience likely includes rural/semi-urban users and frontline workers; accessibility and low-friction UX matter.

## Brand personality & voice

- Approachable, plain-language, trustworthy; avoids bureaucratic jargon.
- Clear verdicts and actionable next steps over vague guidance.

## Visual design & UX direction

- Six connected screens: landing, dashboard, voice assistant, explore schemes, eligibility checker, saved schemes, profile (all navigable; no dead-end buttons).
- Eligibility checker: step-by-step questionnaire (7 questions — location, age, occupation, income, family circumstances, disability, farmland/housing), then results with three verdict tiers: **potentially eligible**, **needs verification**, **likely not eligible**.
- Results include rationale, items to verify, required documents, and application steps.
- Stack: Vite + React (JSX), Tailwind CSS, Lucide React icons, `@/` path alias → `src/`.
- Aesthetic: production-quality, non-generic ("beautiful, not cookie cutter").
- **Color palette**: electrifying blue shades — electric blue (`#2979FF`), vivid sky blue (`#38BDF8`), bright cyan (`#6EE7FF`); deep electric-navy backgrounds; cool ice-white text. Applied across all glows, shadows, glass borders, voice orb halo, mic pulse rings, and section backgrounds.

## Decisions, constraints & rationale

- No sensitive data collected (Aadhaar, bank details) — privacy-by-design and trust.
- Eligibility verdicts use three-tier model so users get nuance rather than binary yes/no.
- Supabase is available as backend; not yet wired for persistence.
- No extra UI/icon/theme packages beyond Tailwind + Lucide unless explicitly requested.
- Color palette migrated from green/lime to electric blue system per user request; all hardcoded rgba values updated and verified clean.

## Open questions & assumptions

- Should eligibility assessments be persisted to Supabase so users can revisit past results?
- Should voice input be added to the eligibility questionnaire itself?
- "Continue from where you left off" implies prior session context not fully captured here — verify against actual file state before assuming completeness.
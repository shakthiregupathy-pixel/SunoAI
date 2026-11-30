import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft, ArrowRight, Check, MapPin, CalendarDays, Briefcase,
  IndianRupee, Users, ShieldCheck, RotateCcw, Pencil, Sparkles,
  AlertTriangle, CheckCircle2, XCircle, HelpCircle, ExternalLink, Info,
  X, FileText, ClipboardList, ChevronDown, Globe,
} from 'lucide-react';
import { Starfield } from '@/components/Starfield';
import {
  assessProfile, VERDICT_META, DISCLAIMER, DEFAULT_PROFILE,
  type UserProfile, type Verdict, type SchemeAssessment, type YesNo, type Occupation,
} from '@/lib/eligibility';
import { STATES } from '@/lib/schemesData';
import { cn } from '@/lib/utils';

const EASE = [0.22, 1, 0.36, 1] as const;

const OCCUPATIONS: Array<{ value: Occupation; label: string; desc: string }> = [
  { value: 'student', label: 'Student', desc: 'Studying in school, college or university' },
  { value: 'farmer', label: 'Farmer', desc: 'Cultivates land or rears animals' },
  { value: 'employee', label: 'Salaried employee', desc: 'Works for an employer for wages or salary' },
  { value: 'self-employed', label: 'Self-employed', desc: 'Runs a shop, business or does free-lance work' },
  { value: 'unemployed', label: 'Currently unemployed', desc: 'Looking for work right now' },
  { value: 'homemaker', label: 'Homemaker', desc: 'Manages the household' },
  { value: 'retired', label: 'Retired', desc: 'No longer working' },
];

const INCOME_BANDS: Array<{ value: NonNullable<UserProfile['incomeBand']>; label: string; desc: string }> = [
  { value: 'low', label: 'Below ₹1.5 lakh a year', desc: 'Roughly under ₹12,500 a month' },
  { value: 'lower-middle', label: '₹1.5 – ₹4.5 lakh a year', desc: 'Roughly ₹12,500 – ₹37,500 a month' },
  { value: 'middle', label: '₹4.5 – ₹10 lakh a year', desc: 'Roughly ₹37,500 – ₹83,000 a month' },
  { value: 'higher', label: 'Above ₹10 lakh a year', desc: 'Pays income tax regularly' },
  { value: 'unknown', label: 'Not sure', desc: 'Skip this — some schemes need verification' },
];

const AGE_GROUPS: Array<{ value: UserProfile['ageGroup']; label: string; desc: string }> = [
  { value: 'child', label: 'Under 18', desc: 'Child or teenager' },
  { value: 'youth', label: '18 – 35', desc: 'Young adult' },
  { value: 'adult', label: '36 – 59', desc: 'Adult' },
  { value: 'senior', label: '60 and above', desc: 'Senior citizen' },
];

interface EligibilityCheckerProps {
  onExit: () => void;
}

export function EligibilityChecker({ onExit }: EligibilityCheckerProps) {
  const [step, setStep] = useState(0);
  const [profile, setProfile] = useState<UserProfile>({ ...DEFAULT_PROFILE });
  const [showResults, setShowResults] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState(false);

  const results = useMemo(() => (done ? assessProfile(profile) : []), [done, profile]);
  const totalSteps = 7;

  const update = <K extends keyof UserProfile>(key: K, value: UserProfile[K]) => {
    setProfile((p) => ({ ...p, [key]: value }));
    setError(null);
  };

  const next = () => {
    if (step === 0 && !profile.state) {
      setError('Please choose your state to continue.');
      return;
    }
    if (step === 2 && !profile.occupation) {
      setError('Please choose your occupation to continue.');
      return;
    }
    setError(null);
    if (step === totalSteps - 1) {
      setDone(true);
      setShowResults(true);
    } else {
      setStep((s) => s + 1);
    }
  };

  const back = () => {
    setError(null);
    if (showResults) {
      setShowResults(false);
      setDone(false);
      setStep(totalSteps - 1);
      return;
    }
    if (step === 0) onExit();
    else setStep((s) => s - 1);
  };

  const resetAll = () => {
    setProfile({ ...DEFAULT_PROFILE });
    setStep(0);
    setDone(false);
    setShowResults(false);
    setError(null);
  };

  const progress = showResults ? 100 : Math.round(((step + 1) / totalSteps) * 100);

  return (
    <div className="relative min-h-screen bg-midnight text-ice-50 antialiased overflow-x-hidden">
      <Starfield className="opacity-40" />
      <div className="absolute -top-1/4 left-1/2 -translate-x-1/2 w-[130vw] sm:w-[90vw] max-w-5xl aspect-square rounded-full bg-[radial-gradient(circle,rgba(41,121,255,0.12),transparent_62%)] blur-3xl pointer-events-none" />

      {/* top bar */}
      <header className="relative z-20 max-w-4xl mx-auto px-4 sm:px-6 pt-5">
        <div className="glass rounded-full px-4 sm:px-5 py-2.5 flex items-center justify-between">
          <button onClick={back} className="flex items-center gap-2 text-[13px] text-ice-300/70 hover:text-ice-50 transition-colors group">
            <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-0.5" />
            <span className="hidden sm:inline">{showResults ? 'Edit answers' : step === 0 ? 'Back to dashboard' : 'Previous'}</span>
            <span className="sm:hidden">{showResults ? 'Edit' : 'Back'}</span>
          </button>
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-accent-blue to-accent-teal flex items-center justify-center">
              <ShieldCheck className="w-4 h-4 text-midnight-950" />
            </div>
            <span className="font-display text-lg tracking-wide text-ice-50 hidden sm:inline">
              Eligibility Checker
            </span>
          </div>
          <button
            onClick={resetAll}
            className="inline-flex items-center gap-2 text-[13px] text-ice-300/70 hover:text-ice-50 transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Reset assessment</span>
            <span className="sm:hidden">Reset</span>
          </button>
        </div>
      </header>

      <main className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 pb-24">
        {/* progress */}
        <div className="pt-10 pb-8">
          <div className="flex items-center justify-between mb-2.5">
            <p className="text-[12px] text-ice-300/55 font-light">
              {showResults ? 'Your assessment is ready' : `Step ${step + 1} of ${totalSteps}`}
            </p>
            <p className="text-[12px] text-accent-cyan/80 font-semibold">{progress}%</p>
          </div>
          <div className="h-2 rounded-full bg-ice-300/[0.08] overflow-hidden">
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-accent-blue to-accent-teal"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.5, ease: EASE }}
            />
          </div>
        </div>

        <AnimatePresence mode="wait">
          {showResults ? (
            <ResultsView key="results" results={results} profile={profile} onEdit={() => { setShowResults(false); setDone(false); setStep(0); }} />
          ) : (
            <motion.div key={`step-${step}`} initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -40 }} transition={{ duration: 0.35, ease: EASE }}>
              {step === 0 && (
                <QuestionCard icon={MapPin} title="Where do you live?" hint="This helps find schemes from your state government.">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <Field label="State" requiredFlag>
                      <select
                        value={profile.state}
                        onChange={(e) => update('state', e.target.value)}
                        className="w-full rounded-xl border border-ice-300/12 bg-midnight-800 text-ice-100 text-[15px] px-4 py-3.5 outline-none focus:border-accent-teal/50 transition-colors cursor-pointer"
                      >
                        <option value="">Choose your state…</option>
                        {STATES.filter((s) => s !== 'All India').map((s) => (
                          <option key={s} value={s}>{s}</option>
                        ))}
                      </select>
                    </Field>
                    <Field label="District" optional>
                      <input
                        value={profile.district}
                        onChange={(e) => update('district', e.target.value)}
                        placeholder="e.g. Coimbatore"
                        className="w-full rounded-xl border border-ice-300/12 bg-midnight-800 text-ice-100 text-[15px] px-4 py-3.5 placeholder:text-ice-300/35 outline-none focus:border-accent-teal/50 transition-colors"
                      />
                    </Field>
                  </div>
                </QuestionCard>
              )}

              {step === 1 && (
                <QuestionCard icon={CalendarDays} title="What is your age group?" hint="Many schemes have age limits.">
                  <div className="grid sm:grid-cols-2 gap-3">
                    {AGE_GROUPS.map((g) => (
                      <BigOption
                        key={g.value}
                        label={g.label}
                        desc={g.desc}
                        active={profile.ageGroup === g.value}
                        onClick={() => update('ageGroup', g.value)}
                      />
                    ))}
                  </div>
                </QuestionCard>
              )}

              {step === 2 && (
                <QuestionCard icon={Briefcase} title="What best describes your occupation?" hint="Pick the closest match — you can change it later.">
                  <div className="grid sm:grid-cols-2 gap-3">
                    {OCCUPATIONS.map((o) => (
                      <BigOption
                        key={o.value}
                        label={o.label}
                        desc={o.desc}
                        active={profile.occupation === o.value}
                        onClick={() => update('occupation', o.value)}
                      />
                    ))}
                  </div>
                </QuestionCard>
              )}

              {step === 3 && (
                <QuestionCard icon={IndianRupee} title="What is your approximate annual family income?" hint="A rough idea is enough. This is only used to check income-based schemes.">
                  <div className="space-y-3">
                    {INCOME_BANDS.map((b) => (
                      <BigOption
                        key={b.value}
                        label={b.label}
                        desc={b.desc}
                        active={profile.incomeBand === b.value}
                        onClick={() => update('incomeBand', b.value)}
                      />
                    ))}
                  </div>
                </QuestionCard>
              )}

              {step === 4 && (
                <QuestionCard icon={Users} title="Tell us about your family (optional)" hint="Some schemes support specific family situations. Skip anything that does not apply.">
                  <div className="space-y-5">
                    <YesNoRow
                      label="Is there a pregnant woman or a nursing mother in your family?"
                      value={profile.hasPregnantMotherOrInfant}
                      onChange={(v) => update('hasPregnantMotherOrInfant', v as YesNo)}
                    />
                    <YesNoRow
                      label="Is there a girl child in your family?"
                      value={profile.hasGirlChild}
                      onChange={(v) => update('hasGirlChild', v as YesNo)}
                    />
                    <YesNoRow
                      label="Do you live in a village or rural area?"
                      value={profile.isRural}
                      onChange={(v) => update('isRural', v as YesNo)}
                    />
                  </div>
                </QuestionCard>
              )}

              {step === 5 && (
                <QuestionCard icon={ShieldCheck} title="Disability status (optional)" hint="Used only to check disability-support schemes. You may prefer not to answer — that is completely fine.">
                  <div className="space-y-3">
                    {[
                      { v: 'yes' as const, label: 'Yes', desc: 'I have a certified disability' },
                      { v: 'no' as const, label: 'No', desc: 'No disability in my case' },
                      { v: 'prefer-not-to-say' as const, label: 'Prefer not to say', desc: 'Skip disability schemes' },
                    ].map((o) => (
                      <BigOption
                        key={o.v}
                        label={o.label}
                        desc={o.desc}
                        active={profile.hasDisability === o.v}
                        onClick={() => update('hasDisability', o.v)}
                      />
                    ))}
                  </div>
                </QuestionCard>
              )}

              {step === 6 && (
                <QuestionCard icon={Check} title="A few final details (optional)" hint="These help with farming and housing schemes.">
                  <div className="space-y-5">
                    <YesNoRow
                      label="Does your family own farmland?"
                      value={profile.ownsLand}
                      onChange={(v) => update('ownsLand', v as YesNo)}
                    />
                    <YesNoRow
                      label="Does your family own a pucca (solid, permanent) house?"
                      value={profile.hasPuccaHouse}
                      onChange={(v) => update('hasPuccaHouse', v as YesNo)}
                    />
                  </div>
                </QuestionCard>
              )}

              {/* validation error */}
              <AnimatePresence>
                {error && (
                  <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 12 }}
                    className="mt-6 flex items-center gap-2.5 rounded-xl border border-rose-400/25 bg-rose-400/[0.07] px-4 py-3"
                  >
                    <AlertTriangle className="w-4 h-4 text-rose-300 shrink-0" />
                    <p className="text-[13px] text-rose-200/90">{error}</p>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* nav */}
              <div className="mt-8 flex items-center justify-between gap-4">
                <button
                  onClick={back}
                  className="inline-flex items-center gap-2 rounded-full glass px-6 py-3.5 text-[14px] text-ice-100 hover:border-accent-teal/40 transition-colors"
                >
                  <ArrowLeft className="w-4 h-4" />
                  {step === 0 ? 'Cancel' : 'Back'}
                </button>
                <button
                  onClick={next}
                  className="inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-accent-blue to-accent-teal text-midnight-950 text-[14px] font-semibold px-8 py-3.5 shadow-[0_0_30px_rgba(41,121,255,0.3)] hover:shadow-[0_0_42px_rgba(41,121,255,0.5)] transition-shadow"
                >
                  {step === totalSteps - 1 ? 'See my results' : 'Continue'}
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}

// ---------- results ----------

function ResultsView({
  results, profile, onEdit,
}: {
  results: SchemeAssessment[];
  profile: UserProfile;
  onEdit: () => void;
}) {
  const eligible = results.filter((r) => r.verdict === 'potentially-eligible');
  const verify = results.filter((r) => r.verdict === 'needs-verification');
  const notEligible = results.filter((r) => r.verdict === 'likely-not-eligible');

  return (
    <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, ease: EASE }} className="space-y-8">
      <div className="text-center">
        <div className="w-16 h-16 rounded-2xl bg-accent-teal/10 border border-accent-teal/25 flex items-center justify-center mx-auto mb-5">
          <Sparkles className="w-7 h-7 text-accent-teal" />
        </div>
        <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl tracking-tightest text-ice-50 leading-tight">
          Your scheme matches
        </h1>
        <p className="mt-3 text-[14px] text-ice-300/55 font-light max-w-lg mx-auto leading-relaxed">
          Based on {profile.state ? `${profile.district ? `${profile.district}, ` : ''}${profile.state}` : 'your answers'} —
          {eligible.length} potentially eligible · {verify.length} need verification
        </p>
      </div>

      {eligible.length === 0 && verify.length === 0 && (
        <div className="glass rounded-3xl p-8 text-center">
          <p className="text-[14px] text-ice-300/60">
            No schemes matched your current answers. Try editing your profile — small changes (like income band or occupation) can open up new options.
          </p>
        </div>
      )}

      {[...eligible, ...verify].map((r) => (
        <AssessmentCard key={r.scheme.id} assessment={r} />
      ))}

      {notEligible.length > 0 && (
        <div className="glass rounded-3xl p-6 sm:p-7">
          <p className="text-[13px] uppercase tracking-wider2 text-ice-300/50 font-semibold mb-4 flex items-center gap-2">
            <XCircle className="w-4 h-4 text-rose-300/70" />
            Not matching right now ({notEligible.length})
          </p>
          <div className="space-y-2.5">
            {notEligible.map((r) => (
              <div key={r.scheme.id} className="flex items-start justify-between gap-4 rounded-xl bg-ice-300/[0.03] border border-ice-300/[0.07] px-4 py-3">
                <div>
                  <p className="text-[13.5px] text-ice-100/80 font-medium">{r.scheme.name}</p>
                  <p className="mt-0.5 text-[11.5px] text-rose-300/60">{r.unmetConditions[0]?.label}</p>
                </div>
                <span className={cn('shrink-0 text-[10.5px] font-semibold px-2.5 py-1 rounded-full border', VERDICT_META[r.verdict].classes)}>
                  {VERDICT_META[r.verdict].label}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="rounded-2xl bg-amber-400/[0.06] border border-amber-400/20 px-5 py-4 flex items-start gap-3">
        <Info className="w-4 h-4 text-amber-300/80 shrink-0 mt-0.5" />
        <p className="text-[12px] leading-relaxed text-amber-100/70">{DISCLAIMER}</p>
      </div>

      <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pb-4">
        <button
          onClick={onEdit}
          className="inline-flex items-center gap-2.5 rounded-full glass px-7 py-3.5 text-[14px] text-ice-100 hover:border-accent-teal/40 transition-colors"
        >
          <Pencil className="w-4 h-4" />
          Edit my answers
        </button>
        <p className="text-[12px] text-ice-300/40">Sample assessment — verify details on official portals.</p>
      </div>
    </motion.div>
  );
}

function AssessmentCard({ assessment }: { assessment: SchemeAssessment }) {
  const meta = VERDICT_META[assessment.verdict];
  const { scheme } = assessment;

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: EASE }}
      className="glass rounded-3xl overflow-hidden"
    >
      <div className="p-6 sm:p-7">
        <div className="flex items-start justify-between gap-4 mb-4">
          <div>
            <span className={cn('inline-flex items-center gap-2 rounded-full border px-3 py-1 text-[11px] font-semibold', meta.classes)}>
              <span className={cn('w-1.5 h-1.5 rounded-full', meta.dot)} />
              {meta.label}
            </span>
            <h3 className="mt-3 text-xl font-semibold text-ice-50 leading-snug">{scheme.name}</h3>
            <p className="mt-1 text-[12px] text-ice-300/50">{scheme.department}</p>
          </div>
          <div className="shrink-0 text-right">
            <p className="text-[10.5px] uppercase tracking-wider text-ice-300/40">Match</p>
            <p className="text-2xl font-semibold text-accent-teal">{assessment.score}%</p>
          </div>
        </div>

        <div className="rounded-xl bg-accent-teal/[0.06] border border-accent-teal/15 px-4 py-3 mb-5">
          <p className="text-[10.5px] uppercase tracking-wider2 text-accent-cyan font-semibold mb-1">Benefit</p>
          <p className="text-[13.5px] text-ice-100/85">{scheme.benefit}</p>
        </div>

        {/* why you may qualify */}
        {assessment.metConditions.length > 0 && (
          <div className="mb-4">
            <p className="text-[11px] uppercase tracking-wider2 text-emerald-300/70 font-semibold mb-2 flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5" />
              Why you may qualify
            </p>
            <ul className="space-y-1.5">
              {assessment.metConditions.map((c, i) => (
                <li key={i} className="flex items-start gap-2 text-[13px] text-ice-200/75">
                  <Check className="w-3.5 h-3.5 text-emerald-400/80 shrink-0 mt-0.5" />
                  {c.label}
                  {c.unknown && <span className="text-[10.5px] text-ice-300/40">(assumed — please verify)</span>}
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* unmet / unknown */}
        {assessment.unmetConditions.length > 0 && (
          <div className="mb-4">
            <p className="text-[11px] uppercase tracking-wider2 text-rose-300/70 font-semibold mb-2 flex items-center gap-1.5">
              <XCircle className="w-3.5 h-3.5" />
              Conditions not met
            </p>
            <ul className="space-y-1.5">
              {assessment.unmetConditions.map((c, i) => (
                <li key={i} className="flex items-start gap-2 text-[13px] text-ice-200/70">
                  <X className="w-3.5 h-3.5 text-rose-400/70 shrink-0 mt-0.5" />
                  {c.label}
                </li>
              ))}
            </ul>
          </div>
        )}

        {assessment.unknownConditions.length > 0 && (
          <div className="mb-5">
            <p className="text-[11px] uppercase tracking-wider2 text-amber-300/70 font-semibold mb-2 flex items-center gap-1.5">
              <HelpCircle className="w-3.5 h-3.5" />
              Needs verification
            </p>
            <ul className="space-y-1.5">
              {assessment.unknownConditions.map((c, i) => (
                <li key={i} className="flex items-start gap-2 text-[13px] text-ice-200/70">
                  <HelpCircle className="w-3.5 h-3.5 text-amber-400/70 shrink-0 mt-0.5" />
                  {c.label}
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* documents */}
        <div className="mb-3">
          <p className="text-[11px] uppercase tracking-wider2 text-ice-300/50 font-semibold mb-2 flex items-center gap-1.5">
            <FileText className="w-3.5 h-3.5" />
            Documents usually required
          </p>
          <div className="flex flex-wrap gap-2">
            {scheme.documents.map((d) => (
              <span key={d} className="rounded-lg bg-ice-300/[0.06] border border-ice-300/10 px-3 py-1.5 text-[12px] text-ice-200/75">
                {d}
              </span>
            ))}
          </div>
        </div>

        {/* application steps */}
        <details className="group mt-4">
          <summary className="flex items-center gap-2 text-[13px] font-semibold text-accent-cyan cursor-pointer list-none">
            <ClipboardList className="w-4 h-4" />
            How to apply
            <ChevronDown className="w-4 h-4 transition-transform group-open:rotate-180" />
          </summary>
          <ol className="mt-3 space-y-2.5 pl-1">
            {scheme.applicationProcess.map((s, i) => (
              <li key={i} className="flex items-start gap-3">
                <span className="w-5 h-5 rounded-lg bg-accent-teal/12 border border-accent-teal/25 text-[10.5px] font-semibold text-accent-teal flex items-center justify-center shrink-0 mt-0.5">
                  {i + 1}
                </span>
                <span className="text-[13px] leading-relaxed text-ice-200/70 font-light">{s}</span>
              </li>
            ))}
          </ol>
        </details>

        <a
          href={scheme.officialLink}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex items-center justify-center gap-2 w-full rounded-xl bg-gradient-to-r from-accent-blue to-accent-teal text-midnight-950 text-[13.5px] font-semibold py-3 transition-transform hover:scale-[1.01] active:scale-95"
        >
          <Globe className="w-4 h-4" />
          Open official scheme page
          <ExternalLink className="w-3.5 h-3.5" />
        </a>

        <div className="mt-5 flex items-center justify-between gap-4 text-[11px] text-ice-300/40 font-light">
          <span className="flex items-center gap-1.5">
            <Info className="w-3 h-3" />
            Source: {scheme.source}
          </span>
          <span>Last verified: {scheme.lastVerified}</span>
        </div>

        <div className={cn('mt-4 rounded-xl border px-4 py-3 text-[12px] leading-relaxed', meta.classes, 'bg-transparent border-current/20 opacity-80')}>
          {meta.note}
        </div>
      </div>
    </motion.div>
  );
}

// ---------- shared form bits ----------

function QuestionCard({
  icon: Icon, title, hint, children,
}: {
  icon: typeof MapPin;
  title: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <div className="flex items-start gap-4 mb-7">
        <div className="w-12 h-12 rounded-2xl bg-accent-teal/10 border border-accent-teal/20 flex items-center justify-center shrink-0">
          <Icon className="w-5 h-5 text-accent-teal" />
        </div>
        <div>
          <h2 className="font-display text-2xl sm:text-3xl tracking-tight text-ice-50 leading-tight">{title}</h2>
          {hint && <p className="mt-2 text-[13px] text-ice-300/50 font-light leading-relaxed">{hint}</p>}
        </div>
      </div>
      {children}
    </div>
  );
}

function Field({ label, optional, requiredFlag, children }: { label: string; optional?: boolean; requiredFlag?: boolean; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="text-[12px] uppercase tracking-wider2 text-ice-300/50 font-semibold mb-2 block">
        {label}
        {requiredFlag && <span className="ml-2 normal-case text-accent-cyan/70 font-light">required</span>}
        {optional && <span className="ml-2 normal-case text-ice-300/35 font-light">optional</span>}
      </span>
      {children}
    </label>
  );
}

function BigOption({ label, desc, active, onClick }: { label: string; desc: string; active: boolean; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className={cn(
        'w-full text-left rounded-2xl border px-5 py-4 transition-all duration-300',
        active
          ? 'border-accent-teal/50 bg-accent-teal/[0.08] shadow-[0_0_24px_rgba(41,121,255,0.12)]'
          : 'border-ice-300/10 bg-ice-300/[0.03] hover:border-accent-teal/30 hover:bg-ice-300/[0.05]',
      )}
    >
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-[15px] font-semibold text-ice-50">{label}</p>
          <p className="mt-0.5 text-[12px] text-ice-300/50 font-light">{desc}</p>
        </div>
        <div className={cn(
          'w-5 h-5 rounded-full border flex items-center justify-center shrink-0 transition-colors',
          active ? 'border-accent-teal bg-accent-teal' : 'border-ice-300/25',
        )}>
          {active && <Check className="w-3 h-3 text-midnight-950" strokeWidth={3} />}
        </div>
      </div>
    </button>
  );
}

function YesNoRow({ label, value, onChange }: { label: string; value: string; onChange: (v: string) => void }) {
  return (
    <div>
      <p className="text-[14px] text-ice-100/85 mb-2.5">{label}</p>
      <div className="flex gap-2.5">
        {['yes', 'no', 'unknown'].map((v) => (
          <button
            key={v}
            onClick={() => onChange(v)}
            className={cn(
              'flex-1 rounded-xl border px-4 py-3 text-[13.5px] font-medium transition-all duration-300',
              value === v
                ? 'border-accent-teal/50 bg-accent-teal/[0.1] text-ice-50'
                : 'border-ice-300/10 text-ice-300/60 hover:border-accent-teal/30 hover:text-ice-100',
            )}
          >
            {v === 'yes' ? 'Yes' : v === 'no' ? 'No' : 'Not sure'}
          </button>
        ))}
      </div>
    </div>
  );
}

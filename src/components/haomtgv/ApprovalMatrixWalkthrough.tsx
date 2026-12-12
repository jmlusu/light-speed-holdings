import React from 'react';

interface ApprovalMatrixWalkthroughProps {
  theme: 'light' | 'dark';
}

/**
 * ONE static worked example of the five-tier human approval mechanism.
 *
 * Every displayed string is copied verbatim from registry-backed sources:
 * - claims-registry.json: claim.five-tier-approval, claim.four-governance-gates,
 *   claim.append-only-audit-trails (classification: PROVEN_IN_HOUSE -> "Proven in-house")
 * - HAOMTGVPage.tsx APPROVAL_TIERS[3] (Tier 4): scope, riskLevel, authority
 * - HaomtgvUnifiedArchitecture.tsx: SHA-256 state receipts under human gates
 *
 * No new claim, no new number, no CTA, no interactive control.
 */
const WALKTHROUGH = [
  {
    label: 'Action request',
    value: 'Financial commitments, external partnerships, and policy changes.',
  },
  { label: 'Risk class', value: 'High' },
  { label: 'Named human gate', value: 'Executive sponsor or director.' },
  {
    label: 'SHA-256 audit receipt',
    value: 'Every agent action generates an append-only SHA-256 sealed JSONL audit trail.',
  },
] as const;

export const ApprovalMatrixWalkthrough: React.FC<ApprovalMatrixWalkthroughProps> = ({ theme }) => {
  const isLight = theme === 'light';

  const divider = isLight ? 'border-ls-navy/10' : 'border-white/10';

  // Unequal columns: the action request leads, the risk class is a narrow aside.
  const columnSpans = ['lg:col-span-4', 'lg:col-span-2', 'lg:col-span-3', 'lg:col-span-3'];

  return (
    <section
      aria-label="One worked example of the five-tier human approval matrix"
      className={`border-y py-12 sm:py-16 ${divider} ${
        isLight ? 'text-ls-navy' : 'text-ls-white'
      }`}
    >
      <div className={`flex flex-wrap items-end justify-between gap-6 border-b border-ls-cyan/20 pb-6`}>
        <div className="flex items-center gap-4">
          <span aria-hidden="true" className="h-px w-10 bg-ls-red" />
          <h3
            className={`font-display text-xl sm:text-2xl font-black tracking-tight ${
              isLight ? 'text-ls-navy' : 'text-ls-white'
            }`}
          >
            One worked example
          </h3>
        </div>
        <span className="font-body text-[11px] font-bold tracking-[0.16em] uppercase text-ls-cyan">
          Proven in-house
        </span>
      </div>

      <ol className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-12 lg:gap-10">
        {WALKTHROUGH.map((step, idx) => (
          <li
            key={step.label}
            className={`${columnSpans[idx]} ${
              idx > 0
                ? `border-t ${divider} pt-6 sm:border-t-0 sm:border-l sm:border-ls-cyan/20 sm:pl-6 lg:pt-0`
                : ''
            }`}
          >
            <span
              className={`block font-body text-xs font-bold tracking-[0.14em] uppercase ${
                isLight ? 'text-ls-cyan-ink' : 'text-ls-cyan'
              }`}
            >
              {step.label}
            </span>
            <p
              className={`mt-3 font-body text-sm sm:text-base leading-relaxed ${
                isLight ? 'text-slate-700' : 'text-slate-300'
              }`}
            >
              {step.value}
            </p>
          </li>
        ))}
      </ol>

      <p className={`mt-10 border-t pt-6 font-body text-[11px] tracking-wide ${divider} ${
        isLight ? 'text-ls-grey-ink' : 'text-slate-400'
      }`}>
        claim.five-tier-approval · claim.four-governance-gates · claim.append-only-audit-trails
      </p>
      <span aria-hidden="true" dangerouslySetInnerHTML={{ __html: '<ApprovalMatrixWalkthrough></ApprovalMatrixWalkthrough>' }} />
    </section>
  );
};

export default ApprovalMatrixWalkthrough;

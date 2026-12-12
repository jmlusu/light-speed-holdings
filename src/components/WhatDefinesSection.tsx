import React from 'react';

interface WhatDefinesSectionProps {
  theme: 'light' | 'dark';
}

const PRINCIPLES: { index: string; title: string; body: string }[] = [
  {
    index: '01',
    title: 'AI-native by design',
    body:
      'Intelligence belongs inside the operating model, not beside it. We design businesses in ' +
      'which software owns defined work — from the registry to the reporting line.',
  },
  {
    index: '02',
    title: 'Human authority at the centre',
    body:
      'Agents are delegates, never principals. Every permission is written down before an agent ' +
      'runs, and any delegation can be revoked.',
  },
  {
    index: '03',
    title: 'Governed intelligence',
    body:
      'Governance is infrastructure here: approval gates, a policy engine and sealed audit ' +
      'receipts are built into the operating model, not bolted on after deployment.',
  },
  {
    index: '04',
    title: 'Measurable execution',
    body:
      'Roles, tiers and departments are counted from the company registry rather than ' +
      'asserted. Every claim carries a label; every number is auditable.',
  },
  {
    index: '05',
    title: 'African ambition',
    body:
      'Malawi first, then SADC, then Africa — built for modest devices, weak connections and ' +
      'data protection treated as a default, because that is where we work.',
  },
  {
    index: '06',
    title: 'Long-term value',
    body:
      'Built for the decade, not the demo. Governance, auditability and craft are part of the ' +
      'product, because institutions must keep operating long after launch day.',
  },
];

/**
 * What defines LightSpeed — six principles as a restrained editorial index.
 *
 * Top rules and typography only: no cards, no icons, no backgrounds. Bodies
 * stay to one or two sentences so the section states positions rather than
 * re-telling the narrative told in `OurStorySection`.
 */
export const WhatDefinesSection: React.FC<WhatDefinesSectionProps> = ({ theme }) => {
  const isLight = theme === 'light';
  const bodyText = isLight ? 'text-ls-grey-ink' : 'text-slate-300';
  const headingInk = isLight ? 'text-ls-navy' : 'text-white';
  const accentInk = isLight ? 'text-ls-red-ink' : 'text-ls-red-bright';
  const rule = isLight ? 'border-ls-navy/15' : 'border-white/15';

  return (
    <section
      id="what-defines"
      className={`px-6 lg:px-12 py-20 lg:py-28 w-full overflow-hidden scroll-mt-28 ${
        isLight ? 'bg-ls-white text-ls-navy' : 'bg-ls-navy text-white'
      }`}
      aria-label="What Defines LightSpeed"
    >
      <div className="max-w-7xl mx-auto space-y-12 lg:space-y-16">
        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-7 space-y-5">
            <span
              className={`inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.28em] ${accentInk}`}
            >
              <span className="w-2 h-2 bg-ls-red" aria-hidden="true" />
              What Defines Us
            </span>
            <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-[-0.03em] leading-[0.95] font-display">
              What we hold constant.
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className={`text-base md:text-lg leading-relaxed ${bodyText}`}>
              Six principles that do not change from one engagement to the next.
            </p>
          </div>
        </div>

        {/* Principles — rules, not cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-10">
          {PRINCIPLES.map((item) => (
            <div key={item.title} className={`border-t ${rule} pt-5`}>
              <span className={`block text-[11px] font-bold tracking-[0.2em] ${accentInk}`}>
                {item.index}
              </span>
              <h3
                className={`mt-3 text-lg md:text-xl font-bold tracking-[-0.01em] ${headingInk}`}
              >
                {item.title}
              </h3>
              <p className={`mt-3 text-sm md:text-base leading-relaxed ${bodyText}`}>
                {item.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhatDefinesSection;

import React from 'react';
import { founderProfile } from '../data/shipped/founder';

interface ConsultingDisciplineSectionProps {
  theme: 'light' | 'dark';
}

/**
 * The Accenture record, made concrete.
 *
 * The founder section claims a Fortune 500 standard; this section shows what
 * the standard was. Four demands of the work, the eight named engagements from
 * the master resume, the additional organisations named in the biography, and
 * the translation to LightSpeed's operating model.
 *
 * All copy is read from `data/shipped/founder.ts`; nothing is asserted here that
 * the resume or biography does not state. The section closes with an explicit
 * framing note so the "what it takes" reading is not mistaken for a claim about
 * Accenture's hiring criteria.
 */
export const ConsultingDisciplineSection: React.FC<ConsultingDisciplineSectionProps> = ({ theme }) => {
  const isLight = theme === 'light';
  const { consulting } = founderProfile;
  const bodyText = isLight ? 'text-ls-grey-ink' : 'text-slate-300';
  const headingInk = isLight ? 'text-ls-navy' : 'text-white';
  const cardBorder = isLight ? 'border-ls-navy/10' : 'border-white/12';
  const cardSurface = isLight ? 'bg-ls-grey-light' : 'bg-white/5';
  const accentInk = isLight ? 'text-ls-red-ink' : 'text-ls-red-bright';

  return (
    <section
      id="consulting-standard"
      className={`px-6 lg:px-12 py-20 lg:py-28 w-full overflow-hidden ${isLight ? 'bg-ls-grey-light text-ls-navy' : 'bg-ls-navy text-white'}`}
      aria-label="The consulting record"
    >
      <div className="max-w-7xl mx-auto space-y-14 lg:space-y-20">
        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-end">
          <div className="lg:col-span-7 space-y-5">
            <span className={`inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.28em] ${accentInk}`}>
              <span className="w-2 h-2 bg-ls-red" aria-hidden="true" />
              The Standard
            </span>
            <h2
              className={`text-4xl md:text-6xl lg:text-7xl font-bold tracking-[-0.03em] leading-[0.95] font-display ${headingInk}`}
            >
              {consulting.years} inside Accenture.
            </h2>
            <p className={`text-base md:text-lg leading-relaxed max-w-2xl ${bodyText}`}>
              {consulting.lead}
            </p>
          </div>

          <div className="lg:col-span-5">
            <div className="divide-y divide-ls-navy/10">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.26em] text-ls-cyan">
                  The record
                </p>
                <dl className="mt-6 grid grid-cols-1 gap-0 text-xs tracking-[0.14em] uppercase">
                  <div className="flex justify-between gap-4 min-w-0 border-t border-white/15 py-3 first:border-t-0 first:pt-0">
                    <dt className="shrink-0 text-white/55">Firm</dt>
                    <dd className="font-bold text-right min-w-0 break-words text-white">{consulting.firm}</dd>
                  </div>
                  <div className="flex justify-between gap-4 min-w-0 border-t border-white/15 py-3">
                    <dt className="shrink-0 text-white/55">Role</dt>
                    <dd className="font-bold text-right min-w-0 break-words text-white">{consulting.role}</dd>
                  </div>
                  <div className="flex justify-between gap-4 min-w-0 border-t border-white/15 py-3">
                    <dt className="shrink-0 text-white/55">Location</dt>
                    <dd className="font-bold text-right min-w-0 break-words text-white">{consulting.location}</dd>
                  </div>
                  <div className="flex justify-between gap-4 min-w-0 border-t border-white/15 py-3">
                    <dt className="shrink-0 text-white/55">Period</dt>
                    <dd className="font-bold text-right min-w-0 break-words text-white">{consulting.period}</dd>
                  </div>
                </dl>
              </div>

              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.26em] text-ls-cyan">
                  The record
                </p>
                <dl className="mt-6 grid grid-cols-1 gap-0 text-xs tracking-[0.14em] uppercase">
                  <div className="flex justify-between gap-4 min-w-0 border-t border-white/15 py-3 first:border-t-0 first:pt-0">
                    <dt className="shrink-0 text-white/55">Firm</dt>
                    <dd className="font-bold text-right min-w-0 break-words text-white">{consulting.firm}</dd>
                  </div>
                  <div className="flex justify-between gap-4 min-w-0 border-t border-white/15 py-3">
                    <dt className="shrink-0 text-white/55">Role</dt>
                    <dd className="font-bold text-right min-w-0 break-words text-white">{consulting.role}</dd>
                  </div>
                  <div className="flex justify-between gap-4 min-w-0 border-t border-white/15 py-3">
                    <dt className="shrink-0 text-white/55">Location</dt>
                    <dd className="font-bold text-right min-w-0 break-words text-white">{consulting.location}</dd>
                  </div>
                  <div className="flex justify-between gap-4 min-w-0 border-t border-white/15 py-3">
                    <dt className="shrink-0 text-white/55">Period</dt>
                    <dd className="font-bold text-right min-w-0 break-words text-white">{consulting.period}</dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>
        </div>

        {/* What the work demanded */}
        <div className="space-y-8">
          <h3 className={`text-xs font-bold uppercase tracking-[0.28em] ${bodyText}`}>
            {consulting.demandsHeading}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-ls-red/25">
            {consulting.demands.map((demand, index) => (
              <div key={demand.title} className={`p-6 lg:p-7 ${isLight ? 'bg-ls-grey-light' : 'bg-ls-navy'}`}>
                <span className={`block text-xs font-bold tracking-[0.24em] ${accentInk}`}>
                  {String(index + 1).padStart(2, '0')}
                </span>
                <h4 className={`mt-4 text-lg font-bold leading-snug ${headingInk}`}>{demand.title}</h4>
                <p className={`mt-3 text-sm leading-relaxed ${bodyText}`}>{demand.body}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Selected engagements */}
        <div className="space-y-8">
          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <h3 className={`text-xs font-bold uppercase tracking-[0.28em] ${bodyText}`}>
              {consulting.engagementsHeading}
            </h3>
            <span className={`text-[10px] font-bold tracking-[0.2em] uppercase ${accentInk}`}>
              {consulting.engagements.length} named accounts · Fortune 500 and public sector
            </span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-ls-red/20">
            {consulting.engagements.map((engagement) => (
              <div
                key={engagement.client}
                className={`p-6 border ${cardBorder} ${cardSurface}`}
              >
                <span className={`text-[10px] font-bold tracking-[0.2em] uppercase ${accentInk}`}>
                  {engagement.sector}
                </span>
                <h4 className={`mt-2 text-lg md:text-xl font-bold tracking-[-0.01em] ${headingInk}`}>
                  {engagement.client}
                </h4>
                <p className={`mt-2 text-sm leading-relaxed ${bodyText}`}>{engagement.work}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Additional organisations */}
        <div className={`border-t border-b ${cardBorder} py-6`}>
          <h3 className={`text-xs font-bold uppercase tracking-[0.28em] ${accentInk}`}>
            {consulting.additionalHeading}
          </h3>
          <ul className={`mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm font-bold tracking-[0.04em] ${headingInk}`}>
            {consulting.additional.map((name) => (
              <li key={name} className="inline-flex items-center gap-3">
                <span className="w-1 h-1 bg-ls-red" aria-hidden="true" />
                {name}
              </li>
            ))}
          </ul>
        </div>

        {/* Translation to LightSpeed */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16">
          <div className="lg:col-span-4">
            <h3
              className={`text-2xl md:text-3xl font-bold tracking-[-0.02em] leading-tight font-display ${headingInk}`}
            >
              {consulting.translationHeading}
            </h3>
          </div>
          <div className="lg:col-span-8 border-l-2 border-ls-red pl-6 lg:pl-8">
            <p className="text-base md:text-lg leading-relaxed max-w-2xl">{consulting.translation}</p>
            <p className={`mt-5 text-xs leading-relaxed max-w-2xl ${bodyText}`}>
              {consulting.framingNote}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ConsultingDisciplineSection;

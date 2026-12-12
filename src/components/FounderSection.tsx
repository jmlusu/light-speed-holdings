import React from 'react';
import { founderProfile } from '../data/shipped/founder';

interface FounderSectionProps {
  theme: 'light' | 'dark';
}

/**
 * Founder and leadership — a premium executive profile, not a résumé.
 *
 * Left: a 4:5 architectural plate carrying the founder's monogram. It is
 * explicitly labelled as abstract — there is no commissioned headshot on file,
 * and ADR-027 forbids generated people, so the plate never pretends to be a
 * portrait.
 *
 * Right: name, title, a single cohesive executive biography and a quiet
 * credential line. Every fact traces to `data/shipped/founder.ts` (source of
 * record, CEO-confirmed 2026-12-09).
 */
export const FounderSection: React.FC<FounderSectionProps> = ({ theme }) => {
  const isLight = theme === 'light';
  const secondaryText = isLight ? 'text-ls-grey-ink' : 'text-slate-300';
  const headingInk = isLight ? 'text-ls-navy' : 'text-white';
  const accentInk = isLight ? 'text-ls-red-ink' : 'text-ls-red-bright';
  const rule = isLight ? 'border-ls-navy/10' : 'border-white/10';

  const degrees = founderProfile.education;

  return (
    <section
      id="founder"
      className={`px-6 lg:px-12 py-20 lg:py-28 w-full overflow-hidden scroll-mt-28 ${
        isLight ? 'bg-ls-white text-ls-navy' : 'bg-ls-navy text-white'
      }`}
      aria-label="The Founder"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Left column — portrait placeholder (abstract plate, honestly labelled) */}
        <div className="lg:col-span-5">
          <figure className="relative aspect-[4/5] w-full max-w-[34rem] mx-auto lg:max-w-none overflow-hidden">
            <img
              src="/assets/images/who_hero_pure_arch_1793818071154.avif"
              alt="Abstract architectural forms — decorative imagery, not a portrait of the founder"
              className="absolute inset-0 w-full h-full object-cover grayscale-[18%] opacity-80"
              loading="lazy"
            />
            <div
              className={`absolute inset-0 ${
                isLight
                  ? 'bg-gradient-to-t from-ls-white/88 via-ls-white/20 to-ls-white/5'
                  : 'bg-gradient-to-t from-ls-navy/92 via-ls-navy/35 to-ls-navy/10'
              }`}
              aria-hidden="true"
            />
            <div className="absolute inset-0 flex items-end p-8 sm:p-10" aria-hidden="true">
              <span
                className={`text-[7rem] sm:text-[9rem] font-black font-display leading-none tracking-tighter ${
                  isLight ? 'text-ls-navy/[0.08]' : 'text-white/[0.10]'
                }`}
              >
                {founderProfile.initials}
              </span>
            </div>
            <div className="absolute top-0 left-0 h-full w-1 bg-ls-red/70" aria-hidden="true" />
            <figcaption className="absolute bottom-5 left-8 right-5 sm:left-10 flex items-end justify-between gap-4">
              <span
                className={`text-[10px] font-bold tracking-[0.24em] uppercase ${
                  isLight ? 'text-ls-navy/65' : 'text-white/65'
                }`}
              >
                Abstract imagery — not a portrait
              </span>
              <span
                className={`text-[10px] font-bold tracking-[0.24em] uppercase ${
                  isLight ? 'text-ls-navy/65' : 'text-white/65'
                }`}
              >
                Lilongwe, MW
              </span>
            </figcaption>
          </figure>
          <p className={`mt-3 text-[11px] tracking-[0.16em] uppercase ${secondaryText}`}>
            No commissioned headshot on file
          </p>
        </div>

        {/* Right column — executive identity and biography */}
        <div className="lg:col-span-7 lg:pt-10">
          <div className="max-w-2xl">
            <span
              className={`inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.28em] ${accentInk}`}
            >
              <span className="w-2 h-2 bg-ls-red" aria-hidden="true" />
              Founder &amp; Leadership
            </span>

            <h2
              className={`mt-6 text-5xl md:text-6xl lg:text-7xl font-bold tracking-[-0.03em] leading-[0.95] font-display ${headingInk}`}
            >
              {founderProfile.shortName}
            </h2>

            <p className={`mt-4 text-base md:text-lg tracking-[0.01em] ${secondaryText}`}>
              {founderProfile.title}
            </p>

            <div className="mt-8 h-px w-16 bg-ls-red" aria-hidden="true" />

            <p
              className={`mt-8 text-[1.02rem] md:text-[1.12rem] leading-[1.9] ${
                isLight ? 'text-ls-grey-dark' : 'text-slate-200'
              }`}
            >
              {founderProfile.executiveBio}
            </p>

            <div className={`mt-10 border-t ${rule} pt-6 space-y-2`}>
              <p className={`text-sm leading-relaxed ${secondaryText}`}>
                {degrees[0].degree} {degrees[0].field}, {degrees[0].institution}
                <span className={isLight ? 'text-ls-grey-ink/70' : 'text-white/50'}> · </span>
                {degrees[1].degree} {degrees[1].field}, {degrees[1].institution}
              </p>
              <p className={`text-[11px] font-bold tracking-[0.18em] uppercase ${secondaryText}`}>
                {founderProfile.location}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FounderSection;

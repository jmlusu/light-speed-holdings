import React from 'react';
import { ArrowRight, GraduationCap, MapPin, Languages } from 'lucide-react';
import { founderProfile } from '../data/shipped/founder';

interface FounderSectionProps {
  theme: 'light' | 'dark';
}

/**
 * Editorial founder story, grounded in the record.
 *
 * Left: an abstract architectural plate with the founder's monogram. It is
 * explicitly labelled as abstract — there is no commissioned headshot, and
 * ADR-027 forbids generated people, so the plate never pretends to be a
 * portrait.
 *
 * Right: name, position, the source-backed lead, four record metrics, the two
 * degrees, what the engineering training actually trains, and the four things
 * that differentiate him. Every fact comes from `data/shipped/founder.ts`.
 */
export const FounderSection: React.FC<FounderSectionProps> = ({ theme }) => {
  const isLight = theme === 'light';
  const secondaryText = isLight ? 'text-ls-grey-ink' : 'text-slate-300';
  const headingInk = isLight ? 'text-ls-navy' : 'text-white';
  const cardSurface = isLight ? 'bg-ls-grey-light' : 'bg-white/5';
  const cardBorder = isLight ? 'border-ls-navy/10' : 'border-white/10';
  const accentInk = isLight ? 'text-ls-red-ink' : 'text-ls-red-bright';

  return (
    <section
      id="founder"
      className={`px-6 lg:px-12 py-20 lg:py-28 w-full overflow-hidden ${
        isLight ? 'bg-ls-white text-ls-navy' : 'bg-ls-navy text-white'
      }`}
      aria-label="The Founder"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Left column — abstract plate and monogram */}
        <div className="lg:col-span-5 relative">
          <figure className="relative aspect-[4/5] w-full overflow-hidden">
            <img
              src="/assets/images/who_hero_pure_arch_1793818071154.avif"
              alt="Abstract architectural forms — decorative imagery, not a portrait of the founder"
              className="absolute inset-0 w-full h-full object-cover opacity-70"
              loading="lazy"
            />
            <div
              className={`absolute inset-0 ${
                isLight
                  ? 'bg-gradient-to-t from-ls-white/90 via-ls-white/40 to-ls-white/10'
                  : 'bg-gradient-to-t from-ls-navy/95 via-ls-navy/55 to-ls-navy/20'
              }`}
              aria-hidden="true"
            />
            <div className="absolute inset-0 flex items-center justify-center" aria-hidden="true">
              <span
                className={`text-[8rem] sm:text-[12rem] font-black font-display leading-none tracking-tighter ${
                  isLight ? 'text-ls-navy/15' : 'text-white/20'
                }`}
              >
                {founderProfile.initials}
              </span>
            </div>
            <div className="absolute bottom-0 left-0 h-1 w-24 bg-ls-red" aria-hidden="true" />
            <figcaption className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4">
              <span
                className={`text-[10px] font-bold tracking-[0.24em] uppercase ${
                  isLight ? 'text-ls-navy/70' : 'text-white/70'
                }`}
              >
                Abstract imagery — not a portrait
              </span>
              <span
                className={`text-[10px] font-bold tracking-[0.24em] uppercase ${
                  isLight ? 'text-ls-navy/70' : 'text-white/70'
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

        {/* Right column — the founder record */}
        <div className="lg:col-span-7 space-y-8">
          <div className="space-y-4">
            <span className={`inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.28em] ${accentInk}`}>
              <span className="w-2 h-2 bg-ls-red" aria-hidden="true" />
              The Founder
            </span>
            <h2
              className={`text-5xl md:text-6xl lg:text-7xl font-bold tracking-[-0.03em] leading-[0.95] font-display ${headingInk}`}
            >
              {founderProfile.shortName}
            </h2>
            <p className={`text-lg md:text-xl ${secondaryText}`}>{founderProfile.title}</p>
            <div className="h-px w-20 bg-ls-red" aria-hidden="true" />
          </div>

          <p className="text-lg md:text-xl leading-relaxed max-w-2xl">{founderProfile.lead}</p>

          <div className="flex flex-wrap items-center gap-x-8 gap-y-3 text-xs font-bold tracking-[0.16em] uppercase">
            <span className={`inline-flex items-center gap-2 ${secondaryText}`}>
              <MapPin className="w-3.5 h-3.5 text-ls-red" aria-hidden="true" />
              {founderProfile.location}
            </span>
            <span className={`inline-flex items-center gap-2 ${secondaryText}`}>
              <Languages className="w-3.5 h-3.5 text-ls-red" aria-hidden="true" />
              {founderProfile.languages.join(' · ')}
            </span>
          </div>

          {/* Record metrics */}
          <dl className={`grid grid-cols-2 sm:grid-cols-4 border-t border-b ${cardBorder} divide-x ${cardBorder}`}>
            {founderProfile.record.map((stat) => (
              <div key={stat.label} className="py-5 px-4 first:pl-0 flex flex-col-reverse">
                <dt className={`mt-2 text-[11px] leading-snug tracking-[0.12em] uppercase ${accentInk}`}>
                  {stat.label}
                </dt>
                <dd className={`text-3xl md:text-4xl font-bold tracking-[-0.03em] font-display ${headingInk}`}>
                  {stat.value}
                </dd>
              </div>
            ))}
          </dl>

          {/* Education */}
          <div className="space-y-5">
            <h3 className={`text-xs font-bold uppercase tracking-[0.28em] ${secondaryText}`}>
              Education
            </h3>
            <ul className="space-y-5">
              {founderProfile.education.map((entry) => (
                <li key={`${entry.institution}-${entry.degree}`} className="flex gap-4">
                  <GraduationCap className="w-5 h-5 text-ls-red shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <p className={`text-base md:text-lg font-bold ${headingInk}`}>
                      {entry.degree} {entry.field}
                      <span className={`font-normal ${secondaryText}`}>
                        {' '}· {entry.institution}, {entry.location} · {entry.year}
                      </span>
                    </p>
                    <p className={`mt-1 text-sm leading-relaxed ${secondaryText}`}>{entry.detail}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* What the engineering trained */}
          <div className="space-y-3 max-w-2xl">
            <h3 className={`text-xs font-bold uppercase tracking-[0.28em] ${secondaryText}`}>
              {founderProfile.engineering.heading}
            </h3>
            <p className="text-base md:text-lg leading-relaxed">{founderProfile.engineering.body}</p>
          </div>

          {/* Differentiators */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            {founderProfile.differentiators.map((item) => (
              <div key={item.title} className={`p-5 border ${cardBorder} ${cardSurface}`}>
                <h3 className={`text-sm font-bold uppercase tracking-[0.16em] ${headingInk}`}>
                  {item.title}
                </h3>
                <p className={`mt-2 text-sm leading-relaxed ${secondaryText}`}>{item.body}</p>
              </div>
            ))}
          </div>

          <div className="pt-4 border-t border-ls-red/30">
            <a
              href="#consulting-standard"
              className={`inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] hover:gap-5 transition-all ${accentInk}`}
            >
              Read the consulting record
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FounderSection;

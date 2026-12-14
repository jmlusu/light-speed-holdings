import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

interface WhatWeBuildSectionProps {
  theme: 'light' | 'dark';
}

interface Capability {
  index: string;
  name: string;
  description: string;
  to: string;
  linkLabel: string;
  image: string;
  alt: string;
}

interface Pillar {
  index: string;
  name: string;
  description: string;
  to: string;
  linkLabel: string;
  discipline: string;
}

/* Note: the first item (AI Company Builder) is rendered as a full-width
   photographic panel; the remaining three follow as typographic panels. */

const LEAD_CAPABILITY: Capability = {
  index: '01',
  name: 'AI Company Builder',
  description:
    'Designing and establishing AI-native businesses. A governed builder turns a written ' +
    'registry of roles into a working agent organisation — structure, reporting lines and ' +
    'permissions generated rather than improvised.',
  to: '/what-we-do',
  linkLabel: 'Explore What We Do',
  image: '/assets/images/mission_vision_leapfrog_1793818114075.avif',
  alt: 'Interconnected monumental architectural volumes at dusk — decorative imagery',
};

const CAPABILITIES: Pillar[] = [
  {
    index: '02',
    name: 'AI Venture Studio',
    discipline: 'Thesis · Validation · Launch',
    description:
      'Developing and building new AI-enabled ventures through thesis, validation, product ' +
      'build and launch on shared governed infrastructure.',
    to: '/what-we-do',
    linkLabel: 'Venture Building',
  },
  {
    index: '03',
    name: 'Intelligent Operating Architecture',
    discipline: 'Structure · Authority · Evidence',
    description:
      'Designing operating structures — HAOMTGV, AI agent teams, governance and ' +
      'accountability — so intelligence has a constitution before it has scale.',
    to: '/haomtgv',
    linkLabel: 'The Framework',
  },
  {
    index: '04',
    name: 'AI Transformation',
    discipline: 'Strategy · Implementation · Operations',
    description:
      'Transforming existing organisations through AI strategy, technology implementation ' +
      'and governed operations — working systems designed to run inside real constraints.',
    to: '/what-we-do',
    linkLabel: 'Transformation Work',
  },
];

/**
 * Section 04 ? Our Capabilities: four capability pillars. AI Company Builder
 * Section 04 · Our Capabilities: four capability pillars. AI Company Builder
 * leads as a full-width photographic panel; the remaining three follow as
 * typographic panels. Summaries only — detail lives on the linked pages.
 */
export const WhatWeBuildSection: React.FC<WhatWeBuildSectionProps> = ({ theme }) => {
  const isLight = theme === 'light';
  const bodyText = isLight ? 'text-ls-grey-ink' : 'text-slate-300';
  const headingInk = isLight ? 'text-ls-navy' : 'text-white';
  const accentInk = isLight ? 'text-ls-red-ink' : 'text-ls-red-bright';
  const rule = isLight ? 'border-ls-navy/15' : 'border-white/15';
  const linkInk = isLight ? 'text-ls-cyan-ink' : 'text-ls-cyan';

  return (
    <section
      id="what-we-build"
      className={`px-6 lg:px-12 py-20 lg:py-28 w-full overflow-hidden scroll-mt-28 ${
        isLight ? 'bg-ls-grey-light text-ls-navy' : 'bg-ls-navy-secondary text-white'
      }`}
      aria-label="Our Capabilities"
    >
      <div className="max-w-7xl mx-auto space-y-12 lg:space-y-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-7 space-y-5">
            <span
              className={`inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.28em] ${accentInk}`}
            >
              <span className="w-2 h-2 bg-ls-red" aria-hidden="true" />
              04 · Our Capabilities
            </span>
            <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-[-0.03em] leading-[0.95] font-display">
              One proposition, built to work.
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className={`text-base md:text-lg leading-relaxed ${bodyText}`}>
              Four capabilities, carried as one governed model — summarised here, detailed on
              the pages they link to.
            </p>
          </div>
        </div>

        {/* Lead capability — full-width editorial panel */}
        <article className={`grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center border-t ${rule} pt-10`}>
          <figure className="lg:col-span-7 relative overflow-hidden aspect-[16/9]">
            <img
              src={LEAD_CAPABILITY.image}
              alt={LEAD_CAPABILITY.alt}
              className="absolute inset-0 w-full h-full object-cover"
              loading="lazy"
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-ls-navy/60 via-transparent to-transparent"
              aria-hidden="true"
            />
            <figcaption className="absolute bottom-4 left-4 text-[10px] font-bold tracking-[0.24em] uppercase text-white">
              {LEAD_CAPABILITY.index} — Foundations
            </figcaption>
          </figure>
          <div className="lg:col-span-5 space-y-5">
            <span className={`block text-[11px] font-bold tracking-[0.2em] ${accentInk}`}>
              {LEAD_CAPABILITY.index}
            </span>
            <h3 className={`text-3xl md:text-4xl font-bold tracking-[-0.02em] ${headingInk}`}>
              {LEAD_CAPABILITY.name}
            </h3>
            <p className={`text-base md:text-lg leading-relaxed ${bodyText}`}>
              {LEAD_CAPABILITY.description}
            </p>
            <Link
              to={LEAD_CAPABILITY.to}
              className={`inline-flex items-center gap-2 text-xs font-bold tracking-[0.16em] uppercase border-b pb-1.5 hover:gap-3 transition-all ${linkInk} ${
                isLight ? 'border-ls-cyan-ink/40' : 'border-ls-cyan/40'
              }`}
            >
              {LEAD_CAPABILITY.linkLabel}
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </article>

        {/* Supporting capabilities — typographic panels (no imagery: keeps the
            trio quieter than the lead plate and avoids stock-tech clichés) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-12">
          {CAPABILITIES.map((item) => (
            <article key={item.name} className={`border-t ${rule} pt-6 flex flex-col h-full`}>
              <span
                className={`block text-5xl font-bold font-display tracking-[-0.04em] leading-none ${
                  isLight ? 'text-ls-navy/20' : 'text-white/20'
                }`}
                aria-hidden="true"
              >
                {item.index}
              </span>
              <span className={`mt-5 block text-[10px] font-bold uppercase tracking-[0.2em] ${accentInk}`}>
                {item.discipline}
              </span>
              <h3 className={`mt-3 text-2xl md:text-[1.65rem] font-bold tracking-[-0.01em] leading-snug ${headingInk}`}>
                {item.name}
              </h3>
              <p className={`mt-3 text-sm md:text-base leading-relaxed flex-1 ${bodyText}`}>
                {item.description}
              </p>
              <Link
                to={item.to}
                className={`mt-6 inline-flex items-center gap-2 text-xs font-bold tracking-[0.16em] uppercase hover:gap-3 transition-all ${linkInk}`}
              >
                {item.linkLabel}
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhatWeBuildSection;

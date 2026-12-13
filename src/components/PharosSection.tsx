import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

interface PharosSectionProps {
  theme: 'light' | 'dark';
}

/**
 * Pharos — research and strategic intelligence, presented as a restrained
 * editorial note. Links to /insights (the Pharos page); does not reproduce the
 * Pharos library or its articles.
 */
export const PharosSection: React.FC<PharosSectionProps> = ({ theme }) => {
  const isLight = theme === 'light';
  const bodyText = isLight ? 'text-ls-grey-ink' : 'text-slate-300';
  const headingInk = isLight ? 'text-ls-navy' : 'text-white';
  const accentInk = isLight ? 'text-ls-red-ink' : 'text-ls-red-bright';
  const linkInk = isLight ? 'text-ls-cyan-ink' : 'text-ls-cyan';

  return (
    <section
      id="pharos"
      className={`px-6 lg:px-12 py-20 lg:py-28 w-full overflow-hidden scroll-mt-28 ${
        isLight ? 'bg-ls-white text-ls-navy' : 'bg-ls-navy text-white'
      }`}
      aria-label="Our Perspective and Research"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
        <div className="lg:col-span-5">
          <figure className="relative overflow-hidden aspect-[4/5] lg:aspect-[3/4]">
            <img
              src="/assets/images/pharos_editorial_hero_1793817662034.avif"
              alt="Architectural interior with layered light — decorative imagery representing structured inquiry"
              className="absolute inset-0 w-full h-full object-cover"
              loading="lazy"
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-ls-navy/65 via-transparent to-transparent"
              aria-hidden="true"
            />
            <figcaption className="absolute bottom-4 left-4 right-4 text-[10px] font-bold tracking-[0.24em] uppercase text-white">
              Pharos · Research &amp; strategic intelligence
            </figcaption>
          </figure>
        </div>

        <div className="lg:col-span-7 lg:pt-8 space-y-8">
          <span
            className={`inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.28em] ${accentInk}`}
          >
            <span className="w-2 h-2 bg-ls-red" aria-hidden="true" />
            Our Perspective
          </span>

          <h2 className={`text-5xl md:text-6xl lg:text-7xl font-bold tracking-[-0.03em] leading-[0.95] font-display ${headingInk}`}>
            Research that keeps the work honest.
          </h2>

          <div className="h-px w-20 bg-ls-red" aria-hidden="true" />

          <p className={`text-base md:text-lg leading-relaxed max-w-2xl ${bodyText}`}>
            Pharos is the research and strategic intelligence practice of LightSpeed Holdings. It
            is where we examine the questions our own work raises — governed agentic AI, AI-native
            organisations, enterprise transformation, and the future of business and institutional
            intelligence in Africa — and publish what we learn.
          </p>

          <p className={`text-base md:text-lg leading-relaxed max-w-2xl ${bodyText}`}>
            The point is not commentary for its own sake. Pharos keeps the company&rsquo;s
            building honest: evidence before assertion, in public.
          </p>

          <div className="pt-2">
            <Link
              to="/insights"
              className={`inline-flex items-center gap-3 text-xs font-bold tracking-[0.2em] uppercase border-b pb-1.5 hover:gap-5 transition-all ${linkInk} ${
                isLight ? 'border-ls-cyan-ink/40' : 'border-ls-cyan/40'
              }`}
            >
              Explore Pharos
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PharosSection;

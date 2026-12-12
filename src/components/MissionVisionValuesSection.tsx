import React from 'react';
import { Target, Compass, Globe } from 'lucide-react';

interface MissionVisionValuesSectionProps {
  theme: 'light' | 'dark';
}

/**
 * Mission, Vision and Values as an editorial spread: a large statement on the
 * left, then three staggered blocks on the right at different vertical offsets.
 * Replaces the previous three identical top-bordered cards.
 */
export const MissionVisionValuesSection: React.FC<MissionVisionValuesSectionProps> = ({ theme }) => {
  const isLight = theme === 'light';
  const bodyText = isLight ? 'text-ls-grey-dark' : 'text-slate-300';
  const headingInk = isLight ? 'text-ls-navy' : 'text-white';
  const accentInk = isLight ? 'text-ls-red-ink' : 'text-ls-red-bright';

  return (
    <section
      className={`py-20 lg:py-28 w-full overflow-hidden ${isLight ? 'bg-ls-white text-ls-navy' : 'bg-ls-navy text-white'}`}
      aria-label="Mission, Vision & Values"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        <div className="lg:col-span-4">
          <span className={`inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.28em] ${accentInk}`}>
            <span className="w-2 h-2 bg-ls-red" aria-hidden="true" />
            Our Foundation
          </span>
          <h2 className={`mt-6 text-5xl md:text-6xl lg:text-7xl font-bold tracking-[-0.03em] leading-[0.95] font-display ${headingInk}`}>
            Mission, Vision &amp; Values
          </h2>
          <div className="mt-8 h-px w-20 bg-ls-red" aria-hidden="true" />
        </div>

        <div className="lg:col-span-8 space-y-14">
          {/* Mission */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start" aria-label="Our Mission">
            <div className="md:col-span-2">
              <div className="w-12 h-12 flex items-center justify-center border border-ls-red/40">
                <Target className="w-5 h-5 text-ls-red" />
              </div>
            </div>
            <div className="md:col-span-10">
              <h3 className={`text-2xl md:text-3xl font-bold tracking-[-0.02em] ${headingInk} mb-3`}>
                Our Mission
              </h3>
              <p className={`text-base md:text-lg leading-relaxed ${bodyText}`}>
                Help organisations build, operate, and scale by turning human intent into governed
                AI execution systems with measurable, trustworthy results.
              </p>
            </div>
          </div>

          {/* Vision — offset */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start md:ml-12" aria-label="Our Vision">
            <div className="md:col-span-2">
              <div className="w-12 h-12 flex items-center justify-center border border-ls-cyan/40">
                <Globe className="w-5 h-5 text-ls-cyan" />
              </div>
            </div>
            <div className="md:col-span-10">
              <h3 className={`text-2xl md:text-3xl font-bold tracking-[-0.02em] ${headingInk} mb-3`}>
                Our Vision
              </h3>
              <p className={`text-base md:text-lg leading-relaxed ${bodyText}`}>
                Become a globally recognized leader in AI-native company building and set clear
                standards for designing, governing, and scaling businesses that use autonomous
                agents.
              </p>
            </div>
          </div>

          {/* Values — further offset */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start md:ml-24" aria-label="Our Values">
            <div className="md:col-span-2">
              <div className="w-12 h-12 flex items-center justify-center border border-ls-red/40">
                <Compass className="w-5 h-5 text-ls-red" />
              </div>
            </div>
            <div className="md:col-span-10">
              <h3 className={`text-2xl md:text-3xl font-bold tracking-[-0.02em] ${headingInk} mb-3`}>
                Our Values
              </h3>
              <p className={`text-base md:text-lg leading-relaxed ${bodyText}`}>
                Aspire. Act. Achieve. Human accountability at the center. Evidence before
                assertion. AI-native transformation as organizational design.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-12 mt-14 lg:mt-20">
        <figure className="relative overflow-hidden aspect-[16/7]">
          <img
            src="/assets/images/mission_vision_leapfrog_1793818114075.avif"
            alt="Abstract leapfrog composition of ascending forms — decorative imagery"
            className="absolute inset-0 w-full h-full object-cover"
            loading="lazy"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-ls-navy/75 via-transparent to-transparent"
            aria-hidden="true"
          />
          <figcaption className="absolute bottom-5 left-5 right-5 text-[10px] font-bold tracking-[0.24em] uppercase text-white sm:text-xs">
            Mission sets the constraint. Vision sets the direction.
          </figcaption>
        </figure>
      </div>
    </section>
  );
};

export default MissionVisionValuesSection;

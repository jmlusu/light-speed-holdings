import React from 'react';
import { Target, Compass, Globe } from 'lucide-react';

interface MissionVisionValuesSectionProps {
  theme: 'light' | 'dark';
}

export const MissionVisionValuesSection: React.FC<MissionVisionValuesSectionProps> = ({ theme }) => {
  const isLight = theme === 'light';
  const bodyText = isLight ? 'text-ls-grey-ink' : 'text-slate-300';
  const headingInk = isLight ? 'text-ls-navy' : 'text-white';

  return (
    <section
      className={`py-20 lg:py-28 w-full ${isLight ? 'bg-ls-white' : 'bg-ls-navy'}`}
      aria-label="Mission, Vision & Values"
    >
      <div className="max-w-6xl mx-auto px-6 lg:px-12">
        <div className="mb-16 lg:mb-20">
          <p className="text-xs font-semibold uppercase tracking-widest text-ls-red mb-3">OUR FOUNDATION</p>
          <h2 className={`text-4xl md:text-6xl font-extrabold tracking-tight ${headingInk}`}>Mission, Vision &amp; Values</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-14">
          {/* Mission */}
          <div className="border-t-2 border-ls-red/40 pt-8" aria-label="Our Mission">
            <div className="mb-6">
              <div className="w-12 h-12 rounded-full bg-ls-red/10 flex items-center justify-center">
                <Target className="w-6 h-6 text-ls-red" />
              </div>
            </div>
            <h3 className={`text-2xl md:text-3xl font-extrabold tracking-tight ${headingInk} mb-4`}>Our Mission</h3>
            <p className={`text-base md:text-lg leading-relaxed ${bodyText}`}>
              Help organisations build, operate, and scale by turning human intent into governed AI execution systems with measurable, trustworthy results.
            </p>
          </div>

          {/* Vision */}
          <div className="border-t-2 border-ls-red/40 pt-8 md:mt-12" aria-label="Our Vision">
            <div className="mb-6">
              <div className="w-12 h-12 rounded-full bg-ls-red/10 flex items-center justify-center">
                <Globe className="w-6 h-6 text-ls-red" />
              </div>
            </div>
            <h3 className={`text-2xl md:text-3xl font-extrabold tracking-tight ${headingInk} mb-4`}>Our Vision</h3>
            <p className={`text-base md:text-lg leading-relaxed ${bodyText}`}>
              Become a globally recognized leader in AI-native company building and set clear standards for designing, governing, and scaling businesses that use autonomous agents.
            </p>
          </div>

          {/* Values */}
          <div className="border-t-2 border-ls-red/40 pt-8 md:mt-24" aria-label="Our Values">
            <div className="mb-6">
              <div className="w-12 h-12 rounded-full bg-ls-red/10 flex items-center justify-center">
                <Compass className="w-6 h-6 text-ls-red" />
              </div>
            </div>
            <h3 className={`text-2xl md:text-3xl font-extrabold tracking-tight ${headingInk} mb-4`}>Our Values</h3>
            <p className={`text-base md:text-lg leading-relaxed ${bodyText}`}>
              Aspire. Act. Achieve. Human accountability at the center. Evidence before assertion. AI-native transformation as organizational design.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

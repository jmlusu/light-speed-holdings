import React from 'react';
import { Target, Compass, Globe } from 'lucide-react';

interface MissionVisionValuesSectionProps {
  theme: 'light' | 'dark';
}

export const MissionVisionValuesSection: React.FC<MissionVisionValuesSectionProps> = ({ theme }) => {
  const isLight = theme === 'light';
  const cardBg = 'bg-white border border-slate-200 rounded-lg p-8 shadow-sm hover:shadow-md transition-all duration-300';

  return (
    <section className="bg-white py-16 max-w-6xl mx-auto w-full" aria-label="Mission, Vision & Values">
      <div className="text-center mb-12">
        <p className="text-xs font-semibold uppercase tracking-widest text-ls-red mb-2">OUR FOUNDATION</p>
        <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-ls-navy">Mission, Vision &amp; Values</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Mission Card */}
        <div className={cardBg} aria-label="Our Mission">
          <div className="flex items-center justify-center mb-4">
            <div className="w-12 h-12 rounded-full bg-red-50 flex items-center justify-center">
              <Target className="w-6 h-6 text-red-600" />
            </div>
          </div>
          <h3 className="text-xl font-bold text-ls-navy mb-3">Our Mission</h3>
          <p className="text-base leading-relaxed text-gray-600">
            Help organisations build, operate, and scale by turning human intent into governed AI execution systems with measurable, trustworthy results.
          </p>
        </div>

        {/* Vision Card */}
        <div className={cardBg} aria-label="Our Vision">
          <div className="flex items-center justify-center mb-4">
            <div className="w-12 h-12 rounded-full bg-red-50 flex items-center justify-center">
              <Globe className="w-6 h-6 text-red-600" />
            </div>
          </div>
          <h3 className="text-xl font-bold text-ls-navy mb-3">Our Vision</h3>
          <p className="text-base leading-relaxed text-gray-600">
            Become a globally recognized leader in AI-native company building and set clear standards for designing, governing, and scaling businesses that use autonomous agents.
          </p>
        </div>

        {/* Values Card */}
        <div className={cardBg} aria-label="Our Values">
          <div className="flex items-center justify-center mb-4">
            <div className="w-12 h-12 rounded-full bg-red-50 flex items-center justify-center">
              <Compass className="w-6 h-6 text-red-600" />
            </div>
          </div>
          <h3 className="text-xl font-bold text-ls-navy mb-3">Our Values</h3>
          <p className="text-base leading-relaxed text-gray-600">
            Aspire. Act. Achieve. Human accountability at the center. Evidence before assertion. AI-native transformation as organizational design.
          </p>
        </div>
      </div>
    </section>
  );
};

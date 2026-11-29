import React from 'react';
import { Leader } from '../data/leadership';
import { ArrowRight } from 'lucide-react';

interface FounderSectionProps {
  theme: 'light' | 'dark';
}

export const FounderSection: React.FC<FounderSectionProps> = ({ theme }) => {
  const isLight = theme === 'light';
  const cardBg = isLight ? 'bg-ls-white text-ls-navy shadow-sm border border-slate-200/80' : 'bg-ls-navy/80 text-white shadow-xl border border-slate-800/80';
  const secondaryText = isLight ? 'text-ls-grey-dark' : 'text-slate-300';
  const mutedText = isLight ? 'text-ls-grey-dark/80' : 'text-slate-400';
  const accentRed = 'text-ls-red';

  const founder: Leader = {
    id: 'jack-mlusu',
    name: 'Jack Mlusu',
    initials: 'JM',
    title: 'Founder & Chief Executive Officer',
    bio: 'Founder of LightSpeed Holdings Limited and architect of the Pharos Policy Track. Leading human-in-the-loop executive authority overseeing sovereign digital transformation, SADC policy submissions, and agentic AI deployments across Africa.',
  };

  return (
    <section className="px-6 lg:px-12 max-w-7xl mx-auto my-16" aria-label="The Founder">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

        {/* Left Column — Founder Image */}
        <div className="relative flex justify-center lg:justify-end">
          <div
            className={`w-full w-64 h-64 rounded-2xl overflow-hidden lg:w-auto lg:h-auto ${
              isLight ? 'bg-ls-red/10 border border-ls-red/20' : 'bg-white/10 border-white/20'
            }`}
          >
            <img
              src="/assets/images/jack_mlusu_placeholder.jpg"
              alt="Jack Mlusu, Founder & CEO of LightSpeed Holdings"
              className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
              loading="lazy"
            />
            {/* Subtle overlay for dark mode */}
            {isLight ? null : (
              <div
                className={`absolute inset-0 bg-black/30 opacity-50 rounded-2xl transition-opacity`}
              />
            )}
          </div>
        </div>

        {/* Right Column — Founder Bio */}
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-ls-red">
            <span className="w-2 h-2 rounded-full bg-ls-red" />
            FOUNDER
          </span>

          <h2 className="text-3xl md:text-4xl font-bold tracking-tight font-display">
            {founder.name}
          </h2>
          <p className="text-base sm:text-lg">
            {founder.title}
          </p>

          <p className="leading-relaxed">
            {founder.bio}
          </p>

          <div className="mt-6 pt-6 border-t border-ls-red/20">
            <ArrowRight className="w-4 h-4 text-ls-red mr-2" />
            <span className="text-xs font-semibold uppercase tracking-widest text-ls-red">
              Learn More
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

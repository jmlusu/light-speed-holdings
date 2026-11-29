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
    <section className="px-6 lg:px-12 max-w-7xl mx-auto py-20 lg:py-28" aria-label="The Founder">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">

        {/* Left Column — Founder portrait feature */}
        <div className="lg:col-span-6 relative">
          <div
            className={`relative aspect-[4/5] w-full rounded-lg overflow-hidden ${
              isLight ? 'bg-ls-grey-light' : 'bg-ls-navy-secondary'
            }`}
          >
            <div
              aria-hidden="true"
              className="absolute inset-0 flex items-center justify-center"
            >
              <span className={`text-[8rem] sm:text-[12rem] font-black font-display leading-none tracking-tighter ${isLight ? 'text-ls-navy/10' : 'text-white/10'}`}>
                {founder.initials}
              </span>
            </div>
            <img
              src="/assets/images/jack_mlusu_placeholder.jpg"
              alt="Jack Mlusu, Founder & CEO of LightSpeed Holdings"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 hover:scale-105"
              loading="lazy"
              onError={(event) => { event.currentTarget.style.display = 'none'; }}
            />
            {/* Subtle overlay for dark mode */}
            {isLight ? null : (
              <div
                className="absolute inset-0 bg-black/30 opacity-50 transition-opacity"
              />
            )}
            {/* Restrained accent rail */}
            <div className="absolute bottom-0 left-0 h-1 w-24 bg-ls-red" aria-hidden="true" />
          </div>
        </div>

        {/* Right Column — Founder Bio */}
        <div className="lg:col-span-6 space-y-6">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-ls-red">
            <span className="w-2 h-2 rounded-full bg-ls-red" />
            FOUNDER
          </span>

          <h2 className="text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight font-display leading-[1.02]">
            {founder.name}
          </h2>
          <p className={`text-lg md:text-xl ${secondaryText}`}>
            {founder.title}
          </p>

          <p className="text-base md:text-lg leading-relaxed max-w-xl">
            {founder.bio}
          </p>

          <div className="mt-8 pt-6 border-t border-ls-red/30">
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

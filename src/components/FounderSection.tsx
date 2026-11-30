import React from 'react';
import { ArrowRight } from 'lucide-react';

interface FounderSectionProps {
  theme: 'light' | 'dark';
}

/**
 * Editorial founder story: a large initials plate on the left, the founder's
 * name and bio on the right, separated by a red rule. The portrait image is
 * unavailable, so the plate is designed as a deliberate placeholder.
 */
export const FounderSection: React.FC<FounderSectionProps> = ({ theme }) => {
  const isLight = theme === 'light';
  const secondaryText = isLight ? 'text-ls-grey-dark' : 'text-slate-300';

  const founder = {
    id: 'jack-mlusu',
    name: 'Jack Mlusu',
    initials: 'JM',
    title: 'Founder & Chief Executive Officer',
    bio: 'Founder of LightSpeed Holdings Limited and architect of the Pharos Policy Track. Leading human-in-the-loop executive authority overseeing sovereign digital transformation, SADC policy submissions, and agentic AI deployments across Africa.',
  };

  return (
    <section
      id="founder"
      className={`px-6 lg:px-12 py-20 lg:py-28 w-full overflow-hidden ${
        isLight ? 'bg-ls-white text-ls-navy' : 'bg-ls-navy text-white'
      }`}
      aria-label="The Founder"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Left column — initials plate as a designed placeholder */}
        <div className="lg:col-span-5 relative">
          <div
            className={`relative aspect-[4/5] w-full overflow-hidden ${
              isLight ? 'bg-ls-grey-light' : 'bg-ls-navy-secondary'
            }`}
          >
            <div
              aria-hidden="true"
              className="absolute inset-0 flex items-center justify-center"
            >
              <span
                className={`text-[8rem] sm:text-[12rem] font-black font-display leading-none tracking-tighter ${
                  isLight ? 'text-ls-navy/12' : 'text-white/12'
                }`}
              >
                {founder.initials}
              </span>
            </div>
            <div
              className="absolute bottom-0 left-0 h-1 w-24 bg-ls-red"
              aria-hidden="true"
            />
            <div
              className="absolute top-4 right-4 text-[10px] font-bold tracking-[0.24em] uppercase text-ls-grey-light-text"
              aria-hidden="true"
            >
              Portrait placeholder
            </div>
          </div>
        </div>

        {/* Right column — founder story */}
        <div className="lg:col-span-7 space-y-6 lg:pt-4">
          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.28em] text-ls-red">
            <span className="w-2 h-2 bg-ls-red" aria-hidden="true" />
            Founder
          </span>

          <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-[-0.03em] leading-[0.95] font-display">
            {founder.name}
          </h2>
          <p className={`text-lg md:text-xl ${secondaryText}`}>{founder.title}</p>

          <div className="h-px w-20 bg-ls-red" aria-hidden="true" />

          <p className="text-base md:text-lg leading-relaxed max-w-2xl">
            {founder.bio}
          </p>

          <div className="pt-6 border-t border-ls-red/30 flex items-center gap-3">
            <ArrowRight className="w-4 h-4 text-ls-red" aria-hidden="true" />
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-ls-red">
              Learn More
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FounderSection;

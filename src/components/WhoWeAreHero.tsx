import React from 'react';
import { ArrowRight } from 'lucide-react';
import { companyIdentity } from '../data/shipped/company';

interface WhoWeAreHeroProps {
  theme: 'light' | 'dark';
}

/**
 * Corporate introduction: what LightSpeed Holdings is, stated once.
 *
 * The headline is the canonical North Star read from `data/shipped/company.ts`
 * rather than retyped, so it cannot drift from the registry. Asymmetric 7/5
 * split: the statement and a short supporting paragraph on the left, a tall
 * architectural plate on the right.
 */
export const WhoWeAreHero: React.FC<WhoWeAreHeroProps> = ({ theme }) => {
  const isLight = theme === 'light';

  return (
    <section
      id="who-we-are-hero"
      className={`relative min-h-[92vh] flex items-center pt-24 pb-20 lg:pb-24 px-6 lg:px-12 w-full overflow-hidden scroll-mt-28 ${
        isLight ? 'bg-ls-white text-ls-navy' : 'bg-ls-navy text-white'
      }`}
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-end relative z-10 w-full">
        {/* Left column — the statement */}
        <div className="lg:col-span-7 space-y-8">
          <div className="inline-flex items-center gap-3">
            <span className="w-2 h-2 bg-ls-red" aria-hidden="true" />
            <span
              className={`text-xs font-bold uppercase tracking-[0.28em] ${
                isLight ? 'text-ls-red-ink' : 'text-ls-red-bright'
              }`}
            >
              The AI-Native Company Builder
            </span>
          </div>

          <h1 className="text-[2.75rem] sm:text-6xl lg:text-[6rem] font-bold tracking-[-0.04em] leading-[0.95] font-display">
            {companyIdentity.northStar}
          </h1>

          <div className="h-px w-24 bg-ls-red" aria-hidden="true" />

          <p
            className={`text-lg md:text-2xl leading-relaxed max-w-2xl ${
              isLight ? 'text-ls-grey-dark' : 'text-slate-300'
            }`}
          >
            LightSpeed Holdings builds intelligent businesses: AI-native companies, operating
            architecture, and governed agent teams — designed together with human authority, not
            bolted on after. From Malawi to the SADC region and Africa.
          </p>

          <div className="flex flex-wrap items-center gap-6 pt-2">
            <a
              href="#our-story"
              className={`inline-flex items-center gap-2 text-xs font-bold tracking-[0.2em] uppercase border-b pb-1.5 hover:gap-4 transition-all ${
                isLight
                  ? 'text-ls-cyan-ink border-ls-cyan-ink/40'
                  : 'text-ls-cyan border-ls-cyan/40'
              }`}
            >
              Our story
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Right column — tall architectural plate */}
        <div className="lg:col-span-5 relative">
          <figure className="relative aspect-[4/5] w-full overflow-hidden">
            <img
              src="/assets/images/identity_triptych_foundations_1793818127924.avif"
              alt="AI-native company builder — abstract network architecture illustration"
              className="absolute inset-0 w-full h-full object-cover"
              loading="lazy"
            />
            <div
              className={`absolute inset-0 bg-gradient-to-t ${
                isLight ? 'from-ls-navy/75 to-transparent' : 'from-ls-navy/70 to-transparent'
              }`}
              aria-hidden="true"
            />
            <figcaption className="absolute bottom-4 left-4 right-4 flex justify-between gap-4 text-[10px] font-bold tracking-[0.24em] uppercase text-white">
              <span>Lilongwe, Malawi</span>
              <span>AI-Native</span>
            </figcaption>
          </figure>
          <div
            className="absolute -top-3 -right-3 w-16 h-16 border-t-2 border-r-2 border-ls-cyan/60"
            aria-hidden="true"
          />
        </div>
      </div>

      <div
        className={`absolute bottom-0 left-0 right-0 h-px ${
          isLight ? 'bg-slate-200/70' : 'bg-white/10'
        }`}
        aria-hidden="true"
      />
    </section>
  );
};

export default WhoWeAreHero;

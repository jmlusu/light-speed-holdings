import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { companyIdentity } from '../data/shipped/company';

interface WhoWeAreHeroProps {
  theme: 'light' | 'dark';
}

/**
 * Section 01 — Institutional Opening.
 *
 * A full-bleed cinematic architectural plate with the headline set in the
 * quiet left field over a navy gradient. The headline is the canonical North
 * Star read from `data/shipped/company.ts`, never retyped. Both calls to
 * action are real destinations: the in-page story anchor and `/contact`.
 */
const Headline: React.FC<{ text: string }> = ({ text }) => (
  <>
    {text.split(' ').map((word, index) => (
      <React.Fragment key={`${word}-${index}`}>
        {index > 0 && ' '}
        {word.includes('-') ? <span className="whitespace-nowrap">{word}</span> : word}
      </React.Fragment>
    ))}
  </>
);

export const WhoWeAreHero: React.FC<WhoWeAreHeroProps> = () => {
  return (
    <section
      id="who-we-are-hero"
      className="relative min-h-[92vh] flex items-center px-6 lg:px-12 w-full overflow-hidden bg-ls-navy text-white scroll-mt-28"
      aria-label="Institutional Opening"
    >
      <img
        src="/assets/images/who_we_are_hero_1793818055715.avif"
        alt="Monumental contemporary institutional building at dusk — decorative architectural imagery"
        className="hero-drift absolute inset-0 w-full h-full object-cover object-[68%_center]"
        loading="eager"
      />
      <div
        className="absolute inset-0 bg-gradient-to-r from-ls-navy/95 via-ls-navy/75 to-ls-navy/25"
        aria-hidden="true"
      />
      <div
        className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-ls-navy/80 to-transparent"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-7xl mx-auto w-full py-24">
        <div className="max-w-3xl space-y-8">
          <div className="inline-flex items-center gap-3">
            <span className="w-2 h-2 shrink-0 bg-ls-red" aria-hidden="true" />
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-ls-red-bright sm:text-xs sm:tracking-[0.28em]">
              01 · The AI-Native Company Builder
            </span>
          </div>

          <h1 className="text-[2.9rem] sm:text-6xl lg:text-[6.5rem] font-bold tracking-[-0.04em] leading-[0.95] font-display">
            <Headline text={companyIdentity.northStar} />
          </h1>

          <div className="h-px w-24 bg-ls-red" aria-hidden="true" />

          <p className="text-lg md:text-2xl leading-relaxed text-white/90 max-w-2xl">
            LightSpeed Holdings builds intelligent businesses by bringing artificial
            intelligence, operating architecture, governance and human authority together as
            one integrated system.
          </p>
          <p className="text-base md:text-lg leading-relaxed text-white/70 max-w-2xl">
            For organisations across Malawi, Southern Africa and the wider African continent.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <a
              href="#our-story"
              className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-ls-red-cta text-white font-bold text-xs tracking-[0.2em] uppercase transition-colors hover:bg-white hover:text-ls-navy"
            >
              <span>Explore Our Story</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2.5 px-7 py-3.5 border border-white/50 text-white font-bold text-xs tracking-[0.2em] uppercase transition-colors hover:bg-white/10 hover:border-white"
            >
              <span>Start a Conversation</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhoWeAreHero;

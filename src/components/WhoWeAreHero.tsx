import React from 'react';
import { ArrowRight } from 'lucide-react';

interface WhoWeAreHeroProps {
  theme: 'light' | 'dark';
}

/**
 * Hero Section for the "Who We Are" page.
 * Distinct from the main site Hero: clean white background,
 * abstract AI/network architectural graphic on the right, text on the left.
 */
export const WhoWeAreHero: React.FC<WhoWeAreHeroProps> = ({ theme }) => {
  const isLight = theme === 'light';

  // Use the existing AI architectural graphic, or fallback to Unsplash placeholder
  const heroGraphic = '/assets/images/identity_triptych_foundations_1793818127924.avif';

  return (
    <section
      id="who-we-are-hero"
      className={`relative min-h-[92vh] flex items-center pt-28 pb-20 lg:pb-24 px-6 lg:px-12 w-full overflow-hidden ${
        isLight ? 'bg-ls-white text-ls-navy' : 'bg-ls-navy text-white'
      }`}
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center relative z-10 w-full">

        {/* Left Column — Text Content */}
        <div className="lg:col-span-7 space-y-8 text-left">
          {/* Eyebrow — small, red, uppercase */}
          <div className="inline-flex items-center gap-2.5">
            <span className="w-2 h-2 rounded-full bg-ls-red animate-pulse" />
            <span className="text-xs font-semibold uppercase tracking-widest text-ls-red">
              THE AI-NATIVE COMPANY BUILDER
            </span>
          </div>

          {/* H1 Headline — oversized editorial display type */}
          <h1 className="text-6xl md:text-7xl lg:text-8xl font-extrabold tracking-tighter font-display leading-[0.98] animate-fade-in-up delay-100">
            <span className={`block ${isLight ? 'text-ls-navy' : 'text-white'}`}>Who We Are</span>
          </h1>

          {/* Restrained accent rule */}
          <div className="h-px w-20 bg-ls-red" aria-hidden="true" />

          {/* Subheadline — large, quiet supporting copy */}
          <p
            className={`text-left max-w-xl text-lg md:text-2xl font-normal leading-relaxed transition-colors duration-300 animate-fade-in-up delay-200 ${
              isLight ? 'text-ls-grey-ink' : 'text-slate-300'
            }`}
          >
            Headquartered in Lilongwe, Malawi. Engineering governed, autonomous operating models for the world.
          </p>
        </div>

        {/* Right Column — Cinematic architectural feature */}
        <div className="lg:col-span-5 relative animate-fade-in-up delay-300">
          <div
            className={`relative aspect-[4/5] w-full rounded-lg overflow-hidden ${
              isLight ? 'bg-ls-grey-light' : 'bg-ls-navy-secondary'
            }`}
          >
            {/* Placeholder: abstract AI/network architectural graphic */}
            <img
              src={heroGraphic}
              alt="AI-native company builder - abstract network architecture illustration"
              className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-700 hover:scale-105"
              loading="lazy"
            />
            {/* Cinematic depth overlay — scoped to the image */}
            <div
              className={`absolute inset-0 bg-gradient-to-t ${
                isLight ? 'from-ls-navy/25 to-transparent' : 'from-ls-navy/60 to-transparent'
              }`}
            />
            {/* Subtle glow effect overlay */}
            <div
              className={`absolute inset-0 opacity-10 ${
                isLight ? 'bg-ls-cyan/10' : 'bg-ls-cyan/20'
              } blur-lg`}
            />
          </div>
        </div>
      </div>

      {/* Decorative divider / separator below the hero */}
      <div
        className={`mt-16 h-px ${
          isLight ? 'bg-slate-200/70' : 'bg-white/10'
        }`}
      />
    </section>
  );
};

export default WhoWeAreHero;

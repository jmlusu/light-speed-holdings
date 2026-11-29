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
  const heroGraphic = '/assets/images/who_hero_pure_arch_1793818071154.jpg';

  return (
    <section
      id="who-we-are-hero"
      className={`relative min-h-screen flex flex-col pt-32 pb-32 px-6 lg:px-12 w-full overflow-hidden bg-white ${
        isLight ? 'text-ls-navy' : 'text-white'
      }`}
    >
      {/* Subtle dark overlay to make white text pop */}
      <div className="absolute inset-0 bg-black/30"/>
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-start relative z-30 w-full">

        {/* Left Column — Text Content */}
        <div className="lg:col-span-7 space-y-6 sm:space-y-8 text-left">
          {/* Eyebrow — small, red, uppercase */}
          <div className="inline-flex items-center gap-2.5">
            <span className="w-2 h-2 rounded-full bg-ls-red shadow-xs shadow-ls-red animate-pulse" />
            <span className="text-xs font-semibold uppercase tracking-widest text-ls-red">
              THE AI-NATIVE COMPANY BUILDER
            </span>
          </div>

          {/* H1 Headline — Navy blue with text-shadow for overlay contrast */}
          <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight font-display leading-[1.08] animate-fade-in-up delay-100 shadow-lg shadow-ls-navy/10">
            <span className="block text-ls-navy">Who We Are</span>
          </h1>

          {/* Subheadline — Large, dark-gray with text-shadow for overlay contrast */}
          <p
            className={`text-left max-w-2xl text-base sm:text-lg md:text-xl font-normal leading-relaxed transition-colors duration-300 animate-fade-in-up delay-200 ${
              isLight ? 'text-ls-navy shadow-sm shadow-ls-navy/10' : 'text-slate-300 shadow-sm shadow-slate-800/10'
            }`}
          >
            Headquartered in Lilongwe, Malawi. Engineering governed, autonomous operating models for the world.
          </p>
        </div>

        {/* Right Column — Abstract AI/Network Architectural Graphic */}
        <div className="lg:col-span-5 flex items-center justify-center lg:justify-end relative animate-fade-in-up delay-300">
          <div
            className={`relative w-full max-w-lg rounded-2xl overflow-hidden shadow-lg ${
              isLight
                ? 'border border-slate-200/50'
                : 'border border-white/10'
            }`}
          >
            {/* Placeholder: abstract AI/network architectural graphic */}
            <img
              src={heroGraphic}
              alt="AI-native company builder - abstract network architecture illustration"
              className="w-full h-full object-cover object-center transition-transform duration-500 hover:scale-105"
              loading="lazy"
            />
            {/* Subtle glow effect overlay */}
            <div
              className={`absolute inset-0 opacity-5 ${
                isLight ? 'bg-ls-cyan/10' : 'bg-ls-cyan/20'
              } rounded-2xl blur-lg`}
            />
          </div>
        </div>
      </div>

      {/* Decorative divider / separator below the hero */}
      <div
        className={`mt-16 border-t ${
          isLight ? 'border-slate-200/50' : 'border-white/10'
        }`}
      />
    </section>
  );
};

export default WhoWeAreHero;

import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { heroCanonicalLine } from '../data/shipped/company';


interface HeroSectionProps {
  theme: 'light' | 'dark';
  onRequestBriefing: (summary?: string) => void;
}

/**
 * Hero as the stage's DOM layer: immersive copy on the left over the WebGL
 * scene, a blurred claims panel on the right for the dense preserved prose.
 */
export const HeroSection: React.FC<HeroSectionProps> = ({ theme, onRequestBriefing }) => {
  const isLight = theme === 'light';

  const bgImage = isLight
    ? '/assets/images/hero_cinematic_landscape_day.avif'
    : '/assets/images/hero_cinematic_landscape_night_1793514971805.avif';

  const logoSrc = isLight
    ? '/brand/logo/logo-light-bg.svg'
    : '/brand/logo/logo-dark-bg.svg';

  return (
    <section
      id="hero"
      className={`relative min-h-[100svh] lg:min-h-[940px] flex flex-col justify-center pt-36 sm:pt-40 pb-24 sm:pb-28 px-6 lg:px-12 w-full overflow-hidden group transition-colors duration-500 ${
        isLight ? 'bg-[#F2F2F2]' : 'bg-[#070A40]'
      }`}
    >
      {/* Cinematic Background Atmosphere */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none select-none">
        <img
          src={bgImage}
          alt="LightSpeed Cinematic Architecture Background"
          className="w-full h-full object-cover object-[center_45%] transition-all duration-[10000ms] ease-out group-hover:scale-105 border-none"
        />

        {/* Side-weighted scrim keeps the copy legible while the landscape stays open */}
        <div
          className={`absolute inset-0 z-10 transition-colors duration-500 ${
            isLight
              ? 'bg-gradient-to-r from-[#F2F2F2]/95 via-[#F2F2F2]/55 sm:via-[#F2F2F2]/35 to-transparent'
              : 'bg-gradient-to-r from-[#070A40]/90 via-[#070A40]/50 sm:via-[#070A40]/30 to-transparent'
          }`}
        />
        {/* Bottom bridge into the full-bleed infrastructure image */}
        <div className={`absolute inset-x-0 bottom-0 h-32 z-10 bg-gradient-to-b from-transparent ${isLight ? 'to-[#F2F2F2]/80' : 'to-[#070A40]/80'}`} />

        {/* Animated Light Trails / Glowing Accents */}
        <div
          className={`absolute top-1/2 left-0 w-full h-px blur-md animate-[pulse_8s_infinite] ${
            isLight
              ? 'bg-gradient-to-r from-transparent via-ls-cyan-ink/30 to-transparent'
              : 'bg-gradient-to-r from-transparent via-ls-cyan/30 to-transparent'
          }`}
        />
        <div className="absolute bottom-1/4 right-0 w-2/3 h-px bg-gradient-to-r from-transparent via-ls-red/25 to-transparent blur-lg animate-[pulse_12s_infinite_delay-2000]" />
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center relative z-30 w-full">
        {/* Left Column — editorial copy in front of the landscape */}
        <div className="lg:col-span-8 text-left">
          {/* Eyebrow */}
          <div className="inline-flex items-center gap-2.5">
            <span className="w-2 h-2 rounded-full bg-ls-red shadow-xs shadow-ls-red animate-pulse" />
            <span className="font-body font-bold text-[11px] sm:text-xs tracking-[0.28em] uppercase text-ls-red">
              AI-NATIVE OPERATING MODEL
            </span>
          </div>

          {/* Headline — tighter editorial line breaks */}
          <h1 className="mt-8 text-[2.9rem] sm:text-6xl md:text-7xl lg:text-[5.1rem] xl:text-[5.6rem] font-black tracking-[-0.035em] font-display leading-[0.98] animate-fade-in-up delay-100">
            <span
              className={`block transition-colors duration-300 ${
                isLight ? 'text-ls-navy' : 'text-white'
              } shadow-lg shadow-ls-navy/10`}
            >
              The AI-Native
            </span>
            <span
              className={`block ${
                isLight
                  ? 'text-ls-cyan-ink drop-shadow-[0_2px_18px_rgba(0,136,204,0.25)]'
                  : 'text-ls-cyan drop-shadow-[0_2px_24px_rgba(0,191,255,0.4)]'
              }`}
            >
              Orchestrator
            </span>
            <span
              className={`block transition-colors duration-300 ${
                isLight ? 'text-ls-navy' : 'text-white'
              } shadow-lg shadow-ls-navy/10`}
            >
              That Ships.
            </span>
          </h1>

          {/* Subtitle Paragraph */}
          <p
            className={`mt-8 text-left max-w-xl text-base sm:text-lg font-medium leading-relaxed transition-colors duration-300 animate-fade-in-up delay-200 ${
              isLight ? 'text-[#070A40]' : 'text-slate-200'
            }`}
          >
            Strategy. AI. Execution. Built for Africa and beyond. LightSpeed Holdings builds and scales AI-native solutions that turn bold ideas into real-world impact.
          </p>

          {/* Canonical line */}
          <p className={`mt-8 font-body text-xs sm:text-sm font-bold tracking-[0.08em] border-l-2 pl-5 ${
            isLight ? 'border-ls-cyan-ink text-ls-navy' : 'border-ls-cyan text-white'
          }`}>
            {heroCanonicalLine}
          </p>

          <div className="flex flex-wrap items-center gap-3.5 pt-10 animate-fade-in-up delay-500">
            <Link
              to="/contact"
              className="ripple-on group inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full font-bold text-xs tracking-widest bg-ls-red-cta hover:bg-ls-red-ink text-ls-white shadow-lg shadow-ls-red/30 hover:shadow-ls-red/50 transition-all cursor-pointer active:scale-[0.98]"
            >
              <div className="w-5 h-5 rounded-full bg-ls-white/20 flex items-center justify-center transition-transform group-hover:translate-x-0.5">
                <ArrowRight className="w-3 h-3" aria-hidden="true" />
              </div>
              <span>Contact Us</span>
            </Link>

            <Link
              to="/what-we-do"
              className={`px-6 py-3.5 rounded-full font-bold text-xs tracking-widest transition-all shadow-xs flex items-center gap-2 cursor-pointer active:scale-[0.98] ${
                isLight
                  ? 'bg-ls-navy hover:bg-[#0c125e] text-ls-white shadow-md'
                  : 'bg-ls-navy/90 hover:bg-ls-navy text-ls-white border border-white/10'
              }`}
            >
              <span className="text-[#00BFFF]">Explore What We Do</span>
              <ArrowRight className="w-3 h-3 text-[#00BFFF]" aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* Right Column — emblem held in the open sky beside the headline */}
        <div className="lg:col-span-4 flex items-center justify-center lg:justify-end animate-fade-in-up delay-300">
          <div className={`relative flex items-center justify-center lg:border-l lg:pl-10 ${isLight ? 'lg:border-ls-navy/15' : 'lg:border-white/15'}`}>
            {/* Atmospheric ambient glow behind the logo */}
            <div
              className={`absolute w-64 h-64 sm:w-80 sm:h-80 rounded-full blur-3xl -z-10 pointer-events-none transition-colors duration-500 ${
                isLight ? 'bg-ls-cyan/15' : 'bg-ls-cyan/10'
              }`}
            />
            <img
              src={logoSrc}
              alt="LightSpeed Holdings Limited™. ASPIRE. ACT. ACHIEVE."
              className={`w-60 sm:w-72 lg:w-[300px] xl:w-[340px] max-w-full h-auto object-contain transition-all duration-700 hover:scale-105 ${
                isLight
                  ? 'drop-shadow-[0_15px_30px_rgba(7,10,64,0.15)]'
                  : 'drop-shadow-[0_15px_40px_rgba(0,191,255,0.25)]'
              }`}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;

import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

interface PharosHeroSectionProps {
  theme: 'light' | 'dark';
  onRequestBriefing?: (summary?: string) => void;
}

/**
 * Pharos Hero Section — Full-width, high-impact hero with dark navy background,
 * white text and red accent buttons, mirroring the design language of the Home
 * and What We Do pages.
 *
 * Design tokens referenced (per §5, §7 of the design system directive):
 *   --navy: #070A40   |   --ls-red: #E63946   |   --white: #FFFFFF   |   --grey-light-text: #9CA3AF
 * Tailwind utilities: text-ls-red, text-ls-navy, bg-ls-navy, bg-ls-red-cta, etc.
 */
export const PharosHeroSection: React.FC<PharosHeroSectionProps> = ({
  theme,
  onRequestBriefing,
}) => {
  const isLight = theme === 'light';

  return (
    <section
      className={`relative w-full overflow-hidden ${
        // Dark navy background matching "Business is Built, Not Predicted" section
        // Use ls-navy as the base background; light mode inverts text, dark mode keeps contrast
        isLight ? 'bg-ls-navy text-ls-white' : 'bg-ls-navy text-ls-white'
      }`}
    >
      {/* Editorial hairline at the very top of the plate */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-ls-red/50 to-transparent"
      />

      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-28 sm:py-36 lg:py-44 relative z-10">
        <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-12 lg:gap-12">
          {/* Text column — the editorial lead */}
          <div className="lg:col-span-7">
            {/* Eyebrow — small, red, uppercase, set off by a hairline rule */}
            <div className="mb-10 flex items-center gap-4">
              <span aria-hidden="true" className="h-px w-12 bg-ls-red" />
              <span className="inline-flex items-center gap-2.5">
                <span
                  className="w-2 h-2 rounded-full bg-ls-red shadow-xs shadow-ls-red animate-pulse"
                />
                <span
                  className="font-body font-bold text-xs sm:text-sm tracking-[0.22em] uppercase text-ls-red"
                >
                  THOUGHT LEADERSHIP & POLICY
                </span>
              </span>
            </div>

            {/* H1 Headline — large, cinematic, white */}
            <h1
              className="max-w-4xl text-4xl sm:text-6xl md:text-7xl lg:text-[5rem] font-black tracking-tight font-display leading-[1.05] text-ls-white animate-fade-in-up delay-100"
            >
              Pharos: Illuminating Governed Agentic AI in Africa.
            </h1>

            {/* Subheadline — medium, light gray (slate) */}
            <p
              className={`mt-8 max-w-2xl text-lg sm:text-xl md:text-2xl font-normal leading-relaxed text-slate-300 animate-fade-in-up delay-200`}
            >
              The thought-leadership practice and policy engine of Lightspeed Holdings.
              Defining the standards for autonomous operations, human accountability,
              and contextual sovereignty in the SADC region.
            </p>

            {/* CTA Buttons */}
            <div className="mt-12 flex flex-wrap items-center gap-3.5 animate-fade-in-up delay-500">
              {/* Primary CTA — Red background, white text */}
              <Link
                to="/pharos/framework"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full font-bold text-xs tracking-widest bg-ls-red-cta hover:bg-ls-red-ink text-ls-white shadow-lg shadow-ls-red/30 hover:shadow-ls-red/50 transition-all cursor-pointer active:scale-[0.98]"
              >
                <span>Read the Framework</span>
                <ArrowRight className="w-3 h-3" aria-hidden="true" />
              </Link>

              {/* Secondary CTA — Transparent background, white border, white text */}
              <Link
                to="/pharos/partner"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full font-bold text-xs tracking-widest transition-all bg-transparent border border-white text-white shadow-none cursor-pointer active:scale-[0.98]"
              >
                <span>Partner with Pharos</span>
                <ArrowRight className="w-3 h-3 text-white" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Visual column — one approved editorial image, framed as a feature */}
          <div className="lg:col-span-5">
            <div className="relative border border-white/10 p-2 sm:p-3">
              <img
                src="/assets/images/pharos_editorial_hero_1793817662034.avif"
                alt=""
                className="w-full h-auto rounded-sm"
              />
            </div>
            <div
              aria-hidden="true"
              className="mt-4 h-px w-full bg-gradient-to-r from-ls-cyan/40 via-white/10 to-transparent"
            />
            <div
              aria-hidden="true"
              className="absolute -bottom-5 -right-5 hidden h-24 w-24 border-b border-r border-ls-cyan/40 lg:block"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default PharosHeroSection;

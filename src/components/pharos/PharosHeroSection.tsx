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
      <div
        className="absolute inset-0 pointer-events-none select-none z-0"
        style={{ backgroundColor: isLight ? '#070A40' : '#070A40' }}
      />

      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-24 sm:py-32 relative z-10">
        <div className="max-w-3xl">
          {/* Eyebrow — small, red, uppercase */}
          <div className="inline-flex items-center gap-2.5 mb-6">
            <span
              className="w-2 h-2 rounded-full bg-ls-red shadow-xs shadow-ls-red animate-pulse"
            />
            <span
              className="font-body font-bold text-xs sm:text-sm tracking-[0.22em] uppercase text-ls-red"
            >
              THOUGHT LEADERSHIP & POLICY
            </span>
          </div>

          {/* H1 Headline — Large, bold, white */}
          <h1
            className="text-3xl sm:text-5xl md:text-6xl lg:text-[4.2rem] xl:text-[4.65rem] font-black tracking-tight font-display leading-[1.08] text-ls-white mb-6 animate-fade-in-up delay-100"
          >
            Pharos: Illuminating Governed Agentic AI in Africa.
          </h1>

          {/* Subheadline — Medium, light gray (slate) */}
          <p
            className={`text-base sm:text-lg md:text-xl font-normal leading-relaxed text-slate-300 mb-8 animate-fade-in-up delay-200`}
          >
            The thought-leadership practice and policy engine of Lightspeed Holdings.
            Defining the standards for autonomous operations, human accountability,
            and contextual sovereignty in the SADC region.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap items-center gap-3.5 pt-4 animate-fade-in-up delay-500">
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

        {/* Decorative right-side element - subtle accent */}
        <div className="lg:col-span-5 lg:pt-12 xl:pt-16 absolute right-0 top-1/2 -translate-y-1/2 lg:col-span-4 lg:absolute-right lg:max-w-lg">
          {/* Subtle decorative circle matching the navy theme */}
          <div
            className="w-64 h-64 rounded-full bg-white/5 blur-3xl rotate-6 opacity-70 lg:opacity-100"
          />
        </div>
      </div>
    </section>
  );
};

export default PharosHeroSection;

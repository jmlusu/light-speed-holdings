import React from 'react';
import { ArrowRight } from 'lucide-react';

interface ContactOpeningProps {
  theme: 'light' | 'dark';
}

/**
 * Cinematic editorial opening for the Contact page: oversized headline on the
 * left, a tall image plate on the right with a vertical index rail.
 */
export const ContactOpening: React.FC<ContactOpeningProps> = ({ theme }) => {
  const isLight = theme === 'light';

  return (
    <section
      className={`relative min-h-[78vh] flex items-end pt-24 pb-16 lg:pb-20 px-6 lg:px-12 w-full overflow-hidden ${
        isLight ? 'bg-ls-white text-ls-navy' : 'bg-ls-navy text-white'
      }`}
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-end relative z-10 w-full">
        <div className="lg:col-span-7 space-y-6">
          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.28em] text-ls-red">
            <span className="w-2 h-2 bg-ls-red" aria-hidden="true" />
            Contact
          </span>
          <h1 className="text-[3.5rem] sm:text-6xl lg:text-[6.5rem] font-bold tracking-[-0.04em] leading-[0.88] font-display">
            Start the Conversation
          </h1>
          <p
            className={`text-base md:text-xl leading-relaxed max-w-xl ${
              isLight ? 'text-ls-grey-dark' : 'text-slate-300'
            }`}
          >
            Tell us where your organisation stands today. We will tell you whether we can help and
            what you need to start.
          </p>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.2em] uppercase text-ls-cyan border-b border-ls-cyan/40 pb-1.5 hover:gap-4 transition-all"
          >
            Begin the brief
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>

        <div className="lg:col-span-5 relative">
          <figure className="relative aspect-[4/5] w-full overflow-hidden">
            <img
              src="/assets/images/pharos_cta_pure_1793817814419.avif"
              alt="LightSpeed contact and collaboration"
              className="absolute inset-0 w-full h-full object-cover"
              loading="lazy"
            />
            <div
              className={`absolute inset-0 bg-gradient-to-t ${
                isLight ? 'from-ls-navy/40 to-transparent' : 'from-ls-navy/70 to-transparent'
              }`}
              aria-hidden="true"
            />
            <figcaption
              className="absolute bottom-4 left-4 right-4 flex justify-between text-[10px] font-bold tracking-[0.24em] uppercase text-white"
            >
              <span>LightSpeed Holdings</span>
              <span>Contact</span>
            </figcaption>
          </figure>
          <div
            className="absolute -top-3 -right-3 w-16 h-16 border-t-2 border-r-2 border-ls-cyan/60"
            aria-hidden="true"
          />
        </div>
      </div>
    </section>
  );
};

export default ContactOpening;

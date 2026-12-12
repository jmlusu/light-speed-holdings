import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

interface WhoWeAreCTASectionProps {
  theme: 'light' | 'dark';
}

/**
 * Closing statement — a quiet, confident end to the corporate narrative.
 * Reframes the page's argument as an invitation, with the existing contact CTA.
 */
export const WhoWeAreCTASection: React.FC<WhoWeAreCTASectionProps> = ({ theme }) => {
  const isLight = theme === 'light';

  return (
    <section
      className={`px-6 lg:px-12 py-20 lg:py-28 w-full overflow-hidden ${
        isLight ? 'bg-ls-grey-light text-ls-navy' : 'bg-ls-navy-secondary text-white'
      }`}
      aria-label="Engage LightSpeed CTA"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-end">
        <div className="lg:col-span-8">
          <span
            className={`inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.28em] ${
              isLight ? 'text-ls-red-ink' : 'text-ls-red-bright'
            }`}
          >
            <span className="w-2 h-2 bg-ls-red" aria-hidden="true" />
            Build With LightSpeed
          </span>
          <h2 className="mt-6 text-5xl md:text-6xl lg:text-7xl font-bold tracking-[-0.03em] leading-[0.95] font-display max-w-4xl">
            The future will not simply be automated. It will be built differently.
          </h2>
        </div>

        <div className="lg:col-span-4 space-y-6 lg:pb-2">
          <div className="h-px w-20 bg-ls-red" aria-hidden="true" />
          <p
            className={`text-base md:text-lg leading-relaxed ${
              isLight ? 'text-ls-grey-dark' : 'text-slate-300'
            }`}
          >
            If you are building an organisation that needs intelligence at its core — and the
            governance to trust it — we should talk.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2.5 px-8 py-4 bg-ls-red-cta text-white font-bold text-xs tracking-[0.2em] uppercase transition-colors hover:bg-ls-navy hover:text-white"
          >
            <span>Start a Conversation</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default WhoWeAreCTASection;

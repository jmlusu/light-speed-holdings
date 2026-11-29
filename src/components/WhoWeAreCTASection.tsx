import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

interface WhoWeAreCTASectionProps {
  theme: 'light' | 'dark';
}

export const WhoWeAreCTASection: React.FC<WhoWeAreCTASectionProps> = ({ theme }) => {
  const isLight = theme === 'light';
  const cardBg = isLight ? 'bg-ls-white text-ls-navy shadow-md border border-slate-200' : 'bg-ls-navy/90 text-white shadow-2xl border border-slate-800';
  const secondaryText = isLight ? 'text-ls-grey-dark' : 'text-slate-300';

  return (
    <section className="px-6 lg:px-12 max-w-7xl mx-auto my-20 pt-8 border-t" aria-label="Engage LightSpeed CTA">
      <div className={`rounded-3xl p-8 sm:p-14 space-y-6 transition-all ${cardBg}`}>
        <span className="text-xs font-semibold uppercase tracking-widest text-ls-red">
          PARTNER WITH LIGHTSPEED
        </span>

        <h2 className="text-3xl md:text-4xl font-bold tracking-tight font-display">
          Ready to Build Your AI-Native Operating Capability?
        </h2>

        <p className="text-base sm:text-base max-w-2xl mx-auto leading-relaxed ${secondaryText}">
          Work with LightSpeed Holdings Limited™ to design, build, and govern agentic operating systems for your institutional goals.
        </p>

        <div className="pt-2">
          <Link
            to="/contact"
            className="btn-milled btn-milled-primary inline-flex items-center gap-2.5 px-8 py-4 rounded-full bg-ls-red text-white font-bold text-xs tracking-widest uppercase transition-all shadow-xl shadow-ls-red/30 cursor-pointer hover:bg-ls-red/90"
          >
            <span>Contact Us</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
};

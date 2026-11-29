import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

interface WhoWeAreCTASectionProps {
  theme: 'light' | 'dark';
}

export const WhoWeAreCTASection: React.FC<WhoWeAreCTASectionProps> = ({ theme }) => {
  const isLight = theme === 'light';
  const bandBg = isLight ? 'bg-ls-navy' : 'bg-ls-navy-secondary';
  const secondaryText = 'text-slate-300';

  return (
    <section className="px-6 lg:px-12 max-w-7xl mx-auto py-20 lg:py-28" aria-label="Engage LightSpeed CTA">
      <div className={`relative overflow-hidden rounded-lg p-10 sm:p-16 lg:p-20 space-y-8 text-white transition-all ${bandBg}`}>
        <div className="absolute top-0 left-0 h-1 w-32 bg-ls-red" aria-hidden="true" />
        <span className="text-xs font-semibold uppercase tracking-widest text-ls-cyan">
          PARTNER WITH LIGHTSPEED
        </span>

        <h2 className="text-4xl md:text-6xl font-extrabold tracking-tight font-display leading-[1.05] max-w-4xl">
          Ready to Build Your AI-Native Operating Capability?
        </h2>

        <p className={`text-base md:text-lg max-w-2xl leading-relaxed ${secondaryText}`}>
          Work with LightSpeed Holdings Limited™ to design, build, and govern agentic operating systems for your institutional goals.
        </p>

        <div className="pt-4">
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

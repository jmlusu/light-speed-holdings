import React from 'react';
import { companyIdentity } from '../data/shipped/company';

interface OperatingModelSectionProps {
  theme: 'light' | 'dark';
}

export const OperatingModelSection: React.FC<OperatingModelSectionProps> = ({ theme }) => {
  const isLight = theme === 'light';
  const statInk = isLight ? 'text-ls-navy' : 'text-white';
  const secondaryText = isLight ? 'text-ls-grey-ink' : 'text-slate-300';

  return (
    <section className="px-6 lg:px-12 max-w-7xl mx-auto py-16 lg:py-24" aria-label="Our Operating Model">
      <div className="max-w-6xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12 lg:gap-x-12">
        {/* Stat 1: 90+ Operating Roles */}
        <div className="border-t-2 border-ls-red/40 pt-6 transition-transform hover:-translate-y-1">
          <div className={`text-6xl md:text-7xl lg:text-8xl font-extrabold font-display tracking-tighter leading-none ${statInk}`}>
            {companyIdentity.totalRoles}+
          </div>
          <div className={`mt-4 text-xs md:text-sm font-semibold uppercase tracking-widest ${secondaryText}`}>
            Operating Roles
          </div>
        </div>

        {/* Stat 2: 7 HAOMTGV Layers */}
        <div className="border-t-2 border-ls-red/40 pt-6 transition-transform hover:-translate-y-1">
          <div className={`text-6xl md:text-7xl lg:text-8xl font-extrabold font-display tracking-tighter leading-none ${statInk}`}>
            7
          </div>
          <div className={`mt-4 text-xs md:text-sm font-semibold uppercase tracking-widest ${secondaryText}`}>
            HAOMTGV Layers
          </div>
        </div>

        {/* Stat 3: 5 Governance Tiers */}
        <div className="border-t-2 border-ls-red/40 pt-6 transition-transform hover:-translate-y-1">
          <div className={`text-6xl md:text-7xl lg:text-8xl font-extrabold font-display tracking-tighter leading-none ${statInk}`}>
            5
          </div>
          <div className={`mt-4 text-xs md:text-sm font-semibold uppercase tracking-widest ${secondaryText}`}>
            Human Approval Tiers
          </div>
        </div>

        {/* Stat 4: 181 */}
        <div className="border-t-2 border-ls-red/40 pt-6 transition-transform hover:-translate-y-1">
          <div className={`text-6xl md:text-7xl lg:text-8xl font-extrabold font-display tracking-tighter leading-none ${statInk}`}>
            181
          </div>
          <div className={`mt-4 text-xs md:text-sm font-semibold uppercase tracking-widest ${secondaryText}`}>
            Engagements Delivered
          </div>
        </div>
      </div>
    </section>
  );
};

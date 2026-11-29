import React from 'react';
import { companyIdentity } from '../data/shipped/company';

interface OperatingModelSectionProps {
  theme: 'light' | 'dark';
}

export const OperatingModelSection: React.FC<OperatingModelSectionProps> = ({ theme }) => {
  const isLight = theme === 'light';
  const cardBg = isLight ? 'bg-ls-white text-ls-navy shadow-sm border border-slate-200' : 'bg-ls-navy/80 text-white shadow-xl border border-slate-800';
  const secondaryText = isLight ? 'text-ls-grey-dark' : 'text-slate-300';

  return (
    <section className="px-6 lg:px-12 max-w-7xl mx-auto my-16" aria-label="Our Operating Model">
      <div className="max-w-5xl mx-auto space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Stat 1: 90+ Operating Roles */}
          <div
            className={`p-8 rounded-2xl ${cardBg} transition-all hover:shadow-md hover:-translate-y-1`}
          >
            <div className={`text-4xl sm:text-5xl font-extrabold font-display ${isLight ? 'text-ls-navy' : 'text-white'}`}>
              {companyIdentity.totalRoles}+
            </div>
            <div className="text-sm font-medium uppercase tracking-wider mt-1">
              Operating Roles
            </div>
          </div>

          {/* Stat 2: 7 HAOMTGV Layers */}
          <div
            className={`p-8 rounded-2xl ${cardBg} transition-all hover:shadow-md hover:-translate-y-1`}
          >
            <div className={`text-4xl sm:text-5xl font-extrabold font-display ${isLight ? 'text-ls-navy' : 'text-white'}`}>
              7
            </div>
            <div className="text-sm font-medium uppercase tracking-wider mt-1">
              HAOMTGV Layers
            </div>
          </div>

          {/* Stat 3: 5 Governance Tiers */}
          <div
            className={`p-8 rounded-2xl ${cardBg} transition-all hover:shadow-md hover:-translate-y-1`}
          >
            <div className={`text-4xl sm:text-5xl font-extrabold font-display ${isLight ? 'text-ls-navy' : 'text-white'}`}>
              5
            </div>
            <div className="text-sm font-medium uppercase tracking-wider mt-1">
              Human Approval Tiers
            </div>
          </div>

          {/* Stat 4: 181 */}
          <div
            className={`p-8 rounded-2xl ${cardBg} transition-all hover:shadow-md hover:-translate-y-1`}
          >
            <div className={`text-4xl sm:text-5xl font-extrabold font-display ${isLight ? 'text-ls-navy' : 'text-white'}`}>
              181
            </div>
            <div className="text-sm font-medium uppercase tracking-wider mt-1">
              Engagements Delivered
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

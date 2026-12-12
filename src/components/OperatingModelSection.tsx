import React from 'react';
import { companyIdentity } from '../data/shipped/company';

interface OperatingModelSectionProps {
  theme: 'light' | 'dark';
}

const STATS = [
  { value: `${companyIdentity.totalRoles}+`, label: 'Operating Roles' },
  { value: '7', label: 'HAOMTGV Layers' },
  { value: '5', label: 'Human Approval Tiers' },
  { value: `${companyIdentity.departmentCount}`, label: 'Departments' },
];

/**
 * The operating model, presented as a stat-led editorial spread: a headline and
 * positioning statement on the left, four scaled metrics on the right connected
 * by a vertical red rule. Replaces the previous four identical stat boxes.
 */
export const OperatingModelSection: React.FC<OperatingModelSectionProps> = ({ theme }) => {
  const isLight = theme === 'light';
  const statInk = isLight ? 'text-ls-navy' : 'text-white';
  const secondaryText = isLight ? 'text-ls-grey-dark' : 'text-slate-300';
  const accentInk = isLight ? 'text-ls-red-ink' : 'text-ls-red-bright';

  return (
    <section
      className={`px-6 lg:px-12 py-20 lg:py-28 w-full overflow-hidden ${
        isLight ? 'bg-ls-white text-ls-navy' : 'bg-ls-navy text-white'
      }`}
      aria-label="Our Operating Model"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        <div className="lg:col-span-5 space-y-6">
          <span className={`inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.28em] ${accentInk}`}>
            <span className="w-2 h-2 bg-ls-red" aria-hidden="true" />
            Operating Model
          </span>
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-[-0.03em] leading-[0.95] font-display">
            Built to scale.
          </h2>
          <p className={`text-base md:text-lg leading-relaxed max-w-md ${secondaryText}`}>
            A governed, autonomous operating model with measurable roles, layers, approval tiers
            and departments — every number sourced from the company registry, not from a pitch.
          </p>
        </div>

        <div className="lg:col-span-7 relative">
          <div className="absolute left-0 top-0 bottom-0 w-px bg-ls-red/40" aria-hidden="true" />
          <div className="pl-8 space-y-10">
            {STATS.map((stat, index) => (
              <div
                key={stat.label}
                className="grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 items-baseline"
              >
                <div
                  className={`sm:col-span-4 text-5xl md:text-6xl lg:text-7xl font-bold tracking-[-0.04em] leading-none font-display ${statInk}`}
                >
                  {stat.value}
                </div>
                <div className={`sm:col-span-8 text-xs md:text-sm font-bold uppercase tracking-[0.2em] ${secondaryText}`}>
                  {String(index + 1).padStart(2, '0')} — {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default OperatingModelSection;

import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { companyIdentity } from '../data/shipped/company';

interface OperatingModelSectionProps {
  theme: 'light' | 'dark';
}

const STATS = [
  { value: `${companyIdentity.totalRoles}`, label: 'Operating Roles' },
  { value: '7', label: 'HAOMTGV Dimensions' },
  { value: '5', label: 'Human Approval Tiers' },
  { value: `${companyIdentity.departmentCount}`, label: 'Departments' },
];

const RELATIONSHIP = [
  'Organisational structure',
  'Role-bounded AI personas',
  'Human authority',
  'Approval mechanisms',
  'Governance',
  'Measurable execution',
];

/**
 * Section 05 — How We Operate: the registry-backed operating model.
 *
 * Metrics are read from `data/shipped/company.ts`, itself sourced from the
 * company registry. The relationship sequence below the metrics shows how the
 * structure connects human authority to measurable execution.
 */
export const OperatingModelSection: React.FC<OperatingModelSectionProps> = ({ theme }) => {
  const isLight = theme === 'light';
  const statInk = isLight ? 'text-ls-navy' : 'text-white';
  const secondaryText = isLight ? 'text-ls-grey-dark' : 'text-slate-300';
  const accentInk = isLight ? 'text-ls-red-ink' : 'text-ls-red-bright';
  const rule = isLight ? 'border-ls-navy/15' : 'border-white/15';
  const linkInk = isLight ? 'text-ls-cyan-ink' : 'text-ls-cyan';

  return (
    <section
      id="how-we-operate"
      className={`px-6 lg:px-12 py-20 lg:py-28 w-full overflow-hidden scroll-mt-28 ${
        isLight ? 'bg-ls-white text-ls-navy' : 'bg-ls-navy text-white'
      }`}
      aria-label="How We Operate"
    >
      <div className="max-w-7xl mx-auto space-y-14 lg:space-y-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-5 space-y-6">
            <span className={`inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.28em] ${accentInk}`}>
              <span className="w-2 h-2 bg-ls-red" aria-hidden="true" />
              05 · How We Operate
            </span>
            <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-[-0.03em] leading-[0.95] font-bold tracking-[-0.03em] leading-[0.95] font-display">
              Built to scale.
            </h2>
            <p className={`text-base md:text-lg leading-relaxed max-w-md ${secondaryText}`}>
              A governed operating model with measurable roles, dimensions, approval tiers and
              departments — every number sourced from the company registry, not from a pitch.
            </p>
            <p className={`text-base md:text-lg leading-relaxed max-w-md ${secondaryText}`}>
              The {companyIdentity.totalRoles} operating roles comprise{' '}
              {companyIdentity.aiAgentCount} role-bounded AI personas and{' '}
              {companyIdentity.humanCeoCount} human CEO. The model is configurable — a written
              operating structure that can be reshaped to the organisation, not a fixed
              employee headcount.
            </p>
            <Link
              to="/haomtgv"
              className={`inline-flex items-center gap-2 text-xs font-bold tracking-[0.16em] uppercase border-b pb-1.5 hover:gap-3 transition-all ${linkInk} ${
                isLight ? 'border-ls-cyan-ink/40' : 'border-ls-cyan/40'
              }`}
            >
              Explore the HAOMTGV Framework
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="lg:col-span-7 relative">
            <div className="absolute left-0 top-0 bottom-0 w-px bg-ls-red/40" aria-hidden="true" />
            <div className="pl-8">
              {STATS.map((stat, index) => (
                <div key={stat.label} className={`border-t ${rule} py-6 first:border-t-0 first:pt-0`}>
                  <div className={`text-[11px] font-bold uppercase tracking-[0.24em] ${secondaryText}`}>
                    {String(index + 1).padStart(2, '0')} — {stat.label}
                  </div>
                  <div
                    className={`mt-3 text-5xl md:text-6xl lg:text-7xl font-bold tracking-[-0.04em] leading-none font-display ${statInk}`}
                  >
                    {stat.value}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Relationship sequence — how the structure connects */}
        <div className={`border-t ${rule} pt-10`}>
          <p className={`text-[11px] font-bold uppercase tracking-[0.28em] ${accentInk}`}>
            How the structure connects
          </p>
          <ol className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-6">
            {RELATIONSHIP.map((step, index) => (
              <li key={step} className={`flex items-baseline gap-4 border-t ${rule} pt-4`}>
                <span className={`text-[11px] font-bold tracking-[0.2em] ${accentInk}`}>
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span className={`text-base md:text-lg font-bold ${statInk}`}>{step}</span>
                {index < RELATIONSHIP.length - 1 && (
                  <ArrowRight
                    className={`ml-auto w-4 h-4 shrink-0 ${isLight ? 'text-ls-navy/30' : 'text-white/30'} hidden lg:block`}
                    aria-hidden="true"
                  />
                )}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
};

export default OperatingModelSection;

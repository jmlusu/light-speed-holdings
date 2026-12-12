import React from 'react';

interface WhyMalawiSadcSectionProps {
  theme: 'light' | 'dark';
}

/**
 * Regional positioning as an editorial spread: a large "Why Malawi?" headline
 * on the left with two stacked paragraphs, then a "Why SADC?" block on the right
 * with two paragraphs. Replaces the single centered column.
 */
export const WhyMalawiSadcSection: React.FC<WhyMalawiSadcSectionProps> = ({ theme }) => {
  const isLight = theme === 'light';
  const secondaryText = isLight ? 'text-ls-grey-dark' : 'text-slate-300';

  return (
    <section
      className={`px-6 lg:px-12 py-20 lg:py-28 w-full overflow-hidden ${
        isLight ? 'bg-ls-white text-ls-navy' : 'bg-ls-navy text-white'
      }`}
      aria-label="Why Malawi? Why SADC?"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        <div className="lg:col-span-5">
          <span
            className={`inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.28em] ${
              isLight ? 'text-ls-red-ink' : 'text-ls-red-bright'
            }`}
          >
            <span className="w-2 h-2 bg-ls-red" aria-hidden="true" />
            Regional Positioning
          </span>
          <h2 className="mt-6 text-5xl md:text-6xl lg:text-7xl font-bold tracking-[-0.03em] leading-[0.95] font-display">
            Why Malawi?
          </h2>
          <div className="mt-8 space-y-6">
            <p className={`text-base md:text-lg leading-relaxed ${secondaryText}`}>
              LightSpeed Holdings is headquartered in Lilongwe, Malawi, strategically positioning
              us at the heart of Southern Africa's emerging digital economy. Malawi offers a
              resource-constrained environment that forces us to build lean, efficient, and sovereign
              AI operating models from the ground up.
            </p>
            <p className={`text-base md:text-lg leading-relaxed ${secondaryText}`}>
              By operating in Malawi, we avoid the legacy overhead of Western SaaS incumbents and
              can design agentic systems that are purpose-built for local connectivity, data
              residency, and mobile-first markets.
            </p>
          </div>
        </div>

        <div className="lg:col-span-7 lg:pt-16">
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-[-0.03em] leading-[0.95] font-display">
            Why SADC?
          </h2>
          <div className="mt-8 space-y-6">
            <p className={`text-base md:text-lg leading-relaxed ${secondaryText}`}>
              The Southern African Development Community (SADC) region represents a market of over
              340 million people with rapidly growing digital adoption. SADC's emerging model laws
              on data sovereignty, AI governance, and cross-border digital trade create a regulatory
              framework that LightSpeed can help shape and navigate.
            </p>
            <p className={`text-base md:text-lg leading-relaxed ${secondaryText}`}>
              Our SADC base enables us to serve regional clients across Botswana, Mozambique,
              Zambia, Zimbabwe, and beyond, while contributing to continental initiatives like the
              AU Continental AI Strategy and the Malawi National AI Strategy.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyMalawiSadcSection;

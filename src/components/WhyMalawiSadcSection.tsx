import React from 'react';

interface WhyMalawiSadcSectionProps {
  theme: 'light' | 'dark';
}

export const WhyMalawiSadcSection: React.FC<WhyMalawiSadcSectionProps> = ({ theme }) => {
  const isLight = theme === 'light';
  const cardBg = isLight ? 'bg-ls-white text-ls-navy shadow-sm border border-slate-200/80' : 'bg-ls-navy/80 text-white shadow-xl border border-slate-800/80';
  const secondaryText = isLight ? 'text-ls-grey-dark' : 'text-slate-300';

  return (
    <section className="px-6 lg:px-12 max-w-7xl mx-auto my-16" aria-label="Why Malawi? Why SADC?">
      <div className="prose lg:prose-xl max-w-3xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold tracking-tight font-display">
          Why Malawi?
        </h2>
        <p className="text-base mb-4 leading-relaxed">
          LightSpeed Holdings is headquartered in Lilongwe, Malawi, strategically positioning us at the heart of Southern Africa's emerging digital economy. Malawi offers a resource‑constrained environment that forces us to build lean, efficient, and sovereign AI operating models from the ground up.
        </p>
        <p className="text-base mb-6 leading-relaxed">
          By operating in Malawi, we avoid the legacy overhead of Western SaaS incumbents and can design agentic systems that are purpose‑built for local connectivity, data residency, and mobile‑first markets.
        </p>
        <h2 className="text-3xl md:text-4xl font-bold tracking-tight font-display">
          Why SADC?
        </h2>
        <p className="text-base mb-4 leading-relaxed">
          The Southern African Development Community (SADC) region represents a market of over 340 million people with rapidly growing digital adoption. SADC's emerging model laws on data sovereignty, AI governance, and cross‑border digital trade create a regulatory framework that LightSpeed can help shape and navigate.
        </p>
        <p className="text-base leading-relaxed">
          Our SADC base enables us to serve regional clients across Botswana, Mozambique, Zambia, Zimbabwe, and beyond, while contributing to continental initiatives like the AU Continental AI Strategy and the Malawi National AI Strategy.
        </p>
      </div>
    </section>
  );
};

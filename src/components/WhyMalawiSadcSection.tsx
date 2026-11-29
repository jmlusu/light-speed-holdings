import React from 'react';

interface WhyMalawiSadcSectionProps {
  theme: 'light' | 'dark';
}

export const WhyMalawiSadcSection: React.FC<WhyMalawiSadcSectionProps> = ({ theme }) => {
  const isLight = theme === 'light';
  const secondaryText = isLight ? 'text-ls-grey-ink' : 'text-slate-300';

  return (
    <section
      className={`px-6 lg:px-12 py-16 lg:py-24 w-full ${isLight ? 'bg-ls-white text-ls-navy' : 'bg-ls-navy text-white'}`}
      aria-label="Why Malawi? Why SADC?"
    >
      <div className={`max-w-3xl mx-auto border-l-2 pl-8 md:pl-12 space-y-6 ${isLight ? 'border-ls-red/40' : 'border-ls-red/60'}`}>
        <h2 className="text-4xl md:text-6xl font-extrabold tracking-tight font-display leading-tight">
          Why Malawi?
        </h2>
        <p className={`text-lg md:text-xl leading-relaxed ${secondaryText}`}>
          LightSpeed Holdings is headquartered in Lilongwe, Malawi, strategically positioning us at the heart of Southern Africa's emerging digital economy. Malawi offers a resource‑constrained environment that forces us to build lean, efficient, and sovereign AI operating models from the ground up.
        </p>
        <p className={`text-lg md:text-xl leading-relaxed mb-12 ${secondaryText}`}>
          By operating in Malawi, we avoid the legacy overhead of Western SaaS incumbents and can design agentic systems that are purpose‑built for local connectivity, data residency, and mobile‑first markets.
        </p>
        <h2 className="text-4xl md:text-6xl font-extrabold tracking-tight font-display leading-tight pt-8">
          Why SADC?
        </h2>
        <p className={`text-lg md:text-xl leading-relaxed ${secondaryText}`}>
          The Southern African Development Community (SADC) region represents a market of over 340 million people with rapidly growing digital adoption. SADC's emerging model laws on data sovereignty, AI governance, and cross‑border digital trade create a regulatory framework that LightSpeed can help shape and navigate.
        </p>
        <p className={`text-lg md:text-xl leading-relaxed ${secondaryText}`}>
          Our SADC base enables us to serve regional clients across Botswana, Mozambique, Zambia, Zimbabwe, and beyond, while contributing to continental initiatives like the AU Continental AI Strategy and the Malawi National AI Strategy.
        </p>
      </div>
    </section>
  );
};

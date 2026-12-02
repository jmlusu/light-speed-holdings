import React from 'react';

/** Pharos insight flash — policy & thought-leadership summary. */
export const PharosInsightsSection: React.FC<{ theme: 'light' | 'dark' }> = ({
  theme,
}) => {
  const isLight = theme === 'light';
  const pharosClasses = isLight ? 'hp-pharos hp-light' : 'hp-pharos hp-dark';
  return (
    <section className={pharosClasses} aria-labelledby="hp-pharos-title">
      <div className="hp-pharos-media" aria-hidden="true">
        <img
          src="/assets/images/pharos_ai_governance_1793514972204.avif"
          alt="LightSpeed Pharos: Insight into governed agentic AI in Africa"
          loading="lazy"
        />
      </div>
      <div className="hp-pharos-scrim" aria-hidden="true" />

      <div className="hp-wrap hp-pharos-inner">
        <span className="hp-kicker hp-red">
          Pharos Insight // Governed Policy
        </span>
        <h2 id="hp-pharos-title" className="hp-h2">
          Evidence-Based Governance for the SADC Region
        </h2>
        <p className="hp-body-lg">
          The Pharos department produces independent policy research, governance frameworks,
          and thought-leadership insights that define the standards for autonomous operations,
          human accountability, and contextual sovereignty across the SADC region.
        </p>
        <div className="hp-pharos-tags">
          <span>Policy Research</span>
          <span>SADC Governance</span>
          <span>Agentic AI</span>
          <span>Open Standards</span>
        </div>
      </div>
    </section>
  );
};

export default PharosInsightsSection;

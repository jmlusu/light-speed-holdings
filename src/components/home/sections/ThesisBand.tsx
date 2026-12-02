import React from 'react';
import Logo from '../../site/Logo';

/** Full-bleed thesis plate: one image, one statement, no interface furniture. */
export const ThesisBand: React.FC = () => (
  <section className="hp-thesis hp-dark" aria-label="The LightSpeed thesis">
    <div className="hp-thesis-media" aria-hidden="true">
      <img
        src="/assets/images/identity_triptych_foundations_1793818127924.avif"
        alt=""
        loading="lazy"
      />
    </div>
    <div className="hp-thesis-scrim" aria-hidden="true" />

    <div className="hp-wrap hp-thesis-inner">
      <span className="hp-kicker hp-red">The LightSpeed Thesis</span>
      <h2 className="hp-thesis-title">
        ASPIRE. <em>ACT.</em> ACHIEVE.
      </h2>
      <p className="hp-thesis-caption">building AI-native companies from Malawi to Africa.</p>
      <Logo variant="icon" size={24} instance="first" showText />
    </div>
  </section>
);

export default ThesisBand;

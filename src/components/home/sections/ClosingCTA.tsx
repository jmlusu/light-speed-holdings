import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

/** Closing frame: the same cinematic grammar as the opening, resolved into action. */
export const ClosingCTA: React.FC = () => (
  <section id="final-cta" className="hp-closing hp-dark" aria-labelledby="hp-closing-title">
    <div className="hp-closing-media" aria-hidden="true">
      <img
        src="/assets/images/pharos_cta_pure_1793817814419.avif"
        alt=""
        loading="lazy"
      />
    </div>
    <div className="hp-closing-scrim" aria-hidden="true" />

    <div className="hp-wrap hp-closing-inner">
      <span className="hp-kicker hp-red">Aspire. Act. Achieve.</span>
      <h2 id="hp-closing-title" className="hp-h2">
        Business Is Built, Not Predicted
      </h2>
      <p className="hp-body-lg">
        Partner with LightSpeed Holdings Limited™ to design, govern, and scale your autonomous
        enterprise operating model.
      </p>

      <div className="hp-cta-row" style={{ marginTop: '36px' }}>
        <Link to="/contact" className="hp-btn hp-btn-primary">
          <span>Contact Us</span>
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
        <Link to="/what-we-do" className="hp-btn hp-btn-ghost">
          <span>Explore What We Do</span>
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </div>

      <div className="hp-closing-footer">
        <div className="hp-closing-tags">
          <span>Governed Autonomous Agents</span>
          <span>SADC &amp; Global Reach</span>
          <span>Intelligence Architecture</span>
        </div>
        <span className="hp-index hp-tertiary-dark">LightSpeed Holdings Limited™</span>
      </div>
    </div>
  </section>
);

export default ClosingCTA;

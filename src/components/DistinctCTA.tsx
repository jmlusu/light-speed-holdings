import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

interface DistinctCTAProps {
  theme?: 'light' | 'dark';
  title?: string;
  subtitle?: string;
  primaryActionText?: string;
  primaryActionHref?: string;
  secondaryActionText?: string;
  secondaryActionHref?: string;
}

const ASSURANCES = ['Governed autonomous agents', 'SADC & global reach', 'Intelligence architecture'];

/**
 * Closing call to action for /what-we-do.
 *
 * Written in the same editorial language as the rest of the page: a fixed navy
 * band, hairline rules, a display-scale statement and indexed facts. Styling
 * lives in the scoped `wwd-*` rules in `pages/whatwedo.css`, so this component
 * must render inside `.whatwedo-page`.
 */
export const DistinctCTA: React.FC<DistinctCTAProps> = ({
  theme = 'dark',
  title = 'BUSINESS IS BUILT, NOT PREDICTED',
  subtitle = 'Partner with LightSpeed Holdings Limited™ to design, govern, and scale your autonomous enterprise operating model.',
  primaryActionText = 'Contact Us',
  primaryActionHref = '/contact',
  secondaryActionText = 'Explore What We Do',
  secondaryActionHref = '/what-we-do',
}) => (
  <section
    id="final-cta"
    className="wwd-band wwd-band--navy wwd-final"
    data-theme={theme}
    aria-labelledby="wwd-final-title"
  >
    <div className="wwd-final-media">
      <img
        src="/assets/aistudio/call_to_action_blank_background_ee1fa8f8.jpg"
        alt="Dark horizon backdrop with a soft atmospheric glow"
        loading="lazy"
        decoding="async"
      />
    </div>

    <div className="wwd-wrap">
      <div className="wwd-final-grid">
        <div className="wwd-final-main">
          <span className="wwd-kicker">Aspire. Act. Achieve.</span>

          <h2 id="wwd-final-title" className="wwd-display wwd-final-title">
            {title}
          </h2>

          <p className="wwd-lead wwd-final-lead">{subtitle}</p>

          <div className="wwd-cta-row wwd-final-actions">
            <Link to={primaryActionHref} className="wwd-btn wwd-btn--primary">
              <span>{primaryActionText}</span>
              <ArrowRight aria-hidden="true" />
            </Link>

            <Link to={secondaryActionHref} className="wwd-btn wwd-btn--ghost">
              <span>{secondaryActionText}</span>
            </Link>
          </div>
        </div>

        <ul className="wwd-final-list" aria-label="What the engagement is built on">
          {ASSURANCES.map((assurance, index) => (
            <li key={assurance}>
              <span className="wwd-final-index" aria-hidden="true">
                {String(index + 1).padStart(2, '0')}
              </span>
              <span className="wwd-final-assurance">{assurance}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  </section>
);

export default DistinctCTA;

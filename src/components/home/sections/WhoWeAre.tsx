import React from 'react';
import { Link } from 'react-router-dom';
import { aboutMetrics } from '../../../data/publicMetrics';
import { WhoWeAreMedia } from '../media/WhoWeAreMedia';

/**
 * The Who We Are section — redesigned as a cohesive visual narrative.
 *
 * Structure:
 *   A. Identity Header (kicker + headline + tagline)
 *   B. Operating Model — Three Pillars (AI-Native Company Building,
 *      Intelligent Execution, Human-Led Governance)
 *   C. Company Metrics (from aboutMetrics, preserved source)
 *   D. Mission and Vision (distinguished by red/cyan accents)
 *   E. Geographic Perspective (Malawi / SADC / Africa)
 *   F. Closing Call to Action
 *
 * Design direction: premium enterprise technology aesthetic, architectural
 * precision, cinematic but restrained depth, sophisticated contrast, geometric
 * structures, subtle cyan illumination, restrained red highlights, generous
 * whitespace, clear typographic hierarchy, Arial exclusively, light & dark themes.
 */
export const WhoWeAre: React.FC = () => (
  <section className="hp-section hp-light" aria-labelledby="hp-who-title">
    <div className="hp-wrap">
      <div className="hp-who-grid">
        <div className="hp-who-copy">
          <div className="hp-kicker-row">
            <span className="hp-dot" aria-hidden="true" />
            <span className="hp-kicker hp-red">Who We Are // LightSpeed Holdings Limited™</span>
          </div>

          <h2 id="hp-who-title" className="hp-h2">
            Building the Next Generation of AI-Native Enterprises
          </h2>

          <p className="hp-body-lg">
            We bring together company building, intelligent operations, and governance
            to help organisations move from human intent to measurable AI execution.
          </p>

          {/* B. Operating Model — Three Pillars */}
          <div className="hp-pillars-section" style={{ margin: '48px 0' }}>
            <div className="hp-pillars-grid">
              {/* Pillar 1: AI-Native Company Building */}
              <div className="hp-pillar">
                <span className="hp-pillar-number">01</span>
                <h3 className="hp-pillar-title">AI-Native Company Building</h3>
                <p className="hp-pillar-body">
                  Designing and establishing organisations around AI-enabled operating
                  structures, business processes, and configurable agent teams.
                </p>
              </div>

              {/* Pillar 2: Intelligent Execution */}
              <div className="hp-pillar">
                <span className="hp-pillar-number">02</span>
                <h3 className="hp-pillar-title">Intelligent Execution</h3>
                <p className="hp-pillar-body">
                  Deploying AI agents and automated workflows to coordinate and execute
                  defined organisational responsibilities.
                </p>
              </div>

              {/* Pillar 3: Human-Led Governance */}
              <div className="hp-pillar">
                <span className="hp-pillar-number">03</span>
                <h3 className="hp-pillar-title">Human-Led Governance</h3>
                <p className="hp-pillar-body">
                  Maintaining human authority over strategic direction, accountability,
                  critical decisions, and organisational oversight.
                </p>
              </div>
            </div>
          </div>

          {/* C. Company Metrics */}
          <div className="hp-metrics">
            {aboutMetrics.map((metric) => (
              <div key={metric.id} className="hp-metric">
                <div className="hp-metric-value">{metric.value}</div>
                <div className="hp-metric-label">{metric.label}</div>
              </div>
            ))}
          </div>

          {/* D. Mission and Vision */}
          <div className="hp-mission" style={{ margin: '56px 0' }}>
            <div className="hp-mission-item">
              <span className="hp-label hp-red">Our Mission</span>
              <p>
                Enable organisations to turn human intent into governed AI execution
                systems with measurable and trustworthy results.
              </p>
            </div>
            <div className="hp-mission-item">
              <span className="hp-label hp-cyan">Our Vision</span>
              <p>Become a globally recognised leader in AI-native company building.</p>
            </div>
          </div>

          {/* E. Geographic Perspective */}
          <div className="hp-geographic" style={{ margin: '48px 0' }}>
            <span className="hp-geo-reference">
              Malawi / SADC / Africa
            </span>
          </div>

          {/* F. Closing Call to Action */}
          <div style={{ marginTop: '36px' }}>
            <Link to="/about" className="hp-link">
              Discover LightSpeed Holdings
              <span className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* A. Primary Image Placeholder */}
        <WhoWeAreMedia
          data-image-slot="who-we-are-primary"
          alt="LightSpeed Holdings AI-native operating model"
        />
      </div>
    </div>
  </section>
);

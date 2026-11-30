import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { aboutMetrics } from '../../../data/publicMetrics';

/**
 * The company in one spread: statement, evidence numbers, mission and vision,
 * with a single architectural plate. Depth lives on /about; the homepage keeps
 * the narrative at poster scale.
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
            Governed AI-Native Operations
          </h2>

          <p className="hp-body-lg">
            LightSpeed Holdings Limited™ is an African-headquartered AI venture studio and strategic
            partner. We combine AI-native company building, workflow automation, and governance
            controls in one operating model. From Lilongwe, Malawi, we design, launch, and scale
            enterprises where configurable AI agent teams execute work and human leaders retain
            final decision authority.
          </p>

          <div className="hp-metrics">
            {aboutMetrics.map((metric) => (
              <div key={metric.id} className="hp-metric">
                <div className="hp-metric-value">{metric.value}</div>
                <div className="hp-metric-label">{metric.label}</div>
              </div>
            ))}
          </div>

          <div className="hp-mission">
            <div className="hp-mission-item">
              <span className="hp-label hp-red">Our Mission</span>
              <p>
                Help organisations build, operate, and scale by turning human intent into governed
                AI execution systems with measurable, trustworthy results.
              </p>
            </div>
            <div className="hp-mission-item">
              <span className="hp-label hp-cyan">Our Vision</span>
              <p>
                Become a globally recognized leader in AI-native company building and set clear
                standards for designing, governing, and scaling businesses that use autonomous
                agents.
              </p>
            </div>
          </div>

          <div style={{ marginTop: '36px' }}>
            <Link to="/about" className="hp-link">
              About LightSpeed
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>

        <figure className="hp-who-media">
          <div className="hp-media">
            <img
              src="/assets/images/mission_vision_leapfrog_1793818114075.avif"
              alt="LightSpeed operating campus rendered as a connected agentic estate"
              loading="lazy"
            />
          </div>
          <figcaption className="hp-who-media-note">
            <span>Malawi / SADC / Africa</span>
            <span>Lilongwe</span>
          </figcaption>
        </figure>
      </div>
    </div>
  </section>
);

export default WhoWeAre;

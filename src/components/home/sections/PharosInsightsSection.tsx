import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import pharosBackground from '../../../assets/images/pharos_digital_lighthouse_at_dusk_hsec.png';
import { PharosArticleCard } from './PharosArticleCard';
import {
  PHAROS_BENEFITS,
  PHAROS_FEATURED_ARTICLE,
  PHAROS_LATEST_ARTICLES,
  PHAROS_TOPICS,
} from './pharosInsightsData';

interface PharosInsightsSectionProps {
  theme: 'light' | 'dark';
}

/**
 * Chapter 09 ΓÇö Pharos, the thought-leadership and intelligence platform.
 *
 * Editorial grammar (image-led introduction ΓåÆ featured spread ΓåÆ latest ledger
 * ΓåÆ reader value ΓåÆ topic index ΓåÆ closing proposition) built from the
 * homepage's existing tokens, type scale, 12-column wrap and motion utilities.
 * No new reveal engine: the homepage already mounts this section inside <Reveal>.
 */
export const PharosInsightsSection: React.FC<PharosInsightsSectionProps> = ({ theme }) => (
  <section
    id="pharos-insights"
    className="hp-insights hp-light"
    aria-labelledby="hp-pharos-title"
    data-theme={theme}
  >
    {/* Image-led introduction: the lighthouse stays on the right, text on the
        darkened left. The scrim fades into the paper surface of the body. */}
    <div className="hp-insights-hero">
      <div className="hp-insights-hero-media" aria-hidden="true">
        <img src={pharosBackground} alt="" loading="eager" decoding="async" />
      </div>
      <div className="hp-insights-hero-scrim" aria-hidden="true" />

      <div className="hp-wrap hp-insights-hero-inner">
        {/* A. Section introduction */}
        <header className="hp-insights-intro">
          <div className="hp-insights-kicker-row">
            <span className="hp-insights-mark" aria-hidden="true">
              <span className="hp-insights-mark-core" />
            </span>
            <span className="hp-kicker hp-cyan">PHAROS / INTELLIGENCE &amp; PERSPECTIVE</span>
          </div>

          <h2 id="hp-pharos-title" className="hp-h2 hp-insights-title">
            Understanding the forces shaping tomorrow.
          </h2>

          <div className="hp-insights-lead">
            <p>
              Pharos is LightSpeed Holdings&apos; thought-leadership and intelligence platform,
              exploring the ideas, technologies, policies, and transformations shaping the future of
              intelligent organizations.
            </p>
            <p>
              It brings together research, critical analysis, and informed perspectives to help
              leaders understand what is changing, why it matters, and what comes next.
            </p>
          </div>
        </header>
      </div>
    </div>

    <div className="hp-wrap hp-insights-body">
      {/* B. Featured editorial article */}
      <div className="hp-insights-heading">
        <span className="hp-label hp-insights-red">Featured Analysis</span>
        <span className="hp-insights-heading-rule" aria-hidden="true" />
        <span className="hp-index hp-insights-heading-index">01 / Editorial</span>
      </div>

      <PharosArticleCard article={PHAROS_FEATURED_ARTICLE} featured />

      {/* C. Latest insights */}
      <div className="hp-insights-heading hp-insights-heading--spaced">
        <span className="hp-label hp-insights-red">Latest Insights</span>
        <span className="hp-insights-heading-rule" aria-hidden="true" />
        <span className="hp-index hp-insights-heading-index">02 / Research</span>
      </div>
      <p className="hp-insights-note">
        The latest published essays from the Pharos research library.
      </p>

      <div className="hp-insights-grid">
        {PHAROS_LATEST_ARTICLES.map((article) => (
          <PharosArticleCard key={article.id} article={article} />
        ))}
      </div>

      {/* D. What visitors get from Pharos */}
      <div className="hp-insights-value">
        <div className="hp-insights-value-head">
          <span className="hp-label hp-insights-red">What you get from Pharos</span>
          <h3 className="hp-h3 hp-insights-value-title">Explore. Understand. Anticipate.</h3>
          <p>
            Pharos is not company news. It is a body of intellectual resources for leaders who need
            to understand technological change and navigate it with confidence.
          </p>
        </div>

        <div className="hp-insights-benefits">
          {PHAROS_BENEFITS.map((benefit, index) => (
            <article className="hp-insights-benefit" key={benefit.title}>
              <span className="hp-insights-benefit-num" aria-hidden="true">
                0{index + 1}
              </span>
              <h4 className="hp-insights-benefit-title">{benefit.title}</h4>
              <p className="hp-insights-benefit-body">{benefit.body}</p>
            </article>
          ))}
        </div>
      </div>

      {/* E. Topic navigation */}
      <nav className="hp-insights-topics" aria-label="Explore Pharos insights by topic">
        <span className="hp-label hp-insights-red">Explore by topic</span>
        <ul className="hp-insights-topic-list">
          {PHAROS_TOPICS.map((topic) => (
            <li key={topic.label}>
              <Link to={topic.href}>{topic.label}</Link>
            </li>
          ))}
        </ul>
      </nav>

      {/* F. Closing call to action */}
      <div className="hp-insights-cta">
        <h3 className="hp-h2 hp-insights-cta-title">
          The future belongs to those who understand it.
        </h3>
        <p className="hp-insights-cta-body">
          Explore the ideas, research, and perspectives shaping the next generation of intelligent
          organizations.
        </p>
        <div className="hp-cta-row hp-insights-cta-row">
          <Link to="/insights" className="hp-btn hp-btn-primary">
            <span>Explore All Insights</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
          <Link to="/about" className="hp-btn hp-btn-ghost">
            <span>Discover LightSpeed</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  </section>
);

export default PharosInsightsSection;

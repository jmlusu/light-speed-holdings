import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';

import heroLighthouse from '../assets/images/pharos_digital_lighthouse_at_dusk_hsec.png';
import frameworkPillars from '../assets/images/haomtgv_pillars_pure_1793817037872.jpg';
import closingHorizon from '../assets/images/pharos_closing_cta_1793817798908.jpg';

import { PharosImage } from '../components/pharos/PharosImage';
import {
  PHAROS_FEATURED_ARTICLE,
  PHAROS_LATEST_ARTICLES,
} from '../components/home/sections/pharosInsightsData';
import {
  HAOMTGV_DIMENSIONS,
  PHAROS_ALL_TOPICS,
  PHAROS_FRAMEWORK_PIPELINE,
  PHAROS_FRAMEWORKS,
  PHAROS_LIBRARY,
  PHAROS_PERSPECTIVE_PILLARS,
  PHAROS_PUBLICATIONS,
} from '../data/pharos/pharosContent';
import './pharos.css';

interface PharosPageProps {
  theme: 'light' | 'dark';
  onRequestBriefing?: (summary?: string) => void;
}

/** The four published analyses, with the lead essay first. */
const ARTICLE_INDEX = [PHAROS_FEATURED_ARTICLE, ...PHAROS_LATEST_ARTICLES];

const HERO_INDEX = [
  { index: '01', label: 'Featured research', href: '#featured-research' },
  { index: '02', label: 'Knowledge library', href: '#library' },
  { index: '03', label: 'Original frameworks', href: '#frameworks' },
  { index: '04', label: 'Latest articles', href: '#latest' },
] as const;

/**
 * Pharos — the research and thought-leadership practice of LightSpeed Holdings.
 *
 * Pharos is LightSpeed's in-house thought-leadership team. We turn engineering
 * into public intellectual work: publishing evidence-led research that connects
 * to how we build AI-native companies — and how we think about the future of AI
 * governance, economics, and deployment in African contexts.
 *
 * Article destinations live in the existing /insights library; nothing here
 * invents a publication, download or route. Proposed material is labelled
 * "Forthcoming" and image slots reserve their ratio until artwork exists.
 */
export const PharosPage: React.FC<PharosPageProps> = ({ theme, onRequestBriefing }) => {
  const isLight = theme === 'light';

  return (
    <div className="pharos-page" data-theme={theme}>
      {/* ── 01 · Hero ─────────────────────────────────────────────────── */}
      <section className="ph-hero" aria-labelledby="pharos-title">
        <div className="ph-hero-media" aria-hidden="true">
          <img src={heroLighthouse} alt="" loading="eager" decoding="async" />
        </div>

        <div className="ph-wrap ph-hero-inner">
          <div className="ph-hero-copy">
            <p className="ph-kicker ph-kicker--on-dark">
              <span className="ph-kicker-rule" aria-hidden="true" />
              Pharos · Research &amp; thought leadership
            </p>

            <h1 id="pharos-title" className="ph-hero-title">
              Intelligence.<br />
              Perspective.<br />
              <span className="ph-hero-title-accent">Foresight.</span>
            </h1>

            <p className="ph-hero-lead">
              Pharos is the research and thought-leadership practice of LightSpeed
              Holdings — examining how governed agentic AI is reshaping organizations,
              economies and institutions, and what leaders should do about it.
            </p>

            <div className="ph-actions">
              <a className="ph-btn ph-btn--red" href="#featured-research">
                <span>Read the featured research</span>
                <ArrowRight aria-hidden="true" />
              </a>
              <a className="ph-btn ph-btn--ghost" href="#library">
                <span>Explore the library</span>
                <ArrowRight aria-hidden="true" />
              </a>
            </div>
          </div>

          <nav className="ph-hero-index" aria-label="On this page">
            <p className="ph-hero-index-label">In this edition</p>
            <ol>
              {HERO_INDEX.map((item) => (
                <li key={item.index}>
                  <a href={item.href}>
                    <span className="ph-index">{item.index}</span>
                    <span>{item.label}</span>
                    <ArrowRight aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ol>
            <p className="ph-hero-stamp">Lilongwe, Malawi · For leaders across Africa and beyond</p>
          </nav>
        </div>
      </section>

      {/* ── 02 · Pharos introduction and mandate ───────────────────────────── */}
      <section className="ph-band ph-band--alt" aria-labelledby="pharos-mandate-title">
        <div className="ph-wrap">
          <header className="ph-head ph-head--split">
            <div>
              <p className="ph-kicker">Research for the Age of Intelligent Organizations</p>
              <h2 id="pharos-mandate-title" className="ph-title">
                Research for the Age of Intelligent Organizations
              </h2>
            </div>
            <p className="ph-head-lead">
              Pharos examines the strategic, operational, economic and governance
              implications of agentic AI for organizations, economies and institutions.
            </p>
          </header>

          <div className="ph-principles">
            <div className="ph-principle">
              <span className="ph-principle-number">1</span>
              <h3>Explore</h3>
              <p>
                Examine emerging technologies, operating models and economic shifts,
                separating signal from noise.
              </p>
            </div>
            <div className="ph-principle">
              <span className="ph-principle-number">2</span>
              <h3>Interpret</h3>
              <p>
                Translate evidence and research into meaningful strategic perspectives
                on what is happening and why it matters.
              </p>
            </div>
            <div className="ph-principle">
              <span className="ph-principle-number">3</span>
              <h3>Anticipate</h3>
              <p>
                Identify opportunities, challenges and what comes next — then turn
                that understanding into decisions.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── 03 · Featured research ────────────────────────────────────── */}
      <section id="featured-research" className="ph-band ph-band--theme ph-featured" aria-labelledby="pharos-featured-title">
        <div className="ph-wrap">
          <header className="ph-head ph-head--split">
            <div>
              <p className="ph-kicker">Featured research</p>
              <h2 id="pharos-featured-title" className="ph-title">
                The lead analysis
              </h2>
            </div>
            <p className="ph-head-lead">
              A closer look at the shift from AI-assisted work to agentic operating
              models — and what it asks of the people accountable for them.
            </p>
          </header>

          <article className="ph-featured-grid">
            <div className="ph-featured-media">
              <img
                src={PHAROS_FEATURED_ARTICLE.image.src}
                alt={PHAROS_FEATURED_ARTICLE.image.alt}
                loading="lazy"
                decoding="async"
              />
              <span className="ph-tag">Lead essay</span>
            </div>

            <div className="ph-featured-body">
              <p className="ph-meta">
                <span>{PHAROS_FEATURED_ARTICLE.category}</span>
                <span aria-hidden="true">/</span>
                <span>{PHAROS_FEATURED_ARTICLE.date}</span>
                <span aria-hidden="true">/</span>
                <span>{PHAROS_FEATURED_ARTICLE.readTime}</span>
              </p>

              <h3 className="ph-featured-title">{PHAROS_FEATURED_ARTICLE.title}</h3>
              <p className="ph-featured-excerpt">{PHAROS_FEATURED_ARTICLE.excerpt}</p>

              <Link className="ph-link" to={PHAROS_FEATURED_ARTICLE.href}>
                <span>Read the analysis</span>
                <ArrowRight aria-hidden="true" />
              </Link>
            </div>
          </article>
        </div>
      </section>

      {/* ── 03 · Knowledge library ────────────────────────────────────── */}
      <section id="library" className="ph-band ph-band--alt" aria-labelledby="pharos-library-title">
        <div className="ph-wrap">
          <header className="ph-head ph-head--split">
            <div>
              <p className="ph-kicker">Knowledge library</p>
              <h2 id="pharos-library-title" className="ph-title">
                Four ways into the work
              </h2>
            </div>
            <p className="ph-head-lead">
              Pharos publishes across four distinct formats, each built for a different
              kind of decision — from a first read to a board-level briefing.
            </p>
          </header>

          <div className="ph-library-grid">
            {PHAROS_LIBRARY.map((category) => (
              <article className="ph-library-card" key={category.id}>
                <div className="ph-library-top">
                  <span className="ph-index">{category.index}</span>
                  <span className="ph-library-formats">{category.formats.join(' · ')}</span>
                </div>
                <h3 className="ph-library-title">{category.title}</h3>
                <p className="ph-library-body">{category.description}</p>
                <Link className="ph-link ph-link--small" to={category.href}>
                  <span>{category.cta}</span>
                  <ArrowRight aria-hidden="true" />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── 04 · Research-to-practice connection ───────────────────────────── */}
      <section id="research-to-practice" className="ph-band ph-band--alt" aria-labelledby="pharos-research-practice-title">
        <div className="ph-wrap">
          <header className="ph-head ph-head--split">
            <div>
              <p className="ph-kicker">Research Informs Practice</p>
              <h2 id="pharos-research-practice-title" className="ph-title">
                How Pharos Research Informs LightSpeed's Delivery
              </h2>
            </div>
            <p className="ph-head-lead">
              Pharos' evidence-led publications, field observations, and framework
              development directly shape LightSpeed's capabilities, engagement
              pathways, and governance approach. Conversely, delivery experience
              and client challenges guide the Pharos research agenda, ensuring
              that published work addresses real-world problems — not abstract
              scenarios.
            </p>
          </header>

          <div className="ph-practice-connections">
            <div className="ph-connection">
              <h3>Strategy & Architecture</h3>
              <p>
                Research on African AI economics, model sovereignty, and resource-constrained
                deployment informs our Data Architecture and Infrastructure capability,
                ensuring solutions are built for local realities from day one.
              </p>
            </div>
            <div className="ph-connection">
              <h3>Governance & Assurance</h3>
              <p>
                Policy research on SADC frameworks and the five-tier approval matrix
                directly shapes our AI Governance and Assurance delivery, providing
                clients with a proven, transparent governance model.
              </p>
            </div>
            <div className="ph-connection">
              <h3>Venture Building</h3>
              <p>
                Field observations from agentic workflow deployments feed into Pharos'
                venture creation methodology, ensuring that company-building practice
                is grounded in operational reality rather than theoretical speculation.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── 04 · HAOMTGV framework ────────────────────────────────────── */}
      <section id="haomtgv-framework" className="ph-band ph-band--navy ph-haomtgv" aria-labelledby="pharos-haomtgv-title">
        <div className="ph-wrap">
          <div className="ph-haomtgv-grid">
            <div className="ph-haomtgv-copy">
              <p className="ph-kicker ph-kicker--on-dark">Original framework</p>
              <h2 id="pharos-haomtgv-title" className="ph-title">
                The architecture beneath the argument
              </h2>
              <p className="ph-haomtgv-lead">
                HAOMTGV is LightSpeed&rsquo;s documented operating architecture for
                intelligent organizations — seven dimensions that connect human
                authority to measured value.
              </p>
              <p className="ph-haomtgv-body">
                It is the structure we use to design and govern agentic operations,
                and the reference point for every framework Pharos publishes.
              </p>
              <div className="ph-haomtgv-foot">
                <Link className="ph-link ph-link--on-dark" to="/haomtgv">
                  <span>Explore HAOMTGV</span>
                  <ArrowRight aria-hidden="true" />
                </Link>
                <span className="ph-status ph-status--documented">Documented framework</span>
              </div>
            </div>

<img
              src={frameworkPillars}
              alt="Seven pillars representing the HAOMTGV operating dimensions"
              loading="lazy"
              decoding="async"
            />
          </div>

          <ol className="ph-dimensions">
            {HAOMTGV_DIMENSIONS.map((dimension) => (
              <li key={dimension.letter}>
                <span className="ph-dimension-letter" aria-hidden="true">
                  {dimension.letter}
                </span>
                <span className="ph-dimension-name">{dimension.name}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ── 05 · Original frameworks ─────────────────────────────────── */}
      <section id="frameworks" className="ph-band ph-band--theme" aria-labelledby="pharos-frameworks-title">
        <div className="ph-wrap">
          <header className="ph-head ph-head--split">
            <div>
              <p className="ph-kicker">Original frameworks</p>
              <h2 id="pharos-frameworks-title" className="ph-title">
                Frameworks built from practice
              </h2>
            </div>
            <p className="ph-head-lead">
              LightSpeed&rsquo;s frameworks translate operating experience into structures
              other organizations can apply. Published work is linked; forthcoming work
              is labelled.
            </p>
          </header>

          <ol className="ph-framework-list">
            {PHAROS_FRAMEWORKS.map((framework, position) => (
              <li className="ph-framework-row" key={framework.id}>
                <div className="ph-framework-main">
                  <span className="ph-index">{String(position + 1).padStart(2, '0')}</span>
                  <div>
                    <p className="ph-framework-category">{framework.category}</p>
                    <h3 className="ph-framework-name">{framework.name}</h3>
                    <p className="ph-framework-desc">{framework.description}</p>
                  </div>
                </div>

                <dl className="ph-framework-facts">
                  <div>
                    <dt>For</dt>
                    <dd>{framework.audience}</dd>
                  </div>
                  <div>
                    <dt>Used for</dt>
                    <dd>{framework.application}</dd>
                  </div>
                </dl>

                <div className="ph-framework-action">
                  {framework.status === 'available' && framework.href ? (
                    <Link className="ph-link ph-link--small" to={framework.href}>
                      <span>{framework.cta ?? 'Explore framework'}</span>
                      <ArrowRight aria-hidden="true" />
                    </Link>
                  ) : (
                    <span className="ph-status ph-status--forthcoming">Forthcoming</span>
                  )}
                </div>
              </li>
            ))}
          </ol>

          <p className="ph-pipeline">
            Also in development: {PHAROS_FRAMEWORK_PIPELINE.join(' · ')}.
          </p>
        </div>
      </section>

      {/* ── 06 · Research & whitepapers ──────────────────────────────── */}
      <section id="research" className="ph-band ph-band--alt" aria-labelledby="pharos-research-title">
        <div className="ph-wrap">
          <header className="ph-head ph-head--split">
            <div>
              <p className="ph-kicker">Research &amp; whitepapers</p>
              <h2 id="pharos-research-title" className="ph-title">
                Long-form work, in preparation
              </h2>
            </div>
            <p className="ph-head-lead">
              Three publications are currently in development. Covers shown here are
              placeholders; nothing is available to download until publication.
            </p>
          </header>

          <div className="ph-publications">
            {PHAROS_PUBLICATIONS.map((publication) => (
              <article className="ph-publication" key={publication.id}>
                <div className="ph-publication-cover">
                  <PharosImage
                    slot={publication.slot}
                    ratio={publication.ratio}
                    subject={publication.subject}
                    tone={isLight ? 'light' : 'dark'}
                    label="Forthcoming cover"
                  />
                  <span className="ph-status ph-status--forthcoming ph-status--cover">
                    {publication.status}
                  </span>
                </div>

                <p className="ph-meta">
                  <span>{publication.category}</span>
                  <span aria-hidden="true">/</span>
                  <span>{publication.format}</span>
                </p>
                <h3 className="ph-publication-title">{publication.title}</h3>
                <p className="ph-publication-summary">{publication.summary}</p>
                <p className="ph-publication-note">Not yet published</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── 07 · Latest articles ─────────────────────────────────────── */}
      <section id="latest" className="ph-band ph-band--theme" aria-labelledby="pharos-latest-title">
        <div className="ph-wrap">
          <header className="ph-head ph-head--split">
            <div>
              <p className="ph-kicker">Latest articles</p>
              <h2 id="pharos-latest-title" className="ph-title">
                Published analysis
              </h2>
            </div>
            <p className="ph-head-lead">
              Four recent pieces from the Pharos desk, each grounded in first-party
              operating experience and published in the research library.
            </p>
          </header>

          <ol className="ph-article-index">
            {ARTICLE_INDEX.map((article, position) => (
              <li key={article.id}>
                <Link className="ph-article-row" to={article.href}>
                  <span className="ph-index">{String(position + 1).padStart(2, '0')}</span>

                  <span className="ph-article-main">
                    <span className="ph-article-meta">
                      {article.category}
                      <span aria-hidden="true"> · </span>
                      {article.date}
                      <span aria-hidden="true"> · </span>
                      {article.readTime}
                      {position === 0 && (
                        <span className="ph-tag ph-tag--inline">Lead essay</span>
                      )}
                    </span>
                    <span className="ph-article-title">{article.title}</span>
                  </span>

                  <span className="ph-article-excerpt">{article.excerpt}</span>
                  <ArrowUpRight className="ph-article-arrow" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ol>

          <div className="ph-section-foot">
            <Link className="ph-link" to="/insights">
              <span>Browse the full research library</span>
              <ArrowRight aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* ── 08 · Topic explorer ──────────────────────────────────────── */}
      <section id="topics" className="ph-band ph-band--alt" aria-labelledby="pharos-topics-title">
        <div className="ph-wrap">
          <header className="ph-head ph-head--split">
            <div>
              <p className="ph-kicker">Topic explorer</p>
              <h2 id="pharos-topics-title" className="ph-title">
                Follow a theme
              </h2>
            </div>
            <p className="ph-head-lead">
              Ten subjects frame the current research agenda. Each link opens the
              library so you can read across the full body of work.
            </p>
          </header>

          <ul className="ph-topics">
            {PHAROS_ALL_TOPICS.map((topic, position) => (
              <li key={topic.label}>
                <Link to={topic.href} className="ph-topic">
                  <span className="ph-index">{String(position + 1).padStart(2, '0')}</span>
                  <span className="ph-topic-label">{topic.label}</span>
                  <ArrowUpRight className="ph-topic-arrow" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── 09 · The Pharos perspective ──────────────────────────────── */}
      <section id="perspective" className="ph-band ph-band--navy ph-perspective" aria-labelledby="pharos-perspective-title">
        <div className="ph-wrap">
          <header className="ph-head ph-head--split ph-head--on-dark">
            <div>
              <p className="ph-kicker ph-kicker--on-dark">Point of view</p>
              <h2 id="pharos-perspective-title" className="ph-title">
                The Pharos perspective
              </h2>
            </div>
            <p className="ph-head-lead">
              Three disciplines shape everything we publish — and every decision we
              hope to inform.
            </p>
          </header>

          <ol className="ph-perspective-grid">
            {PHAROS_PERSPECTIVE_PILLARS.map((pillar) => (
              <li key={pillar.index} className="ph-perspective-item">
                <span className="ph-perspective-index">{pillar.index}</span>
                <h3 className="ph-perspective-title">{pillar.title}</h3>
                <p className="ph-perspective-body">{pillar.body}</p>
              </li>
            ))}
          </ol>

          <p className="ph-perspective-statement">
            Explore widely. Interpret carefully. Anticipate deliberately.
          </p>
        </div>
      </section>

      {/* ── 10 · Closing invitation ──────────────────────────────────── */}
      <section id="briefing" className="ph-closing" aria-labelledby="pharos-closing-title">
        <div className="ph-closing-media" aria-hidden="true">
<img
              src={closingHorizon}
              alt=""
              loading="lazy"
              decoding="async"
            />
        </div>

        <div className="ph-wrap ph-closing-inner">
          <p className="ph-kicker ph-kicker--on-dark">Continue the conversation</p>
          <h2 id="pharos-closing-title" className="ph-closing-title">
            Read with intent.<br />
            Decide with evidence.
          </h2>
          <p className="ph-closing-lead">
            Pharos works with leaders, institutions and investors who need more than
            commentary: original research, practical frameworks and a perspective they
            can act on.
          </p>
          <div className="ph-actions">
            <button
              type="button"
              className="ph-btn ph-btn--red"
              onClick={() => onRequestBriefing?.('Pharos research briefing')}
            >
              <span>Request a briefing</span>
              <ArrowRight aria-hidden="true" />
            </button>
            <Link className="ph-btn ph-btn--ghost" to="/insights">
              <span>Read the research</span>
              <ArrowRight aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default PharosPage;

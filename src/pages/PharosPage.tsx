import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';

import heroLighthouse from '../assets/images/pharos_digital_lighthouse_at_dusk_hsec.png';
import frameworkPillars from '../assets/images/haomtgv_pillars_pure_1793817037872.jpg';
import closingHorizon from '../assets/images/pharos_closing_cta_1793817798908.jpg';
import pharosResearchIntelligentOrganisations from '../assets/images/pharos_research_intelligent_organisations.webp';
import pharosLeadAnalysisAgenticAi from '../assets/images/pharos_lead_analysis_agentic_ai.webp';
import pharosFourWays01 from '../assets/images/pharos_four_ways_01.webp';
import pharosFourWays02 from '../assets/images/pharos_four_ways_02.webp';
import pharosFourWays03 from '../assets/images/pharos_four_ways_03.webp';
import pharosFourWays04 from '../assets/images/pharos_four_ways_04.webp';
import pharosResearchToDelivery from '../assets/images/pharos_research_to_delivery.webp';
import pharosHaomtgvArchitecture from '../assets/images/pharos_haomtgv_architecture.webp';
import pharosFrameworksPractice from '../assets/images/pharos_frameworks_practice.webp';
import pharosLongformResearch01 from '../assets/images/pharos_longform_research_01.webp';
import pharosLongformResearch02 from '../assets/images/pharos_longform_research_02.webp';
import pharosLongformResearch03 from '../assets/images/pharos_longform_research_03.webp';
import pharosPublication01 from '../assets/images/pharos_publication_01.webp';
import pharosPublication02 from '../assets/images/pharos_publication_02.webp';
import pharosPublication03 from '../assets/images/pharos_publication_03.webp';
import pharosPublication04 from '../assets/images/pharos_publication_04.webp';
import pharosClosingPerspective from '../assets/images/pharos_closing_perspective.webp';

import { PharosImage } from '../components/pharos/PharosImage';
import { PharosReaderModal } from '../components/PharosReaderModal';
import { RelatedLinks } from '../components/site/RelatedLinks';
import { CtaBand } from '../components/site/CtaBand';
import { PHAROS_FEATURED_ARTICLE } from '../components/home/sections/pharosInsightsData';
import { formatInsightDate, insightArticles } from '../data/insights';
import { insightCategories } from '../data/siteContent';
import { trackJourneyEvent } from '../hooks/useJourneyEvents';
import {
  HAOMTGV_DIMENSIONS,
  PHAROS_ALL_TOPICS,
  PHAROS_FEATURED_WHITEPAPERS,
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

const HERO_INDEX = [
  { index: '01', label: 'Featured research', href: '#featured-research' },
  { index: '02', label: 'Knowledge library', href: '#library' },
  { index: '03', label: 'Original frameworks', href: '#frameworks' },
  { index: '04', label: 'Latest articles', href: '#latest' },
] as const;

/**
 * Editorial artwork, kept in the same order as the content lists they serve.
 * Alt text describes each image's role; the surrounding headings carry the
 * subject matter.
 */
const FOUR_WAYS_ART = [
  {
    src: pharosFourWays01,
    alt: 'Editorial artwork for Pharos articles and perspectives',
  },
  {
    src: pharosFourWays02,
    alt: 'Editorial artwork for Pharos research and whitepapers',
  },
  {
    src: pharosFourWays03,
    alt: 'Editorial artwork for Pharos frameworks and methodologies',
  },
  {
    src: pharosFourWays04,
    alt: 'Editorial artwork for Pharos intelligence briefings',
  },
] as const;

const LONGFORM_ART = [
  pharosLongformResearch01,
  pharosLongformResearch02,
  pharosLongformResearch03,
] as const;

/**
 * Cover imagery for the published analysis index. Only the four most recent
 * publications receive artwork, and always the same ones, so filtering the
 * index never re-shuffles an image onto a different article.
 */
const PUBLICATION_ART = [
  pharosPublication01,
  pharosPublication02,
  pharosPublication03,
  pharosPublication04,
] as const;

/**
 * Pharos — the research and thought-leadership practice of LightSpeed Holdings.
 *
 * Pharos is LightSpeed's in-house thought-leadership team. We turn engineering
 * into public intellectual work: publishing evidence-led research that connects
 * to how we build AI-native companies — and how we think about the future of AI
 * governance, economics, and deployment in African contexts.
 *
 * The published article library and the featured whitepapers were merged in
 * from the retired /insights index: /insights now redirects here, while the
 * /insights/:slug article routes remain canonical. Proposed material is
 * labelled "Forthcoming" and image slots reserve their ratio until artwork
 * exists.
 */
export const PharosPage: React.FC<PharosPageProps> = ({ theme, onRequestBriefing }) => {
  const isLight = theme === 'light';
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeWhitepaper, setActiveWhitepaper] =
    useState<(typeof PHAROS_FEATURED_WHITEPAPERS)[number] | null>(null);

  useEffect(() => {
    trackJourneyEvent({
      eventType: 'insight_view',
      contentType: 'index',
      journeyStage: 'consideration',
    });
  }, []);

  const filteredArticles =
    selectedCategory === 'All'
      ? insightArticles
      : insightArticles.filter(
          (article) =>
            article.topic === selectedCategory || article.category === selectedCategory,
        );

  /*
   * The four supplied publication covers belong to the four most recent
   * analyses. They are only featured in the unfiltered index; filtering falls
   * back to the plain list so a cover is never shown against an unrelated
   * article. Featured entries are removed from the list below, never repeated.
   */
  const coverArticles =
    selectedCategory === 'All' ? filteredArticles.slice(0, PUBLICATION_ART.length) : [];
  const listedArticles = filteredArticles.slice(coverArticles.length);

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
          <div className="ph-mandate">
            <div className="ph-mandate-copy">
              <p className="ph-kicker">Research for the Age of Intelligent Organizations</p>
              <h2 id="pharos-mandate-title" className="ph-title">
                Research for the Age of Intelligent Organizations
              </h2>
              <p className="ph-head-lead">
                Pharos examines the strategic, operational, economic and governance
                implications of agentic AI for organizations, economies and institutions.
              </p>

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

            <PharosImage
              className="ph-mandate-media"
              slot="mandate-hero"
              ratio="16 / 9"
              subject="Research for the Age of Intelligent Organizations"
              tone={isLight ? 'light' : 'dark'}
              label="Research mandate illustration"
              src={pharosResearchIntelligentOrganisations}
              alt="Editorial artwork for Pharos research on intelligent organizations"
              objectPosition="center"
              caption="Pharos · Research & thought leadership · Lilongwe, Malawi"
            />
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
          <div className="ph-lead-feature">
            <PharosImage
              className="ph-lead-feature-media"
              slot="lead-analysis-agentic-ai"
              ratio="16 / 9"
              subject="Lead analysis of agentic AI and intelligent organizations"
              tone={isLight ? 'light' : 'dark'}
              label="Lead analysis feature image"
              src={pharosLeadAnalysisAgenticAi}
              alt="Editorial artwork for the Pharos lead analysis on agentic AI"
              objectPosition="center"
            />
            <div className="ph-lead-feature-scrim" aria-hidden="true" />
            <div className="ph-lead-feature-copy">
              <p className="ph-kicker ph-kicker--on-dark">Featured research</p>
              <h2 id="pharos-featured-title" className="ph-title">
                The lead analysis
              </h2>
              <p className="ph-head-lead">
                A closer look at the shift from AI-assisted work to agentic operating
                models — and what it asks of the people accountable for them.
              </p>
            </div>
          </div>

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

          <ol className="ph-ways">
            {PHAROS_LIBRARY.map((category, position) => (
              <li className="ph-way" key={category.id}>
                <PharosImage
                  className="ph-way-media"
                  slot={`four-ways-${position + 1}`}
                  ratio="5 / 4"
                  subject={`Editorial artwork for ${category.title}`}
                  tone={isLight ? 'light' : 'dark'}
                  label={`${category.title} artwork`}
                  src={FOUR_WAYS_ART[position].src}
                  alt={FOUR_WAYS_ART[position].alt}
                  objectPosition="center"
                />
                <div className="ph-way-copy">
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
                </div>
              </li>
            ))}
          </ol>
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

          <div className="ph-practice">
            <PharosImage
              className="ph-practice-media"
              slot="research-to-delivery"
              ratio="16 / 9"
              subject="Pharos research informing LightSpeed delivery"
              tone={isLight ? 'light' : 'dark'}
              label="Research-to-practice illustration"
              src={pharosResearchToDelivery}
              alt="Editorial artwork connecting Pharos research to LightSpeed delivery"
              objectPosition="center"
            />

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
              <PharosImage
                className="ph-haomtgv-architecture-support"
                slot="haomtgv-architecture"
                ratio="16 / 9"
                subject="HAOMTGV seven-dimensional architecture"
                tone={isLight ? 'light' : 'dark'}
                label="HAOMTGV framework architecture illustration"
                src={pharosHaomtgvArchitecture}
                alt="Supporting architectural artwork for the HAOMTGV operating framework"
                objectPosition="center"
              />
              <div className="ph-haomtgv-foot">
                <Link className="ph-link ph-link--on-dark" to="/haomtgv">
                  <span>Explore HAOMTGV</span>
                  <ArrowRight aria-hidden="true" />
                </Link>
                <span className="ph-status ph-status--documented">Documented framework</span>
              </div>
            </div>

            <div className="ph-haomtgv-art-col">
              <figure className="ph-haomtgv-art ph-haomtgv-art--diagram">
                <img
                  src={frameworkPillars}
                  alt="Seven pillars representing the HAOMTGV operating dimensions"
                  loading="lazy"
                  decoding="async"
                />
              </figure>
              <p className="ph-haomtgv-art-label">
                The seven HAOMTGV dimensions · Human authority through measured value
              </p>
            </div>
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
          <div className="ph-frameworks-intro">
            <PharosImage
              className="ph-frameworks-intro-media"
              slot="frameworks-practice"
              ratio="16 / 9"
              subject="Frameworks built from practice"
              tone={isLight ? 'light' : 'dark'}
              label="Frameworks practice introduction image"
              src={pharosFrameworksPractice}
              alt="Editorial artwork for Pharos frameworks built from practice"
              objectPosition="center"
            />
            <div className="ph-frameworks-intro-copy">
              <p className="ph-kicker">Original frameworks</p>
              <h2 id="pharos-frameworks-title" className="ph-title">
                Frameworks built from practice
              </h2>
              <p className="ph-head-lead">
                LightSpeed&rsquo;s frameworks translate operating experience into structures
                other organizations can apply. Published work is linked; forthcoming work
                is labelled.
              </p>
            </div>
          </div>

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
              Two whitepapers are published and readable in full on this page. Three
              further publications are in development; their cover artwork previews
              forthcoming research and nothing is available to download until publication.
            </p>
          </header>

          <h3 className="ph-subhead">Published whitepapers</h3>
          <div className="ph-whitepapers">
            {PHAROS_FEATURED_WHITEPAPERS.map((whitepaper) => (
              <article className="ph-whitepaper" key={whitepaper.id}>
                <div className="ph-whitepaper-cover">
                  <img
                    src={whitepaper.image}
                    alt={`${whitepaper.title} publication cover`}
                    loading="lazy"
                    decoding="async"
                  />
                  <span className="ph-tag">Published</span>
                </div>
                <div className="ph-whitepaper-body">
                  <p className="ph-meta">
                    <span>{whitepaper.category}</span>
                    <span aria-hidden="true">/</span>
                    <span>{whitepaper.date}</span>
                    <span aria-hidden="true">/</span>
                    <span>{whitepaper.readTime}</span>
                  </p>
                  <h4 className="ph-whitepaper-title">{whitepaper.title}</h4>
                  <p className="ph-whitepaper-subtitle">{whitepaper.subtitle}</p>
                  <p className="ph-whitepaper-abstract">{whitepaper.abstract}</p>
                  <button
                    type="button"
                    className="ph-btn ph-btn--red ph-whitepaper-cta"
                    onClick={() => setActiveWhitepaper(whitepaper)}
                  >
                    <span>Read whitepaper</span>
                    <ArrowRight aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>

          <h3 className="ph-subhead">In preparation</h3>
          <div className="ph-publications">
            {PHAROS_PUBLICATIONS.map((publication, position) => (
              <article className="ph-publication" key={publication.id}>
                <div className="ph-publication-cover">
                  <PharosImage
                    slot={publication.slot}
                    ratio={publication.ratio}
                    subject={publication.subject}
                    tone={isLight ? 'light' : 'dark'}
                    label="Forthcoming cover"
                    src={LONGFORM_ART[position]}
                    alt={`Cover artwork for the forthcoming Pharos publication: ${publication.title}`}
                    objectPosition="center"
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
              The full research library now lives here: {insightArticles.length} published
              pieces from the Pharos desk, each grounded in first-party operating
              experience. Filter by research pillar, then open the analysis.
            </p>
          </header>

          <div className="ph-filters" role="group" aria-label="Filter articles by research pillar">
            {['All', ...insightCategories].map((category) => {
              const isSelected = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={isSelected}
                  className={`ph-filter${isSelected ? ' ph-filter--active' : ''}`}
                  onClick={() => setSelectedCategory(category)}
                >
                  {category === 'All' ? 'All topics' : category}
                </button>
              );
            })}
          </div>

          {filteredArticles.length === 0 ? (
            <div className="ph-empty">
              <p>No articles are currently published under this category.</p>
              <button
                type="button"
                className="ph-btn ph-btn--red"
                onClick={() => setSelectedCategory('All')}
              >
                <span>Reset filter</span>
              </button>
            </div>
          ) : (
            <>
              {coverArticles.length > 0 && (
                <ol className="ph-cover-grid">
                  {coverArticles.map((article, position) => (
                    <li key={article.slug}>
                      <Link className="ph-cover-card" to={`/insights/${article.slug}`}>
                        <span className="ph-cover-media">
                          <img
                            src={PUBLICATION_ART[position]}
                            alt=""
                            loading="lazy"
                            decoding="async"
                          />
                        </span>
                        <span className="ph-article-meta">
                          {article.category}
                          <span aria-hidden="true"> · </span>
                          {formatInsightDate(article.publishedAt)}
                          <span aria-hidden="true"> · </span>
                          {article.readMins} MIN
                          {position === 0 && (
                            <span className="ph-tag ph-tag--inline">Lead essay</span>
                          )}
                        </span>
                        <span className="ph-cover-title">{article.title}</span>
                        <span className="ph-cover-dek">{article.dek}</span>
                        <ArrowUpRight className="ph-cover-arrow" aria-hidden="true" />
                      </Link>
                    </li>
                  ))}
                </ol>
              )}

              {listedArticles.length > 0 && (
                <ol className="ph-article-index">
                  {listedArticles.map((article, position) => (
                    <li key={article.slug}>
                      <Link className="ph-article-row" to={`/insights/${article.slug}`}>
                        <span className="ph-index">
                          {String(position + coverArticles.length + 1).padStart(2, '0')}
                        </span>

                        <span className="ph-article-main">
                          <span className="ph-article-meta">
                            {article.category}
                            <span aria-hidden="true"> · </span>
                            {formatInsightDate(article.publishedAt)}
                            <span aria-hidden="true"> · </span>
                            {article.readMins} MIN
                          </span>
                          <span className="ph-article-title">{article.title}</span>
                        </span>

                        <span className="ph-article-excerpt">{article.dek}</span>
                        <ArrowUpRight className="ph-article-arrow" aria-hidden="true" />
                      </Link>
                    </li>
                  ))}
                </ol>
              )}
            </>
          )}

          <div className="ph-section-foot">
            <p className="ph-count">
              Showing {filteredArticles.length} of {insightArticles.length} publications
            </p>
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
          <div className="ph-perspective-feature">
            <PharosImage
              className="ph-perspective-media"
              slot="pharos-closing-perspective"
              ratio="16 / 9"
              subject="Pharos closing perspective"
              tone={isLight ? 'light' : 'dark'}
              label="Closing perspective illustration"
              src={pharosClosingPerspective}
              alt="Editorial artwork for the Pharos perspective on intelligence, perspective and foresight"
              objectPosition="center"
            />
            <div className="ph-perspective-scrim" aria-hidden="true" />
            <div className="ph-perspective-copy">
              <p className="ph-kicker ph-kicker--on-dark">Point of view</p>
              <h2 id="pharos-perspective-title" className="ph-title">
                The Pharos perspective
              </h2>
              <p className="ph-head-lead">
                Three disciplines shape everything we publish — and every decision we
                hope to inform.
              </p>
              <a className="ph-btn ph-btn--ghost ph-perspective-cta" href="#latest">
                <span>Read the research</span>
                <ArrowRight aria-hidden="true" />
              </a>
            </div>
          </div>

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
            <a className="ph-btn ph-btn--ghost" href="#latest">
              <span>Read the research</span>
              <ArrowRight aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      {/* ── 11 · Related sections ───────────────────────────────────── */}
      <RelatedLinks
        theme={theme}
        links={[
          { to: '/what-we-do', label: 'What We Do' },
          { to: '/haomtgv', label: 'HAOMTGV Architecture' },
          { to: '/solutions', label: 'Solutions' },
          { to: '/sectors', label: 'Sectors' },
        ]}
      />

      {/* ── 12 · Closing CTA band ───────────────────────────────────── */}
      <CtaBand theme={theme} onRequestBriefing={onRequestBriefing} />

      {/* ── Reader modal ────────────────────────────────────────────── */}
      <PharosReaderModal
        publication={activeWhitepaper}
        isOpen={!!activeWhitepaper}
        onClose={() => setActiveWhitepaper(null)}
        theme={theme}
      />
    </div>
  );
};

export default PharosPage;

import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';

import heroLighthouse from '../assets/images/pharos_digital_lighthouse_at_dusk_hsec.png';
import frameworkPillars from '../assets/images/haomtgv_pillars_pure_1793817037872.jpg';
import closingHorizon from '../assets/images/pharos_closing_cta_1793817798908.jpg';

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
          (article) => article.topic === selectedCategory || article.category === selectedCategory,
        );

  return (
    <div className="pharos-page" data-theme={theme}>
      {/* ── 01 · Hero ─────────────────────────────────────────────────── */}
      <section className="ph-hero" aria-labelledby="pharos-title">
        <div className="ph-hero-background" style={{ backgroundImage: `url(${heroLighthouse})`, backgroundSize: 'cover', backgroundPosition: 'center', minHeight: '400px' }} />
        <div className="ph-hero-overlay" aria-hidden />
        <h1 id="pharos-title" className="ph-hero-title" style={{ position: 'relative', color: '#ffffff', fontFamily: 'Arial, Helvetica, sans-serif', lineHeight: 1.2, padding: '1rem 1rem 2rem', pointerEvents: 'none' }}>
          PHAROS<br />
          INTELLIGENCE.<br />
          PERSPECTIVE.<br />
          <span className="ph-hero-title-accent" style={{ color: '#00bfff' }}>FORESIGHT.</span>
        </h1>
        <p className="ph-hero-lead" style={{ position: 'relative', color: 'rgba(255,255,255,0.82)', fontFamily: 'Arial, Helvetica, sans-serif', margin: '1.5rem 1rem 2rem', pointerEvents: 'none' }}>
          Pharos is the research and thought-leadership practice of LightSpeed Holdings — examining how governed agentic AI is reshaping organizations, economies and institutions, and what leaders should do about it.
        </p>
        <div className="ph-actions" style={{ position: 'relative', display: 'flex', gap: '1rem', padding: '0 1rem', pointerEvents: 'auto' }}>
          <a className="ph-btn ph-btn--red" href="#featured-research" style={{ fontFamily: 'Arial, Helvetica, sans-serif' }}>
            <span>Read the featured research</span><ArrowRight aria-hidden />
          </a>
          <a className="ph-btn ph-btn--ghost" href="#library" style={{ fontFamily: 'Arial, Helvetica, sans-serif' }}>
            <span>Explore the library</span><ArrowRight aria-hidden />
          </a>
        </div>
        <nav className="ph-hero-index" aria-label="On this page" style={{ position: 'absolute', bottom: '2rem', left: '1rem', right: '1rem', fontFamily: 'Arial, Helvetica, sans-serif', pointerEvents: 'auto' }}>
          <p className="ph-hero-index-label" style={{ fontFamily: 'Arial, Helvetica, sans-serif' }}>In this edition</p>
          <ol style={{ listStyle: 'none', padding: 0, margin: 0 }}>
            {HERO_INDEX.map((item) => (
              <li key={item.index} style={{ display: 'inline', marginRight: '1rem' }}>
                <a href={item.href} style={{ color: 'rgba(255,255,255,0.8)', textDecoration: 'none', fontFamily: 'Arial, Helvetica, sans-serif' }}>
                  <span className="ph-index" style={{ color: '#00bfff' }}>{item.index}</span><span>{item.label}</span><ArrowRight aria-hidden style={{ color: '#00bfff' }} />
                </a>
              </li>
            ))}
          </ol>
          <p className="ph-hero-stamp" style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.6)', marginTop: '1rem', fontFamily: 'Arial, Helvetica, sans-serif' }}>
            Lilongwe, Malawi · For leaders across Africa and beyond
          </p>
        </nav>
      </section>

      {/* ── 02 · Pharos introduction and mandate ───────────────────────────── */}
      <section className="ph-band ph-band--alt" aria-labelledby="pharos-mandate-title">
        <div className="ph-wrap">
          <header className="ph-head ph-head--split">
            <div>
              <p className="ph-kicker">Research for the Age of Intelligent Organizations</p>
              <h2 id="pharos-mandate-title" className="ph-title">Research for the Age of Intelligent Organizations</h2>
            </div>
            <p className="ph-head-lead">Pharos examines the strategic, operational, economic and governance implications of agentic AI for organizations, economies and institutions.</p>
          </header>

          <div className="ph-principles" style={{ display: 'flex', gap: '2rem', marginTop: '2rem' }}>
            <div className="ph-principle" style={{ flex: 1, textAlign: 'center' }}>
              <span className="ph-principle-number" style={{ fontSize: '4rem', fontWeight: 700, color: '#070a40', lineHeight: 1, display: 'block' }}>1</span>
              <h3 style={{ fontFamily: 'Arial, Helvetica, sans-serif', color: '#070a40', margin: '0.5rem 0' }}>Explore</h3>
              <p style={{ fontFamily: 'Arial, Helvetica, sans-serif', color: '#6b7280', lineHeight: 1.6, margin: '0' }}>Examine emerging technologies, operating models and economic shifts, separating signal from noise.</p>
            </div>
            <div className="ph-principle" style={{ flex: 1, textAlign: 'center' }}>
              <span className="ph-principle-number" style={{ fontSize: '4rem', fontWeight: 700, color: '#070a40', lineHeight: 1, display: 'block' }}>2</span>
              <h3 style={{ fontFamily: 'Arial, Helvetica, sans-serif', color: '#070a40', margin: '0.5rem 0' }}>Interpret</h3>
              <p style={{ fontFamily: 'Arial, Helvetica, sans-serif', color: '#6b7280', lineHeight: 1.6, margin: '0' }}>Translate evidence and research into meaningful strategic perspectives on what is happening and why it matters.</p>
            </div>
            <div className="ph-principle" style={{ flex: 1, textAlign: 'center' }}>
              <span className="ph-principle-number" style={{ fontSize: '4rem', fontWeight: 700, color: '#070a40', lineHeight: 1, display: 'block' }}>3</span>
              <h3 style={{ fontFamily: 'Arial, Helvetica, sans-serif', color: '#070a40', margin: '0.5rem 0' }}>Anticipate</h3>
              <p style={{ fontFamily: 'Arial, Helvetica, sans-serif', color: '#6b7280', lineHeight: 1.6, margin: '0' }}>Identify opportunities, challenges and what comes next — then turn that understanding into decisions.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── 03 · Featured research ────────────────────────────────────── */}
      <section id="featured-research" className="ph-band ph-band--theme ph-featured" aria-labelledby="pharos-featured-title">
        <div className="ph-wrap" style={{ position: 'relative', height: '400px' }}>
          <header className="ph-head ph-head--split" style={{ position: 'relative', width: '100%', paddingBottom: '1.5rem' }}>
            <div>
              <p className="ph-kicker">Featured research</p>
              <h2 id="pharos-featured-title" className="ph-title" style={{ fontFamily: 'Arial, Helvetica, sans-serif' }}>The lead analysis</h2>
            </div>
            <p className="ph-head-lead" style={{ fontFamily: 'Arial, Helvetica, sans-serif' }}>A closer look at the shift from AI-assisted work to agentic operating models — and what it asks of the people accountable for them.</p>
          </header>

          <article className="ph-featured-grid" style={{ position: 'relative', height: '100%', width: '100%', borderRadius: 0, overflow: 'hidden' }}>
            <div className="ph-featured-media" style={{ position: 'relative', width: '100%', height: '100%', borderRadius: 0, overflow: 'hidden' }}>
              <img src={PHAROS_FEATURED_ARTICLE.image.src} alt={PHAROS_FEATURED_ARTICLE.image.alt} loading="lazy" decoding="async" style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center' }} />
              <div style={{ position: 'absolute', inset: 0, background: 'rgba(7,10,64,0.6)', pointerEvents: 'none' }} aria-hidden />
              <span className="ph-tag" style={{ position: 'absolute', top: '1rem', left: '1rem', color: '#ffffff', fontFamily: 'Arial, Helvetica, sans-serif', background: 'rgba(0,0,0,0.4)', padding: '0.2rem 0.5rem', borderRadius: '3px' }}>Lead essay</span>
            </div>

            <div className="ph-featured-body" style={{ position: 'absolute', bottom: '0', left: '0', right: '0', padding: '1.5rem', color: 'rgba(255,255,255,0.9)', fontFamily: 'Arial, Helvetica, sans-serif' }}>
              <p className="ph-meta" style={{ fontSize: '0.85rem', marginBottom: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <span>{PHAROS_FEATURED_ARTICLE.category}</span><span aria-hidden style={{ opacity: 0.5 }} />{/}<span>{PHAROS_FEATURED_ARTICLE.date}</span><span aria-hidden style={{ opacity: 0.5 }} />{/}<span>{PHAROS_FEATURED_ARTICLE.readTime}</span>
              </p>

              <h3 className="ph-featured-title" style={{ fontSize: '1.5rem', fontWeight: 600, margin: '0.5rem 0', lineHeight: 1.3, pointerEvents: 'auto' }}>
                {PHAROS_FEATURED_ARTICLE.title}
              </h3>

              <p className="ph-featured-excerpt" style={{ fontSize: '0.95rem', lineHeight: 1.5, margin: '0.75rem 0', pointerEvents: 'auto', overflow: 'hidden', textOverflow: 'ellipsis', WebkitLineClamp: '3', WebkitBoxSizing: 'border-box' }}>
                {PHAROS_FEATURED_ARTICLE.excerpt}
              </p>

              <Link className="ph-link" to={PHAROS_FEATURED_ARTICLE.href} style={{ fontFamily: 'Arial, Helvetica, sans-serif' }}>
                <span>Read the analysis</span><ArrowRight aria-hidden style={{ color: '#00bfff', marginLeft: '0.5rem' }} />
              </Link>
            </div>
          </article>
        </div>
      </section>

      {/* ── 03 · Knowledge library ────────────────────────────────────── */}
      <section id="library" className="ph-band ph-band--alt" aria-labelledby="pharos-library-title">
        <div className="ph-wrap" style={{ gap: '1.5rem' }}>
          <header className="ph-head ph-head--split" style={{ marginBottom: '1.5rem' }}>
            <div>
              <p className="ph-kicker">Knowledge library</p>
              <h2 id="pharos-library-title" className="ph-title" style={{ fontFamily: 'Arial, Helvetica, sans-serif' }}>Four ways into the work</h2>
            </div>
            <p className="ph-head-lead" style={{ fontFamily: 'Arial, Helvetica, sans-serif' }}>Pharos publishes across four distinct formats, each built for a different kind of decision — from a first read to a board-level briefing.</p>
          </header>

          <div className="ph-library-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem' }}>
            {PHAROS_LIBRARY.map((category) => (
              <article className="ph-library-card" key={category.id} style={{ border: '1px solid rgba(0,0,0,0.1)', borderRadius: 0, padding: '1.5rem', transition: 'border-color 0.2s', fontFamily: 'Arial, Helvetica, sans-serif' }}>
                <div className="ph-library-top" style={{ marginBottom: '1rem' }}>
                  <span className="ph-index" style={{ fontSize: '2rem', fontWeight: 700, color: '#070a40', display: 'block', marginBottom: '0.5rem' }}>{category.index}</span>
                  <span className="ph-library-formats" style={{ fontSize: '0.85rem', color: '#6b7280', marginBottom: '0.5rem' }}>{category.formats.join(' · ')}</span>
                </div>
                <h3 className="ph-library-title" style={{ fontSize: '1.25rem', fontWeight: 600, margin: '0', color: '#070a40' }}>{category.title}</h3>
                <p className="ph-library-body" style={{ fontSize: '0.95rem', color: '#5f6673', margin: '0.75rem 0', lineHeight: 1.5, height: '3.2rem', overflow: 'hidden' }}>{category.description}</p>
                <Link className="ph-link ph-link--small" to={category.href} style={{ fontFamily: 'Arial, Helvetica, sans-serif', fontSize: '0.85rem', color: '#00bfff' }}>
                  <span>{category.cta}</span>
                  <ArrowRight aria-hidden style={{ color: '#00bfff', marginLeft: '0.25rem' }} />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── 04 · Research-to-practice connection ───────────────────────────── */}
      <section id="research-to-practice" className="ph-band ph-band--alt" aria-labelledby="pharos-research-practice-title">
        <div className="ph-wrap" style={{ gap: '2rem', padding: '1.5rem 0' }}>
          <header className="ph-head ph-head--split" style={{ marginBottom: '1.5rem' }}>
            <div>
              <p className="ph-kicker">Research Informs Practice</p>
              <h2 id="pharos-research-practice-title" className="ph-title" style={{ fontFamily: 'Arial, Helvetica, sans-serif' }}>How Pharos Research Informs LightSpeed's Delivery</h2>
            </div>
            <p className="ph-head-lead" style={{ fontFamily: 'Arial, Helvetica, sans-serif' }}>Pharos' evidence-led publications, field observations, and framework development directly shape LightSpeed's capabilities, engagement pathways, and governance approach. Conversely, delivery experience and client challenges guide the Pharos research agenda, ensuring that published work addresses real-world problems — not abstract scenarios.</p>
          </header>

          <div className="ph-practice-connections" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.5rem' }}>
            <div className="ph-connection" style={{ padding: '1rem', border: '1px solid rgba(0,0,0,0.1)', borderRadius: 0, fontFamily: 'Arial, Helvetica, sans-serif' }}>
              <h3 style={{ fontFamily: 'Arial, Helvetica, sans-serif', fontSize: '1.2rem', color: '#070a40', marginBottom: '0.75rem' }}>Strategy & Architecture</h3>
              <p style={{ fontFamily: 'Arial, Helvetica, sans-serif', color: '#5f6673', fontSize: '0.95rem', lineHeight: 1.5, margin: 0 }}>Research on African AI economics, model sovereignty, and resource-constrained deployment informs our Data Architecture and Infrastructure capability, ensuring solutions are built for local realities from day one.</p>
            </div>
            <div className="ph-connection" style={{ padding: '1rem', border: '1px solid rgba(0,0,0,0.1)', borderRadius: 0, fontFamily: 'Arial, Helvetica, sans-serif' }}>
              <h3 style={{ fontFamily: 'Arial, Helvetica, sans-serif', fontSize: '1.2rem', color: '#070a40', marginBottom: '0.75rem' }}>Governance & Assurance</h3>
              <p style={{ fontFamily: 'Arial, Helvetica, sans-serif', color: '#5f6673', fontSize: '0.95rem', lineHeight: 1.5, margin: 0 }}>Policy research on SADC frameworks and the five-tier approval matrix directly shapes our AI Governance and Assurance delivery, providing clients with a proven, transparent governance model.</p>
            </div>
            <div className="ph-connection" style={{ padding: '1rem', border: '1px solid rgba(0,0,0,0.1)', borderRadius: 0, fontFamily: 'Arial, Helvetica, sans-serif' }}>
              <h3 style={{ fontFamily: 'Arial, Helvetica, sans-serif', fontSize: '1.2rem', color: '#070a40', marginBottom: '0.75rem' }}>Venture Building</h3>
              <p style={{ fontFamily: 'Arial, Helvetica, sans-serif', color: '#5f6673', fontSize: '0.95rem', lineHeight: 1.5, margin: 0 }}>Field observations from agentic workflow deployments feed into Pharos' venture creation methodology, ensuring that company-building practice is grounded in operational reality rather than theoretical speculation.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── 04 · HAOMTGV framework ────────────────────────────────────── */}
      <section id="haomtgv-framework" className="ph-band ph-band--navy ph-haomtgv" aria-labelledby="pharos-haomtgv-title">
        <div className="ph-wrap" style={{ position: 'relative', height: '500px' }}>
          <div className="ph-haomtgv-copy" style={{ textAlign: 'center', color: '#ffffff', fontFamily: 'Arial, Helvetica, sans-serif', maxWidth: '600px', margin: '0 auto' }}>
            <p className="ph-kicker ph-kicker--on-dark" style={{ color: '#00bfff', fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '0.2em' }}>Original framework</p>
            <h2 id="pharos-haomtgv-title" className="ph-title" style={{ fontSize: '2.5rem', fontWeight: 700, margin: '1rem 0', lineHeight: 1.2, color: '#ffffff' }}>The architecture beneath the argument</h2>
            <p className="ph-haomtgv-lead" style={{ fontSize: '1.2rem', opacity: 0.9, margin: '0 0 1.5rem', lineHeight: 1.6, fontFamily: 'Arial, Helvetica, sans-serif' }}>HAOMTGV is LightSpeed's documented operating architecture for intelligent organizations — seven dimensions that connect human authority to measured value.</p>
            <p className="ph-haomtgv-body" style={{ fontSize: '1rem', opacity: 0.8, lineHeight: 1.6, margin: '0', fontFamily: 'Arial, Helvetica, sans-serif' }}>It is the structure we use to design and govern agentic operations, and the reference point for every framework Pharos publishes.</p>
            <div className="ph-haomtgv-foot" style={{ marginTop: '1.5rem', fontFamily: 'Arial, Helvetica, sans-serif' }}>
              <a className="ph-link ph-link--on-dark" href="/haomtgv" style={{ color: '#00bfff', fontFamily: 'Arial, Helvetica, sans-serif' }}>
                <span>Explore HAOMTGV</span>
                <ArrowRight aria-hidden style={{ color: '#00bfff' }} />
              </a>
              <span className="ph-status ph-status--documented" style={{ fontSize: '0.85rem', marginLeft: '1rem', color: '#070a40' }}>Documented framework</span>
            </div>
          </div>

          <img src={frameworkPillars} alt="Seven pillars representing the HAOMTGV operating dimensions" loading="lazy" decoding="async" style={{ position: 'absolute', top: '0', left: '0', width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center' }} />

          <ol className="ph-dimensions" style={{ position: 'absolute', bottom: '0', width: '100%', padding: '1rem 0', fontFamily: 'Arial, Helvetica, sans-serif' }}>
            {HAOMTGV_DIMENSIONS.map((dimension) => (
              <li key={dimension.letter} style={{ display: 'flex', justifyContent: 'space-between', margin: '0.25rem 0', fontSize: '1.1rem', color: '#ffffff' }}>
                <span className="ph-dimension-letter" style={{ fontWeight: 700, color: '#00bfff', minWidth: '1.5rem', aria-hidden }} aria-hidden>{dimension.letter}</span>
                <span className="ph-dimension-name">{dimension.name}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ── 05 · Original frameworks ─────────────────────────────────── */}
      <section id="frameworks" className="ph-band ph-band--theme" aria-labelledby="pharos-frameworks-title">
        <div className="ph-wrap" style={{ fontFamily: 'Arial, Helvetica, sans-serif' }}>
          <header className="ph-head ph-head--split" style={{ marginBottom: '1.5rem' }}>
            <div>
              <p className="ph-kicker">Original frameworks</p>
              <h2 id="pharos-frameworks-title" className="ph-title" style={{ fontFamily: 'Arial, Helvetica, sans-serif' }}>Frameworks built from practice</h2>
            </div>
            <p className="ph-head-lead" style={{ fontFamily: 'Arial, Helvetica, sans-serif' }}>LightSpeed's frameworks translate operating experience into structures other organizations can apply. Published work is linked; forthcoming work is labelled.</p>
          </header>

          <ol className="ph-framework-list" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem' }}>
            {PHAROS_FRAMEWORKS.map((framework, position) => (
              <li className="ph-framework-row" key={framework.id} style={{ padding: '1rem', border: framework.status === 'available' ? '1px solid #070a40' : '1px solid rgba(0,0,0,0.1)', borderRadius: 0, transition: 'border-color 0.2s' }}>
                <div className="ph-framework-main" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <span className="ph-index" style={{ fontSize: '1.2rem', fontWeight: 600, color: '#070a40' }}>String(position + 1).padStart(2, '0')</span>
                  <div>
                    <p className="ph-framework-category" style={{ fontFamily: 'Arial, Helvetica, sans-serif', color: '#5f6673', fontSize: '0.85rem' }}>{framework.category}</p>
                    <h3 className="ph-framework-name" style={{ fontFamily: 'Arial, Helvetica, sans-serif', fontSize: '1.1rem', color: '#070a40', margin: '0' }}>{framework.name}</h3>
                    <p className="ph-framework-desc" style={{ fontFamily: 'Arial, Helvetica, sans-serif', color: '#5f6673', fontSize: '0.85rem', margin: '0.25rem 0' }}>{framework.description}</p>
                  </div>
                </div>

                <dl className="ph-framework-facts" style={{ fontFamily: 'Arial, Helvetica, sans-serif' }}>
                  <div>
                    <dt style={{ fontFamily: 'Arial, Helvetica, sans-serif', fontSize: '0.75rem', color: '#6b7280' }}>For</dt>
                    <dd style={{ fontFamily: 'Arial, Helvetica, sans-serif', color: '#070a40', margin: '0.25rem 0' }}>{framework.audience}</dd>
                  </div>
                  <div>
                    <dt style={{ fontFamily: 'Arial, Helvetica, sans-serif', fontSize: '0.75rem', color: '#6b7280' }}>Used for</dt>
                    <dd style={{ fontFamily: 'Arial, Helvetica, sans-serif', color: '#070a40', margin: '0.25rem 0' }}>{framework.application}</dd>
                  </div>
                </dl>

                <div className="ph-framework-action" style={{ marginTop: '0.5rem', fontFamily: 'Arial, Helvetica, sans-serif' }}>
                  {framework.status === 'available' && framework.href ? (
                    <a className="ph-link ph-link--small" href={framework.href} style={{ fontFamily: 'Arial, Helvetica, sans-serif', color: '#00bfff', fontSize: '0.85rem' }}>
                      <span>{framework.cta ?? 'Explore framework'}</span>
                      <ArrowRight aria-hidden style={{ marginLeft: '0.25rem', color: '#00bfff' }} />
                    </a>
                  ) : (
                    <span className="ph-status ph-status--forthcoming" style={{ fontFamily: 'Arial, Helvetica, sans-serif', fontSize: '0.85rem', color: '#6b7280' }}>Forthcoming</span>
                  )}
                </div>
              </li>
            ))}
          </ol>

          <p className="ph-pipeline" style={{ fontFamily: 'Arial, Helvetica, sans-serif', marginTop: '1rem', color: '#5f6673' }}>Also in development: {PHAROS_FRAMEWORK_PIPELINE.join(' · ')}.</p>
        </div>
      </section>

      {/* ── 06 · Research & whitepapers ──────────────────────────────── */}
      <section id="research" className="ph-band ph-band--alt" aria-labelledby="pharos-research-title">
        <div className="ph-wrap" style={{ fontFamily: 'Arial, Helvetica, sans-serif' }}>
          <header className="ph-head ph-head--split" style={{ marginBottom: '1.5rem' }}>
            <div>
              <p className="ph-kicker">Research &amp; whitepapers</p>
              <h2 id="pharos-research-title" className="ph-title" style={{ fontFamily: 'Arial, Helvetica, sans-serif' }}>Long-form work, in preparation</h2>
            </div>
            <p className="ph-head-lead" style={{ fontFamily: 'Arial, Helvetica, sans-serif' }}>Two whitepapers are published and readable in full on this page. Three further publications are in development; their covers are placeholders and nothing is available to download until publication.</p>
          </header>

          <h3 className="ph-subhead" style={{ fontFamily: 'Arial, Helvetica, sans-serif', marginBottom: '1rem' }}>Published whitepapers</h3>
          <div className="ph-whitepapers" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem' }}>
            {PHAROS_FEATURED_WHITEPAPERS.map((whitepaper) => (
              <article className="ph-whitepaper" key={whitepaper.id} style={{ borderRadius: 0, padding: '1.5rem', height: '360px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', fontFamily: 'Arial, Helvetica, sans-serif' }}>
                <div className="ph-whitepaper-cover" style={{ position: 'relative', width: '100%', height: '60%', borderRadius: 0, overflow: 'hidden', marginBottom: '1rem' }}>
                  <img src={whitepaper.image} alt={`${whitepaper.title} publication cover`} loading="lazy" decoding="async" style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center' }} />
                  <span className="ph-tag" style={{ position: 'absolute', top: '0.5rem', left: '0.5rem', color: '#ffffff', background: 'rgba(0,0,0,0.5)', padding: '0.2rem 0.5rem', borderRadius: '3px', fontFamily: 'Arial, Helvetica, sans-serif' }}>Published</span>
                </div>
                <div className="ph-whitepaper-body" style={{ padding: '0.75rem 0.5rem 0', color: '#ffffff', fontFamily: 'Arial, Helvetica, sans-serif' }}>
                  <p className="ph-meta" style={{ fontSize: '0.85rem', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                    <span>{whitepaper.category}</span><span aria-hidden style={{ opacity: 0.5 }} />{/}<span>{whitepaper.date}</span><span aria-hidden style={{ opacity: 0.5 }} />{/}<span>{whitepaper.readTime}</span>
                  </p>
                  <h4 className="ph-whitepaper-title" style={{ fontSize: '1.1rem', fontWeight: 600, margin: '0.2rem 0', lineHeight: 1.3, pointerEvents: 'auto' }}>
                    {whitepaper.title}
                  </h4>
                  <p className="ph-whitepaper-subtitle" style={{ fontSize: '0.85rem', opacity: 0.8, margin: '0.1rem 0', lineHeight: 1.4, pointerEvents: 'auto' }}>
                    {whitepaper.subtitle}
                  </p>
                  <p className="ph-whitepaper-abstract" style={{ fontSize: '0.85rem', opacity: 0.8, lineHeight: 1.4, margin: '0.2rem 0', height: '3.5rem', overflow: 'hidden', pointerEvents: 'auto' }}>
                    {whitepaper.abstract}
                  </p>
                  <button type="button" className="ph-btn ph-btn--red ph-whitepaper-cta" style={{ fontFamily: 'Arial, Helvetica, sans-serif' }} onClick={() => setActiveWhitepaper(whitepaper)}>
                    <span>Read whitepaper</span>
                    <ArrowRight aria-hidden style={{ marginLeft: '0.25rem', color: '#00bfff' }} />
                  </button>
                </div>
              </article>
            ))}
          </div>

          <h3 className="ph-subhead" style={{ fontFamily: 'Arial, Helvetica, sans-serif', margin: '1.5rem 0' }}>In preparation</h3>
          <div className="ph-publications" style={{ fontFamily: 'Arial, Helvetica, sans-serif' }}>
            {PHAROS_PUBLICATIONS.map((publication) => (
              <article className="ph-publication" key={publication.id} style={{ borderRadius: 0, padding: '1rem', border: '1px solid rgba(0,0,0,0.1)', marginBottom: '0.75rem', fontFamily: 'Arial, Helvetica, sans-serif' }}>
                <div className="ph-publication-cover" style={{ position: 'relative', width: '100%', height: '80px', borderRadius: 0, overflow: 'hidden', marginBottom: '0.5rem' }}>
                  <PharosImage slot={publication.slot} ratio={publication.ratio} subject={publication.subject} tone={isLight ? 'light' : 'dark'} label="Forthcoming cover" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  <span className="ph-status ph-status--forthcoming ph-status--cover" style={{ position: 'absolute', bottom: '0', left: '0', right: '0', background: 'rgba(0,0,0,0.7)', color: '#ffffff', fontSize: '0.7rem', padding: '0.1rem 0.2rem', fontFamily: 'Arial, Helvetica, sans-serif' }}>
                    {publication.status}
                  </span>
                </div>

                <p className="ph-meta" style={{ fontSize: '0.8rem', marginBottom: '0.25rem', display: 'flex', alignItems: 'center', gap: '0.2rem' }}>
                  <span>{publication.category}</span><span aria-hidden style={{ opacity: 0.5 }} />{/}<span>{publication.format}</span>
                </p>
                <h3 className="ph-publication-title" style={{ fontSize: '0.9rem', fontWeight: 600, margin: '0.1rem 0', lineHeight: 1.3, pointerEvents: 'auto' }}>
                  {publication.title}
                </h3>
                <p className="ph-publication-summary" style={{ fontSize: '0.75rem', opacity: 0.7, lineHeight: 1.4, margin: '0.1rem 0', height: '2.5rem', overflow: 'hidden', pointerEvents: 'auto' }}>
                  {publication.summary}
                </p>
                <p className="ph-publication-note" style={{ fontSize: '0.7rem', opacity: 0.5, fontFamily: 'Arial, Helvetica, sans-serif' }}>Not yet published</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── 07 · Latest articles ─────────────────────────────────────── */}
      <section id="latest" className="ph-band ph-band--theme" aria-labelledby="pharos-latest-title">
        <div className="ph-wrap" style={{ fontFamily: 'Arial, Helvetica, sans-serif' }}>
          <header className="ph-head ph-head--split" style={{ marginBottom: '1.5rem' }}>
            <div>
              <p className="ph-kicker">Latest articles</p>
              <h2 id="pharos-latest-title" className="ph-title" style={{ fontFamily: 'Arial, Helvetica, sans-serif' }}>Published analysis</h2>
            </div>
            <p className="ph-head-lead" style={{ fontFamily: 'Arial, Helvetica, sans-serif' }}>The full research library now lives here: {insightArticles.length} published pieces from the Pharos desk, each grounded in first-party operating experience. Filter by research pillar, then open the analysis.</p>
          </header>

          <div className="ph-filters" role="group" aria-label="Filter articles by research pillar" style={{ fontFamily: 'Arial, Helvetica, sans-serif', marginBottom: '1rem' }}>
            {[All, ...insightCategories].map((category) => {
              const isSelected = selectedCategory === category;
              return (
                <button key={category} type="button" aria-pressed={isSelected} className={`ph-filter${isSelected ? ' ph-filter--active' : ''}`} onClick={() => setSelectedCategory(category)} style={{ fontFamily: 'Arial, Helvetica, sans-serif', fontSize: '0.85rem', padding: '0.5rem 0.75rem' }}>
                  {category === 'All' ? 'All topics' : category}
                </button>
              );
            })}
          </div>

          {filteredArticles.length === 0 ? (
            <div className="ph-empty" style={{ fontFamily: 'Arial, Helvetica, sans-serif', textAlign: 'center', margin: '2rem 0' }}>
              <p>No articles are currently published under this category.</p>
              <button type="button" className="ph-btn ph-btn--red" onClick={() => setSelectedCategory('All')}>
                <span>Reset filter</span>
              </button>
            </div>
          ) : (
            <ol className="ph-article-index" style={{ fontFamily: 'Arial, Helvetica, sans-serif' }}>
              {filteredArticles.map((article, position) => (
                <li key={article.slug} style={{ marginBottom: '1rem' }}>
                  <Link className="ph-article-row" to={`/insights/${article.slug}`} style={{ display: 'flex', gap: '1rem', alignItems: 'center', fontFamily: 'Arial, Helvetica, sans-serif' }}>
                    <span className="ph-index" style={{ fontWeight: 600, color: '#070a40', minWidth: '1.5rem' }}>String(position + 1).padStart(2, '0')</span>

                    <span className="ph-article-main" style={{ flex: 1, fontFamily: 'Arial, Helvetica, sans-serif' }}>
                      <span className="ph-article-meta" style={{ fontSize: '0.85rem', color: '#6b7280', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        {article.category}
                        <span aria-hidden style={{ opacity: 0.5 }} />&nbsp;·&nbsp;
                        {formatInsightDate(article.publishedAt)}
                        <span aria-hidden style={{ opacity: 0.5 }} />&nbsp;·&nbsp;
                        {article.readMins} MIN
                        {position === 0 && selectedCategory === 'All' && (
                          <span className="ph-tag ph-tag--inline" style={{ fontSize: '0.7rem', background: '#070a40', color: '#ffffff', padding: '0.1rem 0.3rem', borderRadius: '3px' }}>Lead essay</span>
                        )}
                      </span>

                      <span className="ph-article-title" style={{ fontFamily: 'Arial, Helvetica, sans-serif', fontWeight: 500, color: '#070a40', lineHeight: 1.4, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                        {article.title}
                      </span>

                      <span className="ph-article-excerpt" style={{ fontSize: '0.85rem', color: '#5f6673', lineHeight: 1.4, overflow: 'hidden', textOverflow: 'ellipsis', WebkitLineClamp: '2', WebkitBoxSizing: 'border-box' }}>
                        {article.dek}
                      </span>

                      <ArrowUpRight className="ph-article-arrow" aria-hidden style={{ color: '#00bfff', marginLeft: '0.5rem' }} />
                    </Link>
                  </li>
                ))}
              </ol>
            )}
          )

          <div className="ph-section-foot" style={{ fontFamily: 'Arial, Helvetica, sans-serif', marginTop: '1rem' }}>
            <p className="ph-count" style={{ color: '#5f6673' }}>
              Showing {filteredArticles.length} of {insightArticles.length} publications
            </p>
          </div>
        </div>
      </section>

      {/* ── 08 · Topic explorer ──────────────────────────────────────── */}
      <section id="topics" className="ph-band ph-band--alt" aria-labelledby="pharos-topics-title">
        <div className="ph-wrap" style={{ fontFamily: 'Arial, Helvetica, sans-serif' }}>
          <header className="ph-head ph-head--split" style={{ marginBottom: '1.5rem' }}>
            <div>
              <p className="ph-kicker">Topic explorer</p>
              <h2 id="pharos-topics-title" className="ph-title" style={{ fontFamily: 'Arial, Helvetica, sans-serif' }}>Follow a theme</h2>
            </div>
            <p className="ph-head-lead" style={{ fontFamily: 'Arial, Helvetica, sans-serif' }}>Ten subjects frame the current research agenda. Each link opens the library so you can read across the full body of work.</p>
          </header>

          <ul className="ph-topics" style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', margin: '0' }}>
            {PHAROS_ALL_TOPICS.map((topic, position) => (
              <li key={topic.label} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' }}>
                <Link to={topic.href} className="ph-topic" style={{ fontFamily: 'Arial, Helvetica, sans-serif', color: '#070a40', fontWeight: 500, textDecoration: 'none' }}>
                  <span className="ph-index" style={{ fontSize: '1.2rem', color: '#00bfff' }}>String(position + 1).padStart(2, '0')</span>
                  <span className="ph-topic-label" style={{ fontFamily: 'Arial, Helvetica, sans-serif', color: '#070a40' }}>{topic.label}</span>
                  <ArrowUpRight className="ph-topic-arrow" aria-hidden style={{ color: '#00bfff', marginLeft: '0.25rem' }} />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── 09 · The Pharos perspective ──────────────────────────────── */}
      <section id="perspective" className="ph-band ph-band--navy ph-perspective" aria-labelledby="pharos-perspective-title">
        <div className="ph-wrap" style={{ fontFamily: 'Arial, Helvetica, sans-serif' }}>
          <header className="ph-head ph-head--split ph-head--on-dark" style={{ marginBottom: '1.5rem' }}>
            <div>
              <p className="ph-kicker ph-kicker--on-dark" style={{ color: '#00bfff' }}>Point of view</p>
              <h2 id="pharos-perspective-title" className="ph-title" style={{ fontFamily: 'Arial, Helvetica, sans-serif', color: '#ffffff' }}>The Pharos perspective</h2>
            </div>
            <p className="ph-head-lead" style={{ fontFamily: 'Arial, Helvetica, sans-serif', color: 'rgba(255,255,255,0.7)' }}>Three disciplines shape everything we publish — and every decision we hope to inform.</p>
          </header>

          <ol className="ph-perspective-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.5rem', fontFamily: 'Arial, Helvetica, sans-serif' }}>
            {PHAROS_PERSPECTIVE_PILLARS.map((pillar) => (
              <li key={pillar.index} className="ph-perspective-item" style={{ padding: '1rem', border: '1px solid rgba(0,0,0,0.1)', borderRadius: 0, textAlign: 'center' }}>
                <span className="ph-perspective-index" style={{ fontSize: '2.5rem', fontWeight: 700, color: '#00bfff', lineHeight: 1, display: 'block' }}>{pillar.index}</span>
                <h3 className="ph-perspective-title" style={{ fontFamily: 'Arial, Helvetica, sans-serif', fontSize: '1.1rem', color: '#ffffff', margin: '0.5rem 0' }}>{pillar.title}</h3>
                <p className="ph-perspective-body" style={{ fontFamily: 'Arial, Helvetica, sans-serif', color: 'rgba(255,255,255,0.8)', fontSize: '0.95rem', lineHeight: 1.6, margin: 0 }}>{pillar.body}</p>
              </li>
            ))}
          </ol>

          <p className="ph-perspective-statement" style={{ fontFamily: 'Arial, Helvetica, sans-serif', marginTop: '1.5rem', textAlign: 'center', fontSize: '0.9rem', color: 'rgba(255,255,255,0.6' }}>Explore widely. Interpret carefully. Anticipate deliberately.</p>
        </div>
      </section>

      {/* ── 10 · Closing invitation ──────────────────────────────────── */}
      <section id="briefing" className="ph-closing" aria-labelledby="pharos-closing-title">
        <div className="ph-closing-media" aria-hidden style={{ position: 'relative', width: '100%', height: '400px', backgroundImage: `url(${closingHorizon})`, backgroundSize: 'cover', backgroundPosition: 'center' }}>
          <div style={{ position: 'absolute', inset: '0', background: 'linear-gradient(180deg, rgba(7,10,64,0.8) 0%, rgba(7,10,64,0.3) 100%' }} />
        </div>

        <div className="ph-wrap ph-closing-inner" style={{ position: 'relative', padding: '2rem 1rem' }}>
          <p className="ph-kicker ph-kicker--on-dark" style={{ color: '#00bfff', fontFamily: 'Arial, Helvetica, sans-serif' }}>Continue the conversation</p>
          <h2 id="pharos-closing-title" className="ph-closing-title" style={{ fontFamily: 'Arial, Helvetica, sans-serif', color: '#ffffff', fontSize: '2rem', lineHeight: 1.3, margin: '0.5rem 0' }}>Read with intent.<br />Decide with evidence.</h2>
          <p className="ph-closing-lead" style={{ fontFamily: 'Arial, Helvetica, sans-serif', color: 'rgba(255,255,255,0.8)', margin: '0 0 1.5rem' }}>Pharos works with leaders, institutions and investors who need more than commentary: original research, practical frameworks and a perspective they can act on.</p>
          <div className="ph-actions" style={{ display: 'flex', gap: '1rem', fontFamily: 'Arial, Helvetica, sans-serif' }}>
            <button type="button" className="ph-btn ph-btn--red" onClick={() => onRequestBriefing?.('Pharos research briefing')} style={{ fontFamily: 'Arial, Helvetica, sans-serif' }}>
              <span>Request a briefing</span>
              <ArrowRight aria-hidden style={{ marginLeft: '0.25rem', color: '#00bfff' }} />
            </button>
            <a className="ph-btn ph-btn--ghost" href="#latest" style={{ fontFamily: 'Arial, Helvetica, sans-serif' }}>
              <span>Read the research</span>
              <ArrowRight aria-hidden style={{ color: '#00bfff', marginLeft: '0.25rem' }} />
            </a>
          </div>
        </div>
      </section>

      {/* ── 11 · Related sections ───────────────────────────────────── */}
      <RelatedLinks theme={theme} links={[
        { to: '/what-we-do', label: 'What We Do' },
        { to: '/haomtgv', label: 'HAOMTGV Architecture' },
        { to: '/solutions', label: 'Solutions' },
        { to: '/sectors', label: 'Sectors' },
      ]} />

      {/* ── 12 · Closing CTA band ───────────────────────────────────── */}
      <CtaBand theme={theme} onRequestBriefing={onRequestBriefing} />

      {/* ── Reader modal ────────────────────────────────────────────── */}
      <PharosReaderModal publication={activeWhitepaper} isOpen={!!activeWhitepaper} onClose={() => setActiveWhitepaper(null)} theme={theme} />
    </div>
  );
};

export default PharosPage;
                      </span>
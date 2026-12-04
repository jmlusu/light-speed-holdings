import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

import pharosBackground from '@/assets/images/pharos_digital_lighthouse_at_dusk_hsec.png';
import featuredAgenticAI from '@/assets/images/pharos_africa_digital_network_from_orbit_hsec.png';
import aiGovernance from '@/assets/images/pharos_governing_the_age_of_autonomous_intelligence_hsec.jpg';
import intelligentTransformation from '@/assets/images/pharos_from_digital_transformation_to_intelligent_transformation_hsec.jpg';
import africaIntelligence from '@/assets/images/pharos_africa_place_in_the_next_intelligence _revolution_hsec.jpg';

interface PharosInsightsSectionProps {
  theme: 'light' | 'dark';
  onRequestBriefing?: (summary?: string) => void;
}

/**
 * Pharos — Insights Section for the LightSpeed Holdings Homepage.
 *
 * Structure (in order):
 * A. Section Introduction — eyebrow, heading, supporting copy, visual identifier
 * B. Featured Editorial Article — large image + article metadata
 * C. Latest Insights — 3 editorial article cards
 * D. What Visitors Get From Pharos — 4 benefits
 * E. Topic Navigation — category links
 * F. Closing Call to Action
 */

const TOPIC_NAV_ITEMS = [
  'Agentic AI',
  'AI Strategy',
  'AI Governance & Policy',
  'Digital Transformation',
  'Intelligent Organizations',
  'Emerging Technologies',
  'Africa & Innovation',
] as const;

type TopicNavItem = typeof TOPIC_NAV_ITEMS[number];

const BENEFITS = [
  {
    title: 'Strategic Perspectives',
    description:
      'Understand emerging technology trends and their implications for business strategy, leadership, and organizational competitiveness.',
  },
  {
    title: 'Research & Analysis',
    description:
      'Access thoughtful analysis of agentic AI, intelligent systems, digital transformation, and the forces reshaping industries.',
  },
  {
    title: 'Policy & Governance',
    description:
      'Explore the policy frameworks, governance models, ethical considerations, and institutional questions surrounding the adoption of AI.',
  },
  {
    title: 'Future-Focused Intelligence',
    description:
      'Identify emerging opportunities, anticipate technological shifts, and develop a clearer understanding of what lies ahead.',
  },
] as const;

const SAMPLE_ARTICLES = [
  {
    id: '1',
    category: 'AI GOVERNANCE & POLICY',
    title: 'Governing the Age of Autonomous Intelligence',
    excerpt:
      'As AI systems become increasingly autonomous, traditional approaches to technology governance are no longer sufficient. Explore the emerging principles, accountability frameworks, and policy questions shaping responsible agentic AI.',
    readingTime: '6 min',
    image: aiGovernance,
    alt: 'Governing the Age of Autonomous Intelligence - editorial artwork',
  },
  {
    id: '2',
    category: 'DIGITAL TRANSFORMATION',
    title: 'From Digital Transformation to Intelligent Transformation',
    excerpt:
      'The next phase of organizational transformation is not simply about digitizing processes. It is about redesigning how organizations think, operate, learn, and create value through intelligent systems.',
    readingTime: '7 min',
    image: intelligentTransformation,
    alt: 'From Digital Transformation to Intelligent Transformation - editorial artwork',
  },
  {
    id: '3',
    category: 'AFRICA & EMERGING TECHNOLOGIES',
    title: "Africa's Place in the Next Intelligence Revolution",
    excerpt:
      'The global AI transition presents Africa with both opportunities and structural challenges. Explore the infrastructure, policy, talent, and innovation priorities that will influence the continent\'s position in the emerging intelligence economy.',
    readingTime: '9 min',
    image: africaIntelligence,
    alt: "Africa's Place in the Next Intelligence Revolution - editorial artwork showing African landscape",
  },
] as const;

export const PharosInsightsSection: React.FC<PharosInsightsSectionProps> = ({
  theme,
  onRequestBriefing,
}) => {
  const isLight = theme === 'light';

  const containerBg = isLight
    ? 'bg-ls-white text-ls-navy'
    : 'bg-ls-navy-dark text-white';
  const borderColor = isLight ? 'border-ls-navy/10' : 'border-white/10';
  const mutedText = isLight ? 'text-ls-grey-dark' : 'text-slate-300';
  const secondaryText = isLight ? 'text-ls-grey-dark' : 'text-slate-300';

  return (
    <section
      className={`py-24 sm:py-32 px-6 lg:px-12 ${containerBg}`}
      aria-label="Pharos — Insights"
    >
      {/* A. Section Introduction — hero/introduction area with lighthouse background */}
      <div
        className="relative w-full overflow-hidden rounded-2xl max-w-7xl mx-auto bg-[#070A40]"
      >
        {/* Background image: lighthouse on right, dark left for text readability */}
        <img
          src={pharosBackground}
          alt="Pharos digital lighthouse at dusk - a lighthouse illuminating a complex digital landscape"
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover object-right"
          loading="lazy"
        />
        {/* Subtle dark navy gradient overlay for text readability on left; preserves lighthouse illumination */}
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#070A40] via-[#070A40]/70 to-transparent"
          aria-hidden="true"
        />

        {/* Introduction content on left */}
        <div className="relative z-10 px-6 py-16 sm:px-10 sm:py-24 lg:px-12">
          <div className="flex flex-col lg:flex-row lg:items-center lg:gap-10 mb-6">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-ls-red" aria-hidden="true" />
              <span className="text-xs font-bold uppercase tracking-[0.15em] text-ls-red">
                PHAROS / INTELLIGENCE & PERSPECTIVE
              </span>
            </div>

            <h2 className="font-display text-3xl md:text-5xl font-bold tracking-tight leading-[1.05] text-white">
              Understanding the forces shaping tomorrow.
            </h2>
          </div>

          <p className="mt-4 text-lg leading-relaxed text-slate-300 lg:w-3/5">
            Pharos is LightSpeed Holdings' thought-leadership and intelligence platform, exploring the ideas, technologies, policies, and transformations shaping the future of intelligent organizations.
          </p>

          <p className="mt-6 text-lg leading-relaxed text-slate-300 lg:w-3/5">
            It brings together research, critical analysis, and informed perspectives to help leaders understand what is changing, why it matters, and what comes next.
          </p>

          {/* Visual identifier for Pharos */}
          <div className="mt-8 lg:mt-12 flex lg:justify-center lg:w-1/3">
            <div className={`w-14 h-14 rounded-2xl bg-ls-red/10 flex items-center justify-center border border-white/10`}>
              <svg
                className="w-7 h-7 text-ls-red"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  d="M12 7c.532 0 1.041.126 1.5.355L16 13l4 4v5h-2v-5l-4.5 4.5C18.472 22.874 17.968 24 17.5 24s-1.472-.126-1.952-.355L7 17l-4.5 4.5C2.528.126 2 2.248 2 6.5S2.528 1 7 1zM7 6.5C7 5.45 7.895 4.5 8.95 4.5S10.9 5.45 10.9 6.5S9.95 8 8.95 8S7 7.05 7 6.5z"
                />
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* B. Featured Editorial Article */}
      <div className="mt-16 lg:mt-24 max-w-7xl mx-auto">
        <div className={`border-b pb-6 mb-10 ${borderColor}`}>
          <h2 className={`font-display text-3xl md:text-5xl font-bold tracking-tight leading-[1.05] ${isLight ? 'text-ls-navy' : 'text-ls-white'}`}>
            Beyond Automation: The Rise of the Agentic Organization
          </h2>
        </div>

        <div className="grid lg:grid-cols-5 gap-6 items-start">
          {/* Featured image - 55-60% of featured area; Africa digital network from orbit */}
          <div className="lg:col-span-2 relative aspect-[16/10] lg:aspect-auto lg:min-h-[22rem] overflow-hidden rounded-2xl bg-slate-950">
            <img
              src={featuredAgenticAI}
              alt="Beyond Automation: The Rise of the Agentic Organization - Africa digital network from orbit showing interconnected intelligent systems"
              className="absolute inset-0 w-full h-full object-cover object-center rounded-none transition-opacity duration-500"
              loading="lazy"
            />
          </div>

          {/* Article information - remaining space */}
          <div className="lg:col-span-3 p-6 sm:p-8 flex flex-col justify-center lg:justify-start">
            <span className="w-8 h-8 rounded-md flex items-center justify-center text-xs font-semibold uppercase tracking-widest bg-ls-red/10 text-ls-red">
              RESEARCH
            </span>

            <h3 className={`text-xl sm:text-2xl font-bold font-display mt-4 ${isLight ? 'text-ls-navy' : 'text-ls-white'}`}>
              Beyond Automation: The Rise of the Agentic Organization
            </h3>

            <p className={`mt-3 text-base leading-relaxed ${secondaryText} lg:text-lg line-clamp-3`}>
              Artificial intelligence is moving beyond tools that respond to instructions. Autonomous agents are beginning to reshape how organizations operate, make decisions, and deliver value. Explore what this shift means for the next generation of intelligent enterprises.
            </p>

            <div className={`mt-6 pt-4 border-t ${isLight ? 'border-ls-navy/10' : 'border-white/10'}`}>
              <div className={`flex items-center gap-2 text-xs font-mono ${mutedText}`}>
                <span>AI & THE FUTURE OF WORK</span>
                <span>·</span>
                <span>8 min reading time</span>
              </div>
              <Link
                to="/insights"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full font-bold text-xs tracking-widest bg-ls-red hover:bg-ls-red-ink text-ls-white transition-all cursor-pointer active:scale-[0.98]"
              >
                <span>Read Analysis →</span>
                <ArrowRight className="w-3 h-3" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* C. Latest Insights - 3 article cards */}
      <div className="mt-20 lg:mt-24 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {SAMPLE_ARTICLES.map((article) => (
            <div
              key={article.id}
              className={`border rounded-xl overflow-hidden transition-colors duration-300 hover:shadow-md ${isLight ? 'border-ls-navy/20 hover:shadow-white/20' : 'border-white/15 hover:border-ls-cyan/30 hover:shadow-2xl'}`}
            >
              {/* Image displayed above article category and headline; consistent dimensions */}
              <div className="h-48 sm:h-56 overflow-hidden bg-slate-950">
                <img
                  src={article.image}
                  alt={article.alt}
                  className="w-full h-full object-cover object-center transition-transform duration-500 hover:scale-105"
                  loading="lazy"
                />
              </div>

              <div className="p-4 sm:p-5">
                <span className={`px-2 py-0.5 rounded-full text-[0.75em] font-bold tracking-wider ${isLight ? 'bg-ls-navy/10 text-ls-navy' : 'bg-ls-cyan/10 text-ls-cyan'}`}>
                  {article.category}
                </span>

                <h3 className={`mt-3 font-display text-lg font-bold leading-snug tracking-tight ${isLight ? 'text-ls-navy' : 'text-white'}`}>
                  {article.title}
                </h3>

                <p className={`mt-2 text-sm leading-relaxed ${secondaryText} line-clamp-2`}>
                  {article.excerpt}
                </p>

                <div className={`mt-3 flex items-center justify-between text-xs font-mono ${mutedText}`}>
                  <span>{article.readingTime} reading time</span>
                  <Link
                    to="/insights"
                    className="inline-flex items-center gap-1 text-ls-cyan hover:translate-x-1 transition-transform"
                  >
                    Read Article →
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* D. What Visitors Get From Pharos */}
      <div className="mt-24 lg:mt-32 max-w-5xl mx-auto">
        <h2 className={`font-display text-2xl md:text-3xl font-bold tracking-tight leading-[1.05] ${isLight ? 'text-ls-navy' : 'text-ls-white'}`}>
          Explore. Understand. Anticipate.
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-8">
          {BENEFITS.map((benefit) => (
            <div
              key={benefit.title}
              className={`p-4 sm:p-5 rounded-xl border ${isLight ? 'border-ls-navy/10' : 'border-white/10'} ${isLight ? 'bg-ls-white/50' : 'bg-ls-navy/30'}`}
            >
              <div className="flex items-start gap-3">
                <span className="w-2 h-2 rounded-full bg-ls-red/40 flex-shrink-0 mt-1 opacity-70" />
                <div className="flex-1">
                  <h3 className={`font-display font-medium text-lg ${isLight ? 'text-ls-navy' : 'text-white'}`}>
                    {benefit.title}
                  </h3>
                  <p className={`mt-1 text-sm leading-relaxed ${secondaryText}`}>
                    {benefit.description}
                  </p>
                </div>
              </div>
            </div>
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
 * Chapter 09 — Pharos, the thought-leadership and intelligence platform.
 *
 * Editorial grammar (image-led introduction → featured spread → latest ledger
 * → reader value → topic index → closing proposition) built from the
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

      {/* E. Topic Navigation */}
      <div className="mt-32 lg:mt-40 max-w-2xl mx-auto">
        <div className="flex flex-wrap gap-2">
          {TOPIC_NAV_ITEMS.map((topic) => (
            <Link
              key={topic}
              to="/insights"
              className={`inline-flex items-center rounded-full border px-4 py-2 font-body text-[0.85em] font-bold uppercase tracking-[0.1em] transition-colors cursor-pointer ${
                isLight
                  ? 'border-ls-navy text-ls-navy hover:bg-ls-navy/5'
                  : 'border-white/20 text-slate-300 hover:border-ls-red hover:text-ls-red'
              }`}
            >
              {topic}
            </Link>
          ))}
        </div>
      </div>

      {/* F. Closing Call to Action */}
      <div className="mt-40 lg:mt-48 text-center">
        <h2 className={`font-display text-2xl md:text-3xl font-bold tracking-tight leading-[1.05] ${isLight ? 'text-ls-navy' : 'text-ls-white'}`}>
          The future belongs to those who understand it.
        </h2>

        <p className={`mt-4 text-lg leading-relaxed ${mutedText}`}>
          Explore the ideas, research, and perspectives shaping the next generation of intelligent organizations.
        </p>

        <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            to="/pharos"
            className="w-full sm:w-auto rounded-full px-8 py-3.5 font-bold text-xs tracking-widest bg-ls-red hover:bg-ls-red-ink text-ls-white transition-all cursor-pointer active:scale-[0.98]"
          >
            Explore All Insights →
          </Link>

          <Link
            to="/what-we-do"
            className={`w-full sm:w-auto rounded-full px-8 py-3.5 font-bold text-xs tracking-widest bg-transparent border transition-all cursor-pointer active:scale-[0.98] ${isLight ? 'border-ls-navy/25 text-ls-navy hover:bg-ls-navy/5' : 'border-white/25 text-ls-white hover:bg-white/10'}`}
          >
            Discover LightSpeed →
          </Link>
        </div>
      </div>
    </section>
  );
};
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

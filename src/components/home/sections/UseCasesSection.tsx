import React from 'react';
import { Link } from 'react-router-dom';
import { ImagePlaceholder } from './ImagePlaceholder';

/**
 * Use Cases Section — premium editorial composition for the LightSpeed Holdings
 * landing page. Showcases the AI Company Builder as the flagship offering, four
 * complementary use cases, and three sample insights/article previews.
 *
 * Design direction: editorial, contemporary, premium. Asymmetric layouts, generous
 * whitespace, deliberate image-to-text relationships. No grid-of-cards pattern.
 * Uses existing design tokens, typography, breakpoints, and light/dark mode.
 */
interface UseCase {
  id: string;
  headline: string;
  description: string;
  imageAlt: string;
  ctaText?: string;
  ctaLink?: string;
}

interface ArticlePreview {
  id: string;
  category: string;
  title: string;
  excerpt: string;
  imageAlt: string;
  readLink?: string;
}

interface UseCasesSectionProps {
  theme: 'light' | 'dark';
}

/** Editorial eyebrow text for the section introduction */
const SECTION_EYEBROW = 'WHAT WE BUILD';

/** Section main heading */
const SECTION_HEADING = 'From AI Strategy to Intelligent Enterprise.';

/** Section supporting copy */
const SECTION_INTRO =
  'Explore how LightSpeed transforms business operations through AI-native company building, ' +
  'intelligent agents, enterprise automation, and applied AI solutions.';

/** CTA text for the flagship AI Company Builder */
const FLAGSHIP_CTA = 'Explore AI Company Builder';

/** CTA link destination for the AI Company Builder */
const FLAGSHIP_CTA_LINK = '/ai-company-builder';

/** Flagship use case data */
const FLAGSHIP_USE_CASE: UseCase = {
  id: 'ai-company-builder',
  headline: 'AI Company Builder',
  description: 'Build an AI-native company. Not just an AI-enabled business.',
  imageAlt: 'AI Company Builder — Intelligent Enterprise Architecture',
  ctaText: FLAGSHIP_CTA,
  ctaLink: FLAGSHIP_CTA_LINK,
};

/** Additional use cases (4 items) */
const ADDITIONAL_USE_CASES: UseCase[] = [
  {
    id: 'intelligent-operations',
    headline: 'Intelligent Business Operations',
    description:
      'Connect workflows, eliminate repetitive processes, and deploy intelligent automation that improves operational efficiency and execution.',
    imageAlt: 'Intelligent business operations and connected workflows',
    ctaText: 'Learn More',
    ctaLink: '/use-cases',
  },
  {
    id: 'ai-strategy',
    headline: 'AI Strategy & Transformation',
    description:
      'Turn AI ambition into organizational capability.',
    imageAlt: 'AI strategy and enterprise transformation',
    ctaText: 'Learn More',
    ctaLink: '/use-cases',
  },
  {
    id: 'ai-agents',
    headline: 'AI Agents & Intelligent Workflows',
    description:
      'Design specialized AI agents and connected workflows that support research, analysis, coordination, decision-making, and execution.',
    imageAlt: 'Connected AI agents and intelligent workflows',
    ctaText: 'Learn More',
    ctaLink: '/use-cases',
  },
  {
    id: 'data-decision',
    headline: 'Data & Decision Intelligence',
    description:
      'Transform organizational data into better decisions.',
    imageAlt: 'Data intelligence and decision systems',
    ctaText: 'Learn More',
    ctaLink: '/use-cases',
  },
];

/** Sample article previews (3 items) */
const SAMPLE_ARTICLES: ArticlePreview[] = [
  {
    id: 'article-01',
    category: 'AGENTIC AI',
    title: 'Beyond Automation: The Rise of the Agentic Organization',
    excerpt:
      'Why the next evolution of enterprise AI is not simply about automating tasks, but redesigning how organizations coordinate intelligence, decisions, and execution.',
    imageAlt:
      'Use a prominent editorial image area. This article should accommodate the existing Pharos featured article artwork when it becomes available.',
    readLink: '/insights',
  },
  {
    id: 'article-02',
    category: 'AI COMPANY BUILDING',
    title: 'Building the AI-Native Company',
    excerpt:
      'What does it take to design an organization where human leadership, specialized AI agents, and intelligent operating systems work together?',
    imageAlt: 'AI-native enterprise architecture',
    readLink: '/insights',
  },
  {
    id: 'article-03',
    category: 'AI STRATEGY',
    title: 'From AI Adoption to AI Transformation',
    excerpt:
      'Moving beyond isolated AI tools requires a fundamental shift in operating models, organizational capabilities, and the way businesses create value.',
    imageAlt: 'Enterprise AI transformation',
    readLink: '/insights',
  },
];

/**
 * Renders the Use Cases section.
 *
 * Composition order (per visual hierarchy):
 * 1. Section Introduction (eyebrow + heading + intro copy)
 * 2. Featured AI Company Builder (flagship, largest and most prominent)
 * 3. Additional Use Cases (4 complementary use cases)
 * 4. Sample Insights & Articles (3 article previews)
 */
export const UseCasesSection: React.FC<UseCasesSectionProps> = ({ theme }) => {
  const isDark = theme === 'dark';
  const bgClass = isDark ? 'hp-light' : 'hp-dark';

  return (
    <section className={`hp-section ${bgClass}`} aria-label="Use Cases">
      <div className="hp-wrap">

        {/* --- A. Section Introduction --- */}
        <div className="hp-section-intro">
          <span className="hp-kicker hp-red">
            {SECTION_EYEBROW}
          </span>

          <h2 className="hp-h2">
            {SECTION_HEADING}
          </h2>

          <p className="hp-body-lg">
            {SECTION_INTRO}
          </p>
        </div>

        {/* --- B. Featured AI Company Builder --- */}
        <div className="hp-use-case-featured">
          <div className="hp-wrap">
            <div className="hp-use-case-featured-layout">
              {/* Image side - larger for flagship */}
              <div className="hp-use-case-featured-media">
                <ImagePlaceholder
                  ratio="16 / 9"
                  label={FLAGSHIP_USE_CASE.imageAlt}
                  description={FLAGSHIP_USE_CASE.imageAlt}
                  tone={theme}
                />
              </div>

              {/* Content side */}
              <div className="hp-use-case-featured-content">
                <span className="hp-kicker hp-red">
                  {FLAGSHIP_USE_CASE.headline}
                </span>

                <h2 className="hp-h2 hp-use-case-featured-title">
                  {FLAGSHIP_USE_CASE.headline}
                </h2>

                <p className="hp-body-lg">
                  {FLAGSHIP_USE_CASE.description}
                </p>

                <ul className="hp-use-case-features">
                  <li className="hp-use-feature">
                    <strong>AI Workforce:</strong> Design and deploy specialized AI agents aligned with business functions.
                  </li>
                  <li className="hp-use-feature">
                    <strong>Intelligent Departments:</strong> Establish AI-supported functional capabilities across operations, finance, marketing, strategy, research, and customer engagement.
                  </li>
                  <li className="hp-use-feature">
                    <strong>Orchestration & Governance:</strong> Coordinate agents, workflows, responsibilities, permissions, and human oversight.
                  </li>
                  <li className="hp-use-feature">
                    <strong>Business Operating Systems:</strong> Connect processes, data, tools, and decision-making into an integrated operating model.
                  </li>
                  <li className="hp-use-feature">
                    <strong>Human-AI Collaboration:</strong> Keep human leadership, accountability, and strategic direction at the center.
                  </li>
                </ul>

                <div className="hp-use-case-cta-wrapper">
                  <Link
                    to={FLAGSHIP_USE_CASE.ctaLink ?? '/'}
                    className="hp-btn hp-btn-primary hp-btn-lg"
                    aria-label={FLAGSHIP_USE_CASE.ctaText}
                  >
                    {FLAGSHIP_USE_CASE.ctaText}
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* --- C. Additional Use Cases --- */}
        <div className="hp-use-cases-additional">
          <div className="hp-wrap">
            <h2 className="hp-h2 hp-section-sub">
              Complementary Business Applications
            </h2>

            <div className="hp-use-cases-grid">
              {ADDITIONAL_USE_CASES.map((useCase) => (
                <article
                  key={useCase.id}
                  className="hp-use-case-card"
                >
                  <div className="hp-use-case-media">
                    <ImagePlaceholder
                      ratio="3 / 4"
                      label={useCase.imageAlt}
                      description={useCase.imageAlt}
                      tone={theme}
                    />
                  </div>

                  <div className="hp-use-case-body">
                    <h3 className="hp-use-case-title">
                      {useCase.headline}
                    </h3>

                    <p className="hp-use-case-desc">
                      {useCase.description}
                    </p>

                    {useCase.ctaText && useCase.ctaLink && (
                      <Link
                        to={useCase.ctaLink}
                        className="hp-link hp-cyan"
                        aria-label={useCase.ctaText}
                      >
                        {useCase.ctaText}
                        <span aria-hidden="true" className="hp-icon">
                          →
                        </span>
                      </Link>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>

        {/* --- D. Sample Insights & Articles --- */}
        <div className="hp-insights-sample">
          <div className="hp-wrap">
            <span className="hp-kicker hp-red">
              IDEAS IN ACTION
            </span>

            <h2 className="hp-h2">
              Perspectives on the Intelligent Enterprise.
            </h2>

            <p className="hp-body-lg">
              Explore ideas, frameworks, and practical perspectives shaping the next generation of AI-native organizations.
            </p>

            <div className="hp-insights-grid">
              {SAMPLE_ARTICLES.map((article) => (
                <article
                  key={article.id}
                  className="hp-article-preview"
                >
                  <div className="hp-article-media">
                    <ImagePlaceholder
                      ratio="16 / 10"
                      label={article.imageAlt}
                      description={article.imageAlt}
                      tone={theme}
                    />
                  </div>

                  <div className="hp-article-content">
                    <span className="hp-kicker hp-red hp-kicker-line">
                      {article.category}
                    </span>

                    <h3 className="hp-article-title">
                      {article.title}
                    </h3>

                    <p className="hp-article-excerpt">
                      {article.excerpt}
                    </p>

                    <div className="hp-article-actions">
                      <Link
                        to={article.readLink || '/insights'}
                        className="hp-link hp-cyan"
                        aria-label="Read article"
                      >
                        Read article
                        <span aria-hidden="true" className="hp-icon">
                          →
                        </span>
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

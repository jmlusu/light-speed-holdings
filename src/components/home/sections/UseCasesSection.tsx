import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import aiCompanyBuilderImage from '../../../assets/images/usecase_ai_company_builder.webp';
import intelligentBusinessOperationsImage from '../../../assets/images/usecase_intelligent_business_operations.webp';
import aiStrategyTransformationImage from '../../../assets/images/usecase_ai_strategy_transformation.webp';
import aiAgentsWorkflowsImage from '../../../assets/images/usecase_ai_agents_workflows.webp';
import dataDecisionIntelligenceImage from '../../../assets/images/usecase_data_decision_intelligence.webp';
import agenticOrganizationImage from '../../../assets/images/pharos_agentic_organization?url';
import aiNativeCompanyImage from '../../../assets/images/pharos_ai_native_company.webp';
import aiTransformationImage from '../../../assets/images/pharos_ai_transformation.webp';

interface UseCasesSectionProps {
  theme: 'light' | 'dark';
}

interface SupportingUseCase {
  id: string;
  number: string;
  title: string;
  headline: string;
  description: string;
  applications: string[];
  imageRatio: string;
  image: {
    src: string;
    alt: string;
  };
}

interface ArticlePreview {
  id: string;
  category: string;
  title: string;
  excerpt: string;
  featured?: boolean;
  image: {
    src: string;
    alt: string;
  };
}

const SUPPORTING_USE_CASES: SupportingUseCase[] = [
  {
    id: 'intelligent-operations',
    number: '01',
    title: 'Intelligent Business Operations',
    headline: 'Automate the work. Improve the way business operates.',
    description:
      'Connect workflows, eliminate repetitive processes, and deploy intelligent automation that improves operational efficiency and execution.',
    applications: [
      'Workflow automation',
      'AI-powered process orchestration',
      'Operational intelligence',
      'Business process optimization',
    ],
    imageRatio: '4 / 5',
    image: {
      src: intelligentBusinessOperationsImage,
      alt: 'Interconnected intelligent business processes and automated workflows.',
    },
  },
  {
    id: 'ai-strategy-transformation',
    number: '02',
    title: 'AI Strategy & Transformation',
    headline: 'Turn AI ambition into organizational capability.',
    description:
      'Develop actionable AI strategies, identify high-value opportunities, and translate organizational ambitions into practical transformation roadmaps.',
    applications: [
      'AI readiness and maturity assessments',
      'Enterprise AI roadmaps',
      'AI operating models',
      'Digital and organizational transformation',
    ],
    imageRatio: '4 / 5',
    image: {
      src: aiStrategyTransformationImage,
      alt: 'Enterprise AI strategy and organizational transformation architecture.',
    },
  },
  {
    id: 'ai-agents-workflows',
    number: '03',
    title: 'AI Agents & Intelligent Workflows',
    headline: 'Deploy intelligence where work happens.',
    description:
      'Design specialized AI agents and connected workflows that support research, analysis, coordination, decision-making, and execution.',
    applications: [
      'Specialized AI agents',
      'Multi-agent orchestration',
      'Knowledge automation',
      'AI-powered research and analysis',
    ],
    imageRatio: '4 / 5',
    image: {
      src: aiAgentsWorkflowsImage,
      alt: 'Coordinated specialized AI agents operating through an orchestration network.',
    },
  },
  {
    id: 'data-decision-intelligence',
    number: '04',
    title: 'Data & Decision Intelligence',
    headline: 'Transform organizational data into better decisions.',
    description:
      'Build the data foundations, analytical capabilities, and intelligence systems that help organizations understand performance and act with confidence.',
    applications: [
      'Data architecture',
      'Business intelligence',
      'Analytics and reporting',
      'AI-supported decision intelligence',
    ],
    imageRatio: '4 / 5',
    image: {
      src: dataDecisionIntelligenceImage,
      alt: 'Enterprise data architecture and AI-supported decision intelligence.',
    },
  },
];

const ARTICLE_PREVIEWS: ArticlePreview[] = [
  {
    id: 'beyond-automation-agentic-organization',
    category: 'AGENTIC AI',
    title: 'Beyond Automation: The Rise of the Agentic Organization',
    excerpt:
      'Why the next evolution of enterprise AI is not simply about automating tasks, but redesigning how organizations coordinate intelligence, decisions, and execution.',
    featured: true,
    image: {
      src: agenticOrganizationImage,
      alt: 'Connected digital intelligence network representing the agentic organization.',
    },
  },
  {
    id: 'building-the-ai-native-company',
    category: 'AI COMPANY BUILDING',
    title: 'Building the AI-Native Company',
    excerpt:
      'What does it take to design an organization where human leadership, specialized AI agents, and intelligent operating systems work together?',
    image: {
      src: aiNativeCompanyImage,
      alt: 'Architectural visualization of an AI-native enterprise.',
    },
  },
  {
    id: 'from-ai-adoption-to-ai-transformation',
    category: 'AI STRATEGY',
    title: 'From AI Adoption to AI Transformation',
    excerpt:
      'Moving beyond isolated AI tools requires a fundamental shift in operating models, organizational capabilities, and the way businesses create value.',
    image: {
      src: aiTransformationImage,
      alt: 'Evolution from fragmented technology systems to integrated enterprise intelligence.',
    },
  },
];

/**
 * Landing-page Use Cases section.
 *
 * Editorial composition (not a card grid): flagship AI Company Builder,
 * four supporting use cases with varied layouts, and three sample Pharos
 * article previews. Uses existing homepage design tokens and conventions.
 */
export const UseCasesSection: React.FC<UseCasesSectionProps> = ({ theme }) => {
  return (
    <section
      id="use-cases"
      className="hp-usecases hp-light"
      aria-labelledby="hp-usecases-title"
      data-theme={theme}
    >
      <div className="hp-wrap">
        {/* A. Section introduction */}
        <header className="hp-usecases-intro">
          <div className="hp-usecases-intro-left">
            <span className="hp-kicker hp-usecases-red">What We Build</span>
            <h2 id="hp-usecases-title" className="hp-h2 hp-usecases-title">
              From AI Strategy to Intelligent Enterprise.
            </h2>
          </div>
          <p className="hp-usecases-lead">
            Explore how LightSpeed transforms business operations through AI-native company building,
            intelligent agents, enterprise automation, and applied AI solutions.
          </p>
        </header>

        {/* B. Featured use case — AI Company Builder */}
        <article className="hp-usecases-flagship" aria-labelledby="hp-usecases-flagship-title">
          <div className="hp-usecases-flagship-media">
            <div className="hp-usecases-flagship-image" style={{ aspectRatio: '16 / 9' }}>
              <img
                src={aiCompanyBuilderImage}
                alt="AI-native enterprise architecture connecting human leadership, intelligent departments, and specialized AI agents."
                loading="eager"
                decoding="async"
              />
            </div>
          </div>

          <div className="hp-usecases-flagship-body">
            <div className="hp-usecases-flagship-kicker-row">
              <span className="hp-label hp-usecases-red">Flagship Capability</span>
              <span className="hp-usecases-rule" aria-hidden="true" />
              <span className="hp-index hp-usecases-index">01 / Company Builder</span>
            </div>

            <p className="hp-usecases-flagship-name">AI Company Builder</p>
            <h3 id="hp-usecases-flagship-title" className="hp-h3 hp-usecases-flagship-title">
              Build an AI-native company. Not just an AI-enabled business.
            </h3>
            <p className="hp-usecases-flagship-copy">
              Reimagine how an organization operates by combining human leadership, specialized AI
              agents, intelligent workflows, and coordinated operating systems into a unified
              business architecture.
            </p>

            <ul className="hp-usecases-capabilities" aria-label="AI Company Builder capabilities">
              <li className="hp-usecases-capability">
                <span className="hp-usecases-capability-name">AI Workforce</span>
                <span className="hp-usecases-capability-desc">
                  Design and deploy specialized AI agents aligned with business functions.
                </span>
              </li>
              <li className="hp-usecases-capability">
                <span className="hp-usecases-capability-name">Intelligent Departments</span>
                <span className="hp-usecases-capability-desc">
                  Establish AI-supported functional capabilities across operations, finance,
                  marketing, strategy, research, and customer engagement.
                </span>
              </li>
              <li className="hp-usecases-capability">
                <span className="hp-usecases-capability-name">Orchestration &amp; Governance</span>
                <span className="hp-usecases-capability-desc">
                  Coordinate agents, workflows, responsibilities, permissions, and human oversight.
                </span>
              </li>
              <li className="hp-usecases-capability">
                <span className="hp-usecases-capability-name">Business Operating Systems</span>
                <span className="hp-usecases-capability-desc">
                  Connect processes, data, tools, and decision-making into an integrated operating
                  model.
                </span>
              </li>
              <li className="hp-usecases-capability">
                <span className="hp-usecases-capability-name">Human-AI Collaboration</span>
                <span className="hp-usecases-capability-desc">
                  Keep human leadership, accountability, and strategic direction at the center.
                </span>
              </li>
            </ul>

            <div className="hp-usecases-flagship-cta">
              <Link to="/what-we-do" className="hp-btn hp-btn-primary">
                <span>Explore AI Company Builder</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </article>

        {/* C. Supporting use cases */}
        <div className="hp-usecases-supporting-head">
          <span className="hp-label hp-usecases-red">Business Applications</span>
          <span className="hp-usecases-rule" aria-hidden="true" />
          <span className="hp-index hp-usecases-index">02 / Applied Capabilities</span>
        </div>

        <div className="hp-usecases-supporting">
          {SUPPORTING_USE_CASES.map((useCase, index) => (
            <article
              key={useCase.id}
              className={`hp-usecase-item ${index % 2 === 1 ? 'hp-usecase-item--reverse' : ''}`}
              aria-labelledby={`hp-usecase-${useCase.id}-title`}
            >
              <div className="hp-usecase-item-media">
                <div className="hp-usecase-item-image" style={{ aspectRatio: useCase.imageRatio }}>
                  <img
                    src={useCase.image.src}
                    alt={useCase.image.alt}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
              </div>

              <div className="hp-usecase-item-body">
                <div className="hp-usecase-item-meta">
                  <span className="hp-usecase-item-num" aria-hidden="true">
                    {useCase.number}
                  </span>
                  <span className="hp-label hp-usecases-red">{useCase.title}</span>
                </div>

                <h3 id={`hp-usecase-${useCase.id}-title`} className="hp-h3 hp-usecase-item-title">
                  {useCase.headline}
                </h3>
                <p className="hp-usecase-item-copy">{useCase.description}</p>

                <div className="hp-usecase-item-applications">
                  <p className="hp-usecase-item-applications-label">Applications</p>
                  <ul className="hp-usecase-item-list">
                    {useCase.applications.map((application) => (
                      <li key={application}>{application}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* D. Pharos — Insights and Articles */}
        <div className="hp-usecases-articles">
          <div className="hp-usecases-articles-head">
            <div className="hp-usecases-articles-intro">
              <span className="hp-kicker hp-usecases-red">Ideas in Action</span>
              <h3 className="hp-h3 hp-usecases-articles-title">
                Perspectives on the Intelligent Enterprise.
              </h3>
              <p className="hp-usecases-articles-lead">
                Explore ideas, frameworks, and practical perspectives shaping the next generation of
                AI-native organizations.
              </p>
            </div>
            <Link to="/insights" className="hp-link hp-usecases-articles-link">
              <span>Visit Pharos</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="hp-usecases-articles-grid">
            {ARTICLE_PREVIEWS.map((article) => (
              <article
                key={article.id}
                className={`hp-usecases-article ${article.featured ? 'hp-usecases-article--featured' : ''}`}
                aria-labelledby={`hp-usecases-article-${article.id}-title`}
              >
                <div className="hp-usecases-article-media">
                  <div className="hp-usecases-article-image" style={{ aspectRatio: '16 / 9' }}>
                    <img
                      src={article.image.src}
                      alt={article.image.alt}
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                </div>

                <div className="hp-usecases-article-body">
                  <div className="hp-usecases-article-meta">
                    <span className="hp-usecases-article-category">{article.category}</span>
                    <span className="hp-usecases-article-note">Sample preview</span>
                  </div>

                  <h4
                    id={`hp-usecases-article-${article.id}-title`}
                    className={`hp-usecases-article-title ${article.featured ? 'hp-usecases-article-title--featured' : ''}`}
                  >
                    {article.title}
                  </h4>
                  <p className="hp-usecases-article-excerpt">{article.excerpt}</p>

                  <div className="hp-usecases-article-foot">
                    <Link to="/insights" className="hp-link hp-usecases-article-read">
                      <span>Read in Pharos</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default UseCasesSection;

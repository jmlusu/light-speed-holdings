import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

import { PlacedMedia } from './PlacedMedia';
import { WHATWEDO_IMAGES } from './media';

interface CompanyBuilderSectionProps {
  theme: 'light' | 'dark';
}

interface BuilderCapability {
  title: string;
  items: string[];
}

const BUILDER_CAPABILITIES: BuilderCapability[] = [
  {
    title: 'Venture Design & Validation',
    items: [
      'Opportunity identification',
      'Market and business-model analysis',
      'Venture strategy and positioning',
      'Business architecture',
      'Product definition and validation',
    ],
  },
  {
    title: 'AI-Native Business Architecture',
    items: [
      'AI-native operating models',
      'Agentic organisational structures',
      'Human-AI collaboration frameworks',
      'Governance and control systems',
      'Digital business infrastructure',
    ],
  },
  {
    title: 'Product & Platform Development',
    items: [
      'AI-powered applications',
      'SaaS platforms',
      'Intelligent digital products',
      'Custom AI solutions',
      'Data-driven platforms',
    ],
  },
  {
    title: 'AI Workforce & Agentic Systems',
    items: [
      'AI agents and agent teams',
      'Multi-agent workflows',
      'Intelligent orchestration',
      'Human-in-the-loop processes',
      'Autonomous workflow systems',
    ],
  },
  {
    title: 'Venture Launch & Operations',
    items: [
      'MVP development',
      'Technology deployment',
      'Operating infrastructure',
      'Business process automation',
      'Continuous optimisation',
    ],
  },
  {
    title: 'Venture Growth & Scale',
    items: [
      'Scalable technology architecture',
      'AI-enabled operations',
      'Product evolution',
      'Performance intelligence',
      'Operational scaling',
    ],
  },
];

/**
 * Section 2 — the flagship. AI Company Builder and AI Venture Studios are the
 * central proposition, so this is the largest, darkest, most deliberate block
 * on the page. The navy surface is fixed in both themes as the brand anchor.
 */
export const CompanyBuilderSection: React.FC<CompanyBuilderSectionProps> = () => {
  const tone = 'dark' as const;

  return (
    <section
      id="ai-company-builder"
      className="wwd-band wwd-band--navy wwd-flagship"
      aria-labelledby="wwd-flagship-title"
    >
      <div className="wwd-wrap">
        <header className="wwd-section-head wwd-section-head--split">
          <div>
            <span className="wwd-kicker">Flagship capability</span>
            <h2 id="wwd-flagship-title" className="wwd-h2">
              We Don&rsquo;t Just Advise on the Future. We Build It.
            </h2>
          </div>
          <p className="wwd-lead">
            LightSpeed brings together venture strategy, business architecture, AI agents, software
            engineering, data infrastructure, and operational design to create businesses built for
            the AI era.
          </p>
        </header>

        <div className="wwd-flagship-media">
          <PlacedMedia
            slot="ai-company-builder"
            ratio="16 / 9"
            tone={tone}
            className="wwd-flagship-main"
            subject="The AI Company Builder in action: a venture's strategy, product, agent workforce and operating infrastructure assembled as one working system."
            image={WHATWEDO_IMAGES.companyBuilder}
          />

          <div className="wwd-flagship-side">
            <PlacedMedia
              slot="ai-venture-studio"
              ratio="16 / 9"
              tone={tone}
              subject="An AI Venture Studio use case: a venture thesis moving through validation, business architecture, product build and launch."
              image={WHATWEDO_IMAGES.ventureStudio}
            />
            <p className="wwd-flagship-side-note">
              <span className="wwd-label">AI Venture Studio</span>
              A dedicated venture track: thesis, validation, business architecture, product build,
              launch and operating infrastructure — carried by one team.
            </p>
          </div>
        </div>

        <div className="wwd-flagship-cap-head">
          <span className="wwd-label">What the AI Company Builder includes</span>
          <span className="wwd-rule" aria-hidden="true" />
          <span className="wwd-index">Six integrated workstreams</span>
        </div>

        <div className="wwd-capabilities">
          {BUILDER_CAPABILITIES.map((capability, index) => (
            <article className="wwd-capability" key={capability.title}>
              <span className="wwd-capability-num" aria-hidden="true">
                {String(index + 1).padStart(2, '0')}
              </span>
              <div>
                <h3 className="wwd-capability-title">{capability.title}</h3>
                <ul className="wwd-capability-list">
                  {capability.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>

        <div className="wwd-flagship-cta">
          <Link to="/contact" className="wwd-btn wwd-btn--primary">
            <span>Start a Venture Conversation</span>
            <ArrowRight aria-hidden="true" />
          </Link>
          <a href="#what-we-build" className="wwd-link">
            <span>See what we deliver</span>
            <ArrowRight aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default CompanyBuilderSection;

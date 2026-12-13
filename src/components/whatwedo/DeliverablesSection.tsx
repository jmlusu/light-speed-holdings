import React from 'react';

import { PlacedMedia, type PlacedImage } from './PlacedMedia';
import { WHATWEDO_IMAGES } from './media';

interface Deliverable {
  layout: 'a' | 'b' | 'c' | 'd' | 'e' | 'f';
  slot: string;
  ratio: string;
  title: string;
  description: string;
  outputs: string[];
  subject: string;
  image?: PlacedImage;
}

/**
 * Section 3 — a rich editorial gallery of six deliverable categories.
 * Asymmetric image composition with title overlay and subtle hover interactions.
 */
export const DeliverablesSection: React.FC<{ theme: 'light' | 'dark' }> = () => {
  const tone = 'light' as const;

  const DELIVERABLES: Deliverable[] = [
    {
      layout: 'a',
      slot: 'ai-companies-ventures',
      ratio: '16 / 10',
      title: 'AI Companies & Ventures',
      description:
        'New AI-native businesses designed as operating companies from the outset — not pilots bolted onto an existing structure.',
      outputs: [
        'AI-native business ventures',
        'Venture concepts and business models',
        'Digital-first operating companies',
        'Venture launch architectures',
      ],
      subject:
        'A newly formed AI-native venture: its business model, brand, product and operating structure presented as one company.',
      image: WHATWEDO_IMAGES.aiCompaniesVentures,
    },
    {
      layout: 'b',
      slot: 'ai-products-platforms',
      ratio: '4 / 3',
      title: 'AI Products & Platforms',
      description:
        'Working products and platforms where AI is part of the product, not a feature added at the end.',
      outputs: [
        'AI-powered SaaS products',
        'Custom AI applications',
        'Digital platforms',
        'Intelligent enterprise applications',
      ],
      subject:
        'An AI-powered product or SaaS platform interface, shown as a real working product rather than a concept screen.',
      image: WHATWEDO_IMAGES.aiProductsPlatforms,
    },
    {
      layout: 'c',
      slot: 'ai-agent-workforce',
      ratio: '1 / 1',
      title: 'AI Agents & Workforce Systems',
      description:
        'Specialised agents and agent teams with defined roles, permissions, orchestration and human approval paths.',
      outputs: [
        'Custom AI agents',
        'Multi-agent systems',
        'AI workforce architectures',
        'Automated business workflows',
      ],
      subject:
        'A deployed AI workforce: specialised agents, orchestration paths and human approval points arranged as a coherent operating team.',
      image: WHATWEDO_IMAGES.aiAgentWorkforce,
    },
    {
      layout: 'd',
      slot: 'intelligent-enterprise-systems',
      ratio: '16 / 9',
      title: 'Enterprise Intelligence',
      description:
        'The data foundations, knowledge systems and analytical layers that turn enterprise information into usable intelligence.',
      outputs: [
        'Data platforms',
        'Enterprise knowledge systems',
        'Decision intelligence solutions',
        'Business intelligence architectures',
      ],
      subject:
        'An intelligent enterprise system: integrated data foundations, knowledge retrieval and decision-support layers visible as one architecture.',
      image: WHATWEDO_IMAGES.intelligentEnterpriseSystems,
    },
    {
      layout: 'e',
      slot: 'intelligent-operations',
      ratio: '4 / 3',
      title: 'Intelligent Operations',
      description:
        'Operating processes rebuilt around automation, agentic workflows and connected enterprise systems.',
      outputs: [
        'Automated operating processes',
        'Agentic workflows',
        'AI-enabled service delivery',
        'Integrated enterprise systems',
      ],
      subject:
        'Intelligent operations in practice: automated processes, agentic workflows and connected systems supporting live service delivery.',
      image: WHATWEDO_IMAGES.useCaseAiSaas1,
    },
    {
      layout: 'f',
      slot: 'strategy-architecture',
      ratio: '16 / 10',
      title: 'Strategy & Architecture',
      description:
        'The decisions, blueprints and governance that make an AI-native operating model executable.',
      outputs: [
        'AI transformation roadmaps',
        'Enterprise AI strategies',
        'Target operating models',
        'Technology architecture blueprints',
        'AI governance frameworks',
      ],
      subject:
        'A strategy and architecture deliverable: a target operating model, technology blueprint and governance framework laid out as an executive reference.',
      image: WHATWEDO_IMAGES.useCaseAiStrategyTransformation,
    },
  ];

  return (
    <section
      id="what-we-build"
      className="wwd-band wwd-band--paper"
      aria-labelledby="wwd-deliverables-title"
    >
      <div className="wwd-wrap">
        <header className="wwd-section-head wwd-section-head--split">
          <div>
            <span className="wwd-kicker">What we build</span>
            <h2 id="wwd-deliverables-title" className="wwd-h2">
              From Ambition to Assets.
            </h2>
          </div>
          <p className="wwd-lead">
            The tangible outputs of a LightSpeed engagement: companies, products, agent systems,
            data platforms, intelligent operations and the strategy that connects them.
          </p>
        </header>

        <div className="wwd-deliverables">
          {DELIVERABLES.map((item, index) => (
            <article
              key={item.slot}
              className={`wwd-deliverable wwd-deliverable--${item.layout}`}
              aria-labelledby={`wwd-deliverable-${item.layout}-title`}
              style={{
                transition: 'transform 200ms ease, box-shadow 200ms ease',
                ':hover': {
                  transform: 'translateY(-4px)',
                  boxShadow: '0 12px 32px rgba(0,0,0,0.15)',
                },
              }}
            >
              <div className="wwd-deliverable-media">
                <PlacedMedia
                  slot={item.slot}
                  ratio={item.ratio}
                  tone={tone}
                  subject={item.subject}
                  image={item.image}
                  className="wwd-deliverable-image"
                />
              </div>

              <div className="wwd-deliverable-body">
                <div className="wwd-deliverable-meta">
                  <span className="wwd-index" aria-hidden="true">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className="wwd-deliverable-label">
                    {item.title}
                  </span>
                </div>
                <h3 id={`wwd-deliverable-${item.layout}-title`} className="wwd-h3">
                  {item.title}
                </h3>
                <p className="wwd-body">{item.description}</p>
                <ul className="wwd-output-list" aria-label={`${item.title} outputs`}>
                  {item.outputs.map((output) => (
                    <li key={output}>{output}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default DeliverablesSection;

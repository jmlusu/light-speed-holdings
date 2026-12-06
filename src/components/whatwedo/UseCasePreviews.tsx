import React from 'react';

import { PlacedMedia, type PlacedImage } from './PlacedMedia';
import { WHATWEDO_IMAGES } from './media';

interface UseCasePreviewsProps {
  theme: 'light' | 'dark';
}

interface UseCasePreview {
  slot: string;
  title: string;
  challenge: string;
  solution: string;
  outcome: string;
  subject: string;
  image?: PlacedImage;
}

const USE_CASES: UseCasePreview[] = [
  {
    slot: 'usecase-ai-company',
    title: 'Building an AI-native company',
    challenge: 'A new venture needs an operating model before it has a team, systems or processes.',
    solution:
      'Design the business, agent workforce, product and operating infrastructure as one venture.',
    outcome: 'A launch-ready venture blueprint and operating architecture.',
    subject:
      'An AI-native company being assembled: business model, agent workforce, product and operating infrastructure.',
    image: WHATWEDO_IMAGES.useCaseAiCompany,
  },
  {
    slot: 'usecase-ai-saas',
    title: 'Launching an AI-powered SaaS venture',
    challenge:
      'A product idea needs validation, architecture and a route to a working platform.',
    solution:
      'Validate the business model, define the product, and build the platform with AI-native operations.',
    outcome: 'A working SaaS product and launch architecture.',
    subject:
      'An AI-powered SaaS product launch: product interface, platform architecture and go-to-market structure.',
    image: WHATWEDO_IMAGES.useCaseAiSaas,
  },
  {
    slot: 'usecase-ai-workforce',
    title: 'Deploying an AI workforce for business operations',
    challenge:
      'Operational work is constrained by manual coordination and specialist bottlenecks.',
    solution:
      'Design specialised agents, orchestration and human approval paths around real business functions.',
    outcome: 'A governed AI workforce architecture and deployed workflows.',
    subject:
      'An AI workforce inside a business: specialised agents, orchestration and human oversight across operational functions.',
    image: WHATWEDO_IMAGES.useCaseAiWorkforce,
  },
  {
    slot: 'usecase-enterprise-automation',
    title: 'Automating complex enterprise workflows',
    challenge: 'Multi-step processes span systems, teams and approvals.',
    solution:
      'Map the workflow, build agentic automation, and connect the systems it depends on.',
    outcome: 'An automated workflow with defined human checkpoints.',
    subject:
      'A complex enterprise workflow being automated across systems, teams and approval points.',
    image: WHATWEDO_IMAGES.useCaseEnterpriseAutomation,
  },
  {
    slot: 'usecase-data-intelligence',
    title: 'Developing an intelligent data platform',
    challenge: 'Decisions rely on fragmented data and slow reporting.',
    solution:
      'Build the data foundations, pipelines and analytical layer that make trusted information available.',
    outcome: 'An integrated data platform and decision-ready reporting.',
    subject:
      'An intelligent data platform: integrated pipelines, trusted data foundations and decision-ready reporting.',
    image: WHATWEDO_IMAGES.useCaseDataIntelligence,
  },
  {
    slot: 'usecase-decision-support',
    title: 'Building AI-powered decision-support systems',
    challenge:
      'Teams need faster, better-grounded decisions without losing accountability.',
    solution:
      'Combine enterprise knowledge, retrieval and agent reasoning behind a governed decision interface.',
    outcome: 'A decision-support system with traceable sources and human authority.',
    subject:
      'An AI-powered decision-support system: enterprise knowledge, retrieved evidence and human authority in one interface.',
    image: WHATWEDO_IMAGES.useCaseDataDecisionIntelligence,
  },
  {
    slot: 'usecase-operating-model',
    title: "Transforming an organisation's operating model",
    challenge: 'AI adoption is isolated and the operating model has not changed.',
    solution:
      'Redesign roles, processes, governance and technology around an AI-native operating model.',
    outcome: 'A target operating model and an implementation roadmap.',
    subject:
      'An organisation redesigning its operating model: roles, processes, governance and technology moving toward AI-native operations.',
    image: WHATWEDO_IMAGES.useCaseIntelligentBusinessOperations,
  },
  {
    slot: 'usecase-multi-agent',
    title: 'Creating multi-agent business processes',
    challenge:
      'Complex work needs several specialised roles to coordinate reliably.',
    solution:
      'Design agent teams, task graphs, memory and escalation paths for a defined business process.',
    outcome: 'A multi-agent process architecture and working orchestration.',
    subject:
      'A multi-agent business process: specialised agent roles, task graphs, shared memory and escalation paths.',
    image: WHATWEDO_IMAGES.useCaseAiAgentsWorkflows,
  },
];

/**
 * Section 7 — practical applications. Every entry is an editorial preview:
 * no client names, testimonials, results or completed-project claims.
 */
export const UseCasePreviews: React.FC<UseCasePreviewsProps> = () => {
  const tone = 'light' as const;

  return (
    <section
      id="use-cases"
      className="wwd-band wwd-band--paper"
      aria-labelledby="wwd-usecases-title"
    >
      <div className="wwd-wrap">
        <header className="wwd-section-head wwd-section-head--split">
          <div>
            <span className="wwd-kicker">Use cases &amp; applications</span>
            <h2 id="wwd-usecases-title" className="wwd-h2">
              What This Looks Like in Practice.
            </h2>
          </div>
          <p className="wwd-lead">
            Eight practical applications of LightSpeed&rsquo;s capabilities, from building an
            AI-native company to transforming an established operating model.
          </p>
        </header>

        <p className="wwd-notice">
          All examples below are editorial previews. No client names, testimonials, performance
          statistics or completed projects are implied. Editorial illustrations accompany five
          previews; the remaining image slots are reserved for approved case-study imagery.
        </p>

        <div className="wwd-usecases">
          {USE_CASES.map((useCase, index) => (
            <article
              key={useCase.slot}
              className="wwd-usecase"
              aria-labelledby={`wwd-usecase-${useCase.slot}-title`}
            >
              <div className="wwd-usecase-media">
                <PlacedMedia
                  slot={useCase.slot}
                  ratio="16 / 9"
                  tone={tone}
                  subject={useCase.subject}
                  image={useCase.image}
                />
              </div>

              <div className="wwd-usecase-body">
                <div className="wwd-usecase-meta">
                  <span className="wwd-index" aria-hidden="true">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className="wwd-label">Editorial preview</span>
                </div>
                <h3
                  id={`wwd-usecase-${useCase.slot}-title`}
                  className="wwd-h4"
                >
                  {useCase.title}
                </h3>

                <dl className="wwd-usecase-detail">
                  <div>
                    <dt>Business challenge</dt>
                    <dd>{useCase.challenge}</dd>
                  </div>
                  <div>
                    <dt>LightSpeed solution</dt>
                    <dd>{useCase.solution}</dd>
                  </div>
                  <div>
                    <dt>Tangible outcome</dt>
                    <dd>{useCase.outcome}</dd>
                  </div>
                </dl>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default UseCasePreviews;

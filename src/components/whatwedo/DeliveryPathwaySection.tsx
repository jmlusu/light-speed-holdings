import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

import { PlacedMedia } from './PlacedMedia';
import { WHATWEDO_IMAGES } from './media';

interface DeliveryPathwaySectionProps {
  theme: 'light' | 'dark';
}

interface DeliveryStage {
  title: string;
  description: string;
  deliverable: string;
}

const STAGES: DeliveryStage[] = [
  {
    title: 'Discover',
    description: 'Understand the opportunity, the organisation and the outcomes that matter.',
    deliverable: 'Opportunity brief, stakeholder map and outcome definition.',
  },
  {
    title: 'Architect',
    description: 'Design the business, technology, data and AI architecture as one system.',
    deliverable: 'Target operating model and architecture blueprint.',
  },
  {
    title: 'Build',
    description: 'Develop the products, platforms, agents and intelligent systems.',
    deliverable: 'Working product, platform and agent components.',
  },
  {
    title: 'Integrate',
    description: 'Connect systems, processes, data and people into the operating model.',
    deliverable: 'Connected systems and governed integrations.',
  },
  {
    title: 'Deploy',
    description: 'Put working solutions into operation with the right controls and approvals.',
    deliverable: 'Deployed capability with governance in place.',
  },
  {
    title: 'Evolve',
    description: 'Monitor performance, optimise the system and scale what works.',
    deliverable: 'Measurement, optimisation and scale plan.',
  },
];

/**
 * Section 6 — the delivery pathway. A concise six-stage journey, with the
 * HAOMTGV operating model referenced as the governance and execution
 * framework rather than presented as the page's subject.
 */
export const DeliveryPathwaySection: React.FC<DeliveryPathwaySectionProps> = ({ theme }) => {
  const tone = theme === 'light' ? 'light' : 'dark';

  return (
    <section
      id="how-we-deliver"
      className="wwd-band wwd-band--theme"
      aria-labelledby="wwd-delivery-title"
    >
      <div className="wwd-wrap">
        <header className="wwd-section-head wwd-section-head--split">
          <div>
            <span className="wwd-kicker">How we deliver</span>
            <h2 id="wwd-delivery-title" className="wwd-h2">
              From First Conversation to Working System.
            </h2>
          </div>
          <p className="wwd-lead">
            One governed path from an initial opportunity or business challenge to a deployed,
            functioning solution — then continuous improvement.
          </p>
        </header>

        <ol className="wwd-pathway">
          {STAGES.map((stage, index) => (
            <li className="wwd-stage" key={stage.title}>
              <span className="wwd-stage-num">Stage {String(index + 1).padStart(2, '0')}</span>
              <h3 className="wwd-stage-title">{stage.title}</h3>
              <p className="wwd-stage-copy">{stage.description}</p>
              <span className="wwd-stage-deliverable">{stage.deliverable}</span>
            </li>
          ))}
        </ol>

        <PlacedMedia
          slot="delivery-lifecycle"
          ratio="21 / 9"
          tone={tone}
          className="wwd-delivery-media"
          subject="A six-stage delivery lifecycle: discovery, architecture, build, integration, deployment and continuous evolution."
          image={WHATWEDO_IMAGES.deliveryLifecycle}
        />

        <div className="wwd-delivery-note">
          <p className="wwd-small">
            Supported by HAOMTGV, LightSpeed&rsquo;s governance and execution framework for
            human-led, agent-operated work.
          </p>
          <Link to="/haomtgv" className="wwd-link">
            <span>Explore the operating model</span>
            <ArrowRight aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default DeliveryPathwaySection;

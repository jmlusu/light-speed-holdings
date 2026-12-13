import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

import { PlacedMedia } from './PlacedMedia';
import { WHATWEDO_IMAGES } from './media';

interface TransformationSectionProps {
  theme: 'light' | 'dark';
}

const COVERAGE = [
  'AI strategy and transformation',
  'Enterprise AI architecture',
  'Business process intelligence',
  'Intelligent automation',
  'Data engineering and integration',
  'AI-powered decision systems',
  'Agentic workflows',
  'AI governance and responsible deployment',
  'Legacy process modernisation',
  'Human-AI operating models',
];

const SHIFT_ROWS = [
  {
    before: 'Work waits in queues, handoffs and email approvals.',
    after: 'Agent-assisted workflows with defined human approval points.',
  },
  {
    before: 'Data and reporting live in disconnected systems.',
    after: 'Integrated data foundations and decision intelligence.',
  },
  {
    before: 'AI sits in isolated pilots that never reach operations.',
    after: 'Governed AI embedded in live business processes.',
  },
  {
    before: 'The operating model is revisited annually, if at all.',
    after: 'Operations monitored, optimised and scaled continuously.',
  },
];

/**
 * Section 4 — AI transformation and intelligent systems for established
 * organisations. Cinematic full-width visual with before/after comparison.
 */
export const TransformationSection: React.FC<TransformationSectionProps> = ({ theme }) => {
  const tone = theme === 'light' ? 'light' : 'dark';

  return (
    <section
      id="ai-transformation"
      className="wwd-band wwd-band--theme"
      aria-labelledby="wwd-transformation-title"
    >
      <div className="wwd-wrap">
        <header className="wwd-section-head wwd-section-head--split">
          <div>
            <span className="wwd-kicker">AI transformation & intelligent systems</span>
            <h2 id="wwd-transformation-title" className="wwd-h2">
              Transform How Your Organisation Works.
            </h2>
          </div>
          <p className="wwd-lead">
            We work with organisations of all sizes to redesign operations, build intelligent
            systems, and move toward AI-native operating models — with working systems, not
            theoretical transformation frameworks.
          </p>
        </header>

        <div className="wwd-transform-grid">
          <div className="wwd-transform-copy">
            <span className="wwd-label">What we cover</span>
            <ul className="wwd-cover-list">
              {COVERAGE.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p className="wwd-transform-note">
              The emphasis is measurable operational improvement, working systems and
              implementation — not a transformation framework that never leaves the slide.
            </p>
          </div>

          <div className="wwd-transform-media">
            <PlacedMedia
              slot="ai-transformation"
              ratio="16 / 9"
              tone={tone}
              subject="An established organisation moving toward an AI-native operating model: leadership, processes, data and intelligent systems shown in transition."
              image={WHATWEDO_IMAGES.aiTransformation}
            />
          </div>
        </div>

        <div className="wwd-shift">
          <div className="wwd-shift-head">
            <span className="wwd-kicker">The operational shift</span>
            <h3 className="wwd-h3">From legacy process to intelligent operations.</h3>
          </div>

          <PlacedMedia
            slot="before-after-operations"
            ratio="21 / 9"
            tone={tone}
            subject="A before-and-after transformation visual: traditional, queue-driven operations on one side and an intelligent, AI-enabled operating model on the other."
            image={WHATWEDO_IMAGES.beforeAfterOperations}
          />

          <div className="wwd-shift-grid">
            <div className="wwd-shift-col">
              <span className="wwd-label">Traditional operations</span>
              <ul>
                {SHIFT_ROWS.map((row) => (
                  <li key={row.before}>{row.before}</li>
                ))}
              </ul>
            </div>
            <div className="wwd-shift-col">
              <span className="wwd-label">AI-enabled operations</span>
              <ul>
                {SHIFT_ROWS.map((row) => (
                  <li key={row.after}>{row.after}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="wwd-flagship-cta">
          <Link to="/contact" className="wwd-btn wwd-btn--primary">
            <span>Discuss a Transformation</span>
            <ArrowRight aria-hidden="true" />
          </Link>
          <Link to="/ai-assessment" className="wwd-link">
            <span>Take the AI readiness assessment</span>
            <ArrowRight aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default TransformationSection;

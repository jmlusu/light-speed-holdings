import React from 'react';

const HIGHLIGHTS = [
  {
    num: '01',
    title: 'Human Authority',
    lead: 'Strategic intent and boundary definition keep human directors in control of commercial objectives, risk limits, and budgets.',
  },
  {
    num: '02',
    title: 'Orchestration',
    lead: 'The orchestrator turns intent into a directed task graph with explicit checkpoints, preserving deterministic execution paths.',
  },
  {
    num: '03',
    title: 'Persistent Memory',
    lead: 'Contextual knowledge retrieval from isolated memory for compliance rules, historical precedents, and context vectors.',
  },
];

/**
 * Editorial index: a fixed heading-and-image rail beside three numbered
 * arguments. Deliberately not cards — hairlines and scale carry the structure.
 */
export const Highlights: React.FC = () => (
  <section className="hp-section hp-light" aria-labelledby="hp-highlights-title">
    <div className="hp-wrap hp-highlights">
      <div className="hp-highlights-aside">
        <div className="hp-highlights-head">
          <div className="hp-kicker-row">
            <span className="hp-dot" aria-hidden="true" />
            <span className="hp-kicker hp-red">Pharos Highlights</span>
          </div>
          <h2 id="hp-highlights-title" className="hp-h2">
            Governed Agentic Operations
          </h2>
        </div>

        <figure className="hp-highlights-photo">
          <div className="hp-media">
            <img
              src="/assets/images/governance_control_room_1793432692511.avif"
              alt="Operators working inside a governance control room"
              loading="lazy"
            />
          </div>
          <figcaption className="hp-media-caption hp-muted-light">
            <span>Governance Control Room</span>
            <span>Human in the loop</span>
          </figcaption>
        </figure>
      </div>

      <div>
        {HIGHLIGHTS.map((item) => (
          <article key={item.num} className="hp-row">
            <span className="hp-row-num">{item.num}</span>
            <h3 className="hp-row-title">{item.title}</h3>
            <p className="hp-row-body">{item.lead}</p>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export default Highlights;

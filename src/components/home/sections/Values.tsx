import React from 'react';

const VALUES = [
  { title: 'AI-Native First', body: 'We design AI into the execution model from the start.' },
  {
    title: 'Human Authority & Accountability',
    body: 'Agents execute; people decide. Human accountability remains explicit.',
  },
  {
    title: 'Evidence Over Claims',
    body: 'We prioritize measurable results, empirical validation, and transparent reporting.',
  },
  {
    title: 'Governance by Design',
    body: 'Compliance checks, audit records, and approval gates form part of the architecture.',
  },
  {
    title: 'Security & Trust',
    body: 'We use enterprise security controls, data residency options, and tenant isolation by default.',
  },
  {
    title: 'Continuous Learning',
    body: 'We design systems and agents to improve from operational feedback.',
  },
];

/** Six principles as a numbered ledger — large numerals, no cards. */
export const Values: React.FC = () => (
  <section className="hp-section hp-dark" aria-labelledby="hp-values-title">
    <div className="hp-wrap">
      <div className="hp-values-head">
        <div>
          <div className="hp-kicker-row">
            <span className="hp-dot" aria-hidden="true" />
            <span className="hp-kicker hp-red">Our Values // The Principles That Govern Us</span>
          </div>
          <h2 id="hp-values-title" className="hp-h2">
            Operating Principles for AI-Native Work
          </h2>
        </div>
        <span className="hp-index hp-tertiary-dark">06 PRINCIPLES</span>
      </div>

      <div className="hp-values-grid">
        {VALUES.map((value, index) => (
          <article key={value.title} className="hp-value">
            <span className="hp-value-num" aria-hidden="true">
              {String(index + 1).padStart(2, '0')}
            </span>
            <h3 className="hp-value-title">{value.title}</h3>
            <p className="hp-value-body">{value.body}</p>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export default Values;

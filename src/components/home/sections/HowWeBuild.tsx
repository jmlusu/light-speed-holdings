import React from 'react';

const DIFFERENTIATORS = [
  {
    title: 'AI-Native Company Builder',
    body: 'We redesign workflows around governed agent execution rather than adding chatbots to existing processes.',
  },
  {
    title: 'HAOMTGV Architecture',
    body: 'Our seven-layer framework defines how orchestration, memory, tools, and governance work together under deterministic controls.',
    featured: true,
  },
  {
    title: 'Governed Autonomous Workforces',
    body: 'Configurable teams, from one agent upward, execute complex tasks without autonomous privilege escalation.',
  },
  {
    title: 'Cryptographic Accountability',
    body: 'The system records agent actions, tool calls, and human approvals in a tamper-evident SHA-256 audit ledger.',
  },
  {
    title: 'African Context, Global Standards',
    body: 'We design for mobile money, data residency, and connectivity constraints in African markets while applying enterprise security controls.',
  },
];

/**
 * Five differentiators, with HAOMTGV promoted to a full-width dark plate inside
 * the light spread. The architecture model is held at the right as a plate.
 */
export const HowWeBuild: React.FC = () => (
  <section className="hp-section hp-light" aria-labelledby="hp-build-title">
    <div className="hp-wrap hp-build-grid">
      <div>
        <div className="hp-build-head">
          <div className="hp-kicker-row">
            <span className="hp-dot" aria-hidden="true" />
            <span className="hp-kicker hp-red">Differentiation // The LightSpeed Advantage</span>
          </div>
          <h2 id="hp-build-title" className="hp-h2">
            How We Build Governed AI Operations
          </h2>
        </div>

        <div className="hp-build-list">
          {DIFFERENTIATORS.map((item, index) => (
            <article
              key={item.title}
              className={`hp-build-item ${item.featured ? 'hp-build-item-featured' : ''}`}
            >
              <span className="hp-build-num">{String(index + 1).padStart(2, '0')}</span>
              <h3 className="hp-build-title">{item.title}</h3>
              <p className="hp-build-body">{item.body}</p>
              {item.featured && (
                <div className="hp-build-letters" aria-hidden="true">
                  {'HAOMTGV'.split('').map((letter, i) => (
                    <span key={i}>{letter}</span>
                  ))}
                </div>
              )}
            </article>
          ))}
        </div>
      </div>

      <figure className="hp-build-media">
        <div className="hp-media">
          <img
            src="/assets/images/haomtgv_pillars_pure_1793817037872.avif"
            alt="Seven-pillar operating architecture model"
            loading="lazy"
          />
        </div>
        <figcaption className="hp-media-caption hp-muted-light">
          <span>Seven-Pillar Architecture</span>
          <span>Configurable client implementations</span>
        </figcaption>
      </figure>
    </div>
  </section>
);

export default HowWeBuild;

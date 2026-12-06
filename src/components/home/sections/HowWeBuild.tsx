import React from 'react';

const DIFFERENTIATORS = [
  {
    title: 'Built for AI from Day One',
    body: 'Most companies simply bolt a basic chatbot onto old, slow workflows. We design your core operations from the ground up so AI agents do the heavy lifting under strict company policies.',
  },
  {
    title: 'HAOMTGV Architecture',
    body: 'Unchecked AI can be erratic, which is a major liability. Our seven-part framework controls how AI accesses company memory, uses business software, and follows rules, ensuring consistent, reliable performance every time.',
    featured: true,
  },
  {
    title: 'AI Teams That Stay in Their Lane',
    body: 'We deploy a single AI worker or scale up to an entire digital department to handle complex projects. Every agent operates with strictly defined permissions and cannot promote itself or access sensitive data without authorization.',
  },
  {
    title: 'Cryptographic Accountability',
    body: 'Every time an AI takes action, uses a tool, or receives human sign-off, the system locks that event into a permanent, tamper-evident SHA-256 audit ledger.',
  },
  {
    title: 'African Context, Global Standards',
    body: 'We design systems that handle mobile money, fluctuating internet connectivity, and local data residency laws across Africa, while meeting the enterprise security and compliance standards.',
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

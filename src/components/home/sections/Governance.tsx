import React from 'react';

const PILLARS = [
  {
    title: 'Zero-Trust Agent Boundaries',
    body: 'Agents run in sandboxed boundaries with least-privilege API access and no raw credential exposure.',
  },
  {
    title: 'Tenant-Isolated Memory',
    body: 'Tenant boundaries keep organisational memory and prompt data separate. Client data does not train public models.',
  },
  {
    title: '5-Tier Human Approval Matrix',
    body: 'Configurable approval gates queue high-impact financial, legal, or constitutional decisions for human review.',
  },
  {
    title: 'Cryptographic Audit Trails',
    body: 'Agent actions, approvals, and state changes generate SHA-256 sealed audit records for compliance review.',
  },
];

const TIERS = ['01', '02', '03', '04', '05'];

/**
 * Trust as architecture: the five-tier ladder is drawn at poster scale, with the
 * four controls set as a hairline grid over a dimmed governance plate.
 */
export const Governance: React.FC = () => (
  <section className="hp-section hp-dark hp-governance" aria-labelledby="hp-governance-title">
    <div className="hp-governance-bg" aria-hidden="true">
      <img src="/assets/images/pharos_ai_governance_1793514972204.avif" alt="" loading="lazy" />
    </div>

    <div className="hp-wrap">
      <div className="hp-governance-head">
        <div>
          <div className="hp-kicker-row">
            <span className="hp-dot" aria-hidden="true" />
            <span className="hp-kicker hp-red">Governance &amp; Trust // Auditable by Design</span>
          </div>
          <h2 id="hp-governance-title" className="hp-h2">
            Governance for Autonomous Systems
          </h2>
        </div>

        <p className="hp-body">
          LightSpeed enforces a five-tier human approval matrix. Low-risk tasks can execute
          automatically. Financial, legal, or structural actions stop for explicit human
          authorization.
        </p>
      </div>

      <div className="hp-ladder" aria-label="Five-tier human approval matrix">
        <div className="hp-ladder-top">
          <span>Low-risk: automatic execution</span>
          <span>High-impact: explicit human authorization</span>
        </div>
        <div className="hp-ladder-bars" aria-hidden="true">
          {TIERS.map((tier) => (
            <div key={tier} className="hp-ladder-bar">
              <span />
              <b>TIER {tier}</b>
            </div>
          ))}
        </div>
      </div>

      <div className="hp-pillars">
        {PILLARS.map((pillar) => (
          <article key={pillar.title} className="hp-pillar">
            <h3>{pillar.title}</h3>
            <p>{pillar.body}</p>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export default Governance;

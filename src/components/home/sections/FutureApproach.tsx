import React from 'react';

/** Future-facing statement held inside a full-bleed architectural frame. */
export const FutureApproach: React.FC = () => (
  <section className="hp-future hp-dark" aria-labelledby="hp-future-title">
    <div className="hp-future-media" aria-hidden="true">
      <img
        src="/assets/images/modular_agent_architecture_1793818142394.avif"
        alt=""
        loading="lazy"
      />
    </div>
    <div className="hp-future-scrim" aria-hidden="true" />

    <div className="hp-wrap hp-future-inner">
      <span className="hp-kicker hp-red">
        Future-Facing Approach // Evolving Operating Capability
      </span>
      <h2 id="hp-future-title" className="hp-h2">
        Building Sovereign Agentic Capability
      </h2>
      <p className="hp-body-lg">
        LightSpeed Holdings Limited™ continues to develop sovereign AI capability in Africa. We
        contribute to open agent standards through OpenCode, publish Pharos policy frameworks for
        SADC regional integration, and build modular agent teams that adapt to changing enterprise
        requirements without proprietary vendor lock-in.
      </p>
      <div className="hp-future-tags">
        <span>Open Agent Standards</span>
        <span>Pharos Policy Frameworks</span>
        <span>SADC Regional Integration</span>
        <span>Modular Agent Teams</span>
      </div>
    </div>
  </section>
);

export default FutureApproach;

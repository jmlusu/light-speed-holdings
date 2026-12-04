import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { ARCHITECTURE_DIMENSIONS } from '../../haomtgv/HaomtgvUnifiedArchitecture';

// Homepage shorthand labels; the canonical HAOMTGV titles remain unchanged for other pages.
const SHORT_LABELS: Record<string, string> = {
  'Human Authority': 'Human',
  'Persistent Memory': 'Memory',
  'Sandboxed Tools': 'Tools',
  'Transverse Governance': 'Governance',
  'Measured Value': 'Value',
};

const shortLabel = (title: string): string => SHORT_LABELS[title] ?? title;

/**
 * The operating architecture, rebuilt as a legible infographic: a transverse
 * governance rule, then the seven dimensions as a single numbered spine.
 * No miniature UI text, no nested dashboard mockups.
 */
export const Framework: React.FC = () => (
  <section id="haomtgv-architecture" className="hp-section hp-dark" aria-labelledby="hp-framework-title">
    <div className="hp-wrap">
      <div className="hp-framework-head">
        <div>
          <div className="hp-kicker-row">
            <span className="hp-dot" aria-hidden="true" />
            <span className="hp-kicker hp-red">HAOMTGV Framework</span>
          </div>
          <h2 id="hp-framework-title" className="hp-h2">
            The H-A-O-M-T-G-V Framework
          </h2>
        </div>

        <div className="hp-framework-intro">
          <p className="hp-body">
            HAOMTGV is the operating architecture behind the LightSpeed AI-Native Company Builder.
            Humans authorize, agents act, orchestration orders, memory persists, tools stay
            sandboxed, governance gates, and value is verified. Seven connected dimensions form an
            auditable, scalable enterprise system.
          </p>
          <Link to="/haomtgv" className="hp-link">
            HAOMTGV Framework
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>

      <div className="hp-govbar" aria-label="Governance applies across every dimension">
        <span className="hp-govbar-letter" aria-hidden="true">
          G
        </span>
        <div className="hp-govbar-text">
          <span>Transverse Governance</span>
          <span>Applies across every dimension</span>
        </div>
      </div>

      <div className="hp-layers">
        {ARCHITECTURE_DIMENSIONS.map((layer, index) => (
          <article key={layer.id} className="hp-layer">
            <span className="hp-layer-letter" aria-hidden="true">
              {layer.letter}
            </span>
            <span className="hp-layer-num">{String(index + 1).padStart(2, '0')}</span>
            <h3 className="hp-layer-title">{shortLabel(layer.title)}</h3>
            <p className="hp-layer-body">{layer.tagline}</p>
          </article>
        ))}
      </div>

      <p className="hp-feedback">
        <strong>Value</strong>
        <span aria-hidden="true">→</span>
        <strong>Human</strong>
        <span>Outcome feedback &amp; strategy refinement</span>
      </p>

      <figure className="hp-framework-photo">
        <div className="hp-media">
          <img
            src="/assets/images/agent_network_topology_1793816821318.avif"
            alt="Agent network topology suspended inside an architectural atrium"
            loading="lazy"
          />
        </div>
        <figcaption className="hp-media-caption hp-tertiary-dark">
          <span>Agent Network Topology</span>
          <span>Architecture as operating environment</span>
        </figcaption>
      </figure>
    </div>
  </section>
);

export default Framework;

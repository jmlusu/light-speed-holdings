import React from 'react';

/**
 * Schematic diagrams for the HAOMTGV page.
 *
 * These are real vector diagrams, not decorative artwork: each node, arrow and
 * gate corresponds to a relationship the page states in text. The SVG versions
 * are shown from the tablet breakpoint up; below that, the same relationships
 * are rendered as ordered HTML lists so the labels stay legible on phones.
 */

const SVG_CLASS = 'hgv-svg';

export const SYSTEM_ROLES = [
  {
    letter: 'H',
    name: 'Human authority',
    relationship: 'Defines intent, sets boundaries, and holds final decision authority.',
  },
  {
    letter: 'A',
    name: 'Agent execution',
    relationship: 'Receives delegated responsibilities inside an explicit scope.',
  },
  {
    letter: 'O',
    name: 'Orchestration',
    relationship: 'Routes tasks, information, and checkpoints across the workflow.',
  },
  {
    letter: 'M',
    name: 'Memory',
    relationship: 'Supplies relevant context before an agent acts.',
  },
  {
    letter: 'T',
    name: 'Tools',
    relationship: 'Carries approved actions into data and external systems.',
  },
  {
    letter: 'G',
    name: 'Governance',
    relationship: 'Applies policy, approvals, and audit evidence at every transition.',
  },
  {
    letter: 'V',
    name: 'Value',
    relationship: 'Measures outcomes and feeds them back into the next decision.',
  },
] as const;

export const EXECUTION_STEPS = [
  {
    title: 'Human intent and authorisation',
    detail: 'A named person defines the objective, the boundary, and the authority to proceed.',
  },
  {
    title: 'Agent assignment',
    detail: 'Specialised agents are delegated scoped responsibilities inside their charters.',
  },
  {
    title: 'Orchestration',
    detail: 'The workflow is decomposed into ordered tasks with explicit checkpoints.',
  },
  {
    title: 'Memory retrieval',
    detail: 'Relevant context and prior decisions are recalled before work proceeds.',
  },
  {
    title: 'Controlled execution',
    detail: 'Agents act only through authorised tools and permitted data boundaries.',
  },
  {
    title: 'Governance checks',
    detail: 'Policy, risk classification, and human approval are applied at the decision point.',
  },
  {
    title: 'Outcome measurement',
    detail: 'Cost, latency, quality, adoption, and operational results are recorded as evidence.',
  },
] as const;

const ArrowDefs: React.FC = () => (
  <defs>
    <marker id="hgv-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M0 0L10 5L0 10z" className="hgv-arrow-head" />
    </marker>
    <marker id="hgv-arrow-accent" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M0 0L10 5L0 10z" className="hgv-arrow-head hgv-arrow-head--accent" />
    </marker>
    <marker id="hgv-arrow-flow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M0 0L10 5L0 10z" className="hgv-arrow-head hgv-arrow-head--flow" />
    </marker>
  </defs>
);

const Gate: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x="-7" y="-7" width="14" height="14" transform="rotate(45)" className="hgv-sys-gate" />
    <text x="0" y="3.5" textAnchor="middle" className="hgv-sys-gate-label">
      G
    </text>
  </g>
);

/**
 * Three-principle relationship diagram: authority commands, governed execution
 * performs, measurement reports back. The red diamond marks the approval point
 * where execution returns to human authority.
 */
export const ThesisDiagram: React.FC = () => (
  <svg
    className={SVG_CLASS}
    viewBox="0 0 660 232"
    role="img"
    aria-label="Human authority defines intent, governed execution performs the work through an approval point, and measurable value reports evidence back to human authority."
  >
    <ArrowDefs />

    <g className="hgv-sys-node hgv-sys-node--authority">
      <rect x="16" y="52" width="186" height="104" />
      <text x="34" y="86" className="hgv-sys-node-letter hgv-sys-node-letter--accent">
        01
      </text>
      <text x="34" y="110" className="hgv-sys-node-name">
        HUMAN AUTHORITY
      </text>
      <text x="34" y="132" className="hgv-sys-node-role">
        Direction · boundaries · accountability
      </text>
    </g>

    <g className="hgv-sys-node hgv-sys-node--execution">
      <rect x="248" y="52" width="186" height="104" />
      <text x="266" y="86" className="hgv-sys-node-letter">
        02
      </text>
      <text x="266" y="110" className="hgv-sys-node-name">
        GOVERNED EXECUTION
      </text>
      <text x="266" y="132" className="hgv-sys-node-role">
        Workflows · tools · approvals
      </text>
    </g>

    <g className="hgv-sys-node hgv-sys-node--value">
      <rect x="480" y="52" width="164" height="104" />
      <text x="498" y="86" className="hgv-sys-node-letter">
        03
      </text>
      <text x="498" y="110" className="hgv-sys-node-name">
        MEASURABLE VALUE
      </text>
      <text x="498" y="132" className="hgv-sys-node-role">
        Evidence · outcomes · improvement
      </text>
    </g>

    <path d="M202 104H248" className="hgv-sys-path" markerEnd="url(#hgv-arrow)" />
    <path d="M434 104H480" className="hgv-sys-path" markerEnd="url(#hgv-arrow)" />

    {/* Evidence returns to the authority that set the intent. */}
    <path
      d="M562 156V196H109V156"
      className="hgv-sys-path hgv-sys-path--flow"
      markerEnd="url(#hgv-arrow-flow)"
    />
    <text x="330" y="214" textAnchor="middle" className="hgv-sys-path-label">
      evidence informs the next decision
    </text>

    <Gate x={225} y={104} />
  </svg>
);

/**
 * Integrated system diagram: governance is drawn as the enclosing control
 * layer with approval gates on every transition, and value feeds a visible
 * loop back into human authority.
 */
export const SystemDiagram: React.FC = () => (
  <div className="hgv-diagram hgv-diagram--desktop">
    <svg
      className={SVG_CLASS}
      viewBox="0 0 1200 720"
      role="img"
      aria-label="Integrated HAOMTGV system: human authority defines intent for orchestration, which delegates to agents, retrieves memory, executes through controlled tools, and measures value inside an enclosing governance control layer. Value feeds back into human authority."
    >
      <ArrowDefs />

      <rect x="40" y="48" width="1120" height="600" className="hgv-sys-boundary" />
      <path d="M64 48V38h0" className="hgv-sys-tick" />
      <text x="64" y="28" className="hgv-sys-eyebrow">
        GOVERNANCE CONTROL LAYER · POLICY · APPROVAL · AUDIT
      </text>

      {/* Nodes */}
      <g className="hgv-sys-node hgv-sys-node--authority">
        <rect x="90" y="110" width="250" height="110" />
        <text x="112" y="146" className="hgv-sys-node-letter hgv-sys-node-letter--accent">
          H
        </text>
        <text x="112" y="170" className="hgv-sys-node-name">
          HUMAN AUTHORITY
        </text>
        <text x="112" y="194" className="hgv-sys-node-role">
          Intent · accountability · final decision
        </text>
      </g>

      <g className="hgv-sys-node hgv-sys-node--execution">
        <rect x="430" y="250" width="240" height="120" />
        <text x="452" y="286" className="hgv-sys-node-letter">
          O
        </text>
        <text x="452" y="310" className="hgv-sys-node-name">
          ORCHESTRATION
        </text>
        <text x="452" y="334" className="hgv-sys-node-role">
          Task routing · checkpoints
        </text>
      </g>

      <g className="hgv-sys-node">
        <rect x="760" y="100" width="230" height="100" />
        <text x="782" y="136" className="hgv-sys-node-letter">
          A
        </text>
        <text x="782" y="160" className="hgv-sys-node-name">
          AGENTS
        </text>
        <text x="782" y="184" className="hgv-sys-node-role">
          Scoped execution roles
        </text>
      </g>

      <g className="hgv-sys-node">
        <rect x="760" y="240" width="230" height="90" />
        <text x="782" y="274" className="hgv-sys-node-letter">
          M
        </text>
        <text x="782" y="298" className="hgv-sys-node-name">
          MEMORY
        </text>
        <text x="782" y="320" className="hgv-sys-node-role">
          Persistent context
        </text>
      </g>

      <g className="hgv-sys-node">
        <rect x="760" y="380" width="230" height="90" />
        <text x="782" y="414" className="hgv-sys-node-letter">
          T
        </text>
        <text x="782" y="438" className="hgv-sys-node-name">
          TOOLS
        </text>
        <text x="782" y="460" className="hgv-sys-node-role">
          Authorised actions
        </text>
      </g>

      <g className="hgv-sys-node hgv-sys-node--value">
        <rect x="430" y="510" width="240" height="90" />
        <text x="452" y="544" className="hgv-sys-node-letter">
          V
        </text>
        <text x="452" y="568" className="hgv-sys-node-name">
          VALUE
        </text>
        <text x="452" y="590" className="hgv-sys-node-role">
          Cost · latency · quality · adoption
        </text>
      </g>

      {/* Human intent into orchestration */}
      <path d="M340 165H385V290H430" className="hgv-sys-path" markerEnd="url(#hgv-arrow)" />
      <text x="340" y="150" className="hgv-sys-path-label">
        intent
      </text>

      {/* Orchestration delegates to agents */}
      <path d="M670 280L760 152" className="hgv-sys-path" markerEnd="url(#hgv-arrow)" />
      <text x="672" y="228" className="hgv-sys-path-label">
        delegation
      </text>

      {/* Agents return results */}
      <path d="M760 180L672 320" className="hgv-sys-path hgv-sys-path--muted" markerEnd="url(#hgv-arrow)" />

      {/* Orchestration and memory: context / recall */}
      <path d="M670 300H760" className="hgv-sys-path hgv-sys-path--flow" markerEnd="url(#hgv-arrow-flow)" />
      <text x="676" y="292" className="hgv-sys-path-label">
        context
      </text>
      <path d="M760 316H670" className="hgv-sys-path hgv-sys-path--flow" markerEnd="url(#hgv-arrow-flow)" />

      {/* Controlled execution */}
      <path d="M670 350L760 420" className="hgv-sys-path" markerEnd="url(#hgv-arrow)" />
      <text x="672" y="404" className="hgv-sys-path-label">
        actions
      </text>

      {/* Outcomes into value */}
      <path d="M550 370V510" className="hgv-sys-path" markerEnd="url(#hgv-arrow)" />
      <text x="560" y="440" className="hgv-sys-path-label">
        outcomes
      </text>

      {/* Value feedback into human authority */}
      <path d="M430 555H66V165H90" className="hgv-sys-path hgv-sys-path--flow" markerEnd="url(#hgv-arrow-flow)" />
      <text x="56" y="470" transform="rotate(-90 56 470)" className="hgv-sys-path-label">
        feedback
      </text>

      {/* Approval gates on every transition */}
      <Gate x={385} y={290} />
      <Gate x={715} y={250} />
      <Gate x={712} y={402} />
      <Gate x={550} y={470} />
      <Gate x={66} y={480} />
    </svg>

    <div className="hgv-diagram-legend" aria-hidden="true">
      <span>
        <i className="hgv-key hgv-key--authority" /> Human authority
      </span>
      <span>
        <i className="hgv-key hgv-key--execution" /> Governed execution
      </span>
      <span>
        <i className="hgv-key hgv-key--gate" /> Approval gate
      </span>
      <span>
        <i className="hgv-key hgv-key--feedback" /> Measurement feedback
      </span>
    </div>
  </div>
);

export const SystemRolesMobile: React.FC = () => (
  <ol className="hgv-diagram hgv-diagram--mobile hgv-roles">
    {SYSTEM_ROLES.map((role) => (
      <li key={role.letter}>
        <span className="hgv-roles-letter">{role.letter}</span>
        <div>
          <span className="hgv-roles-name">{role.name}</span>
          <p>{role.relationship}</p>
        </div>
      </li>
    ))}
  </ol>
);

/**
 * Closed-loop execution diagram: seven operating stations, a governance
 * decision point, a hold/rework branch, and a return path carrying measured
 * outcomes into the next cycle.
 */
export const ExecutionLoopDiagram: React.FC = () => {
  const xs = [110, 270, 430, 590, 750, 910, 1070];
  const y = 210;

  return (
    <div className="hgv-diagram hgv-diagram--desktop">
      <svg
        className={SVG_CLASS}
        viewBox="0 0 1200 560"
        role="img"
        aria-label="Closed-loop execution: human intent, agent assignment, orchestration, memory retrieval, controlled tool execution, governance checks, and outcome measurement, with a hold-and-return branch at governance and a feedback path from measurement back to the next cycle."
      >
        <ArrowDefs />

        {/* Stage track */}
        <path
          d={`M${xs[0]} ${y}H${xs[6]}`}
          className="hgv-loop-track"
        />

        {/* Return path from outcome measurement */}
        <path d={`M${xs[6]} ${y + 70}V400H${xs[0]}V${y + 28}`} className="hgv-loop-return" markerEnd="url(#hgv-arrow-flow)" />
        <text x="600" y="432" textAnchor="middle" className="hgv-loop-label">
          measured outcomes inform the next cycle
        </text>

        {/* Governance hold / rework branch */}
        <path d={`M${xs[5]} ${y - 28}V96H${xs[1]}V${y - 28}`} className="hgv-loop-branch" markerEnd="url(#hgv-arrow-accent)" />
        <text x={xs[5] + 12} y="112" className="hgv-loop-label hgv-loop-label--accent">
          hold · rework
        </text>

        {xs.map((x, index) => {
          const isGovernance = index === 5;
          return (
            <g key={x} className={isGovernance ? 'hgv-loop-station hgv-loop-station--gate' : 'hgv-loop-station'}>
              {isGovernance ? (
                <path d={`M${x} ${y - 24}L${x + 24} ${y}L${x} ${y + 24}L${x - 24} ${y}Z`} className="hgv-loop-shape" />
              ) : (
                <circle cx={x} cy={y} r="24" className="hgv-loop-shape" />
              )}
              <text x={x} y={y + 4} textAnchor="middle" className="hgv-loop-index">
                {String(index + 1).padStart(2, '0')}
              </text>
            </g>
          );
        })}

        {[
          'Human intent',
          'Agent assignment',
          'Orchestration',
          'Memory context',
          'Tool execution',
          'Governance checks',
          'Outcome measurement',
        ].map((label, index) => (
          <text key={label} x={xs[index]} y={y + 58} textAnchor="middle" className="hgv-loop-stage-label">
            {label}
          </text>
        ))}
      </svg>

      <div className="hgv-diagram-legend" aria-hidden="true">
        <span>
          <i className="hgv-key hgv-key--execution" /> Operating station
        </span>
        <span>
          <i className="hgv-key hgv-key--gate" /> Human decision point
        </span>
        <span>
          <i className="hgv-key hgv-key--feedback" /> Feedback path
        </span>
      </div>
    </div>
  );
};

import type { DimensionLetter } from './marks';

export interface Dimension {
  letter: DimensionLetter;
  name: string;
  /** Canonical definition — do not edit without updating the framework. */
  definition: string;
  /** How the dimension is realised in the operating architecture. */
  mechanism: string;
}

/**
 * The seven HAOMTGV dimensions, in canonical order.
 *
 * Order and definitions are fixed by the framework. The `mechanism` line names
 * the concrete control already used in the platform (approval tiers, tool
 * boundary, audit chain, and so on); it adds no new claim.
 */
export const DIMENSIONS: readonly Dimension[] = [
  {
    letter: 'H',
    name: 'Human',
    definition:
      'People establish intent, own outcomes, and retain final decision authority. Agents propose; humans decide what ships.',
    mechanism:
      'Named human accountability, revocable delegation, and cryptographic sign-off on anything irreversible.',
  },
  {
    letter: 'A',
    name: 'Agents',
    definition:
      'Specialised AI roles operate with explicit responsibilities, defined scopes, tools, and approval thresholds.',
    mechanism:
      'Each role is chartered in the company registry with a domain scope, a permission boundary, and least-privilege access.',
  },
  {
    letter: 'O',
    name: 'Orchestration',
    definition:
      'Deterministic coordination of tasks, information, and decisions across operational workflows.',
    mechanism:
      'Task graphs, a message bus, and deterministic routing keep work checkpointed rather than improvised.',
  },
  {
    letter: 'M',
    name: 'Memory',
    definition:
      'Persistent contextual state enables agents to recall relevant information across long-running work.',
    mechanism:
      'Enterprise memory persists context across cycles, so relevant history is retrieved before an agent acts.',
  },
  {
    letter: 'T',
    name: 'Tools',
    definition:
      'Controlled execution environments provide agents with authorised access to APIs, data, and external actions.',
    mechanism:
      'The canonical seven-tool boundary rejects anything outside the approved set, inside isolated execution limits.',
  },
  {
    letter: 'G',
    name: 'Governance',
    definition:
      'A continuous control layer incorporates approval policies, audit evidence, risk classification, and human accountability.',
    mechanism:
      'Five-tier approval gates, policy-as-code, and circuit breakers apply at every transition, not only at the end.',
  },
  {
    letter: 'V',
    name: 'Value',
    definition:
      'Business performance is measured through cost, latency, quality, adoption, and operational outcomes.',
    mechanism:
      'KPI collectors, drift telemetry, and immutable audit chains report outcomes as evidence rather than opinion.',
  },
] as const;

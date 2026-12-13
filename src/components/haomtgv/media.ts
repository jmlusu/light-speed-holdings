import heroArchitecture from '../../assets/images/haomtgv-hero-architecture.webp';
import hero from '../../assets/images/haomtgv-hero.webp';
import towerStack from '../../assets/images/haomtgv-tower-one.webp';
import towerPhilosophy from '../../assets/images/haomtgv-tower-version2.webp';
import towerBranded from '../../assets/images/haomtgv-tower.webp';
import humanAuthority from '../../assets/images/haomtgv-human-authority.webp';
import agentOrchestration from '../../assets/images/haomtgv-agent-orchestration.webp';
import sevenDimensions from '../../assets/images/haomtgv-seven-dimensions.webp';
import governanceControl from '../../assets/images/haomtgv-governance-control.webp';
import closedLoopExecution from '../../assets/images/haomtgv-closed-loop-execution.webp';
import enterpriseApplication from '../../assets/images/haomtgv-enterprise-application.webp';
import closingVision from '../../assets/images/haomtgv-closing-vision.webp';

export interface HaomtgvImage {
  /** Vite-resolved asset URL. */
  src: string;
  /** Meaningful alternative text describing the image, not the slot. */
  alt: string;
  /** Intrinsic dimensions, recorded so the browser reserves the right space. */
  width: number;
  height: number;
  /** Optional frame ratio override, e.g. "4 / 5". */
  ratio?: string;
}

/**
 * Approved HAOMTGV imagery.
 *
 * The eight assets live in `src/assets/images/` under their canonical
 * `haomtgv-*.webp` names. Replace an asset by swapping the import here and
 * The assets live in `src/assets/images/` under their canonical
 * `haomtgv-*` names. Replace an asset by swapping the import here and
 * updating the alt text and dimensions — no component changes required.
 */
export const HAOMTGV_IMAGES = {
  hero: {
    src: heroArchitecture,
    src: hero,
    alt: 'Seven interconnected architectural structures forming one operating architecture, with a central human-authority element and connected intelligence, orchestration and governance layers.',
    width: 1344,
    height: 756,
    ratio: '16 / 9',
  },
  /** Primary hero plate: the seven-layer stack as one connected system. */
  towerStack: {
    src: towerStack,
    alt: 'Seven illuminated architectural layers — human, agents, orchestration, memory, tools, governance and value — stacked and wired together as one operating system.',
    width: 1408,
    height: 768,
    ratio: '1408 / 768',
  },
  /** Section 02: the annotated operating-philosophy plate. */
  towerPhilosophy: {
    src: towerPhilosophy,
    alt: 'Annotated HAOMTGV operating philosophy: human strategic leadership at the top, autonomous digital workers beneath it, and coordinated action, context, tools and measurable value described layer by layer.',
    width: 1024,
    height: 1024,
    ratio: '1 / 1',
  },
  /** Section 03: the branded seven-layer tower used as the central reference. */
  towerBranded: {
    src: towerBranded,
    alt: 'The LightSpeed operating philosophy as seven stacked layers — human purpose, agents, orchestration, memory, tools, governance and value — above the line "7 Layers. One System."',
    width: 1024,
    height: 1024,
    ratio: '1 / 1',
  },
  humanAuthority: {
    src: humanAuthority,
    alt: 'A single decision-maker inside a modern architectural environment, connected to illuminated decision boundaries and controlled delegation paths.',
    width: 895,
    height: 1120,
    ratio: '4 / 5',
  },
  agentOrchestration: {
    src: agentOrchestration,
    alt: 'Specialised geometric nodes coordinated through structured, hierarchical information pathways in a multi-agent operating environment.',
    width: 1344,
    height: 756,
    ratio: '16 / 9',
  },
  sevenDimensions: {
    src: sevenDimensions,
    alt: 'Seven interdependent structural layers forming one unified operating architecture, with cross-cutting governance and a visible value feedback relationship.',
    width: 1344,
    height: 756,
    ratio: '16 / 9',
  },
  governanceControl: {
    src: governanceControl,
    alt: 'A structured control environment with layered access, checkpoints and decision boundaries connected to a central authority point.',
    width: 1344,
    height: 756,
    ratio: '16 / 9',
  },
  closedLoop: {
    src: closedLoopExecution,
    alt: 'A continuous architectural execution loop connecting human intent, delegated execution, governance checkpoints and measured outcomes.',
    width: 1344,
    height: 756,
    ratio: '16 / 9',
  },
  enterpriseApplication: {
    src: enterpriseApplication,
    alt: 'An intelligent enterprise environment where people, interconnected spaces, operational infrastructure and embedded digital intelligence operate as one system.',
    width: 1344,
    height: 756,
    ratio: '16 / 9',
  },
  closingVision: {
    src: closingVision,
    alt: 'An expansive architectural environment extending toward a luminous horizon, with structured pathways connecting operational spaces into a unified whole.',
    width: 1493,
    height: 640,
    ratio: '21 / 9',
  },
} satisfies Record<string, HaomtgvImage>;

export type HaomtgvImageKey = keyof typeof HAOMTGV_IMAGES;
export type HaomtgvImageKey = keyof typeof HAOMTGV_IMAGES;

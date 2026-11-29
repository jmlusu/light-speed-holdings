import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import {
  ARCHITECTURE_DIMENSIONS,
  HaomtgvUnifiedArchitecture,
} from '../haomtgv/HaomtgvUnifiedArchitecture';
import { HaomtgvPipelineDiagram } from '../haomtgv/HaomtgvPipelineDiagram';

interface HAOMTGVArchitectureSectionProps {
  theme: 'light' | 'dark';
}

// Verbatim workflow copy from the canonical HAOMTGV framework page.
const JOURNEY_STEPS = [
  {
    step: '01',
    layer: 'Human Authority',
    letter: 'H',
    title: 'Strategic Intent & Boundary Definition',
    desc: 'Human directors define commercial objectives, risk limits, and budgets.',
  },
  {
    step: '02',
    layer: 'Orchestration',
    letter: 'O',
    title: 'Deterministic DAG Decomposition',
    desc: 'The orchestrator turns intent into a directed task graph with explicit checkpoints.',
  },
  {
    step: '03',
    layer: 'Persistent Memory',
    letter: 'M',
    title: 'Contextual Knowledge Retrieval',
    desc: 'The system queries isolated memory for context vectors, compliance rules, and historical precedents.',
  },
  {
    step: '04',
    layer: 'Configurable Agents',
    letter: 'A',
    title: 'Role-Bounded Task Execution',
    desc: 'Specialized agents perform scoped tasks and generate structured artifacts and diffs.',
  },
  {
    step: '05',
    layer: 'Sandboxed Tools',
    letter: 'T',
    title: 'Controlled External Invocation',
    desc: 'Sandboxed APIs and containerized kernels execute external transactions within credential limits.',
  },
  {
    step: '06',
    layer: 'Transverse Governance',
    letter: 'G',
    title: 'Human Gatekeeper Authorization',
    desc: 'Policy checks inspect outputs. Tiers 2-5 require human sign-off.',
  },
  {
    step: '07',
    layer: 'Measured Value',
    letter: 'V',
    title: 'Outcome Feedback & Strategy Refinement',
    desc: 'The system returns verified ROI, latency reduction, and quality metrics to human leadership.',
  },
];

export const HAOMTGVArchitectureSection: React.FC<HAOMTGVArchitectureSectionProps> = ({
  theme,
}) => {
  const isLight = theme === 'light';

  return (
    <section
      id="haomtgv-architecture"
      aria-label="HAOMTGV operating architecture"
      className={`relative w-full py-24 sm:py-32 px-6 lg:px-12 overflow-hidden transition-colors ${
        isLight ? 'bg-ls-grey-light text-ls-navy' : 'bg-[#070A40] text-white'
      }`}
    >
      <div className="max-w-7xl mx-auto">
        {/* Editorial split: explanation + seven dimensions left, visualization right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3">
              <span className="w-2 h-2 rounded-full bg-ls-red" />
              <span className="text-[11px] font-body font-bold tracking-[0.24em] uppercase text-ls-red">
                HAOMTGV Framework
              </span>
            </div>

            <h2 className={`mt-6 text-3xl sm:text-4xl lg:text-5xl font-bold font-display tracking-tight leading-[1.05] ${isLight ? 'text-ls-navy' : 'text-white'}`}>
              The H-A-O-M-T-G-V Framework
            </h2>

            <p className={`mt-6 text-sm sm:text-base leading-relaxed max-w-xl ${isLight ? 'text-ls-grey-ink' : 'text-slate-300'}`}>
              HAOMTGV is the operating architecture behind the LightSpeed AI-Native Company Builder. Humans authorize, agents act, orchestration orders, memory persists, tools stay sandboxed, governance gates, and value is verified. Seven connected dimensions form an auditable, scalable enterprise system.
            </p>

            <Link
              to="/haomtgv"
              className={`group mt-8 inline-flex items-center gap-2 text-xs font-bold tracking-widest uppercase ${isLight ? 'text-ls-cyan-ink' : 'text-ls-cyan'}`}
            >
              HAOMTGV Framework
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </Link>

            <div className={`mt-12 border-t ${isLight ? 'border-ls-navy/10' : 'border-white/10'}`}>
              {ARCHITECTURE_DIMENSIONS.map((dimension) => (
                <div
                  key={dimension.id}
                  className={`grid grid-cols-12 gap-4 items-baseline py-4 border-b ${isLight ? 'border-ls-navy/10' : 'border-white/10'}`}
                >
                  <span className={`col-span-2 text-sm font-bold tracking-widest ${dimension.accent === 'red' ? 'text-ls-red' : 'text-ls-cyan'}`}>
                    {dimension.letter}
                  </span>
                  <span className={`col-span-10 text-sm sm:text-base font-semibold font-display ${isLight ? 'text-ls-navy' : 'text-white'}`}>
                    {dimension.title}
                    <span className={`block mt-1 text-xs font-normal font-body ${isLight ? 'text-ls-grey-dark' : 'text-slate-400'}`}>
                      {dimension.tagline}
                    </span>
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7 lg:sticky lg:top-24">
            <HaomtgvUnifiedArchitecture theme={theme} />
          </div>
        </div>

        {/* Horizontal visual storytelling: the operating journey as a continuous row */}
        <div className={`mt-24 border-t pt-12 ${isLight ? 'border-ls-navy/10' : 'border-white/10'}`}>
          <div className="flex flex-wrap gap-x-3 gap-y-8">
            {JOURNEY_STEPS.map((item, index) => (
              <React.Fragment key={item.step}>
                <div className="w-[calc(50%-1.5rem)] sm:w-[calc(33.333%-1.5rem)] lg:w-[calc(14.285%-1.5rem)] min-w-[150px]">
                  <div className={`text-[11px] font-bold tracking-[0.2em] ${isLight ? 'text-ls-red' : 'text-ls-cyan'}`}>
                    {item.step}
                  </div>
                  <div className={`mt-3 text-xs font-bold uppercase tracking-wider ${isLight ? 'text-ls-navy' : 'text-white'}`}>
                    {item.letter} · {item.layer}
                  </div>
                  <div className={`mt-3 text-sm font-semibold leading-snug ${isLight ? 'text-ls-navy' : 'text-white'}`}>
                    {item.title}
                  </div>
                  <p className={`mt-2 text-xs leading-relaxed ${isLight ? 'text-ls-grey-dark' : 'text-slate-400'}`}>
                    {item.desc}
                  </p>
                </div>
                {index < JOURNEY_STEPS.length - 1 && (
                  <span className="hidden lg:block self-center text-ls-cyan/50" aria-hidden="true">→</span>
                )}
              </React.Fragment>
            ))}
          </div>
        </div>

        {/* Visual feature: closed-loop pipeline diagram as a wide editorial band */}
        <div className={`mt-24 border-t pt-12 ${isLight ? 'border-ls-navy/10' : 'border-white/10'}`}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-4">
              <p className={`text-lg sm:text-2xl font-bold font-display leading-snug ${isLight ? 'text-ls-navy' : 'text-white'}`}>
                HAOMTGV Closed-Loop AI Pipeline Diagram
              </p>
              <p className={`mt-4 text-sm leading-relaxed max-w-md ${isLight ? 'text-ls-grey-dark' : 'text-slate-400'}`}>
                Seven connected dimensions form an auditable, scalable enterprise system.
              </p>
            </div>
            <div className="lg:col-span-8">
              <HaomtgvPipelineDiagram theme={theme} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HAOMTGVArchitectureSection;

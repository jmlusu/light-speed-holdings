import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

interface WhatWeBuildSectionProps {
  theme: 'light' | 'dark';
}

interface Capability {
  index: string;
  name: string;
  description: string;
  to: string;
  linkLabel: string;
}

const CAPABILITIES: Capability[] = [
  {
    index: '01',
    name: 'AI Company Builder',
    description:
      'A governed builder that turns a written registry of roles into a working agent organisation — structure, reporting lines and permissions, generated rather than improvised.',
    to: '/what-we-do',
    linkLabel: 'What we do',
  },
  {
    index: '02',
    name: 'AI Venture Studios',
    description:
      'A venture track that carries a new business from thesis and validation through product build, launch and operating infrastructure, on shared governed foundations.',
    to: '/what-we-do',
    linkLabel: 'How we build',
  },
  {
    index: '03',
    name: 'Intelligent Operating Architecture',
    description:
      'The HAOMTGV model — seven layers that connect human authority to measured value, so an intelligent organisation has a constitution before it has scale.',
    to: '/haomtgv',
    linkLabel: 'The framework',
  },
  {
    index: '04',
    name: 'AI Agent Teams',
    description:
      'Role-bounded agents that own defined work inside written permissions, with human approval gates at the moments where consequence demands it.',
    to: '/haomtgv',
    linkLabel: 'How it is governed',
  },
  {
    index: '05',
    name: 'Enterprise Transformation',
    description:
      'Working systems for established organisations — strategy, operating models and AI capability designed to run inside real constraints, not as a slide deck.',
    to: '/what-we-do',
    linkLabel: 'Transformation work',
  },
  {
    index: '06',
    name: 'Research & Strategic Intelligence',
    description:
      'Pharos, the research practice that tests our thinking in public — on governed agentic AI, AI-native organisations and African digital development.',
    to: '/insights',
    linkLabel: 'Pharos',
  },
];

/**
 * What we build — a restrained editorial index of LightSpeed's core
 * capabilities. Each item names a capability, states the value it contributes
 * to the single LightSpeed proposition, and links to the page that carries the
 * detail. This section summarises; it does not duplicate the What We Do page.
 */
export const WhatWeBuildSection: React.FC<WhatWeBuildSectionProps> = ({ theme }) => {
  const isLight = theme === 'light';
  const bodyText = isLight ? 'text-ls-grey-ink' : 'text-slate-300';
  const headingInk = isLight ? 'text-ls-navy' : 'text-white';
  const accentInk = isLight ? 'text-ls-red-ink' : 'text-ls-red-bright';
  const rule = isLight ? 'border-ls-navy/15' : 'border-white/15';
  const linkInk = isLight ? 'text-ls-cyan-ink' : 'text-ls-cyan';

  return (
    <section
      id="what-we-build"
      className={`px-6 lg:px-12 py-20 lg:py-28 w-full overflow-hidden scroll-mt-28 ${
        isLight ? 'bg-ls-grey-light text-ls-navy' : 'bg-ls-navy-secondary text-white'
      }`}
      aria-label="What We Build"
    >
      <div className="max-w-7xl mx-auto space-y-12 lg:space-y-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-7 space-y-5">
            <span
              className={`inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.28em] ${accentInk}`}
            >
              <span className="w-2 h-2 bg-ls-red" aria-hidden="true" />
              What We Build
            </span>
            <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-[-0.03em] leading-[0.95] font-display">
              One proposition, built to work.
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className={`text-base md:text-lg leading-relaxed ${bodyText}`}>
              Company building, operating architecture and transformation — carried as one
              governed model, not a menu of disconnected services.
            </p>
          </div>
        </div>

        <div className={`border-t ${rule}`}>
          {CAPABILITIES.map((item) => (
            <div
              key={item.name}
              className={`grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 py-8 border-b ${rule} items-start`}
            >
              <div className="md:col-span-1">
                <span className={`text-[11px] font-bold tracking-[0.2em] ${accentInk}`}>
                  {item.index}
                </span>
              </div>
              <div className="md:col-span-4">
                <h3 className={`text-xl md:text-2xl font-bold tracking-[-0.01em] ${headingInk}`}>
                  {item.name}
                </h3>
              </div>
              <div className="md:col-span-5">
                <p className={`text-sm md:text-base leading-relaxed ${bodyText}`}>
                  {item.description}
                </p>
              </div>
              <div className="md:col-span-2 md:text-right">
                <Link
                  to={item.to}
                  className={`inline-flex items-center gap-2 text-xs font-bold tracking-[0.16em] uppercase hover:gap-3 transition-all ${linkInk}`}
                >
                  {item.linkLabel}
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhatWeBuildSection;

import React, { useState } from 'react';
import { SectionHeading } from '../site/SectionHeading';
import { User, Bot, GitBranch, HardDrive, Wrench, ShieldCheck, TrendingUp, Sparkles, Layers } from 'lucide-react';
import { Icon3D, Icon3DName } from '../common';

interface OperatingModelOverviewProps {
  theme?: 'light' | 'dark';
}

export const OperatingModelOverview: React.FC<OperatingModelOverviewProps> = ({ theme = 'dark' }) => {
  const isLight = theme === 'light';
  const [activePillar, setActivePillar] = useState<string | null>(null);

  const pillars: {
    letter: string;
    name: string;
    role: string;
    desc: string;
    icon: any;
    icon3d: Icon3DName;
    color: string;
    activeRing: string;
    tier: string;
  }[] = [
    {
      letter: 'H',
      name: 'Human Direction',
      role: 'Sovereign Leader',
      desc: 'Sets intent, defines policy limits, and retains final decision authority.',
      icon: User,
      icon3d: 'users',
      color: 'text-ls-red bg-ls-red/10 border-ls-red/30',
      activeRing: 'ring-2 ring-ls-red shadow-lg shadow-ls-red/20',
      tier: 'Sovereign Governance Tier',
    },
    {
      letter: 'A',
      name: 'Specialized Agents',
      role: 'Executing Units',
      desc: 'AI roles perform discrete subtasks within defined permissions.',
      icon: Bot,
      icon3d: 'intelligence',
      color: isLight
        ? 'text-ls-cyan-ink bg-ls-cyan/10 border-ls-cyan/30'
        : 'text-ls-cyan bg-ls-cyan/10 border-ls-cyan/30',
      activeRing: 'ring-2 ring-ls-cyan shadow-lg shadow-ls-cyan/20',
      tier: 'Execution Layer',
    },
    {
      letter: 'O',
      name: 'Orchestration Engine',
      role: 'Deterministic Router',
      desc: 'Breaks work into task graphs and manages dependencies.',
      icon: GitBranch,
      icon3d: 'orchestration',
      color: isLight
        ? 'text-ls-cyan-ink bg-ls-cyan/10 border-ls-cyan/30'
        : 'text-ls-cyan bg-ls-cyan/10 border-ls-cyan/30',
      activeRing: 'ring-2 ring-ls-cyan shadow-lg shadow-ls-cyan/20',
      tier: 'Coordination Layer',
    },
    {
      letter: 'M',
      name: 'Organizational Memory',
      role: 'Context Store',
      desc: 'A persistent vector database supplies long-term enterprise context.',
      icon: HardDrive,
      icon3d: 'memory',
      color: isLight
        ? 'text-ls-cyan-ink bg-ls-cyan/10 border-ls-cyan/30'
        : 'text-ls-cyan bg-ls-cyan/10 border-ls-cyan/30',
      activeRing: 'ring-2 ring-ls-cyan shadow-lg shadow-ls-cyan/20',
      tier: 'Persistent Context Store',
    },
    {
      letter: 'T',
      name: 'System Tools',
      role: 'Execution Sandboxes',
      desc: 'Isolated APIs and secure connectors perform external actions.',
      icon: Wrench,
      icon3d: 'tools',
      color: isLight
        ? 'text-ls-cyan-ink bg-ls-cyan/10 border-ls-cyan/30'
        : 'text-ls-cyan bg-ls-cyan/10 border-ls-cyan/30',
      activeRing: 'ring-2 ring-ls-cyan shadow-lg shadow-ls-cyan/20',
      tier: 'Execution Sandboxes',
    },
    {
      letter: 'G',
      name: 'Governance Control',
      role: '5-Tier Approval Gate',
      desc: 'Classifies risk and writes append-only SHA-256 audit records.',
      icon: ShieldCheck,
      icon3d: 'safe',
      color: 'text-ls-red bg-ls-red/10 border-ls-red/30',
      activeRing: 'ring-2 ring-ls-red shadow-lg shadow-ls-red/20',
      tier: 'Policy & Guardrail Matrix',
    },
    {
      letter: 'V',
      name: 'Measurable Value',
      role: 'Outcome Benchmark',
      desc: 'Tracks operating cost, turnaround against SLAs, and quality.',
      icon: TrendingUp,
      icon3d: 'chart',
      color: isLight
        ? 'text-ls-cyan-ink bg-ls-cyan/10 border-ls-cyan/30'
        : 'text-ls-cyan bg-ls-cyan/10 border-ls-cyan/30',
      activeRing: 'ring-2 ring-ls-cyan shadow-lg shadow-ls-cyan/20',
      tier: 'Economic Outcome Tier',
    },
  ];

  return (
    <section id="operating-model" className={`py-24 px-6 lg:px-12 relative overflow-hidden transition-colors duration-300 ${
      isLight ? 'bg-white text-ls-navy' : 'bg-[#070A40] text-white'
    }`}>
      <div className="max-w-7xl mx-auto relative z-10">
        <SectionHeading
          theme={theme}
          level="h1"
          eyebrow="AI-NATIVE ENGAGEMENT MODEL"
          title="From Problem to Measured Outcome."
          lead="From a real problem to a governed, measured AI capability — not from a pitch deck to a pilot that never ships."
        />

        {/* Interactive Architecture Visual Overview */}
        <figure className="relative mt-2 mb-12 h-64 sm:h-80 lg:h-96 overflow-hidden">
          <img
            src="/assets/images/modular_agent_architecture_1793818142394.avif"
            alt=""
            aria-hidden="true"
            className="w-full h-full object-cover"
            loading="lazy"
          />
          <figcaption className={`absolute inset-0 flex flex-col justify-end p-6 lg:p-8 ${
            isLight
              ? 'bg-gradient-to-t from-white via-white/60 to-transparent'
              : 'bg-gradient-to-t from-[#070A40] via-[#070A40]/50 to-transparent'
          }`}>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div className={`flex items-center gap-2 text-xs font-mono font-bold tracking-wider ${isLight ? 'text-ls-cyan-ink' : 'text-ls-cyan'}`}>
                <Layers className="w-4 h-4" />
                <span>INTERACTIVE SEVEN-PILLAR STACK</span>
              </div>
              <span className={`text-[11px] font-mono ${isLight ? 'text-slate-600' : 'text-slate-300'}`}>
                Hover or select a pillar to inspect its operating boundaries.
              </span>
            </div>
          </figcaption>
        </figure>

        <div className="grid grid-cols-7 border-y border-slate-200/20">
          {pillars.map((p) => {
            const isActive = activePillar === p.letter;
            return (
              <button
                key={p.letter}
                type="button"
                onMouseEnter={() => setActivePillar(p.letter)}
                onClick={() => setActivePillar(isActive ? null : p.letter)}
                aria-pressed={isActive}
                className={`group relative py-4 px-1 sm:px-3 text-center border-r border-slate-200/20 last:border-r-0 transition-colors cursor-pointer ${
                  isActive
                    ? isLight ? 'bg-ls-red/5' : 'bg-white/5'
                    : isLight ? 'hover:bg-ls-grey-light' : 'hover:bg-white/5'
                }`}
              >
                <span className={`block text-2xl sm:text-4xl font-black font-display leading-none transition-colors ${
                  isActive
                    ? isLight ? 'text-ls-red-ink' : 'text-ls-red-bright'
                    : isLight ? 'text-ls-navy/25' : 'text-white/25'
                }`}>
                  {p.letter}
                </span>
                <h4 className={`hidden sm:block text-[10px] font-bold font-display mt-2 leading-tight ${isLight ? 'text-ls-navy' : 'text-white'}`}>
                  {p.name}
                </h4>
                <span className={`hidden lg:block text-[9px] font-mono mt-0.5 truncate ${isLight ? 'text-slate-500' : 'text-ls-cyan'}`}>
                  {p.role}
                </span>
                <span className={`absolute inset-x-0 -bottom-px h-0.5 transition-colors ${
                  isActive ? 'bg-ls-red' : 'bg-transparent'
                }`} />
              </button>
            );
          })}
        </div>

        {/* Active Pillar Inspector Box */}
        {activePillar && (
          <div className="mt-12 animate-fadeIn text-left">
            {(() => {
              const selected = pillars.find((p) => p.letter === activePillar);
              if (!selected) return null;
              return (
                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-10 pt-8 border-t border-slate-200/20">
                  <div className="md:col-span-3 flex items-start gap-4">
                    <span className={`text-7xl font-black font-display leading-none ${
                      isLight ? 'text-ls-red/20' : 'text-ls-red-bright/20'
                    }`}>
                      {selected.letter}
                    </span>
                    <Icon3D name={selected.icon3d} size="sm" />
                  </div>
                  <div className="md:col-span-9">
                    <div className="flex flex-wrap items-center gap-3">
                      <span className={`font-mono text-xs font-bold px-2 py-0.5 rounded bg-ls-cyan/10 ${isLight ? 'text-ls-cyan-ink' : 'text-ls-cyan'}`}>
                        PILLAR {selected.letter}
                      </span>
                      <h4 className={`text-2xl sm:text-3xl font-black font-display ${isLight ? 'text-ls-navy' : 'text-white'}`}>
                        {selected.name} - {selected.role}
                      </h4>
                    </div>
                    <p className={`text-base leading-relaxed mt-3 max-w-3xl ${isLight ? 'text-slate-600' : 'text-slate-300'}`}>
                      {selected.desc}
                    </p>
                    <div className="mt-6">
                      <span className="text-[10px] font-mono uppercase px-2.5 py-1 rounded bg-ls-red/10 text-ls-red-ink border border-ls-red/20 font-bold">
                        {selected.tier}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })()}
          </div>
        )}

        {/* Detailed 7 Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-x-10 gap-y-12 mt-20 pt-10 border-t border-slate-200/20">
          {pillars.map((p, idx) => {
            const isHighlighted = activePillar === p.letter;
            const span = ['md:col-span-5', 'md:col-span-7', 'md:col-span-4', 'md:col-span-4', 'md:col-span-4', 'md:col-span-6', 'md:col-span-6'][idx];
            const accent = p.letter === 'H' || p.letter === 'G'
              ? isLight ? 'text-ls-red-ink' : 'text-ls-red-bright'
              : isLight ? 'text-ls-cyan-ink' : 'text-ls-cyan';
            return (
              <div
                key={p.letter}
                onMouseEnter={() => setActivePillar(p.letter)}
                className={`pt-6 border-t-2 transition-colors text-left flex flex-col justify-between cursor-pointer ${span} ${
                  isHighlighted
                    ? 'border-t-ls-cyan'
                    : isLight
                      ? 'border-t-slate-200 hover:border-t-ls-cyan/50'
                      : 'border-t-white/10 hover:border-t-ls-cyan/50'
                }`}
              >
                <div>
                  <div className="flex items-start justify-between mb-5">
                    <span className={`text-5xl sm:text-6xl font-black font-display leading-none transition-colors ${
                      isHighlighted ? accent : isLight ? 'text-ls-navy/15' : 'text-white/15'
                    }`}>
                      {p.letter}
                    </span>
                    <Icon3D name={p.icon3d} size="sm" />
                  </div>

                  <h3 className={`text-xl sm:text-2xl font-bold font-display mb-1 ${isLight ? 'text-ls-navy' : 'text-white'}`}>
                    {p.name}
                  </h3>

                  <span className={`text-[10px] font-mono block mb-3 ${isLight ? 'text-slate-500' : 'text-ls-cyan'}`}>
                    {p.role}
                  </span>

                  <p className={`text-sm leading-relaxed max-w-md ${isLight ? 'text-slate-600' : 'text-slate-300'}`}>
                    {p.desc}
                  </p>
                </div>

                <div className={`mt-8 pt-3 border-t text-[10px] font-mono flex items-center justify-between ${
                  isLight ? 'border-slate-200 text-slate-400' : 'border-white/10 text-slate-500'
                }`}>
                  <span>{p.tier}</span>
                  <span className={`font-bold ${isLight ? 'text-ls-cyan-ink' : 'text-ls-cyan'}`}>HAOMTGV</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default OperatingModelOverview;

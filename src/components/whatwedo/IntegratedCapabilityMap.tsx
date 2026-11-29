import React, { useState } from 'react';
import { SectionHeading } from '../site/SectionHeading';
import { Network, ArrowRight, Layers, CheckCircle2 } from 'lucide-react';

interface MappingRow {
  id: string;
  capability: string;
  primaryPillars: string[];
  connectionDescription: string;
}

const MAPPING_ROWS: MappingRow[] = [
  { id: 'map-1', capability: 'AI-Native Company Building', primaryPillars: ['H', 'O', 'V'], connectionDescription: 'Human direction starts company creation; Orchestration coordinates the workforce; Value measurement tracks ROI.' },
  { id: 'map-2', capability: 'Intelligent Workflow Automation', primaryPillars: ['A', 'T', 'G'], connectionDescription: 'Agents invoke tools under five-tier governance checks.' },
  { id: 'map-3', capability: 'Agentic Systems & Orchestration', primaryPillars: ['A', 'O', 'M'], connectionDescription: 'Orchestration coordinates agent networks with organizational memory.' },
  { id: 'map-4', capability: 'Enterprise AI Integration', primaryPillars: ['T', 'G'], connectionDescription: 'Risk-classified compliance checks secure API sandboxes and tool gateways.' },
  { id: 'map-5', capability: 'Organizational Memory & Knowledge', primaryPillars: ['M', 'A'], connectionDescription: 'Vector stores supply domain context for agent decisions.' },
  { id: 'map-6', capability: 'AI Governance & Decision Infrastructure', primaryPillars: ['G', 'H'], connectionDescription: 'Governance checks retain human approval authority for consequential decisions.' },
];

const ALL_PILLARS = [
  { code: 'H', label: 'Human Direction', role: 'Sovereign Authority' },
  { code: 'A', label: 'Specialized Agents', role: 'Task Execution' },
  { code: 'O', label: 'Orchestration Engine', role: 'Routing & State' },
  { code: 'M', label: 'Organizational Memory', role: 'Vector Grounding' },
  { code: 'T', label: 'System Tools', role: 'Sandboxed Integrations' },
  { code: 'G', label: 'Governance Control', role: '5-Tier Approvals' },
  { code: 'V', label: 'Measurable Value', role: 'Continuous Optimization' },
];

interface IntegratedCapabilityMapProps {
  theme?: 'light' | 'dark';
}

export const IntegratedCapabilityMap: React.FC<IntegratedCapabilityMapProps> = ({ theme = 'dark' }) => {
  const isLight = theme === 'light';
  const [selectedCap, setSelectedCap] = useState<string>('map-1');

  const activeRow = MAPPING_ROWS.find((r) => r.id === selectedCap) || MAPPING_ROWS[0];

  return (
    <section id="capability-map" className={`py-24 px-6 lg:px-12 relative overflow-hidden transition-colors duration-300 ${
      isLight ? 'bg-white text-ls-navy' : 'bg-[#070A40] text-white'
    }`}>
      <div className="max-w-7xl mx-auto relative z-10">
        <SectionHeading
          theme={theme}
          eyebrow="ARCHITECTURE MATRIX"
          title="How Six Capabilities Connect to HAOMTGV"
          lead="Select a practice area to see which HAOMTGV pillars it uses."
        />

        {/* Interactive Topology Visualizer — asymmetric editorial grid */}
        <div className="mt-16">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-10 border-b border-slate-200/20">
            <div className="flex items-center gap-2.5 text-xs font-mono font-bold tracking-wider text-ls-cyan">
              <Network className="w-4 h-4" />
              <span>DYNAMIC MAPPING GRAPH: SELECT A PRACTICE AREA</span>
            </div>
            <div className="flex items-center gap-4 text-[11px] font-mono">
              <span className="flex items-center gap-1.5 text-ls-red font-bold">
                <span className="w-2.5 h-2.5 rounded-full bg-ls-red inline-block" />
                Sovereign / Governance
              </span>
              <span className="flex items-center gap-1.5 text-ls-cyan font-bold">
                <span className="w-2.5 h-2.5 rounded-full bg-ls-cyan inline-block" />
                Coordinated Architecture
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left: Capability index — hairline editorial list */}
            <div className="lg:col-span-4">
              <span className="text-[10px] font-mono uppercase tracking-widest text-slate-400 block mb-4">
                Enterprise Capabilities (Select to trace)
              </span>
              {MAPPING_ROWS.map((row, i) => {
                const isSelected = row.id === selectedCap;
                return (
                  <button
                    key={row.id}
                    onClick={() => setSelectedCap(row.id)}
                    className={`w-full py-4 text-left transition-all cursor-pointer flex items-center justify-between gap-3 group border-b ${
                      isSelected
                        ? isLight
                          ? 'border-ls-navy text-ls-navy'
                          : 'border-ls-cyan text-white'
                        : isLight
                          ? 'border-slate-200 text-ls-navy hover:border-ls-navy/40'
                          : 'border-white/10 text-slate-300 hover:border-white/30'
                    }`}
                  >
                    <div className="flex items-start gap-4 min-w-0">
                      <span className={`text-2xl font-black font-display leading-none transition-colors ${
                        isSelected ? 'text-ls-cyan' : 'text-slate-400/50'
                      }`}>0{i + 1}</span>
                      <div className="min-w-0">
                        <h4 className={`text-sm font-bold font-display leading-tight ${isSelected ? 'font-black' : ''}`}>{row.capability}</h4>
                        <div className="flex items-center gap-1 mt-2">
                          {row.primaryPillars.map((p) => (
                            <span
                              key={p}
                              className={`w-5 h-5 rounded text-[10px] font-mono font-bold flex items-center justify-center ${
                                p === 'H' || p === 'G'
                                  ? 'bg-ls-red text-white'
                                  : 'bg-ls-cyan/20 text-ls-cyan'
                              }`}
                            >
                              {p}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                    <ArrowRight className={`w-4 h-4 shrink-0 transition-transform ${isSelected ? 'translate-x-1 text-ls-cyan' : 'opacity-40 group-hover:translate-x-1'}`} />
                  </button>
                );
              })}
            </div>

            {/* Right: Dominant traced-mapping feature */}
            <div className={`lg:col-span-8 border-t-2 pt-8 ${isLight ? 'border-t-ls-navy' : 'border-t-ls-cyan'}`}>
              <div className="flex items-start justify-between gap-6 pb-6 border-b border-slate-200/20">
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-widest text-ls-cyan block mb-3">
                    Active Traced Mapping
                  </span>
                  <h3 className={`text-3xl sm:text-4xl lg:text-5xl font-black font-display tracking-tight leading-[1.05] ${isLight ? 'text-ls-navy' : 'text-white'}`}>
                    {activeRow.capability}
                  </h3>
                </div>
                <span className="shrink-0 text-xs font-mono font-bold text-ls-cyan px-2.5 py-1 rounded bg-ls-cyan/10">
                  {activeRow.primaryPillars.length} Linked Pillars
                </span>
              </div>

              {/* 7 Pillars Visual Connectors */}
              <span className="text-[10px] font-mono uppercase tracking-widest text-slate-400 block mt-8 mb-4">
                Pillar Architecture Trace
              </span>
              <div className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-7 gap-3 mb-10">
                {ALL_PILLARS.map((p) => {
                  const isLinked = activeRow.primaryPillars.includes(p.code);
                  return (
                    <div
                      key={p.code}
                      className={`p-3 rounded-lg border transition-all ${
                        isLinked
                          ? p.code === 'H' || p.code === 'G'
                            ? 'bg-ls-red/15 border-ls-red text-ls-red font-bold shadow-md ring-1 ring-ls-red/50'
                            : 'bg-ls-cyan/15 border-ls-cyan text-ls-cyan font-bold shadow-md ring-1 ring-ls-cyan/50'
                          : 'opacity-30 border-transparent bg-slate-500/5 text-slate-400'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-display font-black text-2xl leading-none">{p.code}</span>
                        {isLinked && <CheckCircle2 className="w-3.5 h-3.5" />}
                      </div>
                      <div className="text-[11px] leading-tight font-display mt-2">{p.label}</div>
                      <span className="text-[9px] font-mono block mt-1 opacity-80">{p.role}</span>
                    </div>
                  );
                })}
              </div>

              {/* Architectural Relationship Explanation */}
              <div className={`border-l-2 border-l-ls-cyan pl-5 text-xs leading-relaxed ${
                isLight ? 'text-slate-700' : 'text-slate-300'
              }`}>
                <strong className="text-ls-cyan font-mono uppercase block mb-1">Architectural Link:</strong>
                {activeRow.connectionDescription}
              </div>

              <div className="mt-10 pt-4 border-t border-slate-200/20 text-[10px] font-mono text-slate-400 flex items-center justify-between">
                <span>Deterministically Bounded</span>
                <span className="text-ls-cyan font-bold">SHA-256 Audit Grounded</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default IntegratedCapabilityMap;

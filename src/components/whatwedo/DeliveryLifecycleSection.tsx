import React, { useState } from 'react';
import { SectionHeading } from '../site/SectionHeading';
import { Compass, Search, Layout, ShieldCheck, Cpu, Code2, CheckCircle, BarChart3, ArrowRight, RotateCw } from 'lucide-react';
import { Icon3D, Icon3DName } from '../common';

interface Stage {
  stage: number;
  title: string;
  focus: string;
  description: string;
  icon: any;
  icon3d: Icon3DName;
  deliverables: string;
}

const DELIVERY_STAGES: Stage[] = [
  { stage: 1, title: 'Understand Intent & Objectives', focus: 'Strategic Alignment', description: 'Clarify leadership intent, expected outcomes, and performance targets.', icon: Compass, icon3d: 'compass', deliverables: 'Executive Intent Charter & Scope Boundary' },
  { stage: 2, title: 'Assess Workflows & Constraints', focus: 'Baseline Discovery', description: 'Map manual processes, data silos, network limits, and regional compliance requirements.', icon: Search, icon3d: 'intelligence', deliverables: 'Friction Topology & Latency Baseline' },
  { stage: 3, title: 'Design Target Operating Model', focus: 'HAOMTGV Blueprinting', description: 'Define the AI-native structure, human leadership roles, and agent automation.', icon: Layout, icon3d: 'home', deliverables: 'Target Architecture & Role Taxonomy' },
  { stage: 4, title: 'Define Governance Boundaries', focus: 'Approval Gates', description: 'Set five approval tiers, risk classes, and decision rights.', icon: ShieldCheck, icon3d: 'safe', deliverables: 'Decision Matrix & Cryptographic Policy' },
  { stage: 5, title: 'Architect HAOMTGV Stack', focus: 'Technical Specs', description: 'Configure agent roles, vector memory schemas, and API sandboxes.', icon: Cpu, icon3d: 'orchestration', deliverables: 'Agent Task Graphs & Sandboxed Schemas' },
  { stage: 6, title: 'Build & Integrate', focus: 'Iterative Sprints', description: 'Build workflows, integrate mobile-money and ERP APIs, and run regression tests.', icon: Code2, icon3d: 'tools', deliverables: 'Tested Workflows & Verified Connectors' },
  { stage: 7, title: 'Validate & Authorize', focus: 'Gate Sign-Off', description: 'Complete G1–G4 security and DPA reviews and obtain executive approval before launch.', icon: CheckCircle, icon3d: 'verification', deliverables: 'Executive Authorization & Audit Ledger Entry' },
  { stage: 8, title: 'Measure, Learn & Improve', focus: 'Continuous Value', description: 'Track latency, cost, and quality KPIs; use results to improve memory and prompts.', icon: BarChart3, icon3d: 'chart', deliverables: 'Continuous SLA Feedback Loop' },
];

interface DeliveryLifecycleSectionProps {
  theme?: 'light' | 'dark';
}

export const DeliveryLifecycleSection: React.FC<DeliveryLifecycleSectionProps> = ({ theme = 'dark' }) => {
  const isLight = theme === 'light';
  const [activeStage, setActiveStage] = useState<number>(1);

  const currentStage = DELIVERY_STAGES.find((s) => s.stage === activeStage) || DELIVERY_STAGES[0];

  return (
    <section id="delivery-lifecycle" className={`py-24 px-6 lg:px-12 relative overflow-hidden transition-colors duration-300 ${
      isLight ? 'bg-ls-grey-light text-ls-navy' : 'bg-[#0A0D14] text-white'
    }`}>
      <div className="max-w-7xl mx-auto relative z-10">
        <SectionHeading
          theme={theme}
          eyebrow="DELIVERY APPROACH"
          title="Eight-Stage Delivery Lifecycle"
          lead="This model shows how LightSpeed turns strategic intent into governed operating capability, then uses measured results to improve it."
        />

        {/* Continuous Pathway Visualizer — editorial timeline */}
        <div className="mt-16">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-10 border-b border-slate-200/20">
            <div className="flex items-center gap-2.5 text-xs font-mono font-bold tracking-wider text-ls-cyan">
              <RotateCw className="w-4 h-4 animate-spin-slow" />
              <span>CONTINUOUS VALUE DELIVERY PATHWAY (STAGE 8 LOOPS TO 1)</span>
            </div>
            <span className="text-[11px] font-mono text-slate-400">
              Select any stage to inspect focus & key deliverables
            </span>
          </div>

          {/* Timeline ribbon — open nodes on a continuous hairline */}
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-x-4 gap-y-6 relative">
            <div className={`hidden lg:block absolute top-[5px] left-0 right-0 h-px ${isLight ? 'bg-slate-200' : 'bg-white/10'}`} />
            {DELIVERY_STAGES.map((s) => {
              const isActive = s.stage === activeStage;
              const isPast = s.stage < activeStage;
              return (
                <button
                  key={s.stage}
                  onClick={() => setActiveStage(s.stage)}
                  className={`relative pt-5 text-left transition-colors cursor-pointer flex flex-col gap-2 group ${
                    isActive
                      ? isLight ? 'text-ls-navy' : 'text-white'
                      : isLight ? 'text-slate-500 hover:text-ls-navy' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  <span className={`absolute top-0 left-0 w-[11px] h-[11px] rounded-full border-2 transition-colors ${
                    isActive
                      ? 'bg-ls-cyan border-ls-cyan'
                      : isPast
                      ? isLight ? 'bg-ls-navy border-ls-navy' : 'bg-ls-cyan/60 border-ls-cyan/60'
                      : isLight ? 'bg-white border-slate-300' : 'bg-[#0A0D14] border-white/30'
                  }`} />
                  <div className="flex items-center justify-between gap-2">
                    <span className={`text-[10px] font-mono font-bold ${isActive ? 'text-ls-cyan' : ''}`}>
                      0{s.stage}
                    </span>
                    <Icon3D name={s.icon3d} size="xs" />
                  </div>
                  <h4 className={`text-[11px] font-bold font-display leading-tight ${isActive ? '' : 'opacity-80'}`}>
                    {s.title}
                  </h4>
                </button>
              );
            })}
          </div>

          {/* Active stage — dominant editorial feature */}
          <div className="mt-16 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
            <div className={`lg:col-span-8 relative border-t-2 pt-8 ${isLight ? 'border-t-ls-navy' : 'border-t-ls-cyan'}`}>
              <span className={`pointer-events-none select-none absolute right-0 -top-6 text-7xl sm:text-8xl leading-none font-black font-display tracking-tighter ${
                isLight ? 'text-slate-200/70' : 'text-white/5'
              }`}>0{currentStage.stage}</span>
              <div className="relative flex items-start gap-5">
                <Icon3D name={currentStage.icon3d} size="md" />
                <div>
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="text-xs font-mono font-bold text-ls-cyan px-2.5 py-1 rounded bg-ls-cyan/10">
                      STAGE 0{currentStage.stage} OF 08
                    </span>
                    <span className="text-xs font-mono uppercase tracking-wider text-ls-red font-bold">
                      Focus: {currentStage.focus}
                    </span>
                  </div>
                  <h3 className="mt-5 text-3xl sm:text-5xl font-black font-display tracking-tight leading-tight">
                    {currentStage.title}
                  </h3>
                  <p className={`mt-5 text-base sm:text-lg leading-relaxed max-w-2xl ${isLight ? 'text-slate-600' : 'text-slate-300'}`}>
                    {currentStage.description}
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-4 lg:pt-8">
              <div className="border-l-2 border-l-ls-cyan pl-6 text-left">
                <span className="text-[10px] font-mono uppercase tracking-widest text-ls-cyan block mb-2">
                  Primary Deliverable
                </span>
                <span className="text-base font-bold font-display block">
                  {currentStage.deliverables}
                </span>
                <div className="mt-4 flex items-center gap-2 text-[10px] font-mono text-slate-400">
                  <span>Next:</span>
                  <span className="text-ls-cyan font-bold">
                    {currentStage.stage === 8 ? 'Stage 01 (Continuous Loop)' : `Stage 0${currentStage.stage + 1}`}
                  </span>
                  <ArrowRight className="w-3 h-3 text-ls-cyan" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Eight stages — editorial ledger */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 mt-16">
          {DELIVERY_STAGES.map((s) => {
            const Icon = s.icon;
            const isSelected = s.stage === activeStage;
            return (
              <div
                key={s.stage}
                onClick={() => setActiveStage(s.stage)}
                className={`py-5 border-b flex gap-5 items-start transition-colors cursor-pointer ${
                  isSelected
                    ? 'border-ls-cyan'
                    : isLight ? 'border-slate-200 hover:border-ls-navy/40' : 'border-white/10 hover:border-ls-cyan/40'
                }`}
              >
                <span className={`shrink-0 text-2xl font-black font-display leading-none ${
                  isSelected ? 'text-ls-cyan' : isLight ? 'text-slate-300' : 'text-white/20'
                }`}>0{s.stage}</span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-3 mb-1.5">
                    <h3 className={`text-sm font-bold font-display ${isLight ? 'text-ls-navy' : 'text-white'}`}>
                      {s.title}
                    </h3>
                    <Icon className="w-4 h-4 text-ls-red shrink-0" />
                  </div>
                  <span className={`text-[10px] font-mono block mb-2 ${isLight ? 'text-slate-500' : 'text-ls-cyan'}`}>
                    {s.focus}
                  </span>
                  <p className={`text-xs leading-relaxed ${isLight ? 'text-slate-600' : 'text-slate-300'}`}>
                    {s.description}
                  </p>
                  <div className={`mt-3 text-[10px] font-mono flex items-center justify-between ${
                    isLight ? 'text-slate-400' : 'text-slate-500'
                  }`}>
                    <span>Stage {s.stage} of 8</span>
                    <span className="text-ls-cyan font-bold">{s.stage === 8 ? 'Loop back ↺' : 'Sequential'}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default DeliveryLifecycleSection;

import React from 'react';
import { Reveal } from '../Reveal';

interface HaomtgvPipelineDiagramProps {
  theme: 'light' | 'dark';
}

export const HaomtgvPipelineDiagram: React.FC<HaomtgvPipelineDiagramProps> = ({ theme }) => {
  const isLight = theme === 'light';

  return (
    <Reveal>
      <figure className={`relative mx-auto w-full max-w-6xl ${
        isLight ? 'text-ls-navy' : 'text-ls-white'
      }`}>
        {/* Editorial pre-rule — the diagram is a feature, not a card */}
        <div aria-hidden="true" className="mb-8 flex items-center gap-4">
          <span className="h-px w-16 bg-ls-cyan" />
          <span className="h-1.5 w-1.5 rounded-full bg-ls-red" />
          <span className="h-px flex-1 bg-gradient-to-r from-ls-cyan/30 to-transparent" />
        </div>

        <div className={`border p-1.5 sm:p-2.5 ${
          isLight
            ? 'border-ls-navy/10 bg-ls-white shadow-xl'
            : 'border-white/10 bg-ls-navy/70 shadow-2xl'
        }`}>
          <img
            src="/assets/aistudio/HAOMTGV_Closed-Loop_AI_Pipeline_c8fb13d6.png"
            alt="HAOMTGV Closed-Loop AI Pipeline Diagram"
            className="w-full h-auto rounded-md"
          />
        </div>

        <div
          aria-hidden="true"
          className="mt-8 h-px w-full bg-gradient-to-r from-transparent via-ls-cyan/30 to-ls-red/30"
        />
      </figure>
    </Reveal>
  );
};

export default HaomtgvPipelineDiagram;

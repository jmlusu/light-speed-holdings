/**
 * AI Assessment Page
 *
 * Route: /ai-assessment  (Directive §9 / §34)
 * Interactive AI Readiness Diagnostic Wizard & Summary.
 */

import React from 'react';
import { PageIntro } from '../components/site/PageIntro';
import { CtaBand } from '../components/site/CtaBand';
import { AssessmentWizard } from '../components/AssessmentWizard';
import { BigImageSection } from '../components/site/BigImageSection';
import { Reveal } from '../motion';
import './ai-assessment.css';

interface AiAssessmentPageProps {
  theme: 'light' | 'dark';
  onRequestBriefing?: (summary?: string) => void;
}

export const AiAssessmentPage: React.FC<AiAssessmentPageProps> = ({
  theme,
  onRequestBriefing,
}) => {
  return (
    <div className="ai-assessment-page">
      <Reveal variant="fade"><BigImageSection
        theme={theme}
        src="/assets/images/solution_market_intelligence_1793514973546.avif"
        alt="AI readiness diagnostic"
        caption="Five domains. One readiness profile."
        cinematic
      /></Reveal>
      <Reveal><PageIntro
        theme={theme}
        eyebrow="AI READINESS DIAGNOSTIC"
        title="AI Readiness Assessment"
        lead="Check your organisation across five domains: data maturity, infrastructure, governance, talent, and agentic workflow potential. The qualitative assessment takes minutes."
      /></Reveal>

      <Reveal><section className="px-6 lg:px-12 max-w-7xl mx-auto w-full pt-6 pb-20">
        <AssessmentWizard theme={theme} onRequestBriefing={onRequestBriefing} />
      </section></Reveal>

      <Reveal><CtaBand theme={theme} /></Reveal>
    </div>
  );
};

export default AiAssessmentPage;

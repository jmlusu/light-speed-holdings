import React from 'react';

import { ApprovalMatrixWalkthrough } from '../components/haomtgv/ApprovalMatrixWalkthrough';
import {
  ClosingSection,
  DimensionsSection,
  EnterpriseSection,
  ExecutionSection,
  GovernanceSection,
  HeroSection,
  SystemSection,
  ThesisSection,
  AuthoritySection,
  ClosingSection,
  DimensionsSection,
  GovernanceSection,
  HeroSection,
  LifecycleSection,
  OutcomesSection,
  PhilosophySection,
  SystemSection,
} from '../components/haomtgv/sections';

import './haomtgv.css';

interface HAOMTGVPageProps {
  theme: 'light' | 'dark';
  onRequestBriefing?: (summary?: string) => void;
}

/**
 * /haomtgv — the HAOMTGV operating architecture.
 *
 * Editorial narrative, not a feature grid:
 *   01 hero · 02 design principle · 03 seven dimensions · 04 system
 *   05 governance (with the live five-tier walkthrough) · 06 closed loop
 *   07 enterprise application · 08 closing
 * Editorial narrative, not a feature grid — nine sections:
 *   01 hero · 02 operating philosophy · 03 seven dimensions
 *   04 how the architecture works · 05 human authority & delegated execution
 *   06 governance & control (with the live five-tier walkthrough)
 *   07 operating lifecycle · 08 business outcomes · 09 closing
 *
 * Each section owns its band, so the page file only sequences them. Imagery is
 * centralised in components/haomtgv/media.ts and dimensions in dimensions.ts.
 */
export const HaomtgvPage: React.FC<HAOMTGVPageProps> = ({ theme, onRequestBriefing }) => (
  <div className="haomtgv-page" data-theme={theme}>
    <div className="hgv-main">
      <HeroSection onRequestBriefing={onRequestBriefing} />
      <ThesisSection />
      <DimensionsSection />
      <SystemSection />
      <GovernanceSection>
        <ApprovalMatrixWalkthrough theme={theme} />
      </GovernanceSection>
      <ExecutionSection />
      <EnterpriseSection />
      <PhilosophySection />
      <DimensionsSection />
      <SystemSection />
      <AuthoritySection />
      <GovernanceSection>
        <ApprovalMatrixWalkthrough theme={theme} />
      </GovernanceSection>
      <LifecycleSection />
      <OutcomesSection />
      <ClosingSection onRequestBriefing={onRequestBriefing} />
    </div>
  </div>
);

export default HaomtgvPage;

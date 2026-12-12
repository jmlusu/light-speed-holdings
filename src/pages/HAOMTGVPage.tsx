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
      <ClosingSection onRequestBriefing={onRequestBriefing} />
    </div>
  </div>
);

export default HaomtgvPage;

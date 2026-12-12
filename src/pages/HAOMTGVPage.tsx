import React from 'react';

import { ApprovalMatrixWalkthrough } from '../components/haomtgv/ApprovalMatrixWalkthrough';
import {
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

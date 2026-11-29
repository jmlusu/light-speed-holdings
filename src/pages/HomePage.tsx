import React from 'react';
import { HeroSection } from '../components/HeroSection';
import { BigImageSection } from '../components/site/BigImageSection';
import { ProofPosturePanel } from '../components/home/ProofPosturePanel';
import { ImageCarousel } from '../components/site/ImageCarousel';
import { InfographicBlock } from '../components/site/InfographicBlock';
import { AboutSection } from '../components/AboutSection';
import { FeatureRows } from '../components/FeatureRows';
import { FaqSection } from '../components/site/FaqSection';
import { DistinctCTA } from '../components/DistinctCTA';
import { HAOMTGVArchitectureSection } from '../components/home/HAOMTGVArchitectureSection';

interface HomePageProps {
  theme: 'light' | 'dark';
  onRequestBriefing: (summary?: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ theme, onRequestBriefing }) => {
  const isLight = theme === 'light';

  return (
    <div className="relative min-h-screen">
      <div
        className="fixed inset-0 z-0 pointer-events-none"
        style={{ backgroundColor: isLight ? '#F7F8F9' : '#0A0D14' }}
        aria-hidden="true"
      />

      <main id="main-content" className="relative z-10 w-full">
        {/* Sequence 1 - HERO (Cinematic Hero — unchanged) */}
        <HeroSection theme={theme} onRequestBriefing={onRequestBriefing} />

        {/* Sequence 2 - BIG IMAGERY / MISSION (Full-bleed triptych — unchanged) */}
        <BigImageSection
          theme={theme}
          src="/assets/images/identity_triptych_foundations_1793818127924.avif"
          alt="LightSpeed mission, vision and values"
          caption="ASPIRE. ACT. ACHIEVE. - building AI-native companies from Malawi to Africa."
          cinematic
        />

        {/* Sequence 3 - HONEST POSTURE (Standalone surface — unchanged) */}
        <ProofPosturePanel theme={theme} />

        {/* Sequence 4 - FEATURE ROWS (Varied layout) */}
        <FeatureRows
          theme={theme}
          eyebrow="PHAROS HIGHLIGHTS"
          title="Governed Agentic Operations"
          rows={[
            {
              title: 'Human Authority',
              lead: 'Strategic intent and boundary definition keep human directors in control of commercial objectives, risk limits, and budgets.',
              divider: false,
            },
            {
              title: 'Orchestration',
              lead: 'The orchestrator turns intent into a directed task graph with explicit checkpoints, preserving deterministic execution paths.',
              divider: 'cyan',
            },
            {
              title: 'Persistent Memory',
              lead: 'Contextual knowledge retrieval from isolated memory for compliance rules, historical precedents, and context vectors.',
              divider: 'navy',
            },
          ]}
          layout="stacked"
        />

        {/* Sequence 4b - HAOMTGV ARCHITECTURE (editorial expansion) */}
        <HAOMTGVArchitectureSection theme={theme} />

        {/* Sequence 5 - ABOUT US (About section — unchanged) */}
        <AboutSection theme={theme} onOpenContactModal={() => onRequestBriefing?.('briefing')} />

        {/* Sequence 6 - FAQ (FaqSection — unchanged) */}
        <FaqSection theme={theme} id="faq" />

        {/* Final CTA */}
        <DistinctCTA theme={theme} editorial />
      </main>
    </div>
  );
};

export default HomePage;

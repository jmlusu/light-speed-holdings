import React from 'react';
import { FaqSection } from '../components/site/FaqSection';
import { Hero } from '../components/home/sections/Hero';
import { WhoWeAre } from '../components/home/sections/WhoWeAre';
import { ThesisBand } from '../components/home/sections/ThesisBand';
import { HowWeBuild } from '../components/home/sections/HowWeBuild';
import { Framework } from '../components/home/sections/Framework';

import { Values } from '../components/home/sections/Values';
import { Governance } from '../components/home/sections/Governance';

import { FutureApproach } from '../components/home/sections/FutureApproach';
import { PharosInsightsSection } from '../components/home/sections/PharosInsightsSection';

import { UseCasesSection } from '../components/home/sections/UseCasesSection';
import { ClosingCTA } from '../components/home/sections/ClosingCTA';
import { Reveal } from '../motion';
import '../components/home/homepage.css';

interface HomePageProps {
  theme: 'light' | 'dark';
  onRequestBriefing: (summary?: string) => void;
}

/**
 * Homepage — Cinematic Editorial Intelligence.
 *
 * Fixed palette rhythm (navy → image → paper → navy → paper → navy → paper →
 * navy → paper → navy → paper → navy) so the page reads as one art-directed
 * sequence rather than a stack of interchangeable cards.
 */
export const HomePage: React.FC<HomePageProps> = ({ theme, onRequestBriefing }) => (
  <div className="home-page">
    <main id="main-content" className="relative z-10 w-full">
      <Reveal variant="fade"><Hero theme={theme} onRequestBriefing={onRequestBriefing} /></Reveal>
      <Reveal><WhoWeAre /></Reveal>
      <Reveal><ThesisBand /></Reveal>
      <Reveal><HowWeBuild /></Reveal>
      <Reveal><Framework /></Reveal>
      <Reveal><WhoWeAre /></Reveal>
      <Reveal><Values /></Reveal>
      <Reveal><FutureApproach /></Reveal>
      <Reveal><UseCasesSection theme={theme} /></Reveal>
      <Reveal><HumanAuthority /></Reveal>
      <Reveal><PharosInsightsSection theme={theme} onRequestBriefing={onRequestBriefing} /></Reveal>
      {/* Pharos is a full editorial section (taller than a viewport). The shared
          Reveal's 0.18 intersection threshold can never be reached by a wrapper
          this tall, so it is mounted directly and uses its own hover motion. */}
      <PharosInsightsSection theme={theme} />
      <div className="home-faq"><Reveal><FaqSection theme={theme} id="faq" /></Reveal></div>
      <Reveal><ClosingCTA /></Reveal>
    </main>
  </div>
);

export default HomePage;

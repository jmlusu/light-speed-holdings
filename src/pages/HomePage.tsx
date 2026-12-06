import React from 'react';
import { FaqSection } from '../components/site/FaqSection';
import { Hero } from '../components/home/sections/Hero';
import { WhoWeAre } from '../components/home/sections/WhoWeAre';
import { ThesisBand } from '../components/home/sections/ThesisBand';
import { HowWeBuild } from '../components/home/sections/HowWeBuild';
import { Framework } from '../components/home/sections/Framework';
import { Values } from '../components/home/sections/Values';
import { Governance } from '../components/home/sections/Governance';

import { UseCasesSection } from '../components/home/sections/UseCasesSection';
import { PharosInsightsSection } from '../components/home/sections/PharosInsightsSection';
import { ClosingCTA } from '../components/home/sections/ClosingCTA';
import { Reveal } from '../motion';
import '../components/home/homepage.css';

interface HomePageProps {
  theme: 'light' | 'dark';
  onRequestBriefing: (summary?: string) => void;
}

/**
 * Homepage ΓÇö Cinematic Editorial Intelligence.
 *
 * Fixed palette rhythm (navy ΓåÆ image ΓåÆ paper ΓåÆ navy ΓåÆ paper ΓåÆ navy ΓåÆ paper ΓåÆ
 * navy ΓåÆ paper ΓåÆ navy ΓåÆ paper ΓåÆ navy) so the page reads as one art-directed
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
      <Reveal><Values /></Reveal>
      <Reveal><Governance /></Reveal>
      {/* Use Cases and Pharos are full editorial sections (taller than a viewport).
          The shared Reveal's 0.18 intersection threshold can never be reached by
          a wrapper this tall, so they are mounted directly. */}
      <UseCasesSection theme={theme} />
      <PharosInsightsSection theme={theme} />
      <div className="home-faq"><Reveal><FaqSection theme={theme} id="faq" /></Reveal></div>
      <Reveal><ClosingCTA /></Reveal>
    </main>
  </div>
);

export default HomePage;

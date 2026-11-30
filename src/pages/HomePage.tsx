import React from 'react';
import { FaqSection } from '../components/site/FaqSection';
import { Hero } from '../components/home/sections/Hero';
import { ThesisBand } from '../components/home/sections/ThesisBand';
import { Highlights } from '../components/home/sections/Highlights';
import { Framework } from '../components/home/sections/Framework';
import { WhoWeAre } from '../components/home/sections/WhoWeAre';
import { Values } from '../components/home/sections/Values';
import { HowWeBuild } from '../components/home/sections/HowWeBuild';
import { Governance } from '../components/home/sections/Governance';
import { HumanAuthority } from '../components/home/sections/HumanAuthority';
import { FutureApproach } from '../components/home/sections/FutureApproach';
import { ClosingCTA } from '../components/home/sections/ClosingCTA';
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
      <Hero theme={theme} onRequestBriefing={onRequestBriefing} />
      <ThesisBand />
      <Highlights />
      <Framework />
      <WhoWeAre />
      <Values />
      <HowWeBuild />
      <Governance />
      <HumanAuthority />
      <FutureApproach />
      <div className="home-faq">
        <FaqSection theme={theme} id="faq" />
      </div>
      <ClosingCTA />
    </main>
  </div>
);

export default HomePage;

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
      <Reveal><ThesisBand /></Reveal>
      <Reveal><Highlights /></Reveal>
      <Reveal><Framework /></Reveal>
      <Reveal><WhoWeAre /></Reveal>
      <Reveal><Values /></Reveal>
      <Reveal><HowWeBuild /></Reveal>
      <Reveal><Governance /></Reveal>
      <Reveal><HumanAuthority /></Reveal>
      <Reveal><FutureApproach /></Reveal>
      <div className="home-faq"><Reveal><FaqSection theme={theme} id="faq" /></Reveal></div>
      <Reveal><ClosingCTA /></Reveal>
    </main>
  </div>
);

export default HomePage;

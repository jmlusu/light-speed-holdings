import React from 'react';
import { Hero } from '../components/home/sections/Hero';
import { ClosingCTA } from '../components/home/sections/ClosingCTA';
import { JourneySection } from '../components/home/JourneySection';
import { HomepageScrollNav } from '../components/home/HomepageScrollNav';
import { HomepageParallax } from '../components/home/HomepageParallax';
import '../components/home/homepage.css';
import '../components/home/homepage-redesign.css';

interface HomePageProps {
  theme: 'light' | 'dark';
  onRequestBriefing: (summary?: string) => void;
}

/**
 * HomePage — three strategic sections in reading order:
 *
 *   01 Introduction       → Hero (executive introduction)
 *   02 The Journey        → JourneySection (cinematic overture + three editorial destination cards)
 *   03 Begin a Conversation → ClosingCTA (conversion frame)
 *
 * The outer <main id="main-content"> lives in SiteLayout; this page must not
 * nest a second one. Section-aware navigation (HomepageScrollNav) and the
 * subtle parallax controller (HomepageParallax) are page-level overlays that
 * coordinate with — rather than compete against — the shared motion system.
 */
export const HomePage: React.FC<HomePageProps> = ({ theme, onRequestBriefing }) => (
  <div className="home-page hpx-home" data-theme={theme}>
    <HomepageParallax />
    <HomepageScrollNav theme={theme} />

    {/* ── 01 · Introduction ─────────────────────────────────────── */}
    <Hero theme={theme} onRequestBriefing={onRequestBriefing} />

    {/* ── 02 · The Journey ──────────────────────────────────────── */}
    <JourneySection theme={theme} />

    {/* ── 03 · Begin a Conversation ─────────────────────────────── */}
    <ClosingCTA />
  </div>
);

export default HomePage;

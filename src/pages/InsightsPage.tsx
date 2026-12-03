import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Download, Shield, Clock, Calendar } from 'lucide-react';
import { NewsletterSignup } from '../components/NewsletterSignup';
import { RelatedLinks } from '../components/site/RelatedLinks';
import { BigImageSection } from '../components/site/BigImageSection';
import { CtaBand } from '../components/site/CtaBand';
import { SectionHeading } from '../components/site/SectionHeading';
import { Reveal } from '../components/Reveal';
import { PharosReaderModal } from '../components/PharosReaderModal';
import { PharosHeroSection } from '../components/pharos/PharosHeroSection';
import './insights.css';
import { Icon3D } from '../components/common';
import { insightCategories } from '../data/siteContent';
import { insightArticles, formatInsightDate } from '../data/insights';
import { trackJourneyEvent } from '../hooks/useJourneyEvents';

const FEATURED_WHITEPAPERS = [
  {
    id: 'w1',
    title: 'Agentic Enterprise Architecture & Governance v1.1',
    subtitle: 'A Strategic Blueprint for Autonomous Operations',
    category: 'Research Whitepaper',
    readTime: '12 min read',
    date: 'October 2026',
    image: '/assets/images/whitepaper_a_cover_clean_1793817703115.avif',
    abstract: 'This whitepaper defines a framework for deploying deterministic agent workflows in complex enterprises while retaining human decision authority.',
    content: [
      'As you move from passive software tools to autonomous agents, governance becomes the central design problem. LightSpeed Holdings developed HAOMTGV to keep agent actions bounded, auditable, and aligned with human intent.',
      'Our in-house benchmarks and pilot workflows show how workflow compression can reduce process steps while preserving compliance and data residency controls. These are internal results, not a promise of identical client outcomes.',
      'The five-tier approval matrix escalates strategic decisions to named executives, keeping accountability with human decision-makers.'
    ]
  },
  {
    id: 'w2',
    title: 'Self-Service Market Intelligence & SADC Economic Dynamics',
    subtitle: 'Data Residency and Regional Scale',
    category: 'Geostrategic Analysis',
    readTime: '9 min read',
    date: 'September 2026',
    image: '/assets/images/whitepaper_b_cover_clean_1793817739118.avif',
    abstract: 'This analysis examines cross-border data residency requirements, economic integration, and self-service intelligence platforms in developing markets.',
    content: [
      'Regional deployments need local intelligence infrastructure that respects data governance requirements and uses suitable machine-learning models.',
      'Pharos compares centralized hyperscale models with distributed edge deployments in resource-constrained environments.',
      'Our analysis favors hybrid architectures with open-weight models for cost efficiency and regulatory compliance. Treat this as a deployment-dependent finding; validate it against your workload, jurisdiction, and quality requirements.'
    ]
  }
];

interface InsightsPageProps {
  theme: 'light' | 'dark';
  onRequestBriefing: (summary?: string) => void;
}

export const InsightsPage: React.FC<InsightsPageProps> = ({ theme, onRequestBriefing }) => {
  const isLight = theme === 'light';
  const [activeWhitepaper, setActiveWhitepaper] = useState<typeof FEATURED_WHITEPAPERS[0] | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  useEffect(() => {
    trackJourneyEvent({
      eventType: 'insight_view',
      contentType: 'index',
      journeyStage: 'consideration',
    });
  }, []);

  const filteredArticles = selectedCategory === 'All'
    ? insightArticles
    : insightArticles.filter((article) => article.topic === selectedCategory || article.category === selectedCategory);

  const cardBg = isLight
    ? 'bg-ls-white text-ls-navy shadow-sm'
    : 'bg-ls-navy/80 text-white shadow-xl';
  const secondaryText = isLight ? 'text-ls-grey-dark' : 'text-slate-300';
  const mutedText = isLight ? 'text-ls-grey-dark/80' : 'text-slate-400';

  return (
    <div className={`insights-page min-h-screen ${isLight ? 'bg-ls-grey-light text-ls-navy' : 'bg-ls-navy-dark text-white'}`}>
      <BigImageSection
        theme={theme}
        src="/assets/aistudio/Pharos2_85555724.jpg"
        alt="Pharos thought leadership and research"
        caption="Pharos — thought leadership for agentic AI."
        objectFit="contain"
      />

      {/* Pharos Hero Section — Full-width, high-impact hero with dark navy background,
          white text and red accent buttons, mirroring the design language of the Home
          and What We Do pages. */}
      <PharosHeroSection theme={theme} onRequestBriefing={onRequestBriefing} />

      {/* Editorial masthead — cinematic, image-led, oversized headline */}
      <section className="relative overflow-hidden bg-ls-navy">
        <img
          src="/assets/images/pharos_editorial_hero_1793817662034.avif"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover object-center rounded-none"
        />
        <div className={`absolute inset-0 ${isLight ? 'bg-gradient-to-r from-[#070A40] via-[#070A40]/85 to-[#070A40]/35' : 'bg-gradient-to-r from-[#070A40] via-[#070A40]/90 to-[#070A40]/50'}`} aria-hidden="true" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#070A40]/90 via-transparent to-transparent" aria-hidden="true" />

        <div className="max-w-7xl mx-auto w-full px-6 lg:px-12 pt-24 sm:pt-32 pb-20 sm:pb-28 relative z-10">
          <div className="max-w-4xl space-y-6">
            <div className="flex items-center gap-3">
              <span className="w-8 h-px bg-ls-red" aria-hidden="true" />
              <span className="font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-ls-red">
                PHAROS // RESEARCH HUB
              </span>
            </div>
            <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl font-black tracking-[-0.035em] leading-[0.98] text-balance text-ls-white">
              Evidence and Research for Governed AI
            </h1>
            <p className="max-w-2xl text-base sm:text-lg leading-relaxed text-slate-300">
              Read original research, cited sources, and executive briefings on AI strategy, data residency, and governance. We write for boards and base our analysis on operating systems.
            </p>
          </div>
        </div>
      </section>

      {/* Featured Whitepaper Spotlight — asymmetric editorial pairing */}
      <section className="px-6 lg:px-12 max-w-7xl mx-auto w-full py-16 sm:py-20">
        <div className={`mb-10 flex items-end justify-between gap-6 border-b pb-5 ${isLight ? 'border-ls-navy/10' : 'border-white/10'}`}>
          <div>
            <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-ls-red">FOUNDATIONAL RESEARCH</span>
            <h2 className={`font-display text-3xl sm:text-4xl font-bold tracking-tight mt-2 ${isLight ? 'text-ls-navy' : 'text-white'}`}>Featured Whitepapers</h2>
          </div>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-10 items-start">
          {FEATURED_WHITEPAPERS.map((wp, index) => (
            <div
              key={wp.id}
              className={`rounded-2xl overflow-hidden flex flex-col justify-between group transition-all duration-300 border ${index === 0 ? 'lg:col-span-2' : 'lg:col-span-1'} ${isLight ? 'border-slate-200 hover:shadow-xl' : 'border-white/10 hover:border-cyan-500/40 hover:shadow-2xl'} ${cardBg}`}
            >
              <div>
                {/* 3D Academic Research Cover Artwork */}
                <div className="relative w-full aspect-[16/10] overflow-hidden bg-slate-950 border-b border-white/10">
                  <img
                    src={wp.image}
                    alt={`${wp.title} research publication cover`}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex items-end p-5">
                    <span className="text-[11px] font-mono font-bold tracking-widest text-cyan-300 uppercase px-3 py-1 rounded-full bg-cyan-950/80 border border-cyan-800/40 inline-flex items-center gap-2">
                      <Icon3D name={wp.id === 'w1' ? 'governance' : 'chart'} size="xs" />
                      {wp.category}
                    </span>
                  </div>
                </div>

                <div className="p-8 space-y-4">
                  <div className="flex items-center justify-between text-xs font-mono text-cyan-600 dark:text-cyan-400">
                    <span className="uppercase tracking-wider">{wp.date}</span>
                    <span>{wp.readTime}</span>
                  </div>

                  <h3 className={`font-display text-2xl font-bold leading-tight tracking-tight group-hover:text-cyan-500 dark:group-hover:text-cyan-300 transition-colors ${index === 0 ? 'lg:text-3xl' : ''} ${isLight ? 'text-ls-navy' : 'text-white'}`}>
                    {wp.title}
                  </h3>

                  <p className={`text-sm font-medium ${mutedText}`}>
                    {wp.subtitle}
                  </p>

                  <p className={`text-sm leading-relaxed ${secondaryText}`}>
                    {wp.abstract}
                  </p>
                </div>

                <div className={`px-8 py-5 flex items-center justify-between border-t ${isLight ? 'bg-ls-grey-light/50 border-slate-200' : 'bg-slate-950/80 border-white/10'}`}>
                  <button
                    onClick={() => setActiveWhitepaper(wp)}
                    className="btn-milled btn-milled-primary px-5 py-2.5 bg-cyan-500 hover:bg-cyan-400 text-slate-950 rounded-xl text-xs font-bold transition-all flex items-center gap-2 shadow-sm cursor-pointer active:scale-98"
                  >
                    <Icon3D name="notepad" size="xs" /> Read Whitepaper
                  </button>
                  <span className={`text-xs font-mono ${mutedText}`}>Cited Sources</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Topics / Interactive Pillar Filter — restrained hairline pills */}
      <section className="px-6 lg:px-12 max-w-7xl mx-auto w-full py-12" aria-label="Pharos categories">
        <div className="mb-8">
          <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-ls-red">RESEARCH PILLARS</span>
          <h2 className={`font-display text-3xl sm:text-4xl font-bold tracking-tight mt-2 ${isLight ? 'text-ls-navy' : 'text-white'}`}>What We Write About</h2>
        </div>
        <div className="flex flex-wrap gap-2">
          {['All', ...insightCategories].map((cat) => {
            const isSelected = selectedCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`inline-flex items-center rounded-full border px-4 py-1.5 font-body text-[11px] font-bold uppercase tracking-[0.18em] transition-colors cursor-pointer ${
                  isSelected
                    ? isLight
                      ? 'border-ls-navy bg-ls-navy text-ls-white'
                      : 'border-ls-white bg-ls-white text-ls-navy'
                    : isLight
                      ? 'border-ls-navy/15 text-ls-grey-dark hover:border-ls-red hover:text-ls-red'
                      : 'border-white/20 text-slate-300 hover:border-ls-red hover:text-ls-red'
                }`}
              >
                {cat === 'All' ? 'All Topics' : cat}
              </button>
            );
          })}
        </div>
      </section>

      {/* Latest Articles — spacious editorial index */}
      <section className="px-6 lg:px-12 max-w-7xl mx-auto w-full py-16 sm:py-20">
        <div className={`mb-12 flex items-end justify-between flex-wrap gap-4 border-b pb-5 ${isLight ? 'border-ls-navy/10' : 'border-white/10'}`}>
          <div>
            <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-ls-red">CANONICAL ESSAYS</span>
            <h2 className={`font-display text-3xl sm:text-4xl font-bold tracking-tight mt-2 ${isLight ? 'text-ls-navy' : 'text-white'}`}>
              Featured Articles & Briefings {selectedCategory !== 'All' && `· ${selectedCategory}`}
            </h2>
          </div>
          <span className={`text-xs font-mono ${mutedText}`}>
            Showing {filteredArticles.length} of {insightArticles.length} publications
          </span>
        </div>

        {filteredArticles.length === 0 ? (
          <div className={`p-8 rounded-2xl text-center ${cardBg}`}>
            <p className="text-sm">No articles currently published under this category.</p>
            <button
              onClick={() => setSelectedCategory('All')}
              className="btn-milled btn-milled-primary mt-4 px-4 py-2 bg-ls-red text-white rounded-lg text-xs font-bold cursor-pointer"
            >
              Reset Filter
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 xl:grid-cols-3">
            {filteredArticles.map((article) => {
              // Contextual editorial thumbnail mapping based on topic/slug
              let thumbImage: string | null = null;
              if (article.slug === 'open-source-cost-architecture' || article.slug === 'dual-economy-ai-pricing') {
                thumbImage = '/assets/images/pharos_article_thumb_cost_1793817753722.avif';
              } else if (article.slug === 'five-tier-approval-matrix' || article.slug === 'evidence-ladder-honest-claims') {
                thumbImage = '/assets/images/pharos_article_thumb_gov_1793817768084.avif';
              } else if (article.slug === 'sadc-ai-opportunity' || article.slug === 'agentic-ai-african-governments' || article.slug === 'offline-first-ai-for-africa') {
                thumbImage = '/assets/images/pharos_article_thumb_sadc_1793817783127.avif';
              } else if (article.slug === 'inside-a-90-agent-company' || article.slug === 'digital-to-ai-native-transformation') {
                thumbImage = '/assets/images/agent_network_topology_1793816821318.avif';
              }

              return (
                <Link
                  key={article.slug}
                  to={`/insights/${article.slug}`}
                  className={`group flex h-full flex-col justify-between transition-all duration-300 ${isLight ? 'text-ls-navy' : 'text-white'}`}
                >
                  <div>
                    {thumbImage && (
                      <div className="relative w-full aspect-[16/9] overflow-hidden rounded-lg bg-slate-950">
                        <img
                          src={thumbImage}
                          alt={`${article.title} visual preview`}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                          loading="lazy"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent flex items-end p-3">
                          <span className="font-mono text-[10px] font-bold text-cyan-300 uppercase px-2 py-0.5 rounded bg-black/60 backdrop-blur-sm">
                            {article.topic}
                          </span>
                        </div>
                      </div>
                    )}

                    <div className="pt-5 space-y-3">
                      <div className="flex flex-wrap gap-2">
                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold tracking-wider ${isLight ? 'bg-cyan-500/10 text-cyan-600 border border-cyan-500/20' : 'bg-cyan-950/50 text-cyan-400 border border-cyan-800'}`}>
                          {article.topic}
                        </span>
                      </div>
                      <h3 className={`font-display text-xl font-bold leading-snug tracking-tight group-hover:text-cyan-500 dark:group-hover:text-cyan-300 transition-colors ${isLight ? 'text-ls-navy' : 'text-white'}`}>
                        {article.title}
                      </h3>
                      <p className={`text-sm leading-relaxed ${secondaryText} line-clamp-3`}>
                        {article.dek}
                      </p>
                    </div>
                  </div>

                  <div className={`mt-6 pt-4 border-t flex items-center justify-between text-xs font-mono ${mutedText} ${isLight ? 'border-ls-navy/10' : 'border-white/10'}`}>
                    <span>{formatInsightDate(article.publishedAt)} · {article.readMins} MIN</span>
                    <span className="inline-flex items-center gap-1 text-cyan-600 dark:text-cyan-400 font-semibold group-hover:translate-x-1 transition-transform">
                      Read Briefing →
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </section>

      {/* Related Links */}
      <RelatedLinks
        theme={theme}
        links={[
          { to: '/what-we-do', label: 'What We Do' },
          { to: '/haomtgv', label: 'HAOMTGV Architecture' },
          { to: '/solutions', label: 'Solutions' },
          { to: '/sectors', label: 'Sectors' },
        ]}
      />

      {/* Reader Modal */}
      <PharosReaderModal
        publication={activeWhitepaper}
        isOpen={!!activeWhitepaper}
        onClose={() => setActiveWhitepaper(null)}
        theme={theme}
      />

      <CtaBand theme={theme} onRequestBriefing={onRequestBriefing} />
    </div>
  );
};

export default InsightsPage;

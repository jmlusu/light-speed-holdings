import React, { useEffect } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Reveal } from '../components/Reveal';
import { NewsletterSignup } from '../components/NewsletterSignup';
import { RelatedLinks } from '../components/site/RelatedLinks';
import { getInsightArticle, formatInsightDate, type InsightBlock } from '../data/insights';
import { solutions } from '../data/siteContent';
import { sectors } from '../data/sector-registry';
import { trackJourneyEvent } from '../hooks/useJourneyEvents';
import './insight-article.css';

interface InsightArticlePageProps {
  theme: 'light' | 'dark';
  onRequestBriefing: (summary?: string) => void;
}

export const InsightArticlePage: React.FC<InsightArticlePageProps> = ({ theme }) => {
  const { slug } = useParams<{ slug: string }>();
  const article = slug ? getInsightArticle(slug) : undefined;

  // SEO meta tags for the current article page.
  useEffect(() => {
    if (!article) return;

    document.title = `${article.title} | LightSpeed Holdings`;

    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', article.seo?.description || '');
    }

    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) {
      ogTitle.setAttribute(
        'content',
        article.seo?.title || `${article.title} | LightSpeed Holdings`,
      );
    }

    const ogDescription = document.querySelector('meta[property="og:description"]');
    if (ogDescription) {
      ogDescription.setAttribute('content', article.seo?.description || '');
    }

    const ogImage = document.querySelector('meta[property="og:image"]');
    if (ogImage) {
      ogImage.setAttribute('content', '/og-default.png');
    }

    const twitterCard = document.querySelector('meta[name="twitter:card"]');
    if (twitterCard) {
      twitterCard.setAttribute('content', 'summary_large_image');
    }

    const twitterTitle = document.querySelector('meta[name="twitter:title"]');
    if (twitterTitle) {
      twitterTitle.setAttribute(
        'content',
        article.seo?.title || `${article.title} | LightSpeed Holdings`,
      );
    }

    const twitterDescription = document.querySelector('meta[name="twitter:description"]');
    if (twitterDescription) {
      twitterDescription.setAttribute('content', article.seo?.description || '');
    }
  }, [article]);

  useEffect(() => {
    if (!slug) return;
    trackJourneyEvent({
      eventType: 'insight_view',
      contentType: 'article',
      journeyStage: 'consideration',
      metadata: { slug },
    });
  }, [slug]);

  if (!article) return <Navigate to="/insights" replace />;

  const related = solutions.filter((s) => article.relatedSolutions.includes(s.slug));
  const relatedSectors = sectors.filter((s) => article.relatedSectors.includes(s.id));

  const renderBlock = (block: InsightBlock, i: number): React.ReactNode => {
    switch (block.kind) {
      case 'h':
        return <h2 key={i}>{block.text}</h2>;
      case 'p':
        return <p key={i}>{block.text}</p>;
      case 'ul':
        return (
          <ul key={i}>
            {block.items.map((item, j) => (
              <li key={j}>{item}</li>
            ))}
          </ul>
        );
      case 'quote':
        return (
          <blockquote key={i}>
            <p>{block.text}</p>
            {block.cite && <cite>&mdash; {block.cite}</cite>}
          </blockquote>
        );
      default:
        return null;
    }
  };

  const [readingProgress, setReadingProgress] = React.useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        const currentProgress = (window.scrollY / totalHeight) * 100;
        setReadingProgress(Math.min(100, Math.max(0, currentProgress)));
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Contextual article hero image mapping based on slug.
  let articleHeroImage = '/assets/images/pharos_editorial_hero_1793817662034.avif';
  if (article.slug === 'open-source-cost-architecture' || article.slug === 'dual-economy-ai-pricing') {
    articleHeroImage = '/assets/images/pharos_article_thumb_cost_1793817753722.avif';
  } else if (article.slug === 'five-tier-approval-matrix' || article.slug === 'evidence-ladder-honest-claims') {
    articleHeroImage = '/assets/images/pharos_article_thumb_gov_1793817768084.avif';
  } else if (article.slug === 'sadc-ai-opportunity' || article.slug === 'agentic-ai-african-governments') {
    articleHeroImage = '/assets/images/pharos_article_thumb_sadc_1793817783127.avif';
  } else if (article.slug === 'inside-a-90-agent-company') {
    articleHeroImage = '/assets/images/agent_network_topology_1793816821318.avif';
  }

  return (
    <div className="insight-article-page" data-theme={theme}>
      <div className="ia-progress" aria-hidden="true">
        <div className="ia-progress-bar" style={{ width: `${readingProgress}%` }} />
      </div>

      <header className="ia-hero">
        <div className="ia-hero-media" aria-hidden="true">
          <img
            src={articleHeroImage}
            alt=""
            loading="eager"
            decoding="async"
          />
        </div>

        <div className="ia-wrap ia-hero-inner">
          <p className="ia-kicker">Pharos // {article.topic}</p>
          <h1 className="ia-title">{article.title}</h1>
          <p className="ia-lead">{article.dek}</p>

          <div className="ia-meta" aria-label="Article metadata">
            <span className="ia-meta-topic">{article.topic}</span>
            <span className="ia-meta-dot" aria-hidden="true">/</span>
            <span>{formatInsightDate(article.publishedAt)}</span>
            <span className="ia-meta-dot" aria-hidden="true">/</span>
            <span>{article.readMins} min read</span>
            <span className="ia-meta-dot" aria-hidden="true">/</span>
            <span>{article.category}</span>
          </div>

          <p className="ia-source">
            <span className="ia-source-label">Sources</span>
            {article.source}
          </p>
        </div>
      </header>

      {/* Operating model context — global editorial callout treatment */}
      <section className="ia-wrap ia-note-wrap" aria-label="Operating Model Context">
        <div role="region" className="ia-note">
          <div className="ia-note-head">
            <span className="ia-note-mark" aria-hidden="true" />
            <span>Operating Model Context // Architectural Distinction</span>
          </div>
          <p className="ia-note-title">LightSpeed Internal Reference Fleet vs. Client Implementations</p>
          <p>
            Our internal agent fleet is a reference implementation. Client deployments have their own
            scopes, permissions, and approval rules. Do not read internal counts or examples as a
            description of your deployment.
          </p>
        </div>
      </section>

      {/* Article body */}
      <section className="ia-body">
        <div className="ia-wrap ia-wrap--narrow">
          <article className="ia-prose">{article.blocks.map(renderBlock)}</article>
        </div>
      </section>

      {/* Related thinking: solutions + sectors */}
      {(related.length > 0 || relatedSectors.length > 0) && (
        <section className="ia-wrap ia-related-section" aria-label="Related thinking">
          {related.length > 0 && (
            <div>
              <p className="ia-related-label">Relevant Solutions</p>
              <div className="ia-related-list">
                {related.map((sol) => (
                  <Reveal key={sol.slug}>
                    <div className="ia-related-item">
                      <Link to={`/solutions#${sol.slug}`} className="ia-related-link">
                        {sol.title} <ArrowRight size={14} aria-hidden="true" />
                      </Link>
                      <p className="ia-related-desc">{sol.oneLiner}</p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          )}
          {relatedSectors.length > 0 && (
            <div>
              <p className="ia-related-label">Relevant Sectors</p>
              <div className="ia-related-list">
                {relatedSectors.map((sec) => (
                  <Reveal key={sec.id}>
                    <div className="ia-related-item">
                      <span className="ia-related-title">{sec.title}</span>
                      <p className="ia-related-desc">{sec.description}</p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          )}
        </section>
      )}

      {/* Related-thinking CTAs — global button patterns */}
      <section className="ia-wrap ia-explore" aria-label="Explore related thinking">
        <Reveal>
          <div className="ia-explore-panel">
            <p className="ia-related-label">Keep Exploring</p>
            <h2>Explore Related Thinking</h2>
            <div className="ia-cta-row ia-cta-row--center">
              <Link to="/insights" className="btn-primary ia-btn-layout">
                Explore Related Thinking <ArrowRight size={14} aria-hidden="true" />
              </Link>
              <Link to="/contact" className="btn-secondary ia-btn-layout">
                Contact Us
              </Link>
              <Link to="/solutions" className="btn-secondary ia-btn-layout">
                Explore Solutions
              </Link>
              <Link to="/haomtgv" className="btn-secondary ia-btn-layout">
                HAOMTGV Architecture
              </Link>
            </div>
          </div>
        </Reveal>
      </section>

      <NewsletterSignup theme={theme} id="newsletter" />

      <RelatedLinks
        theme={theme}
        links={[
          { to: '/insights', label: 'Back to Pharos' },
          { to: '/solutions', label: 'Solutions' },
          { to: '/contact', label: 'Contact Us' },
        ]}
      />
    </div>
  );
};

export default InsightArticlePage;

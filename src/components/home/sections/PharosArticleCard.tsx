import React from 'react';
import { Link } from 'react-router-dom';
import type { PharosEditorialArticle } from './pharosInsightsData';

interface PharosArticleCardProps {
  article: PharosEditorialArticle;
  /** Featured layout reserves ~58% of its width for the visual. */
  featured?: boolean;
}

/**
 * Reusable editorial card for Pharos. Editorial artwork is rendered from the
 * statically imported asset, with its ratio reserved in CSS to avoid layout
 * shift. All links resolve to the published article at /insights/:slug.
 */
export const PharosArticleCard: React.FC<PharosArticleCardProps> = ({
  article,
  featured = false,
}) => (
  <article className={`hp-insights-card${featured ? ' hp-insights-card--featured' : ''}`}>
    <div className="hp-insights-card-media">
      <img
        src={article.image.src}
        alt={article.image.alt}
        loading="lazy"
        decoding="async"
      />
    </div>
    <div className="hp-insights-card-body">
      <span className="hp-insights-card-category">{article.category}</span>
      <h4 className="hp-insights-card-title">{article.title}</h4>
      <p className="hp-insights-card-excerpt">{article.excerpt}</p>
      <div className="hp-insights-card-meta">
        <span className="hp-insights-card-read-time">{article.readTime}</span>
        <Link to={article.href} className="hp-insights-card-read-more">
          Read Analysis →
        </Link>
      </div>
    </div>
  </article>
);

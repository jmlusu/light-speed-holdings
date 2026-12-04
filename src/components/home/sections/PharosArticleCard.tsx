import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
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

    <div className="hp-insights-card-body">
      <div className="hp-insights-card-meta">
        <span className="hp-insights-card-category">{article.category}</span>
        <span className="hp-insights-card-sep" aria-hidden="true" />
        <span>{article.date}</span>
        <span className="hp-insights-card-sep" aria-hidden="true" />
        <span>{article.readTime}</span>
      </div>

      <h3 className={`hp-insights-card-title${featured ? ' hp-insights-card-title--featured hp-h3' : ''}`}>
        {article.title}
      </h3>

      <p className="hp-insights-card-excerpt">{article.excerpt}</p>

      <div className="hp-insights-card-foot">
        <Link to={article.href} className="hp-link hp-insights-card-link">
          <span>{featured ? 'Read Analysis' : 'Read Article'}</span>
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </div>
    </div>
  </article>
);

export default PharosArticleCard;

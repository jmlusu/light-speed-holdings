import React from 'react';
import { Link } from 'react-router-dom';

export interface RelatedLink {
  to: string;
  label: string;
}

interface RelatedLinksProps {
  theme: 'light' | 'dark';
  links: RelatedLink[];
}

/**
 * Shared related-content strip for interior pages. Keeps IA navigation
 * consistent (ADR-020 P3) without per-page ad-hoc Link markup.
 */
export const RelatedLinks: React.FC<RelatedLinksProps> = ({ theme, links }) => {
  if (!links.length) return null;
  const isLight = theme === 'light';

  return (
    <nav
      className="px-6 lg:px-12 max-w-7xl mx-auto w-full py-12 sm:py-14"
      aria-label="Related sections"
    >
      <div className={`border-t pt-6 ${isLight ? 'border-ls-navy/10' : 'border-ls-white/10'}`}>
        <p className="text-sm sm:text-base leading-relaxed">
          <span className={`text-[11px] font-bold uppercase tracking-widest ${
            isLight ? 'text-ls-grey-dark' : 'text-ls-grey-light-text'
          }`}>
            Related:{' '}
          </span>
          {links.map((link, index) => (
            <React.Fragment key={link.to}>
              {index > 0 && <span aria-hidden="true"> · </span>}
              <Link
                to={link.to}
                className={`font-medium hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-ls-cyan focus-visible:outline-offset-2 ${
                  isLight ? 'text-ls-red-ink' : 'text-ls-red-bright'
                }`}
              >
                {link.label}
              </Link>
            </React.Fragment>
          ))}
        </p>
      </div>
    </nav>
  );
};

export default RelatedLinks;

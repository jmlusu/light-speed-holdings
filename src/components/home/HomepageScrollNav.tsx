import React, { useEffect, useState } from 'react';
import { HOMEPAGE_SECTIONS } from '../../data/home/homepageContent';

interface HomepageScrollNavProps {
  theme: 'light' | 'dark';
}

/**
 * Scroll-aware section navigation for the three homepage sections.
 *
 * This is deliberately *not* a global navigation: it is a quiet orientation
 * rail pinned to the right edge that names where the visitor currently is
 * (01 Introduction / 02 The Journey / 03 Begin a Conversation) and lets them
 * jump between those three anchors. It uses a single IntersectionObserver and
 * hides entirely on small screens, where the FloatingNav already serves
 * navigation needs.
 *
 * Without JavaScript the rail is inert but harmless: the anchors are normal
 * links and every section remains reachable by ordinary scrolling.
 */
export const HomepageScrollNav: React.FC<HomepageScrollNavProps> = ({ theme }) => {
  const [activeId, setActiveId] = useState<string>(HOMEPAGE_SECTIONS[0].id);

  useEffect(() => {
    if (!('IntersectionObserver' in window)) return;

    const sections = HOMEPAGE_SECTIONS.map((section) => document.getElementById(section.id)).filter(
      (el): el is HTMLElement => el !== null,
    );
    if (sections.length === 0) return;

    /* Track visibility by whichever section occupies the reading band around
       the upper-middle of the viewport — stable, no scroll-event polling. */
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) setActiveId(visible.target.id);
      },
      { rootMargin: '-30% 0px -55% 0px', threshold: [0, 0.25, 0.5] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <nav className="hpx-scrollnav" data-theme={theme} aria-label="Homepage sections">
      <ol className="hpx-scrollnav-list">
        {HOMEPAGE_SECTIONS.map((section) => {
          const isActive = section.id === activeId;
          return (
            <li key={section.id} className="hpx-scrollnav-item">
              <a
                href={`#${section.id}`}
                className={`hpx-scrollnav-link${isActive ? ' is-active' : ''}`}
                aria-current={isActive ? 'true' : undefined}
              >
                <span className="hpx-scrollnav-number" aria-hidden="true">
                  {section.number}
                </span>
                <span className="hpx-scrollnav-label">{section.label}</span>
                <span className="hpx-scrollnav-tick" aria-hidden="true" />
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
};

export default HomepageScrollNav;

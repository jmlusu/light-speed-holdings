import React from 'react';

export type DimensionLetter = 'H' | 'A' | 'O' | 'M' | 'T' | 'G' | 'V';

interface DimensionMarkProps {
  dimension: DimensionLetter;
  className?: string;
}

const BASE = {
  viewBox: '0 0 96 96',
  fill: 'none',
  xmlns: 'http://www.w3.org/2000/svg',
  'aria-hidden': true,
  focusable: 'false',
} as const;

/**
 * Seven geometric marks, one per HAOMTGV dimension.
 *
 * Each mark is drawn from the dimension's actual mechanism — authority rings for
 * Human, distinct roles for Agents, routed paths for Orchestration, layered
 * recall for Memory, an execution port for Tools, a gate for Governance, and a
 * measured step for Value — so the glyph explains the dimension instead of
 * decorating it.
 */
export const DimensionMark: React.FC<DimensionMarkProps> = ({ dimension, className = '' }) => {
  const cls = `hgv-mark ${className}`.trim();

  switch (dimension) {
    case 'H':
      return (
        <svg {...BASE} className={cls}>
          <circle cx="48" cy="48" r="34" stroke="currentColor" strokeWidth="1.4" opacity="0.35" />
          <circle cx="48" cy="48" r="23" stroke="currentColor" strokeWidth="1.4" />
          <circle cx="48" cy="48" r="7" className="hgv-mark-solid" />
          <path d="M48 14v11M48 71v11M14 48h11M71 48h11" stroke="currentColor" strokeWidth="1.4" />
          <circle cx="48" cy="25" r="3.5" className="hgv-mark-accent" />
        </svg>
      );

    case 'A':
      return (
        <svg {...BASE} className={cls}>
          <circle cx="48" cy="48" r="9" stroke="currentColor" strokeWidth="1.4" />
          <circle cx="48" cy="48" r="3" className="hgv-mark-solid" />
          <rect x="14" y="14" width="15" height="15" stroke="currentColor" strokeWidth="1.4" />
          <rect x="67" y="14" width="15" height="15" stroke="currentColor" strokeWidth="1.4" />
          <rect x="14" y="67" width="15" height="15" stroke="currentColor" strokeWidth="1.4" />
          <rect x="67" y="67" width="15" height="15" stroke="currentColor" strokeWidth="1.4" />
          <path
            d="M29 29l12 12M67 29L55 40M29 67l12-12M67 67L55 56"
            stroke="currentColor"
            strokeWidth="1.4"
            opacity="0.75"
          />
          <circle cx="67.5" cy="21.5" r="3" className="hgv-mark-flow" />
        </svg>
      );

    case 'O':
      return (
        <svg {...BASE} className={cls}>
          <path
            d="M22 22h26v26h26v26H48"
            stroke="currentColor"
            strokeWidth="1.4"
            opacity="0.6"
          />
          <circle cx="22" cy="22" r="4" className="hgv-mark-solid" />
          <circle cx="48" cy="48" r="4" stroke="currentColor" strokeWidth="1.4" />
          <circle cx="74" cy="74" r="4" className="hgv-mark-solid" />
          <path d="M22 62h21M62 34h12" stroke="currentColor" strokeWidth="1.4" opacity="0.45" />
          <circle cx="43" cy="62" r="3" className="hgv-mark-flow" />
          <circle cx="74" cy="34" r="3" className="hgv-mark-accent" />
        </svg>
      );

    case 'M':
      return (
        <svg {...BASE} className={cls}>
          <path d="M18 64a30 30 0 0 1 60 0" stroke="currentColor" strokeWidth="1.4" opacity="0.4" />
          <path d="M28 64a20 20 0 0 1 40 0" stroke="currentColor" strokeWidth="1.4" opacity="0.7" />
          <path d="M38 64a10 10 0 0 1 20 0" stroke="currentColor" strokeWidth="1.4" />
          <path d="M18 64h60M18 72h60M18 80h60" stroke="currentColor" strokeWidth="1.4" opacity="0.3" />
          <path d="M62 34v18" stroke="currentColor" strokeWidth="1.4" />
          <path d="M57 41l5-7 5 7" stroke="currentColor" strokeWidth="1.4" />
          <circle cx="48" cy="64" r="3.5" className="hgv-mark-accent" />
        </svg>
      );

    case 'T':
      return (
        <svg {...BASE} className={cls}>
          <rect x="18" y="18" width="60" height="60" stroke="currentColor" strokeWidth="1.4" />
          <rect x="33" y="33" width="30" height="30" stroke="currentColor" strokeWidth="1.4" opacity="0.55" />
          <path d="M8 30h10M8 48h10M8 66h10M78 30h10M78 48h10M78 66h10" stroke="currentColor" strokeWidth="1.4" opacity="0.4" />
          <circle cx="48" cy="48" r="6" stroke="currentColor" strokeWidth="1.4" />
          <path d="M48 54v8" stroke="currentColor" strokeWidth="1.4" />
          <circle cx="48" cy="48" r="2" className="hgv-mark-accent" />
        </svg>
      );

    case 'G':
      return (
        <svg {...BASE} className={cls}>
          <path d="M24 16v64M72 16v64" stroke="currentColor" strokeWidth="1.4" />
          <path d="M24 40h48" stroke="currentColor" strokeWidth="1.4" />
          <path d="M24 56h48" stroke="currentColor" strokeWidth="1.4" opacity="0.4" />
          <path d="M32 40v16h32V40" stroke="currentColor" strokeWidth="1.4" opacity="0.4" />
          <path d="M40 34l8 8 16-14" stroke="currentColor" strokeWidth="1.6" className="hgv-mark-flow" />
          <circle cx="24" cy="40" r="3.5" className="hgv-mark-accent" />
          <circle cx="72" cy="56" r="3.5" className="hgv-mark-solid" />
        </svg>
      );

    case 'V':
    default:
      return (
        <svg {...BASE} className={cls}>
          <path d="M18 76h60" stroke="currentColor" strokeWidth="1.4" />
          <rect x="22" y="60" width="10" height="16" stroke="currentColor" strokeWidth="1.4" opacity="0.45" />
          <rect x="38" y="50" width="10" height="26" stroke="currentColor" strokeWidth="1.4" opacity="0.65" />
          <rect x="54" y="38" width="10" height="38" stroke="currentColor" strokeWidth="1.4" opacity="0.85" />
          <rect x="70" y="26" width="10" height="50" stroke="currentColor" strokeWidth="1.4" />
          <path d="M22 52l16-10 16-12 16-8" stroke="currentColor" strokeWidth="1.4" className="hgv-mark-flow" />
          <path d="M66 20l5-2-2 5" stroke="currentColor" strokeWidth="1.4" className="hgv-mark-flow" />
          <circle cx="70" cy="26" r="3" className="hgv-mark-accent" />
        </svg>
      );
  }
};

export default DimensionMark;

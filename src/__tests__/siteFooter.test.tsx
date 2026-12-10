import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { SiteFooter } from '../components/SiteFooter';

/**
 * Footer link legibility contract: the footer surface is always navy
 * (`bg-[#070A40]`), in both themes. Column links must carry their own light
 * text colour — merely inheriting `text-slate-300/80` from the <ul> is not
 * enough, because the global base rule `a { color: var(--navy) }`
 * (src/index.css) targets each link directly and beats the inherited colour,
 * leaving navy text on the navy surface.
 */
describe('SiteFooter link legibility', () => {
  it.each(['dark', 'light'] as const)(
    'every column link has an explicit light text colour in %s theme',
    (theme) => {
      render(
        <MemoryRouter>
          <SiteFooter theme={theme} />
        </MemoryRouter>,
      );

      const columnLinks = screen
        .getAllByRole('link')
        .filter((link) => link.getAttribute('aria-label') !== 'LightSpeed Holdings Limited Home');

      // 4 Capabilities + 5 Research & Company + 4 Connect links.
      expect(columnLinks).toHaveLength(13);
      for (const link of columnLinks) {
        expect(link).toHaveClass('text-slate-300/85');
      }
    },
  );
});

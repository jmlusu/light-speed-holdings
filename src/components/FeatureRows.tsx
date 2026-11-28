import React from 'react';

interface FeatureRow {
  icon?: string;
  title: string;
  lead?: string;
  href?: string;
  target?: string;
  divider?: 'navy' | 'cyan' | false;
}

interface FeatureRowsProps {
  theme: 'light' | 'dark';
  eyebrow?: string;
  title?: string;
  rows: FeatureRow[];
  layout?: 'horizontal' | 'stacked';
  className?: string;
}

export const FeatureRows: React.FC<FeatureRowsProps> = ({
  theme,
  eyebrow,
  title,
  rows,
  layout = 'stacked',
  className,
}) => {
  const isLight = theme === 'light';

  return (
    <section className="relative w-full overflow-hidden">
      {eyebrow && (
        <div
          className="px-6 lg:px-12 py-2 sm:py-3 mb-3 text-xs font-body font-bold tracking-widest uppercase">
          {eyebrow}
        </div>
      )}

      {title && (
        <h2
          className="px-6 lg:px-12 text-2xl sm:text-4xl font-black tracking-tight font-display">
          {isLight ? 'text-ls-navy' : 'text-ls-white'}{title}</h2>
      )}

      <div className="flex flex-col gap-4">
        {rows.map((row, i) => (
          <div
            key={i}
            className={`flex ${layout === 'horizontal' ? 'items-center justify-between' : 'flex-col'} px-6 lg:px-12 py-4 sm:py-6 rounded-lg transition-colors ${row.divider
              ? row.divider === 'navy'
                ? isLight ? 'border-l-4 border-ls-navy' : 'border-l-4 border-ls-navy/80'
                : row.divider === 'cyan'
                ? isLight ? 'border-l-4 border-ls-cyan' : 'border-l-4 border-ls-cyan/80'
                : ''
              : ''} ${isLight ? 'text-ls-navy' : 'text-ls-white'}`}>
            {row.icon && (
              <div
                className="w-10 h-10 rounded-lg flex items-center justify-center">
                {row.icon}
              </div>
            )}

            <div>
              <h3 className="text-base sm:text-lg font-black tracking-tight font-display mb-1">
                {row.title}</h3>
              {row.lead && (
                <p className="text-sm sm:text-base leading-relaxed text-ls-grey-ink">
                  {row.lead}</p>
              )}
            </div>

            {layout === 'horizontal' && row.href && (
              <a
                href={row.href}
                target={row.target}
                className="text-ls-cyan hover:underline transition-colors">
                Learn more
                <svg
                  className="w-2.5 h-2.5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  aria-hidden="true">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </a>
            )}

            {row.divider && (
              <div
                className="w-1 h-px">
                {row.divider === 'navy'
                  ? isLight ? 'bg-ls-navy' : 'bg-ls-navy/80'
                  : row.divider === 'cyan'
                  ? isLight ? 'bg-ls-cyan' : 'bg-ls-cyan/80'
                  : ''}{layout === 'horizontal' ? 'mt-2' : 'margin-y-2'}</div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
};

export default FeatureRows;

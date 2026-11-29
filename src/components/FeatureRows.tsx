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
    <section className={`relative w-full overflow-hidden py-16 sm:py-24 px-6 lg:px-12 ${className}`}>
      <div className="max-w-7xl mx-auto">
        {eyebrow && (
          <div className="mb-6 text-[11px] font-body font-bold tracking-[0.28em] uppercase text-ls-red">
            {eyebrow}
          </div>
        )}

        {title && (
          <h2 className={`max-w-4xl text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-[1.05] font-display ${isLight ? 'text-ls-navy' : 'text-ls-white'}`}>
            {title}
          </h2>
        )}

        <div className="mt-10 sm:mt-14 flex flex-col">
          {rows.map((row, i) => (
            <div
              key={i}
              className={`grid grid-cols-1 md:grid-cols-12 gap-x-10 gap-y-4 py-8 sm:py-10 border-t first:border-t-0 transition-colors ${
                isLight ? 'border-ls-navy/10 text-ls-navy' : 'border-white/10 text-ls-white'
              } ${
                row.divider === 'navy'
                  ? isLight ? 'md:border-l-2 md:border-ls-navy md:pl-6' : 'md:border-l-2 md:border-ls-navy/80 md:pl-6'
                  : row.divider === 'cyan'
                  ? isLight ? 'md:border-l-2 md:border-ls-cyan md:pl-6' : 'md:border-l-2 md:border-ls-cyan/80 md:pl-6'
                  : ''
              } ${layout === 'horizontal' ? 'items-center' : ''}`}>
              {row.icon && (
                <div className="md:col-span-2 w-10 h-10 rounded-lg flex items-center justify-center">
                  {row.icon}
                </div>
              )}

              <div className={row.icon ? 'md:col-span-4' : 'md:col-span-5'}>
                <h3 className="text-xl sm:text-2xl font-black tracking-tight font-display">
                  {row.title}
                </h3>
              </div>

              <div className="md:col-span-6">
                {row.lead && (
                  <p className={`text-sm sm:text-base leading-relaxed max-w-3xl ${isLight ? 'text-ls-grey-ink' : 'text-slate-300'}`}>
                    {row.lead}
                  </p>
                )}
                {layout === 'horizontal' && row.href && (
                  <a
                    href={row.href}
                    target={row.target}
                    className="inline-flex items-center gap-2 mt-3 text-ls-cyan hover:underline transition-colors">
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
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeatureRows;

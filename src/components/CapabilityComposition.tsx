import React from 'react';

interface CapabilityItem {
  title: string;
  lead?: string;
  image?: string;
  alt?: string;
  href?: string;
  target?: string;
}

interface CapabilityCompositionProps {
  theme: 'light' | 'dark';
  eyebrow?: string;
  title?: string;
  lead?: string;
  items: CapabilityItem[];
  layout?: 'grid';
  className?: string;
}

export const CapabilityComposition: React.FC<CapabilityCompositionProps> = ({
  theme,
  eyebrow,
  title,
  lead,
  items,
  layout = 'grid',
  className,
}) => {
  const isLight = theme === 'light';

  return (
    <section className="relative w-full overflow-hidden">
      {eyebrow && (
        <div className="px-6 lg:px-12 py-2 sm:py-3 text-xs font-body font-bold tracking-widest uppercase">
          {eyebrow}
        </div>
      )}

      {title && (
        <h2 className="px-6 lg:px-12 text-3xl sm:text-5xl font-black tracking-tight font-display">
          {isLight ? 'text-ls-navy' : 'text-ls-white'}
          {title}</h2>
      )}

      {lead && (
        <p
          className="px-6 lg:px-12 text-sm sm:text-base leading-relaxed text-ls-grey-ink max-w-2xl">
          {isLight ? 'text-ls-grey-dark font-medium' : 'text-ls-grey-light-text'}
          {lead}</p>
      )}

      <div className="max-w-7xl mx-auto grid gap-6 lg:grid-cols-12">
        {layout === 'grid' && items.length > 0 && (
          <div className="lg:grid-cols-3 gap-6">
            {items.map((item, i) => (
              <div
                key={i}
                className="rounded-md border p-6 sm:p-8 transition-colors hover:shadow-lg hover:shadow-ls-cyan/10">
                {isLight ? 'bg-ls-white' : 'bg-ls-navy/50'}
                {item.image && (
                  <img
                    src={item.image}
                    alt={item.alt || item.title}
                    className="w-full h-24 sm:h-32 object-cover object-center rounded-md mb-4 transition-opacity duration-300 group-hover:opacity-90"
                  />
                )}
                <h3 className="text-lg font-black tracking-tight font-display mb-2">
                  {item.title}</h3>
                {item.lead && (
                  <p className="text-sm sm:text-base leading-relaxed text-ls-grey-ink">
                    {item.lead}</p>
                )}
                {item.href && item.target && (
                  <a
                    href={item.href}
                    target={item.target}
                    className="inline-flex items-center gap-1.5 text-ls-cyan hover:underline transition-colors mt-3">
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
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default CapabilityComposition;

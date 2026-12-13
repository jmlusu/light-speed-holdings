import React from 'react';
import { Target, Compass, Globe } from 'lucide-react';

interface AfricanPerspectiveSectionProps {
  theme: 'light' | 'dark';
}

/**
 * Section 08 — Our African Perspective.
 *
 * Consolidates the regional narrative (Why Malawi? Why SADC?) with the
 * preserved Mission, Vision & Values. Market-size statistics are deliberately
 * omitted: the repository holds no dated, authoritative source for a figure,
 * so the section distinguishes established context from future ambition.
 */
export const AfricanPerspectiveSection: React.FC<AfricanPerspectiveSectionProps> = ({ theme }) => {
  const isLight = theme === 'light';
  const bodyText = isLight ? 'text-ls-grey-dark' : 'text-slate-300';
  const headingInk = isLight ? 'text-ls-navy' : 'text-white';
  const accentInk = isLight ? 'text-ls-red-ink' : 'text-ls-red-bright';
  const divider = isLight ? 'divide-ls-navy/10' : 'divide-white/15';
  const visionIcon = isLight ? 'text-ls-cyan-ink' : 'text-ls-cyan';

  return (
    <section
      id="african-perspective"
      className={`px-6 lg:px-12 py-20 lg:py-28 w-full overflow-hidden scroll-mt-28 ${
        isLight ? 'bg-ls-grey-light text-ls-navy' : 'bg-ls-navy-secondary text-white'
      }`}
      aria-label="Our African Perspective"
    >
      <div className="max-w-7xl mx-auto space-y-14 lg:space-y-20">
        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-7 space-y-5">
            <span
              className={`inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.28em] ${accentInk}`}
            >
              <span className="w-2 h-2 bg-ls-red" aria-hidden="true" />
              08 · Our African Perspective
            </span>
            <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-[-0.03em] leading-[0.95] font-display">
              Built here, for the region.
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className={`text-base md:text-lg leading-relaxed ${bodyText}`}>
              Why Malawi and SADC are the proving ground for LightSpeed&rsquo;s ambition — and
              the foundation the work is built on.
            </p>
          </div>
        </div>

        {/* Why Malawi? / Why SADC? */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          <div className="lg:col-span-5 space-y-5">
            <h3 className={`text-3xl md:text-4xl font-bold tracking-[-0.02em] ${headingInk}`}>
              Why Malawi?
            </h3>
            <div className="space-y-5">
              <p className={`text-base md:text-lg leading-relaxed ${bodyText}`}>
                LightSpeed Holdings is headquartered in Lilongwe, Malawi — at the heart of
                Southern Africa&rsquo;s emerging digital economy. Malawi offers an institutional
                context that rewards practicality: build intelligent capability that works on
                modest devices and unreliable connections, with responsible data practices, or
                it does not work at all.
              </p>
              <p className={`text-base md:text-lg leading-relaxed ${bodyText}`}>
                That resource-aware discipline is the point. Systems designed here, for local
                connectivity, data residency and mobile-first markets, carry lessons the wider
                African development context can use.
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-5">
            <h3 className={`text-3xl md:text-4xl font-bold tracking-[-0.02em] ${headingInk}`}>
              Why SADC?
            </h3>
            <div className="space-y-5">
              <p className={`text-base md:text-lg leading-relaxed ${bodyText}`}>
                The Southern African Development Community brings together economies at
                different stages of digital adoption, with emerging model laws on data
                sovereignty, AI governance and cross-border digital trade. That is a region
                actively deciding how intelligent systems will be governed — and a natural
                arena for cross-border organisational development.
              </p>
              <p className={`text-base md:text-lg leading-relaxed ${bodyText}`}>
                The ambition is to operate across that region — Botswana, Mozambique, Zambia,
                Zimbabwe and beyond — in alignment with continental priorities such as the AU
                Continental AI Strategy and the Malawi National AI Strategy. Ambition, stated
                plainly; capability, proven in Malawi first.
              </p>
            </div>
          </div>
        </div>

        {/* Mission, Vision & Values — preserved approved statements */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-4">
            <span
              className={`inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.28em] ${accentInk}`}
            >
              <span className="w-2 h-2 bg-ls-red" aria-hidden="true" />
              Our Foundation
            </span>
            <h3 className={`mt-6 text-4xl md:text-5xl font-bold tracking-[-0.03em] leading-[0.98] font-display ${headingInk}`}>
              Mission, Vision &amp; Values
            </h3>
            <div className="mt-8 h-px w-20 bg-ls-red" aria-hidden="true" />
          </div>

          <div className="lg:col-span-8 space-y-12">
            <div className={`divide-y ${divider}`}>
              {[
                {
                  title: 'Our Mission',
                  body:
                    'Help organisations build, operate, and scale by turning human intent into ' +
                    'governed AI execution systems with measurable, trustworthy results.',
                  Icon: Target,
                  color: 'text-ls-red',
                  border: 'border-ls-red/40',
                },
                {
                  title: 'Our Vision',
                  body:
                    'Become a globally recognized leader in AI-native company building and set ' +
                    'clear standards for designing, governing, and scaling businesses that use ' +
                    'autonomous agents.',
                  Icon: Globe,
                  color: visionIcon,
                  border: 'border-ls-cyan/40',
                },
                {
                  title: 'Our Values',
                  body:
                    'Aspire. Act. Achieve. Human accountability at the center. Evidence before ' +
                    'assertion. AI-native transformation as organizational design.',
                  Icon: Compass,
                  color: 'text-ls-red',
                  border: 'border-ls-red/40',
                },
              ].map(({ title, body, Icon, color, border }) => (
                <div
                  key={title}
                  className="grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-8 py-7 first:pt-0 last:pb-0"
                  aria-label={title}
                >
                  <div className="md:col-span-4 flex items-center gap-4">
                    <span className={`inline-flex h-10 w-10 shrink-0 items-center justify-center border ${border}`}>
                      <Icon className={`h-4 w-4 ${color}`} aria-hidden="true" />
                    </span>
                    <h4 className={`text-xl md:text-2xl font-bold tracking-[-0.01em] ${headingInk}`}>
                      {title}
                    </h4>
                  </div>
                  <p className={`md:col-span-8 text-base md:text-lg leading-relaxed ${bodyText}`}>
                    {body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AfricanPerspectiveSection;

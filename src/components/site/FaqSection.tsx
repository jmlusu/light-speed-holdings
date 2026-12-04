import React from 'react';
import { Plus } from 'lucide-react';
import { Reveal } from '../Reveal';
import { SectionHeading } from './SectionHeading';
import { faqs } from '../../data/faqs';

interface FaqSectionProps {
  theme: 'light' | 'dark';
  /** Optional DOM id so in-page links (e.g. footer /#faq) can target this section. */
  id?: string;
}

/**
 * Editorial FAQ: a split layout with a large heading on the left and a question
 * ledger on the right. Native details/summary preserves keyboard accessibility.
 */
export const FaqSection: React.FC<FaqSectionProps> = ({ theme, id }) => {
  const isLight = theme === 'light';

  return (
    <section
      id={id}
      aria-label="Frequently Asked Questions"
      className={`relative w-full py-24 sm:py-32 px-6 lg:px-12 scroll-mt-28 overflow-hidden transition-colors duration-300 ${
        isLight ? 'bg-ls-grey-light text-ls-navy' : 'bg-ls-navy text-white'
      }`}
    >
      <div className="relative z-10 max-w-7xl mx-auto w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">

          {/* FIX: Added min-w-0 to prevent the grid item from overflowing its 4/12 track */}
          <div className="lg:col-span-4 lg:sticky lg:top-28 pr-4 lg:pr-8 min-w-0">
          {/* FIX: Added pr-4 and lg:pr-8 to create a physical space/gutter between the two columns */}
          <div className="lg:col-span-4 lg:sticky lg:top-28 pr-4">
            <Reveal>
              <span className="text-xs font-bold tracking-widest uppercase text-ls-red">
                Honest Answers
              </span>
              <h2 className={`mt-4 text-4xl sm:text-5xl font-bold tracking-[-0.03em] leading-[0.96] font-display ${
                isLight ? 'text-ls-navy' : 'text-white'
              }`}>
                Frequently Asked Questions
              </h2>
              <p className={`mt-4 text-base leading-relaxed ${
                isLight ? 'text-ls-grey-dark' : 'text-slate-300'
              }`}>
                Straight answers grounded in how the platform actually works, including what we have
                not proven yet.
              </p>
            </Reveal>
          </div>

          {/* FIX: Added min-w-0 to ensure the right column respects its 8/12 boundaries */}
          <div className="lg:col-span-8 min-w-0">
            <Reveal>
              <div className={`border-t ${isLight ? 'border-ls-navy/15' : 'border-white/15'}`}>
                {faqs.map((faq) => (
                  <details
                    key={faq.id}
                    className={`group border-b transition-colors ${
                      isLight ? 'border-ls-navy/15' : 'border-white/15'
                    }`}
                  >
                    <summary
                      className={`flex items-start justify-between gap-6 py-6 cursor-pointer list-none text-lg sm:text-xl font-bold font-display leading-snug transition-colors ${
                        isLight ? 'text-ls-navy hover:text-ls-red' : 'text-white hover:text-ls-cyan'
                      }`}
                    >
                      {/* FIX: Added min-w-0 to the flex item so long questions wrap instead of breaking the layout */}
                      <span className="pr-4 min-w-0">{faq.question}</span>
                      <Plus
                        className={`w-5 h-5 shrink-0 mt-1 transition-transform group-open:rotate-45 ${
                          isLight ? 'text-ls-red' : 'text-ls-cyan'
                        }`}
                        aria-hidden="true"
                      />
                    </summary>
                    <p
                      className={`pb-7 pr-10 text-base leading-relaxed max-w-3xl ${
                        isLight ? 'text-ls-grey-dark' : 'text-slate-300'
                      }`}
                    >
                      {faq.answer}
                    </p>
                  </details>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FaqSection;

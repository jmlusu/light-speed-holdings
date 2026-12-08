import React from 'react';
import { Link } from 'react-router-dom';
import Logo from '@/components/site/Logo.tsx';
import { BackToTop } from '@/components/BackToTop';
import { ImagePlaceholder } from '@/components/home/sections/ImagePlaceholder';
import { Facebook, X as XIcon, Linkedin, ExternalLink } from 'lucide-react';

interface SiteFooterProps {
  theme: 'light' | 'dark';
}

/**
 * Social link configuration using existing configured URLs.
 * Do not invent profile URLs - use what is already configured.
 */
interface SocialLink {
  icon: React.ComponentType;
  label: string;
  url: string;
  external: boolean;
}

const SOCIAL_LINKS: SocialLink[] = [
  {
    icon: Facebook,
    label: 'Facebook',
    url: 'https://facebook.com/lightspeedholdings',
    external: true,
  },
  {
    icon: XIcon,
    label: 'X',
    url: 'https://x.com/lightspeedholdings',
    external: true,
  },
  {
    icon: Linkedin,
    label: 'LinkedIn',
    url: 'https://linkedin.com/company/lightspeedholdings',
    external: true,
  },
  {
    icon: ExternalLink,
    label: 'TikTok',
    url: 'https://tiktok.com/@lightspeedholdings',
    external: true,
  },
];

const NAVIGATION_COLUMNS = [
  {
    heading: 'CAPABILITIES',
    links: [
      { name: 'What We Do', to: '/what-we-do' },
      { name: 'HAOMTGV Framework', to: '/haomtgv' },
      { name: 'AI Assessment', to: '/ai-assessment' },
      { name: 'Contact Us', to: '/contact' },
    ],
  },
  {
    heading: 'RESEARCH & COMPANY',
    links: [
      { name: 'Pharos', to: '/insights' },
      { name: 'About Us', to: '/about' },
      { name: 'FAQ', to: '/faq' },
      { name: 'Privacy Policy', to: '/legal/privacy' },
      { name: 'Terms of Service', to: '/legal/terms' },
    ],
  },
];

/**
 * Footer background image integration.
 * Integrates the cinematic footer background image with navy overlay
 * for text legibility, using the existing design token conventions.
 */
const FooterBackground: React.FC<{
  theme: 'light' | 'dark';
}> = ({ theme }) => {
  const isLight = theme === 'light';

  return (
    <div
      className={`absolute inset-0 w-full h-full ${
        isLight ? 'bg-white/50 top-0 left-0 opacity-80 blur-md' : 'bg-navy/80 top-0 left-0'
      } relative overflow-hidden`}
      style={{
        backgroundImage: isLight
          ? 'url("/assets/images/footer_futuristic_waterfront_cityscape_at_twilight.avif")'
          : 'none',
        backgroundSize: 'cover',
        backgroundPosition: 'right top',
        backgroundRepeat: 'no-repeat',
      }}
      data-image="footer-background"
    >
      {/* Navy overlay for text legibility - preserves image visibility */}
      <div
        style={{
          position: 'absolute',
          inset: '0 0',
          background:
            isLight
              ? 'rgba(0, 0, 0, 0.2) linear-gradient(180deg, rgba(0,0,0,0.2) 0%, rgba(0,0,0,0.3) 30%, rgba(0,0,0,0.2) 100%)'
              : 'rgba(7, 10, 64, 0.9)',
          pointerEvents: 'none',
        }}
      />
      {/* Subtle left-to-right gradient for text depth */}
      <div
        style={{
          position: 'absolute',
          inset: '0 0',
          background:
            isLight
              ? 'linear-gradient(90deg, rgba(7,10,64,0) 0%, rgba(7,10,64,0.1) 50%, rgba(7,10,64,0.1) 100%)'
              : 'linear-gradient(270deg, rgba(7,10,64,0) 0%, rgba(7,10,64,0.2) 50%, rgba(7,10,64,0.2) 100%)',
          pointerEvents: 'none',
        }}
      />
    </div>
  );
};

/**
 * Zone A: Brand Signature - prominent brand identity area
 * Tightened spacing for compact footer.
 */
const BrandSignatureZone: React.FC<{ theme: 'light' | 'dark' }> = ({
  theme,
}) => {
  const isLight = theme === 'light';

  return (
    <div className="w-full mb-8 sm:mb-12">
      <div className="flex items-center gap-2 mb-2">
        <Link to="/" className="flex items-center gap-2 group cursor-pointer border-none">
          <Logo size={18} theme={theme} instance="repeat" />
        </Link>
        <div>
          <span className={`text-xl font-bold tracking-widest uppercase font-sans ${
            isLight ? 'text-[#070A40]' : 'text-white'
          }`}>
            LIGHTSPEED HOLDINGS LIMITED
          </span>
        </div>
      </div>

      <p className={`text-[12px] leading-relaxed font-sans max-w-lg ${
        isLight ? 'text-slate-600' : 'text-[#9CA3AF]'
      }`}>
        LightSpeed Holdings is an AI-native strategy, venture-building, and technology company. We design governed agentic systems for organisations.
      </p>

      <div className={`h-px ${isLight ? 'bg-slate-300/60' : 'bg-white/10'} margin-y-4`}></div>
    </div>
  );
};

/**
 * Zone B: North Star Statement - elegant brand statement
 * Tightened spacing for compact footer.
 */
const NorthStarZone: React.FC<{ theme: 'light' | 'dark' }> = ({ theme }) => {
  const isLight = theme === 'light';

  return (
    <div className="mb-6 sm:mb-8">
      <div className={`flex items-baseline gap-1 text-xs font-bold uppercase tracking-widest ${
        isLight ? 'text-ls-red' : 'text-ls-cyan'
      }`}>
        NORTH STAR
      </div>

      <h2 className={`text-xl sm:text-2xl font-bold leading-[1.1] font-sans tracking-[0.02em] ${
        isLight ? 'text-[#070A40]' : 'text-white'
      } mb-1`}>
        We build AI-native companies.
      </h2>

      <p className={`text-[10px] font-body tabular-nums ${
        isLight ? 'text-slate-500' : 'text-white/70'
      }`}>
        FRAMEWORK: HAOMTGV // HUMAN ACCOUNTABILITY
      </p>
    </div>
  );
};

/**
 * Zone C: Navigation column
 */
const NavigationColumn: React.FC<{
  heading: string;
  links: { name: string; to: string; external?: boolean }[];
  theme: 'light' | 'dark';
}> = ({ heading, links, theme }) => {
  const isLight = theme === 'light';

  return (
    <nav
      aria-label={heading}
      className={`space-y-1.5 ${isLight ? 'border-t border-slate-200/60 border-b border-slate-200/60' : 'border-b border-white/10'} py-2 sm:py-1`}>
        <h4 className={`text-xs font-bold tracking-[0.28em] uppercase text-ls-red font-sans mb-1`}>
          {heading}
        </h4>

        <ul className="space-y-0.5 text-xs">
          {links.map((link) => (
            <li key={link.name}>
              {link.external ? (
                <a
                  href={link.to}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`transition-colors cursor-pointer ${
                    isLight ? 'text-slate-600 hover:text-ls-red' : 'text-[#9CA3AF] hover:text-ls-cyan'
                  }`}
                >
                  {link.name}
                </a>
              ) : (
                <Link
                  to={link.to}
                  className={`transition-colors cursor-pointer ${
                    isLight ? 'text-slate-600 hover:text-ls-red' : 'text-[#9CA3AF] hover:text-ls-cyan'
                  }`}
                >
                  {link.name}
                </Link>
              )}
            </li>
          ))}
        </ul>
    </nav>
  );
};

/**
 * Zone C: Navigation columns wrapper
 * Tightened vertical spacing.
 */
const NavigationColumns: React.FC<{ theme: 'light' | 'dark' }> = ({
  theme,
}) => {
  return (
    <div className="space-y-6 sm:space-y-4">
      {NAVIGATION_COLUMNS.map((col) => (
        <NavigationColumn
          key={col.heading}
          heading={col.heading}
          links={col.links}
          theme={theme}
        />
      ))}
    </div>
  );
};

/**
 * Zone C: Social icons aligned with CONNECT heading.
 * Rendered inline with the CONNECT label.
 */
const SocialIconsAligned: React.FC<{ theme: 'light' | 'dark' }> = ({ theme }) => {
  const isLight = theme === 'light';

  return (
    <div className="flex items-center gap-2">
      <span className={`font-bold tracking-[0.28em] uppercase text-ls-red`}>
        CONNECT
      </span>
      <div className="flex items-center gap-1.5">
        {SOCIAL_LINKS.map((social) => {
          return (
            <a
              key={social.label}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`group flex items-center justify-center w-8 h-8 ${
                isLight
                  ? 'bg-white/80 rounded-full border border-slate-300/60 hover:bg-ls-red hover:text-ls-navy transition-colors'
                  : 'bg-[#070A40]/80 rounded-full border border-ls-cyan/30 hover:bg-ls-cyan hover:text-white transition-colors'
              }`}
              aria-label={social.label}
            >
              {/* @ts-ignore - Lucide icons accept className dynamically */}
              <social.icon
                // @ts-ignore
                className={`w-4 h-4 ${
                  isLight ? 'text-ls-red' : 'text-ls-cyan'
                } group-hover:text-ls-red group-hover:text-ls-cyan transition-colors`}
                aria-hidden="true"
              />
            </a>
          );
        })}
      </div>
    </div>
  );
};

/**
 * Zone D: Legal and Closing Signature
 * Tightened padding.
 */
const LegalFooterZone: React.FC<{ theme: 'light' | 'dark' }> = ({ theme }) => {
  const isLight = theme === 'light';

  return (
    <div className="pt-3 pb-2 border-t ${
      isLight ? 'border-slate-300/60' : 'border-white/10'
    }">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-2">
        <span className={`text-xs font-body uppercase tracking-widest ${
          isLight ? 'text-slate-500' : 'text-slate-400'
        }`}>
          {new Date().getFullYear()} LightSpeed Holdings Limited. All rights reserved.
        </span>

        <div className={`flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider ${
          isLight ? 'text-ls-red' : 'text-ls-cyan'
        }`}>
          <span className={`inline-flex items-center gap-1 w-1 h-1.5 shadow-[0_0_6px] ${
            isLight ? 'bg-ls-red shadow-ls-red/40' : 'bg-ls-cyan shadow-[#00BFFF]'
          }`} />
          GOVERNED OPERATING MODEL
        </div>

        <span className={isLight ? 'mx-1 text-[10px] text-slate-300' : 'mx-1 text-[10px] text-white'}>|</span>

        <span className={`font-bold tracking-widest uppercase ${
          isLight ? 'text-[#070A40]' : 'text-white'
        }`}>AI-Native Operations.</span>
      </div>
    </div>
  );
};

/**
 * Back to Top button with circular progress indicator for footer - compact circular control
 */
const FooterBackToTop: React.FC<{
  theme: 'light' | 'dark';
  isVisible: boolean;
  scrollProgress: number;
}> = ({ theme, isVisible, scrollProgress }) => {
  const isLight = theme === 'light';

  // Circular progress parameters (compact footer size)
  const size = 36;
  const strokeWidth = 3;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const normalizedProgress = isVisible ? scrollProgress / 100 : 0;
  const strokeDashoffset = circumference - normalizedProgress * circumference;

  return (
    <button
      type="button"
      aria-label="Back to top"
      title="Back to top"
      onClick={() => window.scrollTo({ top: 0, left: 0, behavior: 'smooth' }) }
      className={`fixed bottom-6 left-1/2 -translate-x-1/2 ${
        isVisible
          ? 'opacity-100 translate-y-0 pointer-events-auto scale-100'
          : 'opacity-0 translate-y-6 pointer-events-none scale-90'
      } z-50 p-0.5 rounded-full border transition-all duration-200 shadow-sm ${
        isLight
          ? 'bg-white/95 border-slate-300 text-ls-navy hover:bg-ls-navy hover:text-white hover:border-ls-navy'
          : 'bg-[#070A40]/90 border-ls-cyan/40 text-white hover:border-ls-cyan hover:bg-[#0c125e]'
      }`}
      style={{ width: size, height: size }}
    >
      {/* Circular Progress Track and Fill */}
      <svg
        className="absolute inset-0 -rotate-90 pointer-events-none w-full h-full"
        width={size}
        height={size}
        viewBox="0 0 36 36"
      >
        {/* Background track circle */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={isLight ? 'rgba(7, 10, 64, 0.1)' : 'rgba(255, 255, 255, 0.12)'}
          strokeWidth={strokeWidth}
        />
        {/* Animated Progress circle */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={isLight ? '#070A40' : '#00BFFF'}
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
        />
      </svg>

      {/* Center Arrow Icon */}
      <svg
        className="absolute inset-0 -rotate-90 pointer-events-none w-4 h-4 ${
          isLight ? 'text-ls-navy' : 'text-white'
        }"
        width={24}
        height={24}
        viewBox="0 0 24 24"
      >
        <path
          d="M9 13l3.5-3.5L22 7l-5 5-5-5L9 13z"
        />
      </svg>
    </button>
  );
};

export const SiteFooter: React.FC<SiteFooterProps> = ({ theme }) => {
  const isLight = theme === 'light';

  return (
    <footer className="w-full relative overflow-hidden">
      <div className="relative z-10 max-w-7xl mx-auto w-full">
        {/* Footer background image */}
        <FooterBackground theme={theme} />

        {/* Zone A: Brand Signature */}
        <BrandSignatureZone theme={theme} />

        {/* Zone C: Navigation and Social */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 pt-4">
          {NAVIGATION_COLUMNS.map((col) => (
            <NavigationColumn
              heading={col.heading}
              links={col.links}
              theme={theme}
            />
          ))}
          <div className="col-span-1 sm:col-span-2 lg:col-span-3">
            <SocialIconsAligned theme={theme} />
          </div>
          <NorthStarZone theme={theme} />
        </div>

        {/* Zone D: Legal and Closing Signature */}
        <LegalFooterZone theme={theme} />
      </div>

      {/* Back to Top button */}
      <FooterBackToTop
        theme={theme}
        isVisible={isLight ? false : true}
        scrollProgress={0}
      />
    </footer>
  );
};

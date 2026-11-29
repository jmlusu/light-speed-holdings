import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Compass, Shield, Zap } from 'lucide-react';
import { Icon3D } from './common';

interface DistinctCTAProps {
  theme?: 'light' | 'dark';
  title?: string;
  subtitle?: string;
  primaryActionText?: string;
  primaryActionHref?: string;
  secondaryActionText?: string;
  secondaryActionHref?: string;
  editorial?: boolean;
}

export const DistinctCTA: React.FC<DistinctCTAProps> = ({
  title = "BUSINESS IS BUILT, NOT PREDICTED",
  subtitle = "Partner with LightSpeed Holdings Limited™ to design, govern, and scale your autonomous enterprise operating model.",
  primaryActionText = "Contact Us",
  primaryActionHref = "/contact",
  secondaryActionText = "EXPLORE WHAT WE DO",
  secondaryActionHref = "/what-we-do",
  editorial = false,
}) => {
  return (
    <section id="final-cta" className={`relative px-6 lg:px-12 flex items-center overflow-hidden bg-[#070A40] ${editorial ? 'py-36 sm:py-44 min-h-[720px] border-t border-ls-cyan/40' : 'py-28 min-h-[520px] border-t-2 border-b-2 border-ls-cyan'}`}>
      {/* Background Earth Horizon Sunrise Space Visual */}
      <div className="absolute inset-0 pointer-events-none select-none overflow-hidden z-0">
        <img
          src="/assets/aistudio/call_to_action_blank_background_ee1fa8f8.jpg"
          alt="LightSpeed Global Earth Horizon Call to Action Background"
          className="w-full h-full object-cover object-center transition-all duration-700 opacity-70 filter saturate-110 brightness-100"
          loading="lazy"
        />
        {/* Darker Atmospheric Scrim Overlay for maximum typography legibility */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#070A40]/85 via-[#070A40]/70 to-[#070A40]/90" />
      </div>

      <div className={`max-w-7xl mx-auto relative z-20 w-full ${editorial ? 'grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-end' : 'text-center space-y-8 sm:space-y-10'}`}>
        <div className={editorial ? 'lg:col-span-8' : ''}>
          {/* Tag Badge */}
          <div className={`inline-flex items-center gap-2.5 text-[11px] font-black text-ls-white uppercase tracking-[0.24em] font-sans ${
            editorial ? 'border-l-2 border-ls-red pl-4' : 'px-4 py-1.5 bg-[#070A40] border-2 border-ls-red shadow-[2px_2px_0px_#E63946]'
          }`}>
            <Icon3D name="lightning" size="xs" /> ASPIRE. ACT. ACHIEVE.
          </div>

          <h2 className={`font-black tracking-[-0.03em] text-white leading-[1.02] font-sans drop-shadow-[0_4px_16px_rgba(7,10,64,0.95)] ${
            editorial ? 'mt-8 text-4xl sm:text-6xl lg:text-7xl max-w-4xl' : 'text-4xl lg:text-6xl max-w-5xl mx-auto'
          }`}>
            {title}
          </h2>

          <p className={`text-slate-100 font-sans font-medium drop-shadow-[0_2px_8px_rgba(7,10,64,0.95)] ${
            editorial ? 'mt-8 text-base sm:text-xl max-w-2xl leading-relaxed' : 'text-lg sm:text-xl max-w-2xl mx-auto leading-relaxed'
          }`}>
            {subtitle}
          </p>

          {/* Action Buttons */}
          <div className={`flex flex-wrap items-center gap-4 ${editorial ? 'pt-10' : 'justify-center pt-4'}`}>
            <Link
              to={primaryActionHref}
              className={`inline-flex items-center gap-3 font-black text-xs tracking-widest bg-ls-red hover:bg-white hover:text-ls-navy text-white transition-all cursor-pointer uppercase font-sans ${
                editorial ? 'px-9 py-4 rounded-full shadow-lg shadow-ls-red/25' : 'px-10 py-4 border-2 border-ls-red-cta shadow-[4px_4px_0px_#070A40]'
              }`}
            >
              <span>{primaryActionText}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <Link
              to={secondaryActionHref}
              className={`inline-flex items-center gap-3 font-black text-xs tracking-widest transition-all cursor-pointer uppercase font-sans ${
                editorial
                  ? 'px-9 py-4 rounded-full border border-ls-cyan/60 text-white hover:bg-ls-cyan hover:text-ls-navy'
                  : 'px-10 py-4 bg-[#0A0E2A] hover:bg-ls-cyan text-white hover:text-ls-navy border-2 border-ls-cyan shadow-[0_0_15px_rgba(0,191,255,0.4),4px_4px_0px_#00BFFF] backdrop-blur-md'
              }`}
            >
              <span className="tracking-widest font-black">
                {secondaryActionText}
              </span>
            </Link>
          </div>
        </div>

        {/* Telemetry */}
        <div className={`flex flex-wrap items-center gap-x-8 gap-y-4 text-[11px] font-bold text-white uppercase tracking-widest border-t border-white/20 font-mono ${
          editorial ? 'lg:col-span-4 pt-8' : 'justify-center pt-10'
        }`}>
          <span className={`flex items-center gap-2.5 ${editorial ? '' : 'px-3.5 py-2 bg-[#070A40]/90 border border-white/20 shadow-md backdrop-blur-md'}`}>
            <Icon3D name="governance" size="xs" />
            Governed Autonomous Agents
          </span>
          <span className={`flex items-center gap-2.5 ${editorial ? '' : 'px-3.5 py-2 bg-[#070A40]/90 border border-white/20 shadow-md backdrop-blur-md'}`}>
            <Icon3D name="compass" size="xs" />
            SADC & Global Reach
          </span>
          <span className={`flex items-center gap-2.5 ${editorial ? '' : 'px-3.5 py-2 bg-[#070A40]/90 border border-white/20 shadow-md backdrop-blur-md'}`}>
            <Icon3D name="lightning" size="xs" />
            Intelligence Architecture
          </span>
        </div>

      </div>
    </section>
  );
};

export default DistinctCTA;

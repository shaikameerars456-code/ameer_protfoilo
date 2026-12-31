import React from 'react';
import { TECH_MARQUEE_PRIMARY, TECH_MARQUEE_SECONDARY } from '../data/portfolio';
import { AgentFrame } from './AgentSystem';

export const TechMarquee: React.FC = () => {
  const rowOne = [...TECH_MARQUEE_PRIMARY, ...TECH_MARQUEE_PRIMARY];
  const rowTwo = [...TECH_MARQUEE_SECONDARY, ...TECH_MARQUEE_SECONDARY];

  return (
    <section
      aria-label="Technology stack marquee"
      className="relative w-full overflow-hidden border-y border-white/12 bg-[#0D0D0D] py-8 md:py-10"
    >
      <AgentFrame agent="zed" label="TECH_MARQUEE" delay={80} showDimensions={false}>
        {/* Primary high-contrast Anton row with burnt-orange dots */}
        <div className="marquee-track flex overflow-hidden whitespace-nowrap select-none">
          <div className="marquee-content flex animate-marquee items-center">
            {rowOne.map((item, i) => (
              <span key={`${item}-${i}`} className="inline-flex items-center">
                <span className="font-display-tight px-5 text-[40px] tracking-tight text-white transition-colors duration-200 hover:text-[#FF4D1C] sm:px-7 sm:text-[54px] md:text-[66px]">
                  {item}
                </span>
                <span
                  aria-hidden="true"
                  className="inline-block h-3 w-3 shrink-0 rounded-full bg-[#FF4D1C] sm:h-3.5 sm:w-3.5"
                />
              </span>
            ))}
          </div>
        </div>

        {/* Subtle reverse monospace capability row */}
        <div className="marquee-track mt-5 flex overflow-hidden border-t border-white/8 pt-5 whitespace-nowrap select-none">
          <div className="marquee-content flex animate-marquee-reverse items-center">
            {rowTwo.map((item, i) => (
              <span key={`${item}-${i}`} className="inline-flex items-center">
                <span className="px-4 font-mono text-[11px] font-semibold uppercase tracking-[0.24em] text-[#8A8A8A] transition-colors hover:text-white sm:px-6 sm:text-xs">
                  {item}
                </span>
                <span
                  aria-hidden="true"
                  className="inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-[#FF4D1C]/80"
                />
              </span>
            ))}
          </div>
        </div>
      </AgentFrame>
    </section>
  );
};

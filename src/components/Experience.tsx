import React from 'react';
import { EXPERIENCE } from '../data/portfolio';
import { AgentFrame } from './AgentSystem';

export const Experience: React.FC = () => {
  return (
    <section
      id="experience"
      className="relative bg-[#0A0A0A] py-24 md:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-10">
        {/* Section Header */}
        <div className="mb-14 border-b border-white/10 pb-10">
          <div className="mb-4 flex items-center gap-3 font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-[#FF4D1C]">
            <span>02 // EXPERIENCE</span>
            <span className="h-px w-10 bg-[#FF4D1C]" />
          </div>
          <AgentFrame agent="nova" label="EXP_HEADING" delay={60}>
            <h2 className="font-display-tight text-[50px] text-white sm:text-[72px] md:text-[92px] lg:text-[108px]">
              BUILT FAST. SHIPPED REAL<span className="text-[#FF4D1C]">.</span>
            </h2>
          </AgentFrame>
        </div>

        {/* Left oversized orange metric (40.) + Right timeline list */}
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-12">
          {/* Left Sticky Metric Panel */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <AgentFrame agent="rex" label="METRIC_HERO_40" delay={100}>
                <div className="border border-white/12 bg-[#0F0F0F] p-8 md:p-10">
                  <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-[#8A8A8A]">
                    <span>VERIFIED BENCHMARK</span>
                    <span className="text-[#FF4D1C]">2021 — 2028</span>
                  </div>

                  <div className="mt-4 font-display-tight text-[130px] leading-[0.82] text-[#FF4D1C] sm:text-[170px] lg:text-[185px]">
                    735<span className="text-white">.</span>
                  </div>

                  <p className="mt-6 max-w-sm font-mono text-xs font-semibold uppercase leading-relaxed tracking-[0.16em] text-white/90">
                    Verified Python score on byteXL — ranked 976 in QIS College of Engineering
                    and Technology.
                  </p>

                  <div className="mt-8 grid grid-cols-2 gap-4 border-t border-white/10 pt-6 font-mono">
                    <div>
                      <div className="text-2xl font-bold text-white">7.0</div>
                      <div className="mt-1 text-[10px] uppercase tracking-wider text-[#8A8A8A]">
                        B.TECH CGPA
                      </div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-white">10</div>
                      <div className="mt-1 text-[10px] uppercase tracking-wider text-[#8A8A8A]">
                        10TH CGPA
                      </div>
                    </div>
                  </div>
                </div>
              </AgentFrame>
            </div>
          </div>

          {/* Right Timeline List */}
          <div className="lg:col-span-7">
            <div className="divide-y divide-white/12 border-y border-white/12">
              {EXPERIENCE.map((item, idx) => (
                <AgentFrame
                  key={`${item.company}-${item.period}`}
                  agent={idx % 2 === 0 ? 'kai' : 'mira'}
                  label={`ROLE_0${idx + 1}`}
                  delay={120 + idx * 80}
                >
                  <div className="group grid grid-cols-1 gap-4 py-7 transition-colors hover:bg-white/[0.02] sm:grid-cols-12 sm:px-3 md:py-8">
                    <div className="sm:col-span-4">
                      <div className="font-mono text-xs font-semibold tracking-[0.14em] text-[#FF4D1C]">
                        {item.period}
                      </div>
                      <div className="mt-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[#666666]">
                        {item.location}
                      </div>
                      <span className="mt-3 inline-block border border-white/12 px-2 py-0.5 font-mono text-[9px] uppercase tracking-wider text-[#A3A3A3]">
                        {item.tag}
                      </span>
                    </div>

                    <div className="sm:col-span-8">
                      <h3 className="font-display-tight text-[28px] text-white transition-colors group-hover:text-[#FF4D1C] sm:text-[34px]">
                        {item.role}
                      </h3>
                      <div className="mt-1 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-white/75">
                        {item.company}
                      </div>
                      <p className="mt-3 max-w-xl text-[14.5px] leading-relaxed text-[#9A9A9A]">
                        {item.summary}
                      </p>
                    </div>
                  </div>
                </AgentFrame>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

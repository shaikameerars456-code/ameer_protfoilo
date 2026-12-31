import React from 'react';
import { ArrowDownRight } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { AgentFrame } from './AgentSystem';

export const Hero: React.FC = () => {
  return (
    <section
      id="home"
      className="relative flex min-h-screen w-full flex-col justify-between overflow-hidden bg-[#0A0A0A] pt-16 pb-10 md:pt-20 lg:pb-12"
    >
      {/* Subtle blueprint grid background */}
      <div className="bg-canvas-grid pointer-events-none absolute inset-0 opacity-65" />

      {/* Warm subtle burnt-orange radial glow behind portrait */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[18%] left-1/2 h-[480px] w-[480px] -translate-x-1/2 rounded-full bg-[#FF4D1C]/[0.08] blur-[120px]"
      />

      {/* Giant burnt-orange "PORTFOLIO" background display text (no stacking isolation so portrait blends seamlessly) */}
      <div className="pointer-events-none absolute inset-x-0 top-[9%] flex justify-center overflow-hidden px-2 md:top-[7.5%]">
        <AgentFrame
          agent="nova"
          label="HERO_DISPLAY"
          immediate
          delay={40}
          showDimensions={false}
          className="w-full max-w-[1600px] text-center"
        >
          <h1
            aria-hidden="true"
            className="font-display-tight select-none text-[21vw] leading-[0.82] tracking-[-0.025em] text-[#FF4D1C] sm:text-[19.5vw] lg:text-[17vw] xl:text-[234px]"
          >
            PORTFOLIO
          </h1>
        </AgentFrame>
      </div>

      {/* Main foreground editorial composition (relative without z-index so mix-blend-lighten sees PORTFOLIO) */}
      <div className="relative mx-auto mt-auto grid w-full max-w-[1440px] grid-cols-1 items-end gap-8 px-6 pt-20 md:px-10 lg:grid-cols-12 lg:gap-6 lg:pt-24">
        {/* Left column: Intro headline, role subtitle, bio & CTA */}
        <div className="order-2 flex flex-col justify-end lg:order-1 lg:col-span-4 lg:pb-4">
          <AgentFrame agent="kai" label="HERO_INTRO" immediate delay={180} className="w-full">
            <div className="space-y-3.5">
              <div className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#FF4D1C]">
                <span className="inline-block h-[1px] w-7 bg-[#FF4D1C]" />
                <span>{PROFILE.location}</span>
              </div>

              <div>
                <p className="font-sans text-base font-medium text-[#A3A3A3] md:text-lg">
                  Hello, I&apos;m
                </p>
                <h2 className="font-display-tight mt-0.5 text-[48px] text-white sm:text-[58px] lg:text-[62px]">
                  {PROFILE.name}
                  <span className="text-[#FF4D1C]">.</span>
                </h2>
              </div>

              <p className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.18em] text-white/90">
                {PROFILE.role}
              </p>

              <p className="max-w-md text-[14px] leading-relaxed text-[#A3A3A3]">
                {PROFILE.bio}
              </p>
            </div>
          </AgentFrame>

          <div className="mt-5 flex flex-wrap items-center gap-3">
            <AgentFrame agent="mira" label="CTA_PRIMARY" immediate delay={320}>
              <a
                href="#work"
                className="group inline-flex items-center gap-3 bg-[#FF4D1C] px-6 py-3.5 font-mono text-xs font-bold uppercase tracking-[0.18em] text-[#0A0A0A] transition-all duration-200 hover:bg-white"
              >
                <span>VIEW WORK</span>
                <ArrowDownRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </a>
            </AgentFrame>

            <a
              href="#contact"
              className="border border-white/20 px-5 py-3.5 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-white transition-colors hover:border-[#FF4D1C] hover:text-[#FF4D1C]"
            >
              CONTACT ME
            </a>
          </div>
        </div>

        {/* Center column: Monochrome cutout portrait blended seamlessly over giant orange type */}
        <div className="order-1 flex flex-col items-center justify-end lg:order-2 lg:col-span-5 mix-blend-lighten">
          <AgentFrame
            agent="vex"
            label="PORTRAIT_CUTOUT"
            immediate
            delay={120}
            className="w-full max-w-[320px] sm:max-w-[360px] lg:max-w-[400px]"
          >
            <div className="relative mx-auto aspect-[3/4] max-h-[500px] w-full overflow-hidden">
              <img
                src={`${import.meta.env.BASE_URL}portrait.jpg`}
                alt={`${PROFILE.name} — Monochrome Editorial Portrait`}
                className="h-full w-full translate-y-2 object-cover object-top grayscale contrast-[1.2] brightness-[1.04]"
                style={{
                  maskImage:
                    'linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,1) 66%, rgba(0,0,0,0) 98%)',
                  WebkitMaskImage:
                    'linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,1) 66%, rgba(0,0,0,0) 98%)',
                }}
              />
            </div>
          </AgentFrame>
        </div>

        {/* Right column: Right-aligned editorial stat counters (40, 02, 20) */}
        <div className="order-3 flex flex-row justify-between gap-5 border-t border-white/10 pt-5 lg:col-span-3 lg:flex-col lg:items-end lg:justify-end lg:gap-4 lg:border-t-0 lg:pb-4 lg:pt-0">
          {PROFILE.heroStats.map((stat, idx) => (
            <AgentFrame
              key={stat.label}
              agent={idx === 1 ? 'zed' : 'rex'}
              label={`STAT_${stat.value}`}
              immediate
              delay={200 + idx * 110}
              className="w-auto lg:w-full"
            >
              <div className="text-left lg:text-right">
                <div className="font-display-tight text-[46px] text-white sm:text-[58px] lg:text-[64px]">
                  {stat.value}
                  <span className="text-[#FF4D1C]">.</span>
                </div>
                <div className="mt-1 font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-[#9A9A9A]">
                  {stat.label}
                </div>
                {idx < PROFILE.heroStats.length - 1 && (
                  <div className="mt-3.5 hidden h-px w-full bg-white/12 lg:block" />
                )}
              </div>
            </AgentFrame>
          ))}
        </div>
      </div>

      {/* Bottom hairline status bar */}
      <div className="relative z-10 mx-auto mt-6 flex w-full max-w-[1440px] items-center justify-between border-t border-white/10 px-6 pt-3.5 font-mono text-[10px] uppercase tracking-[0.2em] text-[#8A8A8A] md:px-10">
        <span>EDITION // 2026</span>
        <span className="hidden sm:inline">SCROLL TO WATCH AGENTS ASSEMBLE</span>
        <span className="text-[#FF4D1C]">INDEX 00 — 05</span>
      </div>
    </section>
  );
};

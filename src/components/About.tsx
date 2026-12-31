import React from 'react';
import { EDUCATION_SKILLS, PRINCIPLES } from '../data/portfolio';
import { AgentFrame } from './AgentSystem';

export const About: React.FC = () => {
  return (
    <section
      id="about"
      className="relative border-t border-white/10 bg-[#0A0A0A] py-24 md:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-10">
        {/* Heading */}
        <div className="mb-14 border-b border-white/10 pb-10">
          <div className="mb-4 flex items-center gap-3 font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-[#FF4D1C]">
            <span>03 // ABOUT &amp; CRAFT</span>
            <span className="h-px w-10 bg-[#FF4D1C]" />
          </div>
          <AgentFrame agent="nova" label="ABOUT_HEADING" delay={60}>
            <h2 className="font-display-tight max-w-5xl text-[48px] text-white sm:text-[68px] md:text-[88px] lg:text-[104px]">
              NOT JUST CODE. CODE THAT SHIPS<span className="text-[#FF4D1C]">.</span>
            </h2>
          </AgentFrame>
        </div>

        {/* Bio Split */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <AgentFrame agent="kai" label="BIO_LEAD" delay={100}>
              <p className="font-sans text-[22px] font-semibold leading-[1.35] tracking-tight text-white sm:text-[26px] md:text-[30px]">
                An <span className="text-[#FF4D1C]">AI &amp; Data Science</span> student turning
                raw, messy datasets into{' '}
                <span className="underline decoration-[#FF4D1C]/60 underline-offset-8">
                  clear analytical insight
                </span>
                .
              </p>
            </AgentFrame>
          </div>

          <div className="space-y-5 lg:col-span-6">
            <AgentFrame agent="vex" label="BIO_BODY" delay={160}>
              <div className="space-y-4 text-[15.5px] leading-relaxed text-[#A3A3A3]">
                <p>
                  Currently pursuing B.Tech in Artificial Intelligence &amp; Data Science at QIS,
                  Ongole (graduating June 2028) with verified Python proficiency on byteXL (Score
                  735, Rank 976 in QIS).
                </p>
                <p>
                  Through hands-on training in Data Analytics with Python &amp; Power BI at
                  EDU_SKILLS ACADEMY and SWAYAM NPTL certification, I bring strong analytical
                  fundamentals and clean coding discipline to early-career opportunities.
                </p>
              </div>
            </AgentFrame>
          </div>
        </div>

        {/* Education & Skills Brutalist Table */}
        <div className="mt-16">
          <AgentFrame agent="rex" label="EDU_SKILLS_TABLE" delay={140}>
            <div className="border border-white/15 bg-[#0E0E0E]">
              <div className="flex items-center justify-between border-b border-white/15 bg-white/[0.03] px-5 py-3.5 font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-[#8A8A8A]">
                <span>EDUCATION &amp; TECHNICAL STACK</span>
                <span className="text-[#FF4D1C]">INDEX // SPEC</span>
              </div>

              <div className="divide-y divide-white/10">
                {EDUCATION_SKILLS.map((row) => (
                  <div
                    key={row.category}
                    className="grid grid-cols-1 gap-3 px-5 py-5 transition-colors hover:bg-white/[0.025] md:grid-cols-12 md:items-center"
                  >
                    <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#FF4D1C] md:col-span-3">
                      {row.category}
                    </div>
                    <div className="md:col-span-7">
                      <div className="text-[16px] font-semibold text-white">{row.primary}</div>
                      <div className="mt-0.5 text-[13.5px] text-[#8A8A8A]">{row.secondary}</div>
                    </div>
                    <div className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-white/75 md:col-span-2 md:text-right">
                      {row.meta}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </AgentFrame>
        </div>

        {/* Core Engineering Principles + Orange Pull-Quote Card */}
        <div className="mt-16 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Principles Grid */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-7">
            {PRINCIPLES.map((p, idx) => (
              <AgentFrame
                key={p.number}
                agent={idx % 2 === 0 ? 'mira' : 'zed'}
                label={`PRINCIPLE_${p.number}`}
                delay={100 + idx * 70}
                className="h-full"
              >
                <div className="flex h-full flex-col justify-between border border-white/12 bg-[#101010] p-6 transition-colors hover:border-[#FF4D1C]/60">
                  <div>
                    <div className="font-mono text-xs font-bold tracking-[0.16em] text-[#FF4D1C]">
                      {p.number}
                    </div>
                    <h3 className="font-display-tight mt-3 text-[28px] text-white">
                      {p.title}
                    </h3>
                    <p className="mt-3 text-[14px] leading-relaxed text-[#9A9A9A]">{p.body}</p>
                  </div>
                </div>
              </AgentFrame>
            ))}
          </div>

          {/* Burnt-Orange Pull-Quote Card */}
          <div className="lg:col-span-5">
            <AgentFrame
              agent="nova"
              label="PULL_QUOTE_CARD"
              delay={180}
              className="h-full"
            >
              <div className="flex h-full flex-col justify-between bg-[#FF4D1C] p-8 text-[#0A0A0A] md:p-10">
                <div className="flex items-center justify-between border-b border-[#0A0A0A]/25 pb-4 font-mono text-[10px] font-bold uppercase tracking-[0.2em]">
                  <span>MANIFESTO</span>
                  <span>// 04</span>
                </div>

                <blockquote className="my-8 font-display-tight text-[36px] leading-[0.94] sm:text-[44px] xl:text-[48px]">
                  &ldquo;CLEAN DATA, VERIFIED CODE, AND CLEAR VISUALS — TURNING EVERY DATASET
                  INTO SOMETHING ACTIONABLE.&rdquo;
                </blockquote>

                <div className="flex items-center justify-between border-t border-[#0A0A0A]/25 pt-4 font-mono text-[11px] font-bold uppercase tracking-[0.16em]">
                  <span>SHAIK AMEER</span>
                  <span>ONGOLE, AP</span>
                </div>
              </div>
            </AgentFrame>
          </div>
        </div>
      </div>
    </section>
  );
};

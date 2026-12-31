import React from 'react';
import { ArrowUpRight, Github } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/portfolio';
import { AgentFrame, type AgentId } from './AgentSystem';

const ProjectSchematic: React.FC<{ type: ProjectItem['schematic'] }> = ({ type }) => {
  if (type === 'canvas') {
    return (
      <div className="relative h-28 w-full overflow-hidden border border-white/10 bg-[#0C0C0C] p-3">
        <div className="bg-canvas-grid absolute inset-0 opacity-80" />
        <div className="relative flex h-full items-center justify-between gap-3">
          <div className="h-14 w-28 border border-[#FF4D1C]/80 bg-[#FF4D1C]/10 p-2">
            <div className="h-1.5 w-12 bg-[#FF4D1C]" />
            <div className="mt-2 h-1 w-20 bg-white/30" />
            <div className="mt-1 h-1 w-14 bg-white/20" />
          </div>
          <svg className="h-12 flex-1" viewBox="0 0 120 40" fill="none">
            <path d="M2 20 C 40 2, 80 38, 118 20" stroke="#FF4D1C" strokeWidth="1.5" strokeDasharray="4 3" />
            <circle cx="2" cy="20" r="3" fill="#FF4D1C" />
            <circle cx="118" cy="20" r="3" fill="#FFFFFF" />
          </svg>
          <div className="h-14 w-24 border border-white/25 bg-white/[0.04] p-2">
            <div className="grid grid-cols-2 gap-1">
              <div className="h-4 bg-white/20" />
              <div className="h-4 bg-[#FF4D1C]/60" />
              <div className="col-span-2 h-3 bg-white/10" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (type === 'pipeline') {
    return (
      <div className="relative flex h-28 w-full items-center overflow-hidden border border-white/10 bg-[#0C0C0C] px-4">
          <div className="flex w-full items-center justify-between gap-2">
          {[
            { label: 'RAW', done: true },
            { label: 'CLEAN', done: true },
            { label: 'EDA', done: true },
            { label: 'BI', active: true },
          ].map((step, i) => (
            <React.Fragment key={step.label}>
              <div
                className={`flex flex-col items-center justify-center border px-3 py-2 font-mono text-[9px] tracking-wider ${
                  step.active
                    ? 'border-[#FF4D1C] bg-[#FF4D1C] text-[#0A0A0A] font-bold'
                    : 'border-white/15 bg-white/[0.03] text-white/80'
                }`}
              >
                <span>0{i + 1}</span>
                <span className="mt-0.5">{step.label}</span>
              </div>
              {i < 3 && <div className="h-px flex-1 bg-[#FF4D1C]/50" />}
            </React.Fragment>
          ))}
        </div>
      </div>
    );
  }

  if (type === 'tokens') {
    return (
      <div className="relative flex h-28 w-full items-center justify-between gap-3 overflow-hidden border border-white/10 bg-[#0C0C0C] p-3">
        <div className="grid h-full flex-1 grid-cols-4 gap-2">
          <div className="flex flex-col justify-end bg-[#FF4D1C] p-1.5 font-mono text-[8px] font-bold text-[#0A0A0A]">
            #FF4D1C
          </div>
          <div className="flex flex-col justify-end bg-white p-1.5 font-mono text-[8px] font-bold text-[#0A0A0A]">
            #FFFFFF
          </div>
          <div className="flex flex-col justify-end border border-white/20 bg-[#1A1A1A] p-1.5 font-mono text-[8px] text-white/70">
            #1A1A1A
          </div>
          <div className="flex flex-col justify-end border border-white/15 bg-[#0A0A0A] p-1.5 font-mono text-[8px] text-white/60">
            #0A0A0A
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative flex h-28 w-full flex-col justify-center overflow-hidden border border-white/10 bg-[#0C0C0C] p-3.5 font-mono text-[10px]">
      <div className="text-[#8A8A8A]">$ bytexl verify --lang python</div>
      <div className="mt-1.5 flex items-center gap-2 text-white/90">
        <span className="text-[#10B981]">●</span>
        <span>shaikameer</span>
        <span className="ml-auto text-[#FF4D1C]">SCORE 735</span>
      </div>
      <div className="mt-1 flex items-center gap-2 text-white/70">
        <span className="text-[#10B981]">●</span>
        <span>qis-campus-rank</span>
        <span className="ml-auto text-white/85">#976</span>
      </div>
      <div className="mt-1.5 h-1.5 w-full bg-white/10">
        <div className="h-full w-[74%] bg-[#FF4D1C]" />
      </div>
    </div>
  );
};

const CARD_AGENTS: AgentId[] = ['mira', 'kai', 'zed', 'rex'];

export const SelectedWork: React.FC = () => {
  return (
    <section
      id="work"
      className="relative border-t border-white/10 bg-[#0A0A0A] py-24 md:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-10">
        {/* Section header */}
        <div className="grid grid-cols-1 items-end gap-8 border-b border-white/10 pb-12 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <div className="mb-4 flex items-center gap-3 font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-[#FF4D1C]">
              <span>01 // SELECTED WORK</span>
              <span className="h-px w-10 bg-[#FF4D1C]" />
            </div>
            <AgentFrame agent="nova" label="WORK_HEADING" delay={60}>
              <h2 className="font-display-tight text-[56px] text-white sm:text-[76px] md:text-[96px] lg:text-[112px]">
                WORK THAT SHIPS<span className="text-[#FF4D1C]">.</span>
              </h2>
            </AgentFrame>
          </div>

          <div className="lg:col-span-4 lg:pb-2">
            <AgentFrame agent="rex" label="WORK_INTRO" delay={140}>
              <div className="space-y-4">
                <p className="text-[15px] leading-relaxed text-[#9A9A9A]">
                  Verified hands-on highlights spanning automated Python data cleaning, Power BI
                  reporting, SWAYAM NPTL certification, and competitive byteXL coding.
                </p>
                <div className="grid grid-cols-3 gap-4 border-t border-white/10 pt-4 font-mono">
                  <div>
                    <div className="text-lg font-bold text-white">735</div>
                    <div className="text-[9px] uppercase tracking-wider text-[#8A8A8A]">
                      BYTEXL
                    </div>
                  </div>
                  <div>
                    <div className="text-lg font-bold text-[#FF4D1C]">976</div>
                    <div className="text-[9px] uppercase tracking-wider text-[#8A8A8A]">
                      QIS RANK
                    </div>
                  </div>
                  <div>
                    <div className="text-lg font-bold text-white">10</div>
                    <div className="text-[9px] uppercase tracking-wider text-[#8A8A8A]">
                      10TH CGPA
                    </div>
                  </div>
                </div>
              </div>
            </AgentFrame>
          </div>
        </div>

        {/* 2-Column Numbered Project Grid (01 - 04) */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-8">
          {PROJECTS.map((project, idx) => (
            <AgentFrame
              key={project.index}
              agent={CARD_AGENTS[idx % CARD_AGENTS.length]}
              label={`PROJECT_${project.index}`}
              delay={120 + (idx % 2) * 140}
              className="h-full"
            >
              <article className="group flex h-full flex-col justify-between border border-white/12 bg-[#101010] p-6 transition-colors duration-300 hover:border-[#FF4D1C]/70 sm:p-8">
                <div>
                  {/* Top metadata bar */}
                  <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-5">
                    <div className="flex items-baseline gap-4">
                      <span className="font-display-tight text-[52px] text-[#FF4D1C] sm:text-[64px]">
                        {project.index}
                      </span>
                      <div>
                        <div className="font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-[#8A8A8A]">
                          {project.category}
                        </div>
                        <h3 className="font-display-tight mt-1 text-[34px] text-white transition-colors group-hover:text-[#FF4D1C] sm:text-[42px]">
                          {project.title}
                        </h3>
                      </div>
                    </div>

                    <div className="text-right font-mono">
                      <div className="text-[11px] font-semibold text-white">{project.year}</div>
                      <div className="mt-1 text-[9px] uppercase tracking-wider text-[#FF4D1C]">
                        {project.metric}
                      </div>
                      <div className="text-[8px] uppercase tracking-wider text-[#666]">
                        {project.metricLabel}
                      </div>
                    </div>
                  </div>

                  {/* Schematic UI visual preview */}
                  <div className="mt-5">
                    <ProjectSchematic type={project.schematic} />
                  </div>

                  {/* Description */}
                  <p className="mt-5 text-[15px] leading-relaxed text-[#B5B5B5]">
                    {project.description}
                  </p>

                  {/* Bulleted highlights */}
                  <ul className="mt-5 space-y-2.5 border-t border-white/8 pt-5">
                    {project.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 text-[13.5px] leading-snug text-[#9A9A9A]"
                      >
                        <span className="mt-[7px] h-1.5 w-1.5 shrink-0 bg-[#FF4D1C]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Bottom tech stack tags & links */}
                <div className="mt-7 flex flex-col justify-between gap-5 border-t border-white/10 pt-5 sm:flex-row sm:items-end">
                  <div className="flex flex-wrap gap-1.5">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="border border-white/12 bg-white/[0.03] px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-white/80"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex shrink-0 items-center gap-2">
                    <a
                      href={project.repoUrl}
                      className="flex h-9 w-9 items-center justify-center border border-white/15 text-white/75 transition-colors hover:border-white hover:text-white"
                      aria-label={`${project.title} repository`}
                    >
                      <Github className="h-4 w-4" />
                    </a>
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex h-9 items-center gap-1.5 bg-[#FF4D1C] px-3.5 font-mono text-[10px] font-bold uppercase tracking-wider text-[#0A0A0A] transition-colors hover:bg-white"
                    >
                      <span>VIEW</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </article>
            </AgentFrame>
          ))}
        </div>
      </div>
    </section>
  );
};

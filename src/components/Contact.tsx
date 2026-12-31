import React, { useState } from 'react';
import { ArrowUpRight, Check, Copy, ArrowUp } from 'lucide-react';
import { PROFILE, SOCIALS } from '../data/portfolio';
import { AgentFrame } from './AgentSystem';

export const Contact: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback ignored gracefully
    }
  };

  return (
    <footer
      id="contact"
      className="relative border-t border-white/10 bg-[#0A0A0A] pt-24 pb-32 md:pt-32"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-10">
        {/* Heading */}
        <div className="mb-14">
          <div className="mb-4 flex items-center gap-3 font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-[#FF4D1C]">
            <span>04 // CONTACT</span>
            <span className="h-px w-10 bg-[#FF4D1C]" />
          </div>
          <AgentFrame agent="nova" label="CONTACT_HEADING" delay={60}>
            <h2 className="font-display-tight text-[54px] text-white sm:text-[78px] md:text-[102px] lg:text-[124px]">
              LET&apos;S WORK TOGETHER<span className="text-[#FF4D1C]">.</span>
            </h2>
          </AgentFrame>
        </div>

        {/* Contact Grid: Email/Socials alongside "SHIP IT FOR REAL." callout */}
        <div className="grid grid-cols-1 gap-8 border-t border-white/12 pt-12 lg:grid-cols-12">
          {/* Left: Email & Social links */}
          <div className="space-y-8 lg:col-span-7">
            <AgentFrame agent="mira" label="CONTACT_EMAIL" delay={100}>
              <div>
                <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-[#8A8A8A]">
                  DIRECT LINE
                </div>
                <div className="mt-3 flex flex-wrap items-center gap-4">
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="break-all font-display-tight text-[26px] text-white transition-colors hover:text-[#FF4D1C] sm:text-[38px] md:text-[44px]"
                  >
                    {PROFILE.email.toUpperCase()}
                  </a>
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex items-center gap-2 border border-white/18 bg-white/[0.04] px-3.5 py-2 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-white transition-colors hover:border-[#FF4D1C] hover:text-[#FF4D1C]"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#10B981]" />
                        <span className="text-[#10B981]">COPIED</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>COPY EMAIL</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </AgentFrame>

            <AgentFrame agent="kai" label="SOCIAL_LINKS" delay={180}>
              <div className="grid grid-cols-1 gap-3 border-t border-white/10 pt-7 sm:grid-cols-2">
                {SOCIALS.map((s) => {
                  const isExternal = s.url.startsWith('http');
                  return (
                    <a
                      key={s.label}
                      href={s.url}
                      target={isExternal ? '_blank' : undefined}
                      rel={isExternal ? 'noreferrer' : undefined}
                      className="group flex items-center justify-between border border-white/12 bg-[#0F0F0F] px-5 py-4 transition-colors hover:border-[#FF4D1C]"
                    >
                      <div className="min-w-0 pr-3">
                        <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#8A8A8A]">
                          {s.label}
                        </div>
                        <div className="mt-1 truncate font-mono text-sm font-medium text-white group-hover:text-[#FF4D1C]">
                          {s.handle}
                        </div>
                      </div>
                      <ArrowUpRight className="h-4 w-4 shrink-0 text-white/50 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#FF4D1C]" />
                    </a>
                  );
                })}
              </div>
            </AgentFrame>
          </div>

          {/* Right: "SHIP IT FOR REAL." Callout Block */}
          <div className="lg:col-span-5">
            <AgentFrame agent="zed" label="SHIP_IT_CALLOUT" delay={160} className="h-full">
              <div className="flex h-full flex-col justify-between border border-[#FF4D1C]/50 bg-[#120907] p-8 md:p-10">
                <div>
                  <div className="inline-flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#FF4D1C]">
                    <span className="h-2 w-2 rounded-full bg-[#FF4D1C] animate-pulse" />
                    <span>{PROFILE.availability}</span>
                  </div>

                  <h3 className="font-display-tight mt-6 text-[50px] leading-[0.88] text-white sm:text-[62px]">
                    SHIP IT
                    <br />
                    <span className="text-[#FF4D1C]">FOR REAL.</span>
                  </h3>

                  <p className="mt-5 text-[15px] leading-relaxed text-[#B5B5B5]">
                    Looking for an early-career AI &amp; Data Science intern or analyst with
                    verified Python skills, Pandas/NumPy automation, and Power BI reporting?
                    Reach out anytime at {PROFILE.phone} or email me directly.
                  </p>
                </div>

                <a
                  href={`mailto:${PROFILE.email}?subject=Project%20Inquiry`}
                  className="mt-8 inline-flex w-full items-center justify-between bg-[#FF4D1C] px-6 py-4 font-mono text-xs font-bold uppercase tracking-[0.18em] text-[#0A0A0A] transition-colors hover:bg-white"
                >
                  <span>START A CONVERSATION</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </AgentFrame>
          </div>
        </div>

        {/* Bottom Footer Metadata */}
        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-white/15 pt-6 font-mono text-[10px] uppercase tracking-[0.18em] text-[#9A9A9A] sm:flex-row sm:items-center">
          <div>© 2026 {PROFILE.name} — ALL RIGHTS RESERVED</div>
          <div className="text-[#B5B5B5]">LIVE CANVAS // BUILT BY 6 AI AGENTS</div>
          <a
            href="#home"
            className="inline-flex items-center gap-1.5 text-white transition-colors hover:text-[#FF4D1C]"
          >
            <span>BACK TO TOP</span>
            <ArrowUp className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
};

import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { RotateCcw, ChevronUp, Pause, Play, ChevronsDown } from 'lucide-react';
import { AGENTS } from '../data/portfolio';
import { useAgentSystem } from './AgentSystem';

const AUTO_SCROLL_SPEED_PX_PER_SEC = 105;
const INITIAL_DELAY_MS = 2200;
const BOTTOM_HOLD_MS = 2400;

export const AgentTogglePill: React.FC = () => {
  const { enabled, setEnabled, triggerReplay, agentStates, activeCount } = useAgentSystem();
  const [expanded, setExpanded] = useState(false);
  const [autoScroll, setAutoScroll] = useState(true);
  const userPausedRef = useRef(false);
  const bottomHoldUntilRef = useRef<number | null>(null);
  const startAfterRef = useRef<number>(performance.now() + INITIAL_DELAY_MS);
  const scrollYRef = useRef<number>(0);

  const displayCount = enabled ? (activeCount > 0 ? activeCount : AGENTS.length) : 0;

  // Pause auto-scroll automatically if user manually scrolls or interacts with page
  useEffect(() => {
    const pauseOnUserInput = () => {
      if (!userPausedRef.current) {
        userPausedRef.current = true;
        setAutoScroll(false);
      }
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (
        ['ArrowDown', 'ArrowUp', 'PageDown', 'PageUp', 'Home', 'End', ' ', 'Escape'].includes(
          e.key
        )
      ) {
        pauseOnUserInput();
      }
    };

    window.addEventListener('wheel', pauseOnUserInput, { passive: true });
    window.addEventListener('touchstart', pauseOnUserInput, { passive: true });
    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.removeEventListener('wheel', pauseOnUserInput);
      window.removeEventListener('touchstart', pauseOnUserInput);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  // Smooth continuous auto-scroll loop using rAF + behavior: 'instant' (avoids CSS smooth-scroll fighting)
  useEffect(() => {
    if (!autoScroll) return;

    userPausedRef.current = false;
    bottomHoldUntilRef.current = null;
    scrollYRef.current = window.scrollY;
    let lastTime = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      if (now < startAfterRef.current) {
        scrollYRef.current = window.scrollY;
        rafId = requestAnimationFrame(tick);
        return;
      }

      const maxScroll = Math.max(
        0,
        document.documentElement.scrollHeight - window.innerHeight
      );

      if (bottomHoldUntilRef.current !== null) {
        if (now >= bottomHoldUntilRef.current) {
          bottomHoldUntilRef.current = null;
          scrollYRef.current = 0;
          window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
          startAfterRef.current = now + 1200;
        }
        rafId = requestAnimationFrame(tick);
        return;
      }

      const nextY = Math.min(
        maxScroll,
        scrollYRef.current + AUTO_SCROLL_SPEED_PX_PER_SEC * dt
      );
      scrollYRef.current = nextY;
      window.scrollTo({ top: nextY, behavior: 'instant' as ScrollBehavior });

      if (maxScroll > 0 && nextY >= maxScroll - 2) {
        bottomHoldUntilRef.current = now + BOTTOM_HOLD_MS;
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [autoScroll]);

  const handleToggleAutoScroll = () => {
    if (autoScroll) {
      userPausedRef.current = true;
      setAutoScroll(false);
    } else {
      userPausedRef.current = false;
      startAfterRef.current = 0;
      bottomHoldUntilRef.current = null;
      scrollYRef.current = window.scrollY;
      setAutoScroll(true);
    }
  };

  const handleReplay = () => {
    triggerReplay();
    startAfterRef.current = performance.now() + INITIAL_DELAY_MS;
    bottomHoldUntilRef.current = null;
    scrollYRef.current = 0;
    userPausedRef.current = false;
    setAutoScroll(true);
  };

  return (
    <div className="fixed bottom-5 left-1/2 z-[80] -translate-x-1/2 flex flex-col items-center gap-2">
      {/* Expandable live agent roster drawer */}
      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.96 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="w-[310px] sm:w-[348px] rounded-xl border border-white/15 bg-[#0F0F0F]/95 p-3 backdrop-blur-xl shadow-[0_20px_50px_rgba(0,0,0,0.8)]"
          >
            <div className="mb-2.5 flex items-center justify-between border-b border-white/10 pb-2">
              <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#8A8A8A]">
                LIVE AGENT ROSTER
              </span>
              <span className="font-mono text-[10px] uppercase tracking-wider text-[#FF4D1C]">
                {enabled ? `${AGENTS.length} CONNECTED` : 'PAUSED'}
              </span>
            </div>
            <div className="grid grid-cols-2 gap-1.5">
              {AGENTS.map((agent) => {
                const state = agentStates[agent.id];
                const working = enabled && (state.phase === 'flying' || state.phase === 'drawing');
                return (
                  <div
                    key={agent.id}
                    className="flex items-center gap-2 rounded-md border border-white/8 bg-white/[0.03] px-2.5 py-2"
                  >
                    <span
                      className={`h-2 w-2 shrink-0 rounded-full ${working ? 'animate-pulse' : ''}`}
                      style={{
                        backgroundColor: enabled ? agent.color : '#444',
                        boxShadow: working ? `0 0 10px ${agent.color}` : 'none',
                      }}
                    />
                    <div className="min-w-0">
                      <div className="flex items-center gap-1 font-mono text-[10px] font-bold tracking-wider text-white">
                        <span>{agent.name}</span>
                        <span className="text-[#666] font-normal">· {agent.role}</span>
                      </div>
                      <div className="truncate font-mono text-[9px] uppercase text-[#8A8A8A]">
                        {!enabled ? 'PAUSED' : state.taskLabel}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Fixed Bottom Pill Toggle */}
      <div className="flex max-w-[95vw] items-center gap-1 rounded-full border border-white/15 bg-[#111111]/95 px-2 py-1.5 backdrop-blur-xl shadow-[0_14px_40px_rgba(0,0,0,0.85)]">
        {/* Live status + expand roster trigger */}
        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          className="flex items-center gap-2 rounded-full pl-2.5 pr-2 py-1 font-mono text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.12em] text-white transition-colors hover:bg-white/5"
          title="View active AI agents"
        >
          <span className="relative flex h-2 w-2 shrink-0">
            {enabled && (
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#10B981] opacity-75" />
            )}
            <span
              className={`relative inline-flex h-2 w-2 rounded-full ${
                enabled ? 'bg-[#10B981]' : 'bg-[#666666]'
              }`}
            />
          </span>
          <span className="whitespace-nowrap">
            {enabled
              ? `${displayCount} ${displayCount === 1 ? 'AGENT' : 'AGENTS'} LIVE`
              : 'PAUSED'}
          </span>
          <ChevronUp
            className={`h-3.5 w-3.5 shrink-0 text-[#8A8A8A] transition-transform duration-200 ${
              expanded ? 'rotate-180' : ''
            }`}
          />
        </button>

        <span className="h-4 w-px shrink-0 bg-white/15" />

        {/* AGENTS ON / OFF Toggle Pill */}
        <button
          type="button"
          onClick={() => setEnabled((v) => !v)}
          className={`flex items-center gap-1.5 rounded-full px-2.5 sm:px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.12em] transition-all duration-200 whitespace-nowrap ${
            enabled
              ? 'bg-[#FF4D1C] text-[#0A0A0A] hover:bg-[#ff6438]'
              : 'bg-white/10 text-white hover:bg-white/20'
          }`}
          aria-pressed={enabled}
        >
          {enabled ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />}
          <span className="hidden sm:inline">{enabled ? 'AGENTS ON' : 'AGENTS OFF'}</span>
          <span className="sm:hidden">{enabled ? 'ON' : 'OFF'}</span>
        </button>

        {/* Auto-Scroll Toggle Pill */}
        <button
          type="button"
          onClick={handleToggleAutoScroll}
          className={`flex items-center gap-1.5 rounded-full border px-2.5 sm:px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.12em] transition-all duration-200 whitespace-nowrap ${
            autoScroll
              ? 'border-[#10B981]/60 bg-[#10B981]/15 text-[#10B981] hover:bg-[#10B981]/25'
              : 'border-white/12 bg-white/5 text-white/85 hover:border-[#FF4D1C] hover:text-white'
          }`}
          aria-pressed={autoScroll}
          title={autoScroll ? 'Pause auto-scroll' : 'Start auto-scroll'}
        >
          <ChevronsDown className={`h-3 w-3 ${autoScroll ? 'animate-bounce' : ''}`} />
          <span>{autoScroll ? 'AUTO ON' : 'AUTO'}</span>
        </button>

        {/* Replay button */}
        <button
          type="button"
          onClick={handleReplay}
          className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white transition-colors hover:border-[#FF4D1C] hover:bg-[#FF4D1C]/15 hover:text-[#FF4D1C]"
          title="Replay agent build animation from top"
          aria-label="Replay agent build animation"
        >
          <RotateCcw className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
};

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { AGENTS, AGENT_MAP, type AgentDefinition } from '../data/portfolio';

export type AgentId = AgentDefinition['id'];

export type AgentPhase = 'idle' | 'flying' | 'drawing' | 'placed';

interface AgentRuntimeState {
  phase: AgentPhase;
  taskLabel: string;
  x: number;
  y: number;
  active: boolean;
}

interface BuildTask {
  id: string;
  agentId: AgentId;
  label: string;
  element: HTMLElement;
  delayMs: number;
  onPhaseChange: (phase: 'flying' | 'drawing' | 'done') => void;
  onProgress: (p: number) => void;
}

interface AgentContextValue {
  enabled: boolean;
  setEnabled: React.Dispatch<React.SetStateAction<boolean>>;
  replayKey: number;
  triggerReplay: () => void;
  registerBuild: (task: BuildTask) => () => void;
  agentStates: Record<AgentId, AgentRuntimeState>;
  activeCount: number;
  completedCount: number;
}

const initialAgentStates = (): Record<AgentId, AgentRuntimeState> => {
  const w = typeof window !== 'undefined' ? window.innerWidth : 1440;
  const h = typeof window !== 'undefined' ? window.innerHeight : 900;
  return {
    kai: { phase: 'idle', taskLabel: 'STANDBY', x: -80, y: Math.min(h * 0.25, 220), active: false },
    nova: { phase: 'idle', taskLabel: 'STANDBY', x: w + 80, y: Math.min(h * 0.2, 180), active: false },
    vex: { phase: 'idle', taskLabel: 'STANDBY', x: w * 0.5, y: -60, active: false },
    mira: { phase: 'idle', taskLabel: 'STANDBY', x: -80, y: Math.min(h * 0.65, 560), active: false },
    rex: { phase: 'idle', taskLabel: 'STANDBY', x: w + 80, y: Math.min(h * 0.55, 480), active: false },
    zed: { phase: 'idle', taskLabel: 'STANDBY', x: w * 0.55, y: h + 60, active: false },
  };
};

const AgentContext = createContext<AgentContextValue | null>(null);

export const useAgentSystem = () => {
  const ctx = useContext(AgentContext);
  if (!ctx) throw new Error('useAgentSystem must be used inside AgentProvider');
  return ctx;
};

function easeOutCubic(t: number) {
  return 1 - Math.pow(1 - t, 3);
}

function easeInOutCubic(t: number) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

export const AgentProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [enabled, setEnabled] = useState(true);
  const [replayKey, setReplayKey] = useState(0);
  const [completedCount, setCompletedCount] = useState(0);
  const [agentStates, setAgentStates] = useState<Record<AgentId, AgentRuntimeState>>(
    initialAgentStates
  );

  // Per-agent task queues & runner refs
  const queuesRef = useRef<Record<AgentId, BuildTask[]>>({
    kai: [],
    nova: [],
    vex: [],
    mira: [],
    rex: [],
    zed: [],
  });
  const runningRef = useRef<Record<AgentId, boolean>>({
    kai: false,
    nova: false,
    vex: false,
    mira: false,
    rex: false,
    zed: false,
  });
  const cancelledSetRef = useRef<Set<string>>(new Set());
  const sessionRef = useRef(0);
  const cursorPosRef = useRef<Record<AgentId, { x: number; y: number }>>(
    Object.fromEntries(
      AGENTS.map((a) => [a.id, { x: initialAgentStates()[a.id].x, y: initialAgentStates()[a.id].y }])
    ) as Record<AgentId, { x: number; y: number }>
  );

  // Direct DOM cursor element refs for silky 60fps transform updates without React churn
  const cursorElRefs = useRef<Record<AgentId, HTMLDivElement | null>>({
    kai: null,
    nova: null,
    vex: null,
    mira: null,
    rex: null,
    zed: null,
  });

  const setCursorPosition = useCallback((id: AgentId, x: number, y: number) => {
    const maxX = typeof window !== 'undefined' ? window.innerWidth - 140 : 1300;
    const maxY = typeof window !== 'undefined' ? window.innerHeight - 64 : 840;
    const clampedX = Math.max(8, Math.min(maxX, x));
    const clampedY = Math.max(60, Math.min(maxY, y));
    cursorPosRef.current[id] = { x: clampedX, y: clampedY };
    const el = cursorElRefs.current[id];
    if (el) {
      el.style.transform = `translate3d(${clampedX.toFixed(1)}px, ${clampedY.toFixed(1)}px, 0)`;
    }
  }, []);

  const updateAgentState = useCallback(
    (id: AgentId, patch: Partial<AgentRuntimeState>) => {
      setAgentStates((prev) => ({
        ...prev,
        [id]: { ...prev[id], ...patch },
      }));
    },
    []
  );

  const runLoopForAgent = useCallback(
    async (agentId: AgentId, sessionId: number) => {
      if (runningRef.current[agentId]) return;
      runningRef.current[agentId] = true;

      const animateDuration = (
        durationMs: number,
        onFrame: (t: number) => void
      ): Promise<boolean> => {
        return new Promise((resolve) => {
          const start = performance.now();
          const tick = (now: number) => {
            if (sessionRef.current !== sessionId) {
              resolve(false);
              return;
            }
            const t = Math.min(1, (now - start) / Math.max(1, durationMs));
            onFrame(t);
            if (t < 1) {
              requestAnimationFrame(tick);
            } else {
              resolve(true);
            }
          };
          requestAnimationFrame(tick);
        });
      };

      const sleep = (ms: number) =>
        new Promise<boolean>((resolve) => {
          const timer = window.setTimeout(() => {
            resolve(sessionRef.current === sessionId);
          }, ms);
          if (sessionRef.current !== sessionId) {
            window.clearTimeout(timer);
            resolve(false);
          }
        });

      while (queuesRef.current[agentId].length > 0 && sessionRef.current === sessionId) {
        const task = queuesRef.current[agentId].shift()!;
        if (cancelledSetRef.current.has(task.id) || !task.element.isConnected) {
          continue;
        }

        if (task.delayMs > 0) {
          const okDelay = await sleep(Math.min(task.delayMs, 420));
          if (!okDelay || cancelledSetRef.current.has(task.id)) continue;
        }

        // Phase 1: Fly smoothly from current position to top-left corner of element
        task.onPhaseChange('flying');
        updateAgentState(agentId, { phase: 'flying', taskLabel: task.label, active: true });

        const startX = cursorPosRef.current[agentId].x;
        const startY = cursorPosRef.current[agentId].y;

        const okFly = await animateDuration(380, (t) => {
          const e = easeInOutCubic(t);
          const rect = task.element.getBoundingClientRect();
          const targetX = rect.left + 2;
          const targetY = rect.top + 2;
          // Subtle curved Figma-like arc offset
          const arc = Math.sin(t * Math.PI) * -28;
          setCursorPosition(
            agentId,
            startX + (targetX - startX) * e,
            startY + (targetY - startY) * e + arc
          );
        });
        if (!okFly || cancelledSetRef.current.has(task.id)) continue;

        // Phase 2: Drag diagonally across the element drawing the wireframe selection box
        task.onPhaseChange('drawing');
        updateAgentState(agentId, { phase: 'drawing', taskLabel: task.label, active: true });

        const okDraw = await animateDuration(520, (t) => {
          const e = easeOutCubic(t);
          const rect = task.element.getBoundingClientRect();
          const curX = rect.left + rect.width * e;
          const curY = rect.top + rect.height * e;
          setCursorPosition(agentId, curX, curY);
          task.onProgress(e);
        });
        if (!okDraw || cancelledSetRef.current.has(task.id)) continue;

        // Phase 3: Snap placed!
        task.onProgress(1);
        task.onPhaseChange('done');
        setCompletedCount((c) => c + 1);
        updateAgentState(agentId, { phase: 'placed', taskLabel: `${task.label} ✓`, active: true });

        // Slight settle pause so viewer can read the completed frame & agent tag
        await sleep(160);
      }

      if (sessionRef.current === sessionId) {
        updateAgentState(agentId, { phase: 'idle', taskLabel: 'STANDBY', active: false });
      }
      runningRef.current[agentId] = false;
    },
    [setCursorPosition, updateAgentState]
  );

  // Subtle idle patrol drift when enabled and no tasks are queued
  useEffect(() => {
    if (!enabled) return;
    let rafId = 0;
    const t0 = performance.now();
    const patrol = (now: number) => {
      const elapsed = (now - t0) / 1000;
      AGENTS.forEach((agent, idx) => {
        if (runningRef.current[agent.id]) return;
        const pos = cursorPosRef.current[agent.id];
        // Only gently breathe if cursor is already inside viewport
        if (pos.x > -40 && pos.x < window.innerWidth + 40 && pos.y > -40 && pos.y < window.innerHeight + 40) {
          const dx = Math.sin(elapsed * 0.9 + idx * 1.3) * 0.25;
          const dy = Math.cos(elapsed * 0.75 + idx * 1.7) * 0.22;
          const nx = Math.max(24, Math.min(window.innerWidth - 110, pos.x + dx));
          const ny = Math.max(70, Math.min(window.innerHeight - 90, pos.y + dy));
          setCursorPosition(agent.id, nx, ny);
        }
      });
      rafId = requestAnimationFrame(patrol);
    };
    rafId = requestAnimationFrame(patrol);
    return () => cancelAnimationFrame(rafId);
  }, [enabled, setCursorPosition]);

  const registerBuild = useCallback(
    (task: BuildTask) => {
      const sessionId = sessionRef.current;
      queuesRef.current[task.agentId].push(task);
      runLoopForAgent(task.agentId, sessionId);
      return () => {
        cancelledSetRef.current.add(task.id);
      };
    },
    [runLoopForAgent]
  );

  const triggerReplay = useCallback(() => {
    sessionRef.current += 1;
    cancelledSetRef.current.clear();
    AGENTS.forEach((a) => {
      queuesRef.current[a.id] = [];
      runningRef.current[a.id] = false;
    });
    const init = initialAgentStates();
    AGENTS.forEach((a) => {
      setCursorPosition(a.id, init[a.id].x, init[a.id].y);
    });
    setAgentStates(init);
    setCompletedCount(0);
    setEnabled(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setTimeout(() => {
      setReplayKey((k) => k + 1);
    }, 120);
  }, [setCursorPosition]);

  // Cancel active runs when user toggles agents off
  useEffect(() => {
    if (!enabled) {
      sessionRef.current += 1;
      AGENTS.forEach((a) => {
        queuesRef.current[a.id] = [];
        runningRef.current[a.id] = false;
      });
      setAgentStates((prev) => {
        const next = { ...prev };
        AGENTS.forEach((a) => {
          next[a.id] = { ...next[a.id], phase: 'idle', active: false, taskLabel: 'PAUSED' };
        });
        return next;
      });
    }
  }, [enabled]);

  const activeCount = useMemo(
    () => Object.values(agentStates).filter((s) => s.active).length,
    [agentStates]
  );

  const value = useMemo(
    () => ({
      enabled,
      setEnabled,
      replayKey,
      triggerReplay,
      registerBuild,
      agentStates,
      activeCount,
      completedCount,
    }),
    [enabled, replayKey, triggerReplay, registerBuild, agentStates, activeCount, completedCount]
  );

  return (
    <AgentContext.Provider value={value}>
      {children}

      {/* Global Fixed Live Multiplayer Cursor Layer */}
      <div
        aria-hidden="true"
        className={`pointer-events-none fixed inset-0 z-[70] overflow-hidden transition-opacity duration-300 ${
          enabled ? 'opacity-100' : 'opacity-0'
        }`}
      >
        {AGENTS.map((agent) => {
          const state = agentStates[agent.id];
          const isWorking = state.phase === 'flying' || state.phase === 'drawing';
          return (
            <div
              key={agent.id}
              ref={(el) => {
                cursorElRefs.current[agent.id] = el;
              }}
              style={{
                transform: `translate3d(${state.x}px, ${state.y}px, 0)`,
              }}
              className="fixed top-0 left-0 will-change-transform"
            >
              {/* Crisp Figma-style vector arrow cursor */}
              <svg
                width="20"
                height="20"
                viewBox="0 0 20 20"
                fill="none"
                className="drop-shadow-[0_2px_8px_rgba(0,0,0,0.85)]"
                style={{
                  transform: isWorking ? 'scale(1.08)' : 'scale(0.95)',
                  transition: 'transform 160ms ease',
                }}
              >
                <path
                  d="M2.5 2L17 9.2L10.3 11.2L8.2 17.8L2.5 2Z"
                  fill={agent.color}
                  stroke="#0A0A0A"
                  strokeWidth="1.4"
                  strokeLinejoin="round"
                />
              </svg>

              {/* Floating Multiplayer Name Pill */}
              <div
                className="ml-3.5 -mt-1 inline-flex items-center gap-1.5 rounded-[2px] px-2 py-[3px] font-mono text-[10px] font-semibold uppercase tracking-wider text-[#0A0A0A] shadow-[0_6px_20px_rgba(0,0,0,0.65)] whitespace-nowrap"
                style={{ backgroundColor: agent.color }}
              >
                <span
                  className={`h-1.5 w-1.5 rounded-full bg-[#0A0A0A] ${
                    isWorking ? 'animate-ping' : 'opacity-60'
                  }`}
                />
                <span>{agent.name}</span>
                <span className="opacity-70 font-medium">
                  {state.phase === 'drawing'
                    ? 'DRAW'
                    : state.phase === 'flying'
                    ? 'MOVE'
                    : agent.role}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </AgentContext.Provider>
  );
};

interface AgentFrameProps {
  agent: AgentId;
  label: string;
  delay?: number;
  immediate?: boolean;
  className?: string;
  showDimensions?: boolean;
  children: React.ReactNode;
}

export const AgentFrame: React.FC<AgentFrameProps> = ({
  agent,
  label,
  delay = 0,
  immediate = false,
  className = '',
  showDimensions = true,
  children,
}) => {
  const { enabled, replayKey, registerBuild } = useAgentSystem();
  const wrapperRef = useRef<HTMLDivElement>(null);
  const inView = useInView(wrapperRef, { once: true, amount: 0.12 });
  const agentDef = AGENT_MAP[agent];

  const [phase, setPhase] = useState<'waiting' | 'flying' | 'drawing' | 'done'>(
    enabled ? 'waiting' : 'done'
  );
  const [drawProgress, setDrawProgress] = useState(enabled ? 0 : 1);
  const [dims, setDims] = useState({ w: 0, h: 0 });
  const [hovered, setHovered] = useState(false);

  // Measure element size for authentic Figma dimension badge
  useEffect(() => {
    const el = wrapperRef.current;
    if (!el) return;
    const update = () => {
      const r = el.getBoundingClientRect();
      setDims({ w: Math.round(r.width), h: Math.round(r.height) });
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Reset on replayKey change
  useEffect(() => {
    if (!enabled) {
      setPhase('done');
      setDrawProgress(1);
      return;
    }
    setPhase('waiting');
    setDrawProgress(0);
  }, [replayKey, enabled]);

  // Trigger agent assembly when visible (or immediately for hero elements)
  useEffect(() => {
    if (!enabled) {
      setPhase('done');
      setDrawProgress(1);
      return;
    }
    const shouldStart = immediate || inView;
    if (!shouldStart || phase !== 'waiting') return;
    const el = wrapperRef.current;
    if (!el) return;

    const taskId = `${label}-${replayKey}-${Math.random().toString(36).slice(2, 7)}`;
    const cleanup = registerBuild({
      id: taskId,
      agentId: agent,
      label,
      element: el,
      delayMs: delay,
      onPhaseChange: (p) => setPhase(p),
      onProgress: (p) => setDrawProgress(p),
    });

    // Safety fallback so content is never stuck hidden even if tab is backgrounded
    const fallbackTimer = window.setTimeout(() => {
      setDrawProgress((prev) => (prev < 1 ? 1 : prev));
      setPhase((prev) => (prev === 'waiting' || prev === 'flying' ? 'done' : prev));
    }, 3200 + delay);

    return () => {
      cleanup();
      window.clearTimeout(fallbackTimer);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView, immediate, enabled, replayKey]);

  const isRevealed = !enabled || phase === 'done' || drawProgress > 0.45;
  const showBox = enabled && (phase === 'flying' || phase === 'drawing');
  const showInspect = enabled && phase === 'done' && hovered;

  const boxWidthPct = phase === 'drawing' ? Math.max(8, drawProgress * 100) : 100;
  const boxHeightPct = phase === 'drawing' ? Math.max(8, drawProgress * 100) : 100;

  return (
    <div
      ref={wrapperRef}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={`relative ${className}`}
    >
      {/* Actual content assembled inside */}
      <motion.div
        initial={false}
        animate={
          !enabled
            ? { opacity: 1, y: 0, clipPath: 'none' }
            : phase === 'done'
            ? { opacity: 1, y: 0, clipPath: 'none' }
            : phase === 'drawing'
            ? {
                opacity: Math.min(1, drawProgress * 1.45),
                y: (1 - drawProgress) * 14,
                clipPath: `inset(0% ${(1 - drawProgress) * 100}% ${(1 - drawProgress) * 60}% 0%)`,
              }
            : { opacity: 0.08, y: 12, clipPath: 'inset(0% 100% 100% 0%)' }
        }
        transition={
          phase === 'drawing'
            ? { duration: 0.05, ease: 'linear' }
            : { duration: 0.4, ease: [0.22, 1, 0.36, 1] }
        }
        className={isRevealed ? 'h-full w-full' : 'h-full w-full'}
      >
        {children}
      </motion.div>

      {/* Active wireframe selection box drawn by the AI agent */}
      <AnimatePresence>
        {(showBox || showInspect) && (
          <motion.div
            key="wireframe"
            initial={{ opacity: 0 }}
            animate={{ opacity: showInspect ? 0.85 : 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: showInspect ? 0.14 : 0.28 }}
            aria-hidden="true"
            className="pointer-events-none absolute -inset-px z-30"
          >
            {/* Dynamic drawing bounding rectangle */}
            <div
              className="absolute top-0 left-0"
              style={{
                width: showBox ? `${boxWidthPct}%` : '100%',
                height: showBox ? `${boxHeightPct}%` : '100%',
                border: `1.5px ${phase === 'flying' ? 'dashed' : 'solid'} ${agentDef.color}`,
                backgroundColor: showBox ? agentDef.bgTint : 'transparent',
                boxShadow: showBox ? `0 0 0 1px rgba(0,0,0,0.6), inset 0 0 24px ${agentDef.bgTint}` : 'none',
              }}
            >
              {/* 4 corner resize handles */}
              <span
                className="absolute -top-[4px] -left-[4px] h-[7px] w-[7px] bg-[#0A0A0A]"
                style={{ border: `1.5px solid ${agentDef.color}` }}
              />
              <span
                className="absolute -top-[4px] -right-[4px] h-[7px] w-[7px] bg-[#0A0A0A]"
                style={{ border: `1.5px solid ${agentDef.color}` }}
              />
              <span
                className="absolute -bottom-[4px] -left-[4px] h-[7px] w-[7px] bg-[#0A0A0A]"
                style={{ border: `1.5px solid ${agentDef.color}` }}
              />
              <span
                className="absolute -bottom-[4px] -right-[4px] h-[7px] w-[7px] bg-[#0A0A0A]"
                style={{ border: `1.5px solid ${agentDef.color}` }}
              />

              {/* Top-left frame label */}
              <div
                className="absolute -top-5 left-0 inline-flex items-center gap-1.5 rounded-[2px] px-1.5 py-[1px] font-mono text-[9px] font-semibold uppercase tracking-wider text-[#0A0A0A] whitespace-nowrap"
                style={{ backgroundColor: agentDef.color }}
              >
                <span>{label}</span>
                <span className="opacity-70">· {agentDef.name}</span>
              </div>

              {/* Bottom-right live dimensions readout */}
              {showDimensions && dims.w > 40 && (
                <div
                  className="absolute -bottom-5 right-0 rounded-[2px] px-1.5 py-[1px] font-mono text-[9px] font-semibold tracking-wider text-[#0A0A0A] whitespace-nowrap"
                  style={{ backgroundColor: agentDef.color }}
                >
                  {showBox
                    ? `${Math.round((dims.w * boxWidthPct) / 100)} × ${Math.round(
                        (dims.h * boxHeightPct) / 100
                      )}`
                    : `${dims.w} × ${dims.h}`}
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

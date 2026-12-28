import { memo, useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Activity,
  Dumbbell,
  Flower2,
  HelpCircle,
  Pause,
  Play,
  RefreshCw,
  RotateCcw,
  Send,
  ShieldAlert,
  Terminal as TerminalIcon,
  Timer,
  Zap,
} from 'lucide-react';
import { CREATOR_VENTURES, CURIOSITY_WHYS, FITNESS_HABIT, PODCASTS, PROFILE } from '../data/profile';
import { fireConfetti } from '../utils/confetti';
import { playBubblePop, playPacketTick, playSparkChime, playTone } from '../utils/sound';
import { BentoCard } from './BentoCard';

interface ToyboxSectionProps {
  soundEnabled: boolean;
  onNotify: (message: string) => void;
}

interface EventPacket {
  id: number;
  amount: number;
  flagged: boolean;
  row: number;
}

interface TerminalLine {
  id: number;
  kind: 'input' | 'output';
  text: string;
}

type ActiveToy = 'kafka' | 'terminal' | 'bubbles' | 'focus';

const TOY_TABS: { id: ActiveToy; label: string }[] = [
  { id: 'kafka', label: '⚡ Kafka Sim' },
  { id: 'terminal', label: '💻 Terminal' },
  { id: 'bubbles', label: '🫧 Bubble Wrap' },
  { id: 'focus', label: '⏱️ Focus Pod' },
];

const QUICK_COMMANDS = ['whoami', 'gear', 'hobbies', 'podcasts', 'creator', 'confetti'] as const;

const FOCUS_PRESETS = [
  { label: '1m Reset', seconds: 60 },
  { label: '5m Inertia', seconds: 300 },
  { label: '25m Flow', seconds: 1500 },
] as const;

const BREATHE_PHASES = ['Inhale', 'Hold', 'Exhale', 'Rest'] as const;
const SNAPPY_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
const PILL_SPRING = { type: 'spring' as const, stiffness: 580, damping: 38, mass: 0.65 };

const RING_RADIUS = 52;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

const FocusPod = memo(function FocusPod({
  soundEnabled,
  onNotify,
}: {
  soundEnabled: boolean;
  onNotify: (message: string) => void;
}) {
  const [timerMode, setTimerMode] = useState<'sprint' | 'breathe'>('sprint');
  const [presetIdx, setPresetIdx] = useState(1);
  const [secondsLeft, setSecondsLeft] = useState<number>(FOCUS_PRESETS[1].seconds);
  const [timerRunning, setTimerRunning] = useState(false);
  const [breatheTick, setBreatheTick] = useState(0);
  const endAtRef = useRef<number | null>(null);

  useEffect(() => {
    if (!timerRunning || endAtRef.current === null) return;
    const target = endAtRef.current;
    const id = window.setInterval(() => {
      const remaining = Math.max(0, Math.ceil((target - Date.now()) / 1000));
      setSecondsLeft(remaining);
      if (remaining === 0) {
        window.clearInterval(id);
        endAtRef.current = null;
        setTimerRunning(false);
        playSparkChime(soundEnabled);
        onNotify('Focus sprint complete!');
      }
    }, 250);
    return () => window.clearInterval(id);
  }, [timerRunning, soundEnabled, onNotify]);

  useEffect(() => {
    if (timerMode !== 'breathe') return;
    const id = window.setInterval(() => {
      setBreatheTick((t) => (t + 1) % 16);
    }, 1000);
    return () => window.clearInterval(id);
  }, [timerMode]);

  const totalSeconds = FOCUS_PRESETS[presetIdx].seconds;
  const progress = totalSeconds > 0 ? (totalSeconds - secondsLeft) / totalSeconds : 0;
  const dashOffset = RING_CIRCUMFERENCE * (1 - progress);
  const mins = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const secs = String(secondsLeft % 60).padStart(2, '0');
  const breathePhase = BREATHE_PHASES[Math.floor(breatheTick / 4)];
  const breatheCount = (breatheTick % 4) + 1;

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5">
          <Timer className="h-4 w-4 text-[#0071e3] dark:text-[#2997ff]" />
          <h3 className="font-display text-lg font-semibold">Productivity Pod</h3>
        </div>
        <div className="flex rounded-full bg-muted-theme p-1 font-mono text-[11px]">
          {(['sprint', 'breathe'] as const).map((mode) => (
            <button
              key={mode}
              type="button"
              onClick={() => {
                playTone(soundEnabled, 520, 0.04);
                setTimerMode(mode);
                if (mode === 'breathe') setBreatheTick(0);
              }}
              className={`relative rounded-full px-3 py-1 transition-colors duration-150 ${
                timerMode === mode ? 'font-semibold text-[var(--text-primary)]' : 'text-muted-theme'
              }`}
            >
              {timerMode === mode && (
                <motion.span
                  layoutId="focus-mode-pill"
                  transition={PILL_SPRING}
                  className="bento-elevated absolute inset-0 rounded-full shadow-xs"
                />
              )}
              <span className="relative z-10 capitalize">{mode}</span>
            </button>
          ))}
        </div>
      </div>

      <motion.div
        key={timerMode}
        initial={{ opacity: 0, y: 4 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.16, ease: SNAPPY_EASE }}
      >
        {timerMode === 'sprint' ? (
          <div className="bento-elevated flex flex-col items-center gap-3.5 rounded-2xl p-5">
            {/* Apple Watch–inspired radial SVG progress ring */}
            <div className="relative flex h-32 w-32 items-center justify-center">
              <svg viewBox="0 0 120 120" className="h-32 w-32 -rotate-90" aria-hidden="true">
                <circle
                  cx="60"
                  cy="60"
                  r={RING_RADIUS}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="6"
                  className="text-black/8 dark:text-white/10"
                />
                <circle
                  cx="60"
                  cy="60"
                  r={RING_RADIUS}
                  fill="none"
                  stroke="url(#focus-ring-grad)"
                  strokeWidth="6"
                  strokeLinecap="round"
                  strokeDasharray={RING_CIRCUMFERENCE}
                  strokeDashoffset={dashOffset}
                  style={{ transition: 'stroke-dashoffset 0.25s linear' }}
                />
                <defs>
                  <linearGradient id="focus-ring-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#0071e3" />
                    <stop offset="100%" stopColor="#34c759" />
                  </linearGradient>
                </defs>
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="font-mono text-2xl font-semibold tabular-nums tracking-tight">
                  {mins}:{secs}
                </span>
                <span className="font-mono text-[9px] uppercase tracking-wider text-muted-theme">
                  {timerRunning ? 'Focusing' : secondsLeft === 0 ? 'Done' : 'Ready'}
                </span>
              </div>
            </div>

            <div className="flex flex-wrap justify-center gap-1.5">
              {FOCUS_PRESETS.map((preset, idx) => (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() => {
                    playTone(soundEnabled, 500 + idx * 30, 0.04);
                    endAtRef.current = null;
                    setTimerRunning(false);
                    setPresetIdx(idx);
                    setSecondsLeft(preset.seconds);
                  }}
                  className={`tactile-press min-h-[32px] rounded-full px-3 py-1 font-mono text-xs ${
                    presetIdx === idx
                      ? 'bg-[#0071e3] font-medium text-white'
                      : 'bg-muted-theme text-muted-theme hover:text-[var(--text-primary)]'
                  }`}
                >
                  {preset.label}
                </button>
              ))}
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  playTone(soundEnabled, 560, 0.06);
                  if (timerRunning) {
                    endAtRef.current = null;
                    setTimerRunning(false);
                    return;
                  }
                  const nextSeconds = secondsLeft === 0 ? FOCUS_PRESETS[presetIdx].seconds : secondsLeft;
                  if (secondsLeft === 0) setSecondsLeft(nextSeconds);
                  endAtRef.current = Date.now() + nextSeconds * 1000;
                  setTimerRunning(true);
                }}
                className="tactile-press inline-flex min-h-[38px] items-center gap-1.5 rounded-full bg-zinc-900 px-5 py-1.5 text-xs font-medium text-white dark:bg-white dark:text-zinc-950"
              >
                {timerRunning ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                {timerRunning ? 'Pause' : 'Start Flow'}
              </button>
              <button
                type="button"
                onClick={() => {
                  endAtRef.current = null;
                  setTimerRunning(false);
                  setSecondsLeft(FOCUS_PRESETS[presetIdx].seconds);
                }}
                className="tactile-press min-h-[38px] rounded-full border border-theme px-4 py-1.5 text-xs font-medium text-muted-theme hover:text-[var(--text-primary)]"
              >
                Reset
              </button>
            </div>
          </div>
        ) : (
          <div className="bento-elevated flex flex-col items-center justify-center gap-3 rounded-2xl p-6">
            <motion.div
              animate={{ scale: [0.82, 1.15, 1.15, 0.82, 0.82] }}
              transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
              className="flex h-24 w-24 flex-col items-center justify-center rounded-full bg-gradient-to-br from-sky-400/85 to-emerald-400/85 text-zinc-950 shadow-sm will-change-transform"
            >
              <span className="text-xs font-semibold">{breathePhase}</span>
              <span className="font-mono text-[11px] tabular-nums opacity-80">{breatheCount}/4</span>
            </motion.div>
            <p className="font-mono text-xs text-muted-theme">
              Inhale 4s · Hold 4s · Exhale 4s · Rest 4s
            </p>
          </div>
        )}
      </motion.div>
    </div>
  );
});

export const ToyboxSection = memo(function ToyboxSection({ soundEnabled, onNotify }: ToyboxSectionProps) {
  const [activeToy, setActiveToy] = useState<ActiveToy>('kafka');

  // 1. Kafka Event Simulator (continuous GPU glide across conduit track, zero layout measurement)
  const [packets, setPackets] = useState<EventPacket[]>([]);
  const [processedCount, setProcessedCount] = useState(1284);
  const [fraudBlocked, setFraudBlocked] = useState(19);
  const packetSeq = useRef(1);
  const packetTimersRef = useRef<Set<number>>(new Set());

  const scheduleTimer = useCallback((fn: () => void, ms: number) => {
    const id = window.setTimeout(() => {
      packetTimersRef.current.delete(id);
      fn();
    }, ms);
    packetTimersRef.current.add(id);
  }, []);

  useEffect(() => {
    const timers = packetTimersRef.current;
    return () => {
      for (const id of timers) {
        window.clearTimeout(id);
      }
      timers.clear();
    };
  }, []);

  const dispatchPayment = (amount: number, count = 1, forceFlag = false) => {
    for (let i = 0; i < count; i += 1) {
      scheduleTimer(() => {
        const id = packetSeq.current++;
        const flagged = forceFlag || amount >= 5000 || (count >= 4 && i >= 3);
        const row = (id - 1) % 2;
        playPacketTick(soundEnabled, flagged);
        setPackets((prev) => [...prev.slice(-6), { id, amount, flagged, row }]);

        scheduleTimer(() => {
          setProcessedCount((n) => n + 1);
          if (flagged) setFraudBlocked((n) => n + 1);
          setPackets((prev) => prev.filter((p) => p.id !== id));
        }, 1250);
      }, i * 140);
    }
  };

  // 2. Interactive Terminal (auto-scroll & command history)
  const [termInput, setTermInput] = useState('');
  const [termLines, setTermLines] = useState<TerminalLine[]>([
    {
      id: 1,
      kind: 'output',
      text: 'Welcome to shubham-os. Type `help` or tap any command chip below.',
    },
  ]);
  const [cmdHistory, setCmdHistory] = useState<string[]>([]);
  const [historyIdx, setHistoryIdx] = useState(-1);
  const termSeq = useRef(2);
  const termScrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (activeToy !== 'terminal' || !termScrollRef.current) return;
    termScrollRef.current.scrollTop = termScrollRef.current.scrollHeight;
  }, [termLines, activeToy]);

  const runTerminalCommand = (rawCmd: string) => {
    const cmd = rawCmd.trim().toLowerCase();
    if (!cmd) return;
    setCmdHistory((prev) => (prev[0] === cmd ? prev : [cmd, ...prev.slice(0, 19)]));
    setHistoryIdx(-1);

    if (cmd === 'clear') {
      setTermLines([]);
      setTermInput('');
      return;
    }

    let response = `Unknown command "${cmd}". Try: help, whoami, gear, hobbies, podcasts, creator, motto, confetti`;
    if (cmd === 'help') {
      response = 'Commands: whoami | gear | hobbies | podcasts | creator | fitness | motto | contact | confetti | clear';
    } else if (cmd === 'whoami') {
      response = `${PROFILE.greetingMarathi} ${PROFILE.name} — ${PROFILE.title} (${PROFILE.location}).`;
    } else if (cmd === 'gear') {
      response = 'Desk: MacBook Air M5 + Dual Monitors + Logitech MX Master 4 + Tactile Board • Phone: iPhone 16 Pro Max • Cursor AI';
    } else if (cmd === 'hobbies') {
      response = 'Tech gadgets & AI models • Books & 1000+ Why • 6-day gym • Astronomy & aviation • Podcasts';
    } else if (cmd === 'podcasts') {
      response = PODCASTS.map((p) => `• ${p.name}`).join('  ');
    } else if (cmd === 'creator') {
      response = CREATOR_VENTURES.map((v) => `${v.name} (${v.badge})`).join(' | ');
    } else if (cmd === 'fitness') {
      response = `${FITNESS_HABIT.streakLabel} — ${FITNESS_HABIT.summary}`;
    } else if (cmd === 'motto') {
      response = `"${PROFILE.motto}" — ${PROFILE.mottoAuthor}`;
    } else if (cmd === 'contact') {
      response = `${PROFILE.email} | ${PROFILE.phoneDisplay} | X: @SRaghawant`;
    } else if (cmd === 'confetti') {
      response = 'Launching celebratory particles!';
      playSparkChime(soundEnabled);
      void fireConfetti({ particleCount: 55, spread: 70 });
    }

    playTone(soundEnabled, 520, 0.04, 'square', 0.03);
    setTermLines((prev) => [
      ...prev.slice(-10),
      { id: termSeq.current++, kind: 'input', text: cmd },
      { id: termSeq.current++, kind: 'output', text: response },
    ]);
    setTermInput('');
  };

  // 3. Bubble Wrap + Bloom Garden (pure state update — StrictMode safe)
  const [popped, setPopped] = useState<boolean[]>(() => Array(16).fill(false));
  const [popXp, setPopXp] = useState(0);
  const poppedCount = popped.filter(Boolean).length;
  const bloomStage = poppedCount >= 14 ? 3 : poppedCount >= 8 ? 2 : poppedCount >= 3 ? 1 : 0;

  const toggleBubble = (idx: number) => {
    if (popped[idx]) return;
    const next = popped.map((val, i) => (i === idx ? true : val));
    setPopped(next);
    setPopXp((xp) => xp + 10);
    playBubblePop(soundEnabled, idx);
    if (next.every(Boolean)) {
      playSparkChime(soundEnabled);
      onNotify('Full lotus bloom unlocked!');
    }
  };

  // 5. 1000+ Why Flipper
  const [whyIdx, setWhyIdx] = useState(0);
  const currentWhy = CURIOSITY_WHYS[whyIdx];

  return (
    <section id="toybox" className="scroll-mt-20 space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-2">
        <div>
          <span className="font-mono text-[11px] font-medium uppercase tracking-widest text-[#0071e3] dark:text-[#2997ff]">
            Interactive Playground
          </span>
          <h2 className="mt-1 font-display text-2xl font-semibold tracking-tight sm:text-3xl">
            The Playful Toybox.
          </h2>
        </div>
        <p className="text-xs text-muted-theme sm:text-sm">
          Tap a mode to play with microservices, terminal, calm bubbles, or focus sprints.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Single Interactive Toy Stage */}
        <BentoCard className="flex flex-col justify-between gap-5 lg:col-span-8" tactile={false}>
          <div
            className="inline-flex flex-wrap gap-1 self-start rounded-full bg-muted-theme p-1"
            role="tablist"
            aria-label="Select interactive toy"
          >
            {TOY_TABS.map((tab) => {
              const active = activeToy === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    playTone(soundEnabled, 520, 0.045);
                    setActiveToy(tab.id);
                  }}
                  className={`tactile-press relative min-h-[34px] rounded-full px-3.5 py-1 text-xs font-medium transition-colors duration-150 ${
                    active ? 'text-[var(--text-primary)]' : 'text-muted-theme hover:text-[var(--text-primary)]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="toy-pill"
                      transition={PILL_SPRING}
                      className="bento-elevated absolute inset-0 rounded-full shadow-xs"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>

          <motion.div
            key={activeToy}
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.16, ease: SNAPPY_EASE }}
          >
            {activeToy === 'kafka' && (
              <div className="space-y-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span className="inline-flex items-center gap-1 font-mono text-[11px] text-muted-theme">
                      <Activity className="h-3.5 w-3.5 text-[#0071e3] dark:text-[#2997ff]" />
                      PayFlow Event Pipeline
                    </span>
                    <h3 className="mt-0.5 font-display text-lg font-semibold">Kafka Sliding-Window Simulator</h3>
                  </div>
                  <div className="text-right font-mono text-xs tabular-nums">
                    <div className="font-semibold text-emerald-600 dark:text-emerald-400">
                      {processedCount.toLocaleString()} OK
                    </div>
                    <div className="text-rose-500">{fraudBlocked} Blocked</div>
                  </div>
                </div>

                <div className="bento-elevated rounded-2xl p-4">
                  {/* Conduit headers with subtle connecting line */}
                  <div className="relative grid grid-cols-3 gap-2 text-center font-mono text-[11px] font-medium text-muted-theme">
                    <div aria-hidden="true" className="pointer-events-none absolute inset-x-[16%] top-1/2 h-px -translate-y-1/2 bg-gradient-to-r from-[#0071e3]/40 via-sky-400/50 to-emerald-500/40" />
                    <div className="relative z-10 rounded-xl border border-theme bg-[var(--bg-card)] px-2 py-2">
                      1. API
                    </div>
                    <div className="relative z-10 rounded-xl border border-theme bg-[var(--bg-card)] px-2 py-2">
                      2. Kafka mTLS
                    </div>
                    <div className="relative z-10 rounded-xl border border-theme bg-[var(--bg-card)] px-2 py-2">
                      3. Fraud Check
                    </div>
                  </div>

                  {/* Continuous GPU-gliding packet conduit */}
                  <div className="relative mt-3.5 h-16 overflow-hidden rounded-xl border border-dashed border-theme bg-[var(--bg-card)]/65">
                    <div aria-hidden="true" className="pointer-events-none absolute inset-x-4 top-1/2 h-px -translate-y-1/2 bg-black/8 dark:bg-white/10" />

                    <AnimatePresence initial={false}>
                      {packets.length === 0 ? (
                        <motion.div
                          key="kafka-empty"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.15 }}
                          className="absolute inset-0 flex items-center justify-center px-3 text-center font-mono text-xs text-muted-theme"
                        >
                          Trigger an event below to glide packets across Kafka…
                        </motion.div>
                      ) : (
                        packets.map((packet) => (
                          <motion.div
                            key={packet.id}
                            initial={{ x: '-14%', opacity: 0 }}
                            animate={{ x: '98%', opacity: [0, 1, 1, 1, 0] }}
                            transition={{ duration: 1.25, ease: [0.25, 0.1, 0.25, 1] }}
                            style={{ top: packet.row === 0 ? '14%' : '54%' }}
                            className="pointer-events-none absolute inset-x-0 flex items-center will-change-transform"
                          >
                            <span
                              className={`inline-flex items-center gap-1 whitespace-nowrap rounded-full px-2.5 py-0.5 font-mono text-[10px] font-medium text-white shadow-sm ${
                                packet.flagged ? 'bg-rose-500' : 'bg-emerald-600'
                              }`}
                            >
                              {packet.flagged ? (
                                <ShieldAlert className="h-3 w-3" />
                              ) : (
                                <Zap className="h-3 w-3" />
                              )}
                              ${packet.amount} {packet.flagged ? 'BLK' : 'OK'}
                            </span>
                          </motion.div>
                        ))
                      )}
                    </AnimatePresence>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => dispatchPayment(48, 1, false)}
                    className="tactile-press inline-flex min-h-[38px] items-center gap-1.5 rounded-full bg-[#0071e3] px-4 py-2 text-xs font-medium text-white shadow-sm hover:bg-[#0077ed]"
                  >
                    <Send className="h-3.5 w-3.5" />
                    Send Payment ($48)
                  </button>
                  <button
                    type="button"
                    onClick={() => dispatchPayment(120, 5, false)}
                    className="tactile-press inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-theme bg-[var(--bg-elevated)] px-4 py-2 text-xs font-medium hover:border-[var(--border-card-hover)]"
                  >
                    <Zap className="h-3.5 w-3.5 text-amber-500" />
                    Velocity Burst (5x)
                  </button>
                  <button
                    type="button"
                    onClick={() => dispatchPayment(9950, 1, true)}
                    className="tactile-press inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-rose-500/30 bg-rose-500/10 px-4 py-2 text-xs font-medium text-rose-600 hover:bg-rose-500/20 dark:text-rose-400"
                  >
                    <ShieldAlert className="h-3.5 w-3.5" />
                    Anomaly ($9,950)
                  </button>
                </div>
              </div>
            )}

            {activeToy === 'terminal' && (
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <TerminalIcon className="h-4 w-4 text-muted-theme" />
                  <h3 className="font-display text-lg font-semibold">shubham@pune:~$ Shell</h3>
                </div>

                <div className="rounded-2xl border border-theme bg-[#111113] p-4 font-mono text-xs text-zinc-100">
                  <div
                    ref={termScrollRef}
                    className="scrollbar-subtle h-36 overscroll-contain overflow-y-auto space-y-1.5 pr-1"
                  >
                    {termLines.map((line) => (
                      <motion.div
                        key={line.id}
                        initial={{ opacity: 0, y: 3 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.14, ease: SNAPPY_EASE }}
                      >
                        {line.kind === 'input' ? (
                          <span className="text-sky-400">$ {line.text}</span>
                        ) : (
                          <span className="text-zinc-300">{line.text}</span>
                        )}
                      </motion.div>
                    ))}
                  </div>
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      runTerminalCommand(termInput);
                    }}
                    className="mt-2.5 flex items-center gap-2 border-t border-white/10 pt-2.5"
                  >
                    <span className="text-[#2997ff]">$</span>
                    <input
                      type="text"
                      value={termInput}
                      onChange={(e) => setTermInput(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'ArrowUp' && cmdHistory.length > 0) {
                          e.preventDefault();
                          const next = Math.min(historyIdx + 1, cmdHistory.length - 1);
                          setHistoryIdx(next);
                          setTermInput(cmdHistory[next]);
                        } else if (e.key === 'ArrowDown') {
                          e.preventDefault();
                          const next = historyIdx - 1;
                          setHistoryIdx(Math.max(next, -1));
                          setTermInput(next >= 0 ? cmdHistory[next] : '');
                        }
                      }}
                      placeholder="Type `help`, `gear`, `podcasts`…"
                      aria-label="Interactive terminal input"
                      className="w-full bg-transparent text-xs text-white placeholder:text-zinc-500 focus:outline-none"
                    />
                  </form>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {QUICK_COMMANDS.map((cmd) => (
                    <button
                      key={cmd}
                      type="button"
                      onClick={() => runTerminalCommand(cmd)}
                      className="tactile-press min-h-[32px] rounded-full border border-theme bg-[var(--bg-elevated)] px-3 py-1 font-mono text-[11px] font-medium text-muted-theme hover:border-[var(--border-card-hover)] hover:text-[var(--text-primary)]"
                    >
                      {cmd}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {activeToy === 'bubbles' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <span className="font-mono text-[11px] font-medium tabular-nums text-emerald-600 dark:text-emerald-400">
                      Pop & Bloom · {popXp} XP
                    </span>
                    <h3 className="font-display text-lg font-semibold">Calm Bubble Wrap</h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      playTone(soundEnabled, 420, 0.06);
                      setPopped(Array(16).fill(false));
                    }}
                    className="tactile-press inline-flex min-h-[34px] items-center gap-1 rounded-full border border-theme bg-[var(--bg-elevated)] px-3 py-1 font-mono text-xs text-muted-theme hover:text-[var(--text-primary)]"
                  >
                    <RotateCcw className="h-3 w-3" />
                    Refill
                  </button>
                </div>

                <div className="flex flex-col items-center justify-between gap-5 sm:flex-row">
                  <div className="grid grid-cols-4 gap-2.5">
                    {popped.map((isPopped, idx) => (
                      <motion.button
                        key={idx}
                        type="button"
                        whileHover={isPopped ? undefined : { scale: 1.07 }}
                        whileTap={{ scale: 0.8 }}
                        transition={{ type: 'spring', stiffness: 560, damping: 28 }}
                        onClick={() => toggleBubble(idx)}
                        aria-label={`Bubble ${idx + 1} ${isPopped ? 'popped' : 'unpopped'}`}
                        className={`h-11 w-11 rounded-full border transition-opacity duration-150 ${
                          isPopped
                            ? 'scale-90 border-dashed border-theme bg-muted-theme opacity-40'
                            : 'border-theme bg-gradient-to-br from-sky-200 via-indigo-200 to-emerald-200 shadow-xs dark:from-sky-500/35 dark:via-indigo-500/35 dark:to-emerald-500/35'
                        }`}
                      />
                    ))}
                  </div>

                  <div className="bento-elevated flex min-w-[144px] flex-col items-center rounded-2xl px-6 py-5 text-center">
                    <motion.div
                      animate={{
                        scale: bloomStage === 3 ? 1.25 : bloomStage === 2 ? 1.12 : bloomStage === 1 ? 1.02 : 0.9,
                        rotate: bloomStage === 3 ? [0, -6, 6, 0] : 0,
                      }}
                      transition={{ type: 'spring', stiffness: 360, damping: 24 }}
                    >
                      <Flower2
                        className={`h-11 w-11 transition-colors duration-200 ${
                          bloomStage === 3
                            ? 'text-rose-500'
                            : bloomStage === 2
                              ? 'text-emerald-500'
                              : bloomStage === 1
                                ? 'text-teal-500'
                                : 'text-muted-theme'
                        }`}
                      />
                    </motion.div>
                    <span className="mt-2 font-mono text-xs font-medium">
                      {bloomStage === 3
                        ? 'Full Lotus'
                        : bloomStage === 2
                          ? 'Budding'
                          : bloomStage === 1
                            ? 'Sprouting'
                            : 'Seed'}
                    </span>
                    <span className="mt-0.5 font-mono text-[10px] tabular-nums text-muted-theme">
                      {poppedCount}/16 popped
                    </span>
                  </div>
                </div>
              </div>
            )}

            {activeToy === 'focus' && (
              <FocusPod soundEnabled={soundEnabled} onNotify={onNotify} />
            )}
          </motion.div>
        </BentoCard>

        {/* Compact Side Bento Stack */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-4 lg:grid-cols-1">
          <BentoCard className="flex flex-col justify-between gap-3" delay={0.03}>
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-medium text-muted-theme">
                <Dumbbell className="h-3.5 w-3.5 text-emerald-500" />
                STAMINA STREAK
              </span>
              <span className="rounded-full bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[10px] font-medium text-emerald-600 dark:text-emerald-300">
                {FITNESS_HABIT.streakLabel}
              </span>
            </div>
            <p className="text-xs leading-relaxed text-muted-theme">{FITNESS_HABIT.summary}</p>
            <div className="grid grid-cols-7 gap-1.5">
              {FITNESS_HABIT.days.map((item, idx) => (
                <div
                  key={`${item.day}-${idx}`}
                  className={`flex flex-col items-center rounded-xl border py-1.5 font-mono text-[10px] font-medium ${
                    item.active
                      ? 'border-emerald-500/25 bg-emerald-500/12 text-emerald-700 dark:text-emerald-300'
                      : 'border-theme bg-muted-theme text-muted-theme'
                  }`}
                >
                  <span>{item.day}</span>
                  <span>{item.active ? '●' : '–'}</span>
                </div>
              ))}
            </div>
          </BentoCard>

          <BentoCard className="flex flex-col justify-between gap-2.5" delay={0.05}>
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1 font-mono text-[11px] font-medium text-[#0071e3] dark:text-[#2997ff]">
                <HelpCircle className="h-3.5 w-3.5" />
                1000+ WHY · {currentWhy.topic.toUpperCase()}
              </span>
              <button
                type="button"
                onClick={() => {
                  playTone(soundEnabled, 610, 0.05, 'triangle');
                  setWhyIdx((i) => (i + 1) % CURIOSITY_WHYS.length);
                }}
                className="tactile-press inline-flex items-center gap-1 rounded-full border border-theme bg-[var(--bg-elevated)] px-2.5 py-1 text-[11px] font-medium hover:border-[var(--border-card-hover)]"
              >
                <RefreshCw className="h-3 w-3" />
                Flip
              </button>
            </div>
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={whyIdx}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -3 }}
                transition={{ duration: 0.15, ease: SNAPPY_EASE }}
                className="space-y-1.5"
              >
                <div className="font-display text-sm font-semibold leading-snug">{currentWhy.question}</div>
                <p className="text-xs leading-relaxed text-muted-theme">{currentWhy.answer}</p>
              </motion.div>
            </AnimatePresence>
          </BentoCard>
        </div>
      </div>
    </section>
  );
});

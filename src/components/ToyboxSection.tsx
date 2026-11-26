import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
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
import confetti from 'canvas-confetti';
import { CREATOR_VENTURES, CURIOSITY_WHYS, FITNESS_HABIT, PODCASTS, PROFILE } from '../data/profile';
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
  stage: number;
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

export function ToyboxSection({ soundEnabled, onNotify }: ToyboxSectionProps) {
  const [activeToy, setActiveToy] = useState<ActiveToy>('kafka');

  // 1. Kafka Event Simulator
  const [packets, setPackets] = useState<EventPacket[]>([]);
  const [processedCount, setProcessedCount] = useState(1284);
  const [fraudBlocked, setFraudBlocked] = useState(19);
  const packetSeq = useRef(1);

  const dispatchPayment = (amount: number, count = 1, forceFlag = false) => {
    for (let i = 0; i < count; i += 1) {
      window.setTimeout(() => {
        const id = packetSeq.current++;
        const flagged = forceFlag || amount >= 5000 || (count >= 4 && i >= 3);
        playPacketTick(soundEnabled, flagged);
        setPackets((prev) => [...prev.slice(-4), { id, amount, flagged, stage: 0 }]);

        window.setTimeout(() => {
          setPackets((prev) => prev.map((p) => (p.id === id ? { ...p, stage: 1 } : p)));
        }, 280);
        window.setTimeout(() => {
          setPackets((prev) => prev.map((p) => (p.id === id ? { ...p, stage: 2 } : p)));
        }, 620);
        window.setTimeout(() => {
          setProcessedCount((n) => n + 1);
          if (flagged) setFraudBlocked((n) => n + 1);
          setPackets((prev) => prev.filter((p) => p.id !== id));
        }, 1050);
      }, i * 160);
    }
  };

  // 2. Interactive Terminal
  const [termInput, setTermInput] = useState('');
  const [termLines, setTermLines] = useState<TerminalLine[]>([
    {
      id: 1,
      kind: 'output',
      text: 'Welcome to shubham-os. Type `help` or tap any command chip below.',
    },
  ]);
  const termSeq = useRef(2);

  const runTerminalCommand = (rawCmd: string) => {
    const cmd = rawCmd.trim().toLowerCase();
    if (!cmd) return;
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
      response = 'Desk: MacBook Air M5 + Dual Monitors + Tactile Board • Phone: iPhone 16 Pro Max • Cursor AI';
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
      try {
        void confetti({ particleCount: 55, spread: 70 });
      } catch {
        // Ignore in JSDOM.
      }
    }

    playTone(soundEnabled, 520, 0.04, 'square', 0.03);
    setTermLines((prev) => [
      ...prev.slice(-6),
      { id: termSeq.current++, kind: 'input', text: cmd },
      { id: termSeq.current++, kind: 'output', text: response },
    ]);
    setTermInput('');
  };

  // 3. Bubble Wrap + Bloom Garden
  const [popped, setPopped] = useState<boolean[]>(() => Array(16).fill(false));
  const [popXp, setPopXp] = useState(0);
  const poppedCount = popped.filter(Boolean).length;
  const bloomStage = poppedCount >= 14 ? 3 : poppedCount >= 8 ? 2 : poppedCount >= 3 ? 1 : 0;

  const toggleBubble = (idx: number) => {
    setPopped((prev) => {
      if (prev[idx]) return prev;
      const next = [...prev];
      next[idx] = true;
      playBubblePop(soundEnabled, idx);
      setPopXp((xp) => xp + 10);
      if (next.every(Boolean)) {
        playSparkChime(soundEnabled);
        onNotify('Full lotus bloom unlocked!');
      }
      return next;
    });
  };

  // 4. Focus Sprint + Breathing
  const [timerMode, setTimerMode] = useState<'sprint' | 'breathe'>('sprint');
  const [presetIdx, setPresetIdx] = useState(1);
  const [secondsLeft, setSecondsLeft] = useState<number>(FOCUS_PRESETS[1].seconds);
  const [timerRunning, setTimerRunning] = useState(false);

  useEffect(() => {
    if (!timerRunning) return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setTimerRunning(false);
          playSparkChime(soundEnabled);
          onNotify('Focus sprint complete!');
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [timerRunning, soundEnabled, onNotify]);

  // 5. 1000+ Why Flipper
  const [whyIdx, setWhyIdx] = useState(0);
  const currentWhy = CURIOSITY_WHYS[whyIdx];

  const mins = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const secs = String(secondsLeft % 60).padStart(2, '0');

  return (
    <section id="toybox" className="space-y-4">
      <div className="flex flex-wrap items-end justify-between gap-2">
        <div>
          <span className="font-mono text-xs font-semibold uppercase tracking-widest text-orange-500">
            Interactive Playground
          </span>
          <h2 className="font-display text-2xl font-bold tracking-tight sm:text-3xl">
            The Playful Toybox
          </h2>
        </div>
        <p className="text-xs text-muted-theme sm:text-sm">
          Switch toys without clutter — thumb-friendly on phones & tablets.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        {/* Single Interactive Toy Stage */}
        <BentoCard className="flex flex-col justify-between gap-4 lg:col-span-8" tactile={false}>
          <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Select interactive toy">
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
                  className={`min-h-[38px] rounded-xl px-3 py-1.5 text-xs font-semibold transition ${
                    active
                      ? 'bg-zinc-900 text-white dark:bg-orange-500 dark:text-zinc-950'
                      : 'border border-theme bg-muted-theme text-muted-theme hover:text-[var(--text-primary)]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {activeToy === 'kafka' && (
            <div className="space-y-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-sky-600 dark:text-sky-300">
                    <Activity className="h-3.5 w-3.5" />
                    PayFlow Event Pipeline
                  </span>
                  <h3 className="font-display text-lg font-bold">Kafka Sliding-Window Simulator</h3>
                </div>
                <div className="text-right font-mono text-xs">
                  <div className="font-bold text-emerald-600 dark:text-emerald-400">
                    {processedCount.toLocaleString()} OK
                  </div>
                  <div className="text-rose-500">{fraudBlocked} Blocked</div>
                </div>
              </div>

              <div className="rounded-2xl border border-theme bg-muted-theme/70 p-3.5 sm:p-4">
                <div className="grid grid-cols-3 gap-2 text-center font-mono text-[11px] font-semibold">
                  <div className="rounded-xl border border-theme bg-[var(--bg-card)] px-2 py-2">1. API</div>
                  <div className="rounded-xl border border-theme bg-[var(--bg-card)] px-2 py-2">2. Kafka mTLS</div>
                  <div className="rounded-xl border border-theme bg-[var(--bg-card)] px-2 py-2">3. Fraud Check</div>
                </div>

                <div className="mt-3 flex min-h-10 flex-wrap items-center gap-2">
                  {packets.length === 0 ? (
                    <span className="font-mono text-xs text-muted-theme">
                      Trigger an event below to watch sliding-window checks…
                    </span>
                  ) : (
                    packets.map((packet) => (
                      <motion.span
                        key={packet.id}
                        initial={{ scale: 0.7, opacity: 0, x: -10 }}
                        animate={{ scale: 1, opacity: 1, x: packet.stage * 36 }}
                        className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 font-mono text-[11px] font-bold text-white ${
                          packet.flagged ? 'bg-rose-500' : 'bg-emerald-500'
                        }`}
                      >
                        {packet.flagged ? <ShieldAlert className="h-3 w-3" /> : <Zap className="h-3 w-3" />}
                        ${packet.amount} {packet.flagged ? 'BLOCKED' : 'PASS'}
                      </motion.span>
                    ))
                  )}
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => dispatchPayment(48, 1, false)}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-emerald-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-emerald-500"
                >
                  <Send className="h-3.5 w-3.5" />
                  Send Payment ($48)
                </button>
                <button
                  type="button"
                  onClick={() => dispatchPayment(120, 5, false)}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-amber-500 px-3.5 py-2 text-xs font-semibold text-zinc-950 hover:bg-amber-400"
                >
                  <Zap className="h-3.5 w-3.5" />
                  Velocity Burst (5x)
                </button>
                <button
                  type="button"
                  onClick={() => dispatchPayment(9950, 1, true)}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-rose-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-rose-500"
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
                <TerminalIcon className="h-4 w-4 text-orange-500" />
                <h3 className="font-display text-lg font-bold">shubham@pune:~$ Shell</h3>
              </div>

              <div className="flex h-44 flex-col justify-end overflow-y-auto rounded-2xl bg-zinc-950 p-3.5 font-mono text-xs text-zinc-100">
                <div className="space-y-1.5">
                  {termLines.map((line) => (
                    <div key={line.id}>
                      {line.kind === 'input' ? (
                        <span className="text-amber-300">$ {line.text}</span>
                      ) : (
                        <span className="text-emerald-300">{line.text}</span>
                      )}
                    </div>
                  ))}
                </div>
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    runTerminalCommand(termInput);
                  }}
                  className="mt-2 flex items-center gap-2 border-t border-white/10 pt-2"
                >
                  <span className="text-orange-400">$</span>
                  <input
                    type="text"
                    value={termInput}
                    onChange={(e) => setTermInput(e.target.value)}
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
                    className="min-h-[34px] rounded-lg border border-theme bg-muted-theme px-2.5 py-1 font-mono text-[11px] font-medium hover:border-orange-500/60"
                  >
                    {cmd}
                  </button>
                ))}
              </div>
            </div>
          )}

          {activeToy === 'bubbles' && (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <span className="font-mono text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
                    Pop & Bloom · {popXp} XP
                  </span>
                  <h3 className="font-display text-lg font-bold">Calm Bubble Wrap</h3>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    playTone(soundEnabled, 420, 0.06);
                    setPopped(Array(16).fill(false));
                  }}
                  className="inline-flex min-h-[36px] items-center gap-1 rounded-xl border border-theme px-3 py-1 font-mono text-xs text-muted-theme hover:text-[var(--text-primary)]"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Refill
                </button>
              </div>

              <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
                <div className="grid grid-cols-4 gap-2.5">
                  {popped.map((isPopped, idx) => (
                    <motion.button
                      key={idx}
                      type="button"
                      whileTap={{ scale: 0.8 }}
                      onClick={() => toggleBubble(idx)}
                      aria-label={`Bubble ${idx + 1} ${isPopped ? 'popped' : 'unpopped'}`}
                      className={`h-11 w-11 rounded-full border transition ${
                        isPopped
                          ? 'scale-90 border-dashed border-theme bg-muted-theme opacity-45'
                          : 'border-zinc-900/20 bg-gradient-to-br from-amber-300 via-rose-300 to-violet-300 shadow-sm hover:scale-105'
                      }`}
                    />
                  ))}
                </div>

                <div className="flex min-w-[130px] flex-col items-center rounded-2xl border border-theme bg-muted-theme/70 px-5 py-4 text-center">
                  <Flower2
                    className={`h-12 w-12 transition-transform duration-300 ${
                      bloomStage === 3
                        ? 'scale-125 text-rose-500'
                        : bloomStage === 2
                          ? 'scale-110 text-emerald-500'
                          : bloomStage === 1
                            ? 'text-lime-500'
                            : 'scale-90 text-muted-theme'
                    }`}
                  />
                  <span className="mt-2 font-mono text-xs font-semibold">
                    {bloomStage === 3
                      ? 'Full Lotus'
                      : bloomStage === 2
                        ? 'Budding'
                        : bloomStage === 1
                          ? 'Sprouting'
                          : 'Seed'}
                  </span>
                </div>
              </div>
            </div>
          )}

          {activeToy === 'focus' && (
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-1.5">
                  <Timer className="h-4 w-4 text-violet-500" />
                  <h3 className="font-display text-lg font-bold">Productivity Pod</h3>
                </div>
                <div className="flex rounded-xl border border-theme bg-muted-theme p-0.5 font-mono text-xs">
                  <button
                    type="button"
                    onClick={() => setTimerMode('sprint')}
                    className={`rounded-lg px-2.5 py-1 ${timerMode === 'sprint' ? 'bg-[var(--bg-card)] font-bold shadow-xs' : 'text-muted-theme'}`}
                  >
                    Sprint
                  </button>
                  <button
                    type="button"
                    onClick={() => setTimerMode('breathe')}
                    className={`rounded-lg px-2.5 py-1 ${timerMode === 'breathe' ? 'bg-[var(--bg-card)] font-bold shadow-xs' : 'text-muted-theme'}`}
                  >
                    Breathe
                  </button>
                </div>
              </div>

              {timerMode === 'sprint' ? (
                <div className="flex flex-col items-center gap-3 rounded-2xl border border-theme bg-muted-theme/70 p-4">
                  <div className="font-mono text-4xl font-extrabold tracking-tight">
                    {mins}:{secs}
                  </div>
                  <div className="flex flex-wrap justify-center gap-1.5">
                    {FOCUS_PRESETS.map((preset, idx) => (
                      <button
                        key={preset.label}
                        type="button"
                        onClick={() => {
                          setTimerRunning(false);
                          setPresetIdx(idx);
                          setSecondsLeft(preset.seconds);
                        }}
                        className={`min-h-[34px] rounded-lg px-3 py-1 font-mono text-xs ${
                          presetIdx === idx
                            ? 'bg-violet-600 font-bold text-white'
                            : 'bg-[var(--bg-card)] text-muted-theme'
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
                        setTimerRunning((r) => !r);
                      }}
                      className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl bg-zinc-900 px-4 py-1.5 text-xs font-semibold text-white dark:bg-white dark:text-zinc-950"
                    >
                      {timerRunning ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                      {timerRunning ? 'Pause' : 'Start Flow'}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setTimerRunning(false);
                        setSecondsLeft(FOCUS_PRESETS[presetIdx].seconds);
                      }}
                      className="min-h-[38px] rounded-xl border border-theme px-3 py-1.5 text-xs font-medium text-muted-theme"
                    >
                      Reset
                    </button>
                  </div>
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-theme bg-muted-theme/70 p-5">
                  <motion.div
                    animate={{ scale: [0.8, 1.18, 1.18, 0.8, 0.8] }}
                    transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
                    className="flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-emerald-400 to-sky-500 text-xs font-bold text-zinc-950 shadow-md"
                  >
                    4-4-4-4
                  </motion.div>
                  <p className="font-mono text-xs text-muted-theme">
                    Inhale 4s · Hold 4s · Exhale 4s · Rest 4s
                  </p>
                </div>
              )}
            </div>
          )}
        </BentoCard>

        {/* Compact Side Bento Stack */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-4 lg:grid-cols-1">
          <BentoCard className="flex flex-col justify-between gap-3" delay={0.05}>
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-rose-500">
                <Dumbbell className="h-4 w-4" />
                STAMINA STREAK
              </span>
              <span className="rounded-full bg-rose-500/12 px-2 py-0.5 font-mono text-[10px] font-semibold text-rose-600 dark:text-rose-300">
                {FITNESS_HABIT.streakLabel}
              </span>
            </div>
            <p className="text-xs leading-relaxed text-muted-theme">{FITNESS_HABIT.summary}</p>
            <div className="grid grid-cols-7 gap-1">
              {FITNESS_HABIT.days.map((item, idx) => (
                <div
                  key={`${item.day}-${idx}`}
                  className={`flex flex-col items-center rounded-xl border py-1.5 font-mono text-[10px] font-bold ${
                    item.active
                      ? 'border-emerald-500/35 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                      : 'border-theme bg-muted-theme text-muted-theme'
                  }`}
                >
                  <span>{item.day}</span>
                  <span>{item.active ? '●' : '–'}</span>
                </div>
              ))}
            </div>
          </BentoCard>

          <BentoCard className="flex flex-col justify-between gap-2.5" delay={0.08}>
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1 font-mono text-[11px] font-bold text-orange-500">
                <HelpCircle className="h-3.5 w-3.5" />
                1000+ WHY · {currentWhy.topic.toUpperCase()}
              </span>
              <button
                type="button"
                onClick={() => {
                  playTone(soundEnabled, 610, 0.05, 'triangle');
                  setWhyIdx((i) => (i + 1) % CURIOSITY_WHYS.length);
                }}
                className="inline-flex items-center gap-1 rounded-lg bg-amber-400 px-2.5 py-1 text-[11px] font-bold text-zinc-950 hover:bg-amber-300"
              >
                <RefreshCw className="h-3 w-3" />
                Flip
              </button>
            </div>
            <div className="font-display text-sm font-bold leading-snug">{currentWhy.question}</div>
            <p className="text-xs leading-relaxed text-muted-theme">{currentWhy.answer}</p>
          </BentoCard>
        </div>
      </div>
    </section>
  );
}

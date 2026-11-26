import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import {
  Activity,
  Flower2,
  Pause,
  Play,
  RotateCcw,
  Send,
  ShieldAlert,
  Sparkles,
  Terminal as TerminalIcon,
  Timer,
  Zap,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { CREATOR_VENTURES, EXPERIENCE, FITNESS_HABIT, PODCASTS, PROFILE } from '../data/profile';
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

const QUICK_COMMANDS = [
  'whoami',
  'gear',
  'hobbies',
  'creator',
  'fitness',
  'podcasts',
  'motto',
  'confetti',
] as const;

const FOCUS_PRESETS = [
  { label: '1m Reset', seconds: 60 },
  { label: '5m Inertia', seconds: 300 },
  { label: '25m Flow', seconds: 1500 },
] as const;

export function ToyboxSection({ soundEnabled, onNotify }: ToyboxSectionProps) {
  // 1. Kafka Event Simulator State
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

  // 2. Interactive Terminal State
  const [termInput, setTermInput] = useState('');
  const [termLines, setTermLines] = useState<TerminalLine[]>([
    {
      id: 1,
      kind: 'output',
      text: 'Welcome to shubham-os v2.6. Type `help` or click any command chip below.',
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

    let response = `Command not found: "${cmd}". Try: help, whoami, gear, hobbies, creator, fitness, podcasts, ls projects, motto, contact, confetti`;
    if (cmd === 'help') {
      response =
        'Available: whoami | gear | hobbies | creator | fitness | podcasts | books | ls projects | motto | contact | sudo hire | confetti | clear';
    } else if (cmd === 'whoami') {
      response = `${PROFILE.greetingMarathi} ${PROFILE.name} — ${PROFILE.title} (${PROFILE.location}). Java 21, Spring Boot, Kafka, AWS, Kubernetes & Cursor AI.`;
    } else if (cmd === 'gear') {
      response =
        'Desk: MacBook Air M5 + Dual Monitors + Tactile Mechanical Keyboard • Mobile: iPhone 16 Pro Max • Editor: Cursor AI';
    } else if (cmd === 'creator') {
      response = CREATOR_VENTURES.map((v) => `${v.name} (${v.badge})`).join(' | ');
    } else if (cmd === 'fitness') {
      response = `${FITNESS_HABIT.streakLabel} — ${FITNESS_HABIT.coastalRoutine}`;
    } else if (cmd === 'ls projects') {
      response =
        'tap/  payflow/  loglens/  taskpulse/  smarthire/  feelgood-productivity/  rentflow/  vidyasphere/  reelforge/  tech-richie/';
    } else if (cmd === 'hobbies') {
      response =
        'Gadgets & AI models • Reading & 1000+ Why Book • Astronomy, Aviation & Botany • 6-Day Gym & Trekking • Tech Podcasts';
    } else if (cmd === 'podcasts') {
      response = PODCASTS.map((p) => `• ${p.name}`).join('  ');
    } else if (cmd === 'books') {
      response =
        'Favorite themes: Feel-Good Productivity, Distributed Systems, Astronomy/Aviation/Mind & authoring 1000+ Why.';
    } else if (cmd === 'motto') {
      response = `"${PROFILE.motto}" — ${PROFILE.mottoAuthor}`;
    } else if (cmd === 'contact') {
      response = `Email: ${PROFILE.email} | Phone/WhatsApp: ${PROFILE.phoneDisplay} | X: @SRaghawant`;
    } else if (cmd === 'sudo hire') {
      response = `Access granted! Remote or Pune Hybrid ready — ping ${PROFILE.email} or WhatsApp ${PROFILE.phoneDisplay}.`;
      playSparkChime(soundEnabled);
    } else if (cmd === 'confetti') {
      response = 'Launching celebratory particles! 🚀';
      playSparkChime(soundEnabled);
      try {
        void confetti({ particleCount: 55, spread: 70 });
      } catch {
        // Ignore in JSDOM.
      }
    }

    playTone(soundEnabled, 520, 0.04, 'square', 0.03);
    setTermLines((prev) => [
      ...prev.slice(-7),
      { id: termSeq.current++, kind: 'input', text: cmd },
      { id: termSeq.current++, kind: 'output', text: response },
    ]);
    setTermInput('');
  };

  // 3. Bubble-Pop & Blooming Garden State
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
        onNotify('Full bloom unlocked! +160 calm XP.');
      }
      return next;
    });
  };

  // 4. Focus Sprint + Box Breathing State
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

  // 5. Journey Dial State
  const [journeyIdx, setJourneyIdx] = useState(0);
  const journeySteps = [
    { year: '2016–20', title: 'B.E. Mechanical @ PCCOE', note: 'Systems & root-cause thinking' },
    { year: '2021–22', title: 'PG-DAC @ CDAC Nagpur', note: 'Pivoted into software engineering' },
    ...EXPERIENCE.map((e) => ({ year: e.period, title: e.role, note: e.metrics[0] })),
  ];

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
        <p className="text-sm text-muted-theme">
          Click, pop, type, and simulate — engineering & productivity toys built in-browser.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        {/* Kafka / PayFlow Event Stream Toy */}
        <BentoCard className="flex flex-col justify-between gap-4 lg:col-span-6">
          <div className="flex items-start justify-between gap-3">
            <div>
              <span className="inline-flex items-center gap-1 rounded-full bg-sky-500/12 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-sky-600 dark:text-sky-300">
                <Activity className="h-3 w-3" />
                Kafka + Fraud Window Toy
              </span>
              <h3 className="mt-1.5 font-display text-lg font-bold">
                Live Microservice Event Simulator
              </h3>
            </div>
            <div className="text-right font-mono text-xs">
              <div className="font-bold text-emerald-600 dark:text-emerald-400">
                {processedCount.toLocaleString()} OK
              </div>
              <div className="text-rose-500">{fraudBlocked} Blocked</div>
            </div>
          </div>

          {/* Animated Pipeline Track */}
          <div className="relative rounded-2xl border border-theme bg-muted-theme/70 p-4">
            <div className="grid grid-cols-3 gap-2 text-center font-mono text-[11px] font-semibold">
              <div className="rounded-xl border border-theme bg-[var(--bg-card)] px-2 py-2">
                1. Payment API
              </div>
              <div className="rounded-xl border border-theme bg-[var(--bg-card)] px-2 py-2">
                2. Kafka (mTLS)
              </div>
              <div className="rounded-xl border border-theme bg-[var(--bg-card)] px-2 py-2">
                3. Fraud Window
              </div>
            </div>

            <div className="mt-3 flex min-h-10 flex-wrap items-center gap-2">
              {packets.length === 0 ? (
                <span className="font-mono text-xs text-muted-theme">
                  Idle — trigger an event below to watch sliding-window detection…
                </span>
              ) : (
                packets.map((packet) => (
                  <motion.span
                    key={packet.id}
                    initial={{ scale: 0.7, opacity: 0, x: -12 }}
                    animate={{
                      scale: 1,
                      opacity: 1,
                      x: packet.stage * 45,
                    }}
                    className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 font-mono text-[11px] font-bold text-white shadow-sm ${
                      packet.flagged ? 'bg-rose-500' : 'bg-emerald-500'
                    }`}
                  >
                    {packet.flagged ? (
                      <ShieldAlert className="h-3 w-3" />
                    ) : (
                      <Zap className="h-3 w-3" />
                    )}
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
              className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-3 py-2 text-xs font-semibold text-white transition hover:bg-emerald-500"
            >
              <Send className="h-3.5 w-3.5" />
              Send Payment ($48)
            </button>
            <button
              type="button"
              onClick={() => dispatchPayment(120, 5, false)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-amber-500 px-3 py-2 text-xs font-semibold text-zinc-950 transition hover:bg-amber-400"
            >
              <Zap className="h-3.5 w-3.5" />
              Velocity Burst (5x)
            </button>
            <button
              type="button"
              onClick={() => dispatchPayment(9950, 1, true)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-rose-600 px-3 py-2 text-xs font-semibold text-white transition hover:bg-rose-500"
            >
              <ShieldAlert className="h-3.5 w-3.5" />
              High-Value Anomaly
            </button>
          </div>
        </BentoCard>

        {/* Interactive Terminal Toy */}
        <BentoCard className="flex flex-col justify-between gap-3 lg:col-span-6" delay={0.05}>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <TerminalIcon className="h-4 w-4 text-orange-500" />
              <h3 className="font-display text-lg font-bold">shubham@pune:~$ Shell</h3>
            </div>
            <div className="flex gap-1.5" aria-hidden="true">
              <span className="h-2.5 w-2.5 rounded-full bg-rose-500" />
              <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
            </div>
          </div>

          <div className="flex h-40 flex-col justify-end overflow-y-auto rounded-2xl bg-zinc-950 p-3.5 font-mono text-xs text-zinc-100">
            <div className="space-y-1.5">
              {termLines.map((line) => (
                <div key={line.id} className="leading-relaxed">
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
                placeholder="Type `help`, `hobbies`, `confetti`…"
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
                className="rounded-lg border border-theme bg-muted-theme px-2.5 py-1 font-mono text-[11px] font-medium transition hover:border-orange-500/60"
              >
                {cmd}
              </button>
            ))}
          </div>
        </BentoCard>

        {/* Bubble Pop + Blooming Garden (Studio Mallow + FeelGood mashup) */}
        <BentoCard className="flex flex-col justify-between gap-3 lg:col-span-4" delay={0.08}>
          <div className="flex items-center justify-between">
            <div>
              <span className="font-mono text-[11px] font-semibold uppercase text-emerald-600 dark:text-emerald-400">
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
              className="inline-flex items-center gap-1 rounded-lg border border-theme px-2 py-1 font-mono text-[11px] text-muted-theme hover:text-[var(--text-primary)]"
            >
              <RotateCcw className="h-3 w-3" />
              Refill
            </button>
          </div>

          <div className="flex items-center justify-between gap-3">
            <div className="grid grid-cols-4 gap-2">
              {popped.map((isPopped, idx) => (
                <motion.button
                  key={idx}
                  type="button"
                  whileTap={{ scale: 0.8 }}
                  onClick={() => toggleBubble(idx)}
                  aria-label={`Bubble ${idx + 1} ${isPopped ? 'popped' : 'unpopped'}`}
                  className={`h-9 w-9 rounded-full border transition ${
                    isPopped
                      ? 'scale-90 border-dashed border-theme bg-muted-theme opacity-45'
                      : 'border-zinc-900/20 bg-gradient-to-br from-amber-300 via-rose-300 to-violet-300 shadow-sm hover:scale-105'
                  }`}
                />
              ))}
            </div>

            <div className="flex flex-col items-center rounded-2xl border border-theme bg-muted-theme/70 px-3 py-2 text-center">
              <Flower2
                className={`h-9 w-9 transition-transform duration-300 ${
                  bloomStage === 3
                    ? 'scale-125 text-rose-500'
                    : bloomStage === 2
                      ? 'scale-110 text-emerald-500'
                      : bloomStage === 1
                        ? 'text-lime-500'
                        : 'scale-90 text-muted-theme'
                }`}
              />
              <span className="mt-1 font-mono text-[11px] font-semibold">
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
        </BentoCard>

        {/* Focus Sprint + 4-4-4-4 Box Breathing */}
        <BentoCard className="flex flex-col justify-between gap-3 lg:col-span-4" delay={0.1}>
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5">
              <Timer className="h-4 w-4 text-violet-500" />
              <h3 className="font-display text-lg font-bold">Productivity Pod</h3>
            </div>
            <div className="flex rounded-xl border border-theme bg-muted-theme p-0.5 font-mono text-[11px]">
              <button
                type="button"
                onClick={() => setTimerMode('sprint')}
                className={`rounded-lg px-2 py-1 ${timerMode === 'sprint' ? 'bg-[var(--bg-card)] font-bold shadow-xs' : 'text-muted-theme'}`}
              >
                Sprint
              </button>
              <button
                type="button"
                onClick={() => setTimerMode('breathe')}
                className={`rounded-lg px-2 py-1 ${timerMode === 'breathe' ? 'bg-[var(--bg-card)] font-bold shadow-xs' : 'text-muted-theme'}`}
              >
                Breathe
              </button>
            </div>
          </div>

          {timerMode === 'sprint' ? (
            <div className="flex flex-col items-center gap-3 rounded-2xl border border-theme bg-muted-theme/70 p-3.5">
              <div className="font-mono text-3xl font-extrabold tracking-tight">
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
                    className={`rounded-lg px-2 py-1 font-mono text-[11px] ${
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
                  className="inline-flex items-center gap-1 rounded-xl bg-zinc-900 px-3 py-1.5 text-xs font-semibold text-white dark:bg-white dark:text-zinc-950"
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
                  className="rounded-xl border border-theme px-2.5 py-1.5 text-xs font-medium text-muted-theme"
                >
                  Reset
                </button>
              </div>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center gap-2 rounded-2xl border border-theme bg-muted-theme/70 p-4">
              <motion.div
                animate={{ scale: [0.8, 1.18, 1.18, 0.8, 0.8] }}
                transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
                className="flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-emerald-400 to-sky-500 text-xs font-bold text-zinc-950 shadow-md"
              >
                4-4-4-4
              </motion.div>
              <p className="font-mono text-[11px] text-muted-theme">
                Inhale 4s · Hold 4s · Exhale 4s · Rest 4s
              </p>
            </div>
          )}
        </BentoCard>

        {/* Journey Milestone Dial */}
        <BentoCard className="flex flex-col justify-between gap-3 lg:col-span-4" delay={0.12}>
          <div className="flex items-center justify-between">
            <div>
              <span className="font-mono text-[11px] font-semibold uppercase text-orange-500">
                Story Dial
              </span>
              <h3 className="font-display text-lg font-bold">Mech → Cloud → AI</h3>
            </div>
            <button
              type="button"
              onClick={() => {
                playTone(soundEnabled, 600, 0.06, 'triangle');
                setJourneyIdx((i) => (i + 1) % journeySteps.length);
              }}
              className="inline-flex items-center gap-1 rounded-xl bg-orange-500 px-2.5 py-1.5 text-xs font-bold text-zinc-950 transition hover:bg-orange-400"
            >
              <Sparkles className="h-3.5 w-3.5" />
              Next Stop
            </button>
          </div>

          <div className="rounded-2xl border border-theme bg-muted-theme/75 p-4">
            <div className="font-mono text-xs font-bold text-orange-500">
              {journeySteps[journeyIdx].year}
            </div>
            <div className="mt-1 font-display text-base font-bold">
              {journeySteps[journeyIdx].title}
            </div>
            <div className="mt-1 text-xs text-muted-theme">
              {journeySteps[journeyIdx].note}
            </div>
            <div className="mt-3 flex gap-1">
              {journeySteps.map((step, i) => (
                <button
                  key={step.title}
                  type="button"
                  aria-label={`Select milestone ${i + 1}`}
                  onClick={() => setJourneyIdx(i)}
                  className={`h-1.5 flex-1 rounded-full transition ${
                    i === journeyIdx ? 'bg-orange-500' : 'bg-zinc-400/35'
                  }`}
                />
              ))}
            </div>
          </div>
        </BentoCard>
      </div>
    </section>
  );
}

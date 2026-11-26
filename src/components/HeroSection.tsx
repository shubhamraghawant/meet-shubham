import { useEffect, useRef, useState } from 'react';
import confetti from 'canvas-confetti';
import { motion } from 'motion/react';
import {
  ArrowUpRight,
  Flame,
  MapPin,
  RotateCcw,
  Sparkles,
  Terminal,
} from 'lucide-react';
import { PLAYFUL_STICKERS, PROFILE } from '../data/profile';
import { playSparkChime, playTone } from '../utils/sound';
import { BentoCard } from './BentoCard';

interface HeroSectionProps {
  avatarUrl: string;
  soundEnabled: boolean;
  onNotify: (message: string) => void;
}

export function HeroSection({ avatarUrl, soundEnabled, onNotify }: HeroSectionProps) {
  const [noteIndex, setNoteIndex] = useState(0);
  const [highFives, setHighFives] = useState(0);
  const [avatarError, setAvatarError] = useState(false);
  const [eyeOffset, setEyeOffset] = useState({ x: 0, y: 0 });
  const [stickerEpoch, setStickerEpoch] = useState(0);
  const buddyRef = useRef<HTMLButtonElement | null>(null);
  const trayRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handlePointerMove = (e: PointerEvent) => {
      if (!buddyRef.current) return;
      const rect = buddyRef.current.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = e.clientX - cx;
      const dy = e.clientY - cy;
      const dist = Math.hypot(dx, dy) || 1;
      const maxPull = 4.2;
      setEyeOffset({
        x: (dx / dist) * Math.min(maxPull, dist / 24),
        y: (dy / dist) * Math.min(maxPull, dist / 24),
      });
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    return () => window.removeEventListener('pointermove', handlePointerMove);
  }, []);

  const triggerMottoBoost = () => {
    playSparkChime(soundEnabled);
    setNoteIndex((prev) => (prev + 1) % PROFILE.builderNotes.length);
    try {
      void confetti({
        particleCount: 45,
        spread: 65,
        origin: { y: 0.55 },
      });
    } catch {
      // Safe fallback in headless/non-canvas environments.
    }
    onNotify('DO WHAT YOU CAN’T — next builder story unlocked!');
  };

  const triggerHighFive = () => {
    playTone(soundEnabled, 660, 0.08, 'triangle', 0.07);
    setHighFives((count) => count + 1);
    onNotify(`High-five #${highFives + 1}! Thanks for visiting.`);
  };

  return (
    <div id="top" className="grid grid-cols-1 gap-4 lg:grid-cols-12">
      {/* Main Hero Identity Bento */}
      <BentoCard className="relative overflow-hidden lg:col-span-7" tactile={false}>
        <div className="pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full bg-orange-500/15 blur-2xl" />
        <div className="pointer-events-none absolute -bottom-16 left-1/3 h-40 w-40 rounded-full bg-emerald-500/10 blur-2xl" />

        <div className="relative flex flex-col justify-between gap-5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/12 px-3 py-1 font-mono text-xs font-medium text-emerald-700 dark:text-emerald-300">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              {PROFILE.availability}
            </span>
            <span className="inline-flex items-center gap-1 rounded-full border border-theme bg-muted-theme px-3 py-1 font-mono text-xs text-muted-theme">
              <MapPin className="h-3.5 w-3.5 text-orange-500" />
              {PROFILE.location}
            </span>
            <span className="inline-flex items-center gap-1 rounded-full border border-amber-500/30 bg-amber-500/12 px-3 py-1 text-xs font-semibold text-amber-700 dark:text-amber-300">
              {PROFILE.greetingMarathi}
            </span>
          </div>

          <div className="space-y-3">
            <h1 className="font-display text-3xl font-bold tracking-tight sm:text-5xl">
              Hey, I’m{' '}
              <span className="bg-gradient-to-r from-orange-500 via-rose-500 to-violet-600 bg-clip-text text-transparent">
                {PROFILE.name}
              </span>
              .
            </h1>
            <p className="font-mono text-xs font-medium uppercase tracking-wider text-muted-theme sm:text-sm">
              {PROFILE.title} · {PROFILE.subtitle}
            </p>
            <p className="max-w-2xl text-base leading-relaxed text-muted-theme sm:text-lg">
              {PROFILE.bio}
            </p>
          </div>

          {/* Casey Neistat Motto Interactive Stamp */}
          <div className="rounded-2xl border border-theme bg-muted-theme/80 p-3.5 sm:p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <motion.button
                type="button"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.96 }}
                onClick={triggerMottoBoost}
                className="inline-flex items-center gap-2 rounded-xl bg-zinc-900 px-3.5 py-2 font-display text-sm font-extrabold tracking-wide text-amber-300 shadow-sm transition hover:bg-zinc-800 dark:bg-orange-500 dark:text-zinc-950 dark:hover:bg-orange-400"
              >
                <Flame className="h-4 w-4" />
                <span>“{PROFILE.motto}”</span>
                <Sparkles className="h-3.5 w-3.5 opacity-80" />
              </motion.button>
              <span className="font-mono text-[11px] text-muted-theme">
                — {PROFILE.mottoAuthor} · Click motto to cycle facts
              </span>
            </div>
            <p className="mt-2.5 text-sm font-medium leading-snug">
              {PROFILE.builderNotes[noteIndex]}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 pt-1">
            <a
              href="#projects"
              className="inline-flex items-center gap-1.5 rounded-xl bg-zinc-900 px-4 py-2.5 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-zinc-800 dark:bg-white dark:text-zinc-950"
            >
              <span>Explore Projects</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <a
              href="#toybox"
              className="inline-flex items-center gap-1.5 rounded-xl border border-theme bg-muted-theme px-4 py-2.5 text-sm font-semibold transition hover:-translate-y-0.5 hover:border-orange-500/60"
            >
              <Terminal className="h-4 w-4 text-orange-500" />
              <span>Play in Toybox</span>
            </a>
            <a
              href="#connect"
              className="inline-flex items-center gap-1.5 rounded-xl border border-theme px-4 py-2.5 text-sm font-semibold text-muted-theme transition hover:border-orange-500/60 hover:text-[var(--text-primary)]"
            >
              <span>Direct Connect</span>
            </a>
          </div>
        </div>
      </BentoCard>

      {/* Playful Avatar + Eye-Tracking Mascot + Draggable Stickers */}
      <BentoCard className="flex flex-col justify-between gap-4 lg:col-span-5" delay={0.06}>
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            {!avatarError ? (
              <img
                src={avatarUrl}
                alt="Shubham Raghawant"
                onError={() => setAvatarError(true)}
                className="h-16 w-16 rounded-2xl border-2 border-zinc-900/20 object-cover shadow-sm dark:border-white/20"
              />
            ) : (
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-orange-500 to-rose-500 font-display text-xl font-bold text-white">
                {PROFILE.monogram}
              </div>
            )}
            <div>
              <p className="font-display text-base font-bold">Meet Bento-Bot</p>
              <p className="text-xs text-muted-theme">
                Eyes track your cursor · Tap to high-five
              </p>
              <span className="mt-1 inline-block rounded-md bg-muted-theme px-2 py-0.5 font-mono text-[11px]">
                High-fives: {highFives}
              </span>
            </div>
          </div>

          {/* Eye-Tracking Toy Buddy */}
          <motion.button
            ref={buddyRef}
            type="button"
            whileHover={{ rotate: [0, -6, 6, 0] }}
            whileTap={{ scale: 0.9 }}
            onClick={triggerHighFive}
            aria-label="Give Bento-Bot a high-five"
            className="group relative flex h-18 w-18 shrink-0 items-center justify-center rounded-2xl border-2 border-zinc-900 bg-amber-300 shadow-[3px_3px_0_#18181b] transition dark:border-white/80 dark:shadow-[3px_3px_0_#ff6b35]"
          >
            <svg viewBox="0 0 80 80" className="h-14 w-14" aria-hidden="true">
              <rect x="14" y="18" width="52" height="44" rx="14" fill="#18181B" />
              <line x1="40" y1="8" x2="40" y2="18" stroke="#18181B" strokeWidth="4" strokeLinecap="round" />
              <circle cx="40" cy="8" r="5" fill="#FF6B35" />
              <circle cx="30" cy="38" r="7.5" fill="#FFFFFF" />
              <circle cx="50" cy="38" r="7.5" fill="#FFFFFF" />
              <circle
                cx={30 + eyeOffset.x}
                cy={38 + eyeOffset.y}
                r="3.4"
                fill="#18181B"
              />
              <circle
                cx={50 + eyeOffset.x}
                cy={38 + eyeOffset.y}
                r="3.4"
                fill="#18181B"
              />
              <path
                d="M31 50 Q40 57 49 50"
                fill="none"
                stroke="#22C55E"
                strokeWidth="3.5"
                strokeLinecap="round"
              />
            </svg>
          </motion.button>
        </div>

        {/* Draggable Physics Sticker Tray */}
        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between">
            <span className="font-mono text-xs font-semibold uppercase tracking-wider text-muted-theme">
              Sticker Toybox · Drag me around
            </span>
            <button
              type="button"
              onClick={() => {
                playTone(soundEnabled, 480, 0.06);
                setStickerEpoch((n) => n + 1);
              }}
              className="inline-flex items-center gap-1 rounded-lg px-2 py-1 font-mono text-[11px] text-muted-theme transition hover:bg-muted-theme hover:text-[var(--text-primary)]"
            >
              <RotateCcw className="h-3 w-3" />
              Reset
            </button>
          </div>

          <div
            ref={trayRef}
            key={stickerEpoch}
            className="relative flex min-h-40 flex-wrap content-start items-start gap-2.5 overflow-hidden rounded-2xl border border-dashed border-theme bg-muted-theme/65 p-3.5"
          >
            {PLAYFUL_STICKERS.map((sticker, index) => (
              <motion.div
                key={sticker.id}
                drag
                dragConstraints={trayRef}
                dragElastic={0.28}
                whileDrag={{ scale: 1.1, rotate: index % 2 === 0 ? 4 : -4, zIndex: 20 }}
                whileHover={{ scale: 1.05 }}
                onDragStart={() => playTone(soundEnabled, 440 + index * 40, 0.05)}
                style={{ rotate: index % 2 === 0 ? -1.5 : 1.5 }}
                className={`cursor-grab select-none rounded-xl border border-zinc-900/20 px-3 py-1.5 text-xs font-bold shadow-sm active:cursor-grabbing ${sticker.bg}`}
              >
                <span className="mr-1.5">{sticker.emoji}</span>
                {sticker.label}
              </motion.div>
            ))}
          </div>
        </div>
      </BentoCard>
    </div>
  );
}

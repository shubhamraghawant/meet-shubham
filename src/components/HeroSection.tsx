import { useEffect, useRef, useState } from 'react';
import confetti from 'canvas-confetti';
import { motion } from 'motion/react';
import { ArrowUpRight, Flame, MapPin, RotateCcw, Sparkles } from 'lucide-react';
import { PLAYFUL_STICKERS, PROFILE } from '../data/profile';
import { playSparkChime, playTone } from '../utils/sound';
import { BentoCard } from './BentoCard';
import { InstagramIcon } from './icons/BrandIcons';

interface HeroSectionProps {
  soundEnabled: boolean;
  onNotify: (message: string) => void;
}

export function HeroSection({ soundEnabled, onNotify }: HeroSectionProps) {
  const [noteIndex, setNoteIndex] = useState(0);
  const [highFives, setHighFives] = useState(0);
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
      const maxPull = 4;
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
      void confetti({ particleCount: 40, spread: 65, origin: { y: 0.55 } });
    } catch {
      // Safe fallback in non-canvas environments.
    }
    onNotify('DO WHAT YOU CAN’T — fact unlocked!');
  };

  const triggerHighFive = () => {
    playTone(soundEnabled, 660, 0.08, 'triangle', 0.07);
    setHighFives((count) => count + 1);
    onNotify(`High-five #${highFives + 1}!`);
  };

  return (
    <div id="top" className="grid grid-cols-1 gap-4 md:grid-cols-12">
      {/* Main Identity & Interactive Motto Card */}
      <BentoCard className="relative flex flex-col justify-between gap-4 overflow-hidden md:col-span-7" tactile={false}>
        <div className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-orange-500/15 blur-2xl" />

        <div className="relative space-y-3.5">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/12 px-2.5 py-1 font-mono text-[11px] font-medium text-emerald-700 dark:text-emerald-300">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              {PROFILE.availability}
            </span>
            <span className="inline-flex items-center gap-1 rounded-full border border-theme bg-muted-theme px-2.5 py-1 font-mono text-[11px] text-muted-theme">
              <MapPin className="h-3 w-3 text-orange-500" />
              {PROFILE.location}
            </span>
            <span className="rounded-full border border-amber-500/30 bg-amber-500/12 px-2.5 py-1 text-[11px] font-semibold text-amber-700 dark:text-amber-300">
              {PROFILE.greetingMarathi}
            </span>
          </div>

          <div>
            <h1 className="font-display text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
              Hey, I’m{' '}
              <span className="bg-gradient-to-r from-orange-500 via-rose-500 to-violet-600 bg-clip-text text-transparent">
                {PROFILE.name}
              </span>
              .
            </h1>
            <p className="mt-1.5 font-mono text-[11px] font-medium uppercase tracking-wider text-muted-theme sm:text-xs">
              {PROFILE.subtitle}
            </p>
            <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-muted-theme sm:text-base">
              {PROFILE.bio}
            </p>
          </div>

          {/* Casey Neistat Motto */}
          <div className="rounded-2xl border border-theme bg-muted-theme/75 p-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <motion.button
                type="button"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.96 }}
                onClick={triggerMottoBoost}
                className="inline-flex items-center gap-1.5 rounded-xl bg-zinc-900 px-3 py-1.5 font-display text-xs font-extrabold tracking-wide text-amber-300 shadow-xs sm:text-sm dark:bg-orange-500 dark:text-zinc-950"
              >
                <Flame className="h-3.5 w-3.5" />
                <span>“{PROFILE.motto}”</span>
                <Sparkles className="h-3.5 w-3.5" />
              </motion.button>
              <span className="font-mono text-[10px] text-muted-theme">
                — {PROFILE.mottoAuthor} · Tap to cycle
              </span>
            </div>
            <p className="mt-2 text-xs font-medium leading-snug sm:text-sm">
              {PROFILE.builderNotes[noteIndex]}
            </p>
          </div>
        </div>

        {/* Sticker Tray + Quick Actions */}
        <div className="relative space-y-3">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-muted-theme">
              Drag the stickers
            </span>
            <button
              type="button"
              onClick={() => {
                playTone(soundEnabled, 480, 0.06);
                setStickerEpoch((n) => n + 1);
              }}
              className="inline-flex items-center gap-1 rounded-lg px-2 py-0.5 font-mono text-[10px] text-muted-theme hover:bg-muted-theme"
            >
              <RotateCcw className="h-3 w-3" />
              Reset
            </button>
          </div>

          <div
            ref={trayRef}
            key={stickerEpoch}
            className="flex min-h-14 flex-wrap items-center gap-2 overflow-hidden rounded-2xl border border-dashed border-theme bg-muted-theme/50 p-2.5"
          >
            {PLAYFUL_STICKERS.map((sticker, index) => (
              <motion.div
                key={sticker.id}
                drag
                dragConstraints={trayRef}
                dragElastic={0.25}
                whileDrag={{ scale: 1.08, zIndex: 20 }}
                onDragStart={() => playTone(soundEnabled, 440 + index * 40, 0.05)}
                style={{ rotate: index % 2 === 0 ? -1.5 : 1.5 }}
                className={`cursor-grab select-none rounded-xl border border-zinc-900/20 px-2.5 py-1 text-xs font-bold shadow-xs active:cursor-grabbing ${sticker.bg}`}
              >
                <span className="mr-1">{sticker.emoji}</span>
                {sticker.label}
              </motion.div>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2 pt-0.5">
            <a
              href="#projects"
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-zinc-900 px-4 py-2 text-xs font-semibold text-white transition hover:bg-zinc-800 sm:text-sm dark:bg-white dark:text-zinc-950"
            >
              <span>Explore Work</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <a
              href="#connect"
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-theme bg-muted-theme px-4 py-2 text-xs font-semibold transition hover:border-orange-500/60 sm:text-sm"
            >
              <span>Direct Connect</span>
            </a>
          </div>
        </div>
      </BentoCard>

      {/* Authentic Outdoor Portrait + Corner Bento-Bot */}
      <BentoCard className="flex flex-col justify-between gap-3 md:col-span-5" delay={0.06}>
        <div className="relative overflow-hidden rounded-2xl border border-theme bg-muted-theme">
          <img
            src={PROFILE.heroPhotoUrl}
            alt="Shubham Raghawant outdoors on a mountain trail"
            className="aspect-[4/4.05] w-full object-cover object-top"
          />

          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/65 to-transparent" />

          <div className="absolute bottom-3 left-3 right-20 text-white">
            <div className="font-mono text-[10px] uppercase tracking-wider opacity-85">
              Outdoors & Trails
            </div>
            <div className="font-display text-sm font-bold leading-tight">
              No blazer — just code, curiosity & trails.
            </div>
          </div>

          {/* Eye-Tracking Bento-Bot Corner Toy */}
          <motion.button
            ref={buddyRef}
            type="button"
            whileHover={{ rotate: [0, -6, 6, 0] }}
            whileTap={{ scale: 0.9 }}
            onClick={triggerHighFive}
            aria-label="Give Bento-Bot a high-five"
            title={`Bento-Bot high-fives: ${highFives}`}
            className="absolute bottom-3 right-3 flex h-14 w-14 items-center justify-center rounded-2xl border-2 border-zinc-900 bg-amber-300 shadow-[3px_3px_0_#18181b]"
          >
            <svg viewBox="0 0 80 80" className="h-11 w-11" aria-hidden="true">
              <rect x="14" y="18" width="52" height="44" rx="14" fill="#18181B" />
              <line x1="40" y1="8" x2="40" y2="18" stroke="#18181B" strokeWidth="4" strokeLinecap="round" />
              <circle cx="40" cy="8" r="5" fill="#FF6B35" />
              <circle cx="30" cy="38" r="7.5" fill="#FFFFFF" />
              <circle cx="50" cy="38" r="7.5" fill="#FFFFFF" />
              <circle cx={30 + eyeOffset.x} cy={38 + eyeOffset.y} r="3.4" fill="#18181B" />
              <circle cx={50 + eyeOffset.x} cy={38 + eyeOffset.y} r="3.4" fill="#18181B" />
              <path d="M31 50 Q40 57 49 50" fill="none" stroke="#22C55E" strokeWidth="3.5" strokeLinecap="round" />
            </svg>
          </motion.button>
        </div>

        <div className="flex items-center justify-between gap-2 px-1">
          <span className="font-mono text-[11px] text-muted-theme">
            Tap Bento-Bot · High-fives: <strong className="text-[var(--text-primary)]">{highFives}</strong>
          </span>
          <a
            href="https://www.instagram.com/raghawant_shubham_rs/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-rose-500 hover:underline"
          >
            <InstagramIcon className="h-3.5 w-3.5" />
            <span>Instagram</span>
          </a>
        </div>
      </BentoCard>
    </div>
  );
}

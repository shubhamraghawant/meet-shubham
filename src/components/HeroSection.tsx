import { memo, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useMotionValue, useSpring } from 'motion/react';
import { ArrowUpRight, MapPin, RotateCcw, Sparkles } from 'lucide-react';
import { PLAYFUL_STICKERS, PROFILE } from '../data/profile';
import { fireConfetti } from '../utils/confetti';
import { playSparkChime, playTone } from '../utils/sound';
import { BentoCard } from './BentoCard';
import { InstagramIcon } from './icons/BrandIcons';

interface HeroSectionProps {
  soundEnabled: boolean;
  onNotify: (message: string) => void;
}

const SNAPPY_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const HeroSection = memo(function HeroSection({ soundEnabled, onNotify }: HeroSectionProps) {
  const [noteIndex, setNoteIndex] = useState(0);
  const [highFives, setHighFives] = useState(0);
  const [stickerEpoch, setStickerEpoch] = useState(0);
  const buddyRef = useRef<HTMLButtonElement | null>(null);
  const buddyCenterRef = useRef<{ x: number; y: number } | null>(null);
  const trayRef = useRef<HTMLDivElement | null>(null);

  // GPU-composited spring motion values eliminate per-pixel React re-renders during mouse movement.
  const rawEyeX = useMotionValue(0);
  const rawEyeY = useMotionValue(0);
  const eyeX = useSpring(rawEyeX, { stiffness: 360, damping: 26, mass: 0.35 });
  const eyeY = useSpring(rawEyeY, { stiffness: 360, damping: 26, mass: 0.35 });

  useEffect(() => {
    const canTrackPointer =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(pointer: fine)').matches &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!canTrackPointer) return;

    let rafId: number | null = null;
    let latestX = 0;
    let latestY = 0;

    const updateBuddyCenter = () => {
      if (!buddyRef.current) return;
      const rect = buddyRef.current.getBoundingClientRect();
      buddyCenterRef.current = {
        x: rect.left + rect.width / 2,
        y: rect.top + rect.height / 2,
      };
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' || document.hidden) return;
      latestX = e.clientX;
      latestY = e.clientY;
      if (rafId !== null) return;

      rafId = window.requestAnimationFrame(() => {
        rafId = null;
        if (!buddyCenterRef.current) updateBuddyCenter();
        const center = buddyCenterRef.current;
        if (!center) return;
        const dx = latestX - center.x;
        const dy = latestY - center.y;
        const dist = Math.hypot(dx, dy) || 1;
        const maxPull = 3.8;
        rawEyeX.set((dx / dist) * Math.min(maxPull, dist / 24));
        rawEyeY.set((dy / dist) * Math.min(maxPull, dist / 24));
      });
    };

    updateBuddyCenter();
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('scroll', updateBuddyCenter, { passive: true });
    window.addEventListener('resize', updateBuddyCenter, { passive: true });
    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('scroll', updateBuddyCenter);
      window.removeEventListener('resize', updateBuddyCenter);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, [rawEyeX, rawEyeY]);

  const triggerMottoBoost = () => {
    playSparkChime(soundEnabled);
    setNoteIndex((prev) => (prev + 1) % PROFILE.builderNotes.length);
    void fireConfetti({ particleCount: 35, spread: 60, origin: { y: 0.55 } });
    onNotify('DO WHAT YOU CAN’T — next story unlocked');
  };

  const triggerHighFive = () => {
    playTone(soundEnabled, 660, 0.08, 'triangle', 0.07);
    setHighFives((count) => count + 1);
    onNotify(`High-five #${highFives + 1}`);
  };

  return (
    <div id="top" className="grid scroll-mt-24 grid-cols-1 gap-5 md:grid-cols-12">
      {/* Main Identity & Interactive Motto Card — renders immediately for zero FCP lag */}
      <BentoCard immediate className="flex flex-col justify-between gap-6 md:col-span-7" tactile={false}>
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-3 py-1 font-mono text-[11px] font-medium text-emerald-700 dark:text-emerald-300">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              {PROFILE.availability}
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-muted-theme px-3 py-1 font-mono text-[11px] text-muted-theme">
              <MapPin className="h-3 w-3" />
              {PROFILE.location}
            </span>
            <span className="rounded-full bg-muted-theme px-3 py-1 text-[11px] font-medium text-muted-theme">
              {PROFILE.greetingMarathi}
            </span>
          </div>

          <div className="space-y-2.5">
            <h1 className="font-display text-4xl font-semibold leading-[1.04] tracking-tight sm:text-5xl lg:text-[3.5rem]">
              {PROFILE.name}.
            </h1>
            <p className="text-lg font-medium tracking-tight text-muted-theme sm:text-xl">
              {PROFILE.title}
            </p>
            <p className="max-w-xl text-sm leading-relaxed text-muted-theme sm:text-[15px]">
              {PROFILE.bio}
            </p>
          </div>

          {/* Refined Apple-style Motto Capsule */}
          <div className="bento-elevated rounded-2xl p-3.5 sm:p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <motion.button
                type="button"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.96 }}
                transition={{ type: 'spring', stiffness: 560, damping: 32 }}
                onClick={triggerMottoBoost}
                className="inline-flex items-center gap-1.5 rounded-full bg-zinc-900 px-3.5 py-1.5 font-display text-xs font-semibold tracking-wide text-white transition-colors hover:bg-zinc-800 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200"
              >
                <Sparkles className="h-3.5 w-3.5 text-[#2997ff] dark:text-[#0071e3]" />
                <span>“{PROFILE.motto}”</span>
              </motion.button>
              <span className="font-mono text-[10px] text-muted-theme">
                {PROFILE.mottoAuthor} · Tap to cycle
              </span>
            </div>
            <div className="mt-2.5 min-h-[2.4rem]">
              <AnimatePresence mode="wait" initial={false}>
                <motion.p
                  key={noteIndex}
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -3 }}
                  transition={{ duration: 0.16, ease: SNAPPY_EASE }}
                  className="text-xs leading-relaxed text-muted-theme sm:text-sm"
                >
                  {PROFILE.builderNotes[noteIndex]}
                </motion.p>
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Minimal Glass Draggable Chips + Primary CTAs */}
        <div className="space-y-4">
          <div className="space-y-1.5">
            <div className="flex items-center justify-between px-0.5">
              <span className="font-mono text-[10px] uppercase tracking-wider text-muted-theme">
                Interactive chips · Drag around
              </span>
              <button
                type="button"
                onClick={() => {
                  playTone(soundEnabled, 480, 0.06);
                  setStickerEpoch((n) => n + 1);
                }}
                className="tactile-press inline-flex items-center gap-1 rounded-full px-2 py-0.5 font-mono text-[10px] text-muted-theme hover:bg-muted-theme"
              >
                <RotateCcw className="h-2.5 w-2.5" />
                Reset
              </button>
            </div>

            <div
              ref={trayRef}
              className="flex min-h-13 flex-wrap items-center gap-2 overflow-hidden rounded-2xl border border-theme bg-[var(--bg-canvas)]/65 p-2.5"
            >
              {PLAYFUL_STICKERS.map((sticker, index) => (
                <motion.div
                  key={`${sticker.id}-${stickerEpoch}`}
                  initial={stickerEpoch > 0 ? { scale: 0.9, opacity: 0.7 } : false}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ type: 'spring', stiffness: 520, damping: 30, delay: stickerEpoch > 0 ? index * 0.02 : 0 }}
                  drag
                  dragConstraints={trayRef}
                  dragElastic={0.18}
                  dragMomentum={false}
                  whileDrag={{ scale: 1.07, zIndex: 20 }}
                  onDragStart={() => playTone(soundEnabled, 440 + index * 40, 0.05)}
                  className={`cursor-grab select-none rounded-full border border-theme px-3 py-1 text-xs font-medium shadow-xs active:cursor-grabbing ${sticker.bg}`}
                >
                  <span className="mr-1.5">{sticker.emoji}</span>
                  {sticker.label}
                </motion.div>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href="#projects"
              className="tactile-press inline-flex min-h-[42px] items-center gap-1.5 rounded-full bg-[#0071e3] px-5 py-2 text-xs font-medium text-white shadow-sm hover:bg-[#0077ed] sm:text-sm"
            >
              <span>Explore Work</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <a
              href="#connect"
              className="tactile-press inline-flex min-h-[42px] items-center gap-1.5 rounded-full border border-theme bg-[var(--bg-elevated)] px-5 py-2 text-xs font-medium hover:border-[var(--border-card-hover)] sm:text-sm"
            >
              <span>Direct Connect</span>
            </a>
          </div>
        </div>
      </BentoCard>

      {/* Clean Editorial Photo Card + Minimal Corner Bento-Bot — immediate paint */}
      <BentoCard immediate className="flex flex-col justify-between gap-3 md:col-span-5">
        <div className="group relative overflow-hidden rounded-2xl bg-[var(--bg-elevated)]">
          <picture className="block">
            <source srcSet={PROFILE.heroPhotoWebpUrl} type="image/webp" />
            <img
              src={PROFILE.heroPhotoUrl}
              alt="Shubham Raghawant outdoors on a mountain trail"
              width={926}
              height={958}
              decoding="async"
              fetchPriority="high"
              className="aspect-[4/4.15] w-full object-cover object-top transition-transform duration-500 ease-out will-change-transform group-hover:scale-[1.025]"
            />
          </picture>

          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/68 via-black/22 to-transparent" />

          <div className="absolute bottom-3.5 left-4 right-20 text-white">
            <div className="font-mono text-[10px] uppercase tracking-wider opacity-80">
              Off the Clock
            </div>
            <div className="font-display text-sm font-medium leading-snug">
              Trails, books & building cleanly.
            </div>
          </div>

          {/* Minimalist Titanium Bento-Bot */}
          <motion.button
            ref={buddyRef}
            type="button"
            whileHover={{ scale: 1.07 }}
            whileTap={{ scale: 0.9 }}
            transition={{ type: 'spring', stiffness: 560, damping: 28 }}
            onClick={triggerHighFive}
            aria-label="Give Bento-Bot a high-five"
            title={`Bento-Bot high-fives: ${highFives}`}
            className="absolute bottom-3.5 right-3.5 flex h-12 w-12 items-center justify-center rounded-2xl border border-white/25 bg-zinc-900/86 shadow-lg backdrop-blur-sm"
          >
            <svg viewBox="0 0 80 80" className="h-9 w-9" aria-hidden="true">
              <rect x="14" y="18" width="52" height="44" rx="14" fill="#27272A" />
              <circle cx="40" cy="9" r="4.5" fill="#2997FF" />
              <circle cx="30" cy="38" r="7.5" fill="#FFFFFF" />
              <circle cx="50" cy="38" r="7.5" fill="#FFFFFF" />
              <motion.g style={{ x: eyeX, y: eyeY }}>
                <circle cx={30} cy={38} r="3.4" fill="#18181B" />
                <circle cx={50} cy={38} r="3.4" fill="#18181B" />
              </motion.g>
              <path d="M31 50 Q40 56 49 50" fill="none" stroke="#34C759" strokeWidth="3.2" strokeLinecap="round" />
            </svg>
          </motion.button>
        </div>

        <div className="flex items-center justify-between gap-2 px-1">
          <span className="font-mono text-[11px] tabular-nums text-muted-theme">
            Bento-Bot high-fives · <strong className="text-[var(--text-primary)]">{highFives}</strong>
          </span>
          <a
            href="https://www.instagram.com/raghawant_shubham_rs/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-xs font-medium text-[#0071e3] hover:underline dark:text-[#2997ff]"
          >
            <InstagramIcon className="h-3.5 w-3.5" />
            <span>Instagram</span>
          </a>
        </div>
      </BentoCard>
    </div>
  );
});

import { useEffect, useState } from 'react';
import { motion, useScroll, useSpring } from 'motion/react';
import { Command, Compass, Gamepad2, Home, Layers, Mail, Moon, Sun, Volume2, VolumeX } from 'lucide-react';
import { PROFILE } from '../data/profile';

interface NavbarProps {
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  soundEnabled: boolean;
  onToggleSound: () => void;
  onOpenCommand: () => void;
}

function formatPuneTime(): string {
  try {
    return new Intl.DateTimeFormat('en-IN', {
      timeZone: PROFILE.timezone,
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    }).format(new Date());
  } catch {
    return 'IST';
  }
}

const SECTION_IDS = ['top', 'toybox', 'hobbies', 'projects', 'journey', 'connect'] as const;
type SectionId = (typeof SECTION_IDS)[number];

const DESKTOP_LINKS: { label: string; href: string; id: SectionId }[] = [
  { label: 'Toybox', href: '#toybox', id: 'toybox' },
  { label: 'Off-Clock', href: '#hobbies', id: 'hobbies' },
  { label: 'Projects', href: '#projects', id: 'projects' },
  { label: 'Journey', href: '#journey', id: 'journey' },
  { label: 'Connect', href: '#connect', id: 'connect' },
];

const MOBILE_DOCK: { label: string; href: string; id: SectionId; icon: typeof Home }[] = [
  { label: 'Home', href: '#top', id: 'top', icon: Home },
  { label: 'Toys', href: '#toybox', id: 'toybox', icon: Gamepad2 },
  { label: 'Vibe', href: '#hobbies', id: 'hobbies', icon: Compass },
  { label: 'Work', href: '#projects', id: 'projects', icon: Layers },
  { label: 'Hi', href: '#connect', id: 'connect', icon: Mail },
];

export function Navbar({
  theme,
  onToggleTheme,
  soundEnabled,
  onToggleSound,
  onOpenCommand,
}: NavbarProps) {
  const [istTime, setIstTime] = useState<string>(formatPuneTime);
  const [activeSection, setActiveSection] = useState<SectionId>('top');

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    const timer = window.setInterval(() => setIstTime(formatPuneTime()), 30_000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;
    const ratios = new Map<string, number>();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          ratios.set(entry.target.id, entry.isIntersecting ? entry.intersectionRatio : 0);
        }
        let bestId: SectionId = 'top';
        let bestRatio = 0;
        for (const id of SECTION_IDS) {
          const ratio = ratios.get(id) ?? 0;
          if (ratio > bestRatio) {
            bestRatio = ratio;
            bestId = id;
          }
        }
        if (bestRatio > 0) {
          setActiveSection(bestId);
        }
      },
      {
        rootMargin: '-18% 0px -48% 0px',
        threshold: [0, 0.15, 0.35, 0.6, 0.85],
      },
    );

    const elements = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null,
    );
    for (const el of elements) observer.observe(el);

    return () => observer.disconnect();
  }, []);

  const mobileActiveId: SectionId = activeSection === 'journey' ? 'projects' : activeSection;

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-theme bg-[var(--bg-canvas)]/78 backdrop-blur-xl backdrop-saturate-150">
        <nav
          aria-label="Primary navigation"
          className="mx-auto flex h-13 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6"
        >
          <a
            href="#top"
            className="tactile-press flex items-center gap-2.5 rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0071e3]"
          >
            <picture className="block h-7 w-7 shrink-0">
              <source srcSet={PROFILE.avatarWebpUrl} type="image/webp" />
              <img
                src={PROFILE.avatarUrl}
                alt={PROFILE.name}
                width={28}
                height={28}
                decoding="async"
                className="h-7 w-7 rounded-full border border-theme object-cover"
              />
            </picture>
            <div className="flex items-baseline gap-2">
              <span className="font-display text-sm font-semibold tracking-tight">{PROFILE.firstName}</span>
              <span className="hidden items-center gap-1 font-mono text-[11px] tabular-nums text-muted-theme sm:inline-flex">
                <span className="inline-block h-1.5 w-1.5 rounded-full bg-emerald-500" />
                Pune · {istTime}
              </span>
            </div>
          </a>

          <div className="hidden items-center gap-1 rounded-full bg-muted-theme/70 p-1 lg:flex">
            {DESKTOP_LINKS.map((item) => {
              const active = activeSection === item.id;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  aria-current={active ? 'location' : undefined}
                  className={`relative rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                    active ? 'text-[var(--text-primary)]' : 'text-muted-theme hover:text-[var(--text-primary)]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="bento-elevated absolute inset-0 rounded-full shadow-xs"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </a>
              );
            })}
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={onOpenCommand}
              className="tactile-press flex h-8 items-center gap-1.5 rounded-full border border-theme bg-muted-theme px-3 font-mono text-[11px] font-medium text-muted-theme hover:text-[var(--text-primary)]"
              title="Open Command Palette (⌘K)"
              aria-label="Open Command Palette"
            >
              <Command className="h-3 w-3" />
              <span className="hidden sm:inline">⌘K</span>
            </button>

            <button
              type="button"
              onClick={onToggleSound}
              className="tactile-press flex h-8 w-8 items-center justify-center rounded-full border border-theme bg-muted-theme hover:border-[var(--border-card-hover)]"
              title={soundEnabled ? 'Mute playful sound FX' : 'Enable playful sound FX'}
              aria-label={soundEnabled ? 'Mute sound effects' : 'Enable sound effects'}
            >
              {soundEnabled ? (
                <Volume2 className="h-3.5 w-3.5 text-[#0071e3] dark:text-[#2997ff]" />
              ) : (
                <VolumeX className="h-3.5 w-3.5 text-muted-theme" />
              )}
            </button>

            <button
              type="button"
              onClick={onToggleTheme}
              className="tactile-press flex h-8 w-8 items-center justify-center rounded-full border border-theme bg-muted-theme hover:border-[var(--border-card-hover)]"
              title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            >
              {theme === 'dark' ? (
                <Sun className="h-3.5 w-3.5 text-amber-400" />
              ) : (
                <Moon className="h-3.5 w-3.5 text-zinc-700" />
              )}
            </button>
          </div>
        </nav>

        {/* Subtle GPU-composited scroll progress hairline */}
        <motion.div
          aria-hidden="true"
          style={{ scaleX: smoothProgress, transformOrigin: '0% 50%' }}
          className="pointer-events-none h-[1.5px] w-full bg-gradient-to-r from-[#0071e3] via-sky-400 to-emerald-400 opacity-70"
        />
      </header>

      {/* Mobile & Tablet Frosted Glass Dock */}
      <nav
        aria-label="Mobile quick navigation"
        className="fixed bottom-[calc(0.75rem+env(safe-area-inset-bottom))] left-1/2 z-40 flex -translate-x-1/2 items-center gap-0.5 rounded-full border border-theme bg-[var(--bg-elevated)]/88 px-2 py-1.5 shadow-xl backdrop-blur-xl backdrop-saturate-150 lg:hidden"
      >
        {MOBILE_DOCK.map((item) => {
          const Icon = item.icon;
          const active = mobileActiveId === item.id;
          return (
            <a
              key={item.href}
              href={item.href}
              aria-current={active ? 'location' : undefined}
              className={`tactile-press relative flex min-w-[54px] flex-col items-center justify-center gap-0.5 rounded-full px-2.5 py-1 text-[10px] font-medium transition-colors ${
                active ? 'text-[#0071e3] dark:text-[#2997ff]' : 'text-muted-theme hover:text-[var(--text-primary)]'
              }`}
            >
              {active && (
                <motion.span
                  layoutId="dock-active-pill"
                  transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  className="absolute inset-0 rounded-full bg-muted-theme"
                />
              )}
              <Icon className="relative z-10 h-4 w-4" />
              <span className="relative z-10">{item.label}</span>
            </a>
          );
        })}
      </nav>
    </>
  );
}

import { useEffect, useState } from 'react';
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

const DESKTOP_LINKS = [
  { label: 'Toybox', href: '#toybox' },
  { label: 'Off-Clock', href: '#hobbies' },
  { label: 'Projects', href: '#projects' },
  { label: 'Journey', href: '#journey' },
  { label: 'Connect', href: '#connect' },
];

const MOBILE_DOCK = [
  { label: 'Home', href: '#top', icon: Home },
  { label: 'Toys', href: '#toybox', icon: Gamepad2 },
  { label: 'Vibe', href: '#hobbies', icon: Compass },
  { label: 'Work', href: '#projects', icon: Layers },
  { label: 'Hi', href: '#connect', icon: Mail },
];

export function Navbar({
  theme,
  onToggleTheme,
  soundEnabled,
  onToggleSound,
  onOpenCommand,
}: NavbarProps) {
  const [istTime, setIstTime] = useState<string>(formatPuneTime);

  useEffect(() => {
    const timer = window.setInterval(() => setIstTime(formatPuneTime()), 30_000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <>
      <header className="sticky top-2.5 z-40 mx-auto max-w-6xl px-3 sm:top-3 sm:px-6">
        <nav
          aria-label="Primary navigation"
          className="bento-surface flex items-center justify-between gap-2 rounded-2xl px-3 py-2 backdrop-blur-md sm:px-5 sm:py-2.5"
        >
          <a
            href="#top"
            className="flex items-center gap-2.5 rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-500"
          >
            <img
              src={PROFILE.avatarUrl}
              alt={PROFILE.name}
              className="h-8 w-8 rounded-xl border border-theme object-cover sm:h-9 sm:w-9"
            />
            <div className="leading-tight">
              <div className="font-display text-sm font-bold tracking-tight">{PROFILE.firstName}</div>
              <div className="flex items-center gap-1.5 font-mono text-[10px] text-muted-theme sm:text-[11px]">
                <span className="inline-block h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" />
                <span>Pune · {istTime}</span>
              </div>
            </div>
          </a>

          <div className="hidden items-center gap-1 lg:flex">
            {DESKTOP_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="rounded-xl px-3 py-1.5 text-sm font-medium text-muted-theme transition hover:bg-muted-theme hover:text-[var(--text-primary)]"
              >
                {item.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={onOpenCommand}
              className="flex h-9 items-center gap-1.5 rounded-xl border border-theme bg-muted-theme px-2.5 font-mono text-xs font-medium transition hover:border-orange-500/60"
              title="Open Command Palette (⌘K)"
              aria-label="Open Command Palette"
            >
              <Command className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">⌘K</span>
            </button>

            <button
              type="button"
              onClick={onToggleSound}
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-theme bg-muted-theme transition hover:border-orange-500/60"
              title={soundEnabled ? 'Mute playful sound FX' : 'Enable playful sound FX'}
              aria-label={soundEnabled ? 'Mute sound effects' : 'Enable sound effects'}
            >
              {soundEnabled ? (
                <Volume2 className="h-4 w-4 text-emerald-500" />
              ) : (
                <VolumeX className="h-4 w-4 text-muted-theme" />
              )}
            </button>

            <button
              type="button"
              onClick={onToggleTheme}
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-theme bg-muted-theme transition hover:border-orange-500/60"
              title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            >
              {theme === 'dark' ? (
                <Sun className="h-4 w-4 text-amber-400" />
              ) : (
                <Moon className="h-4 w-4 text-zinc-700" />
              )}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile & Tablet Thumb Dock */}
      <nav
        aria-label="Mobile quick navigation"
        className="fixed bottom-3 left-1/2 z-40 flex -translate-x-1/2 items-center gap-1 rounded-2xl border border-theme bg-[var(--bg-card)]/92 p-1.5 shadow-xl backdrop-blur-md lg:hidden"
      >
        {MOBILE_DOCK.map((item) => {
          const Icon = item.icon;
          return (
            <a
              key={item.href}
              href={item.href}
              className="flex min-w-[54px] flex-col items-center justify-center gap-0.5 rounded-xl px-2 py-1.5 text-[10px] font-semibold text-muted-theme transition active:scale-95 hover:bg-muted-theme hover:text-[var(--text-primary)]"
            >
              <Icon className="h-4 w-4" />
              <span>{item.label}</span>
            </a>
          );
        })}
      </nav>
    </>
  );
}

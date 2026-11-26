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
      <header className="sticky top-0 z-40 border-b border-theme bg-[var(--bg-canvas)]/78 backdrop-blur-xl backdrop-saturate-150">
        <nav
          aria-label="Primary navigation"
          className="mx-auto flex h-13 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6"
        >
          <a
            href="#top"
            className="flex items-center gap-2.5 rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0071e3]"
          >
            <img
              src={PROFILE.avatarUrl}
              alt={PROFILE.name}
              className="h-7 w-7 rounded-full border border-theme object-cover"
            />
            <div className="flex items-baseline gap-2">
              <span className="font-display text-sm font-semibold tracking-tight">{PROFILE.firstName}</span>
              <span className="hidden items-center gap-1 font-mono text-[11px] text-muted-theme sm:inline-flex">
                <span className="inline-block h-1.5 w-1.5 rounded-full bg-emerald-500" />
                Pune · {istTime}
              </span>
            </div>
          </a>

          <div className="hidden items-center gap-6 lg:flex">
            {DESKTOP_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-xs font-medium text-muted-theme transition-colors hover:text-[var(--text-primary)]"
              >
                {item.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={onOpenCommand}
              className="flex h-8 items-center gap-1.5 rounded-full border border-theme bg-muted-theme px-3 font-mono text-[11px] font-medium text-muted-theme transition hover:text-[var(--text-primary)]"
              title="Open Command Palette (⌘K)"
              aria-label="Open Command Palette"
            >
              <Command className="h-3 w-3" />
              <span className="hidden sm:inline">⌘K</span>
            </button>

            <button
              type="button"
              onClick={onToggleSound}
              className="flex h-8 w-8 items-center justify-center rounded-full border border-theme bg-muted-theme transition hover:opacity-80"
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
              className="flex h-8 w-8 items-center justify-center rounded-full border border-theme bg-muted-theme transition hover:opacity-80"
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
      </header>

      {/* Mobile & Tablet Frosted Glass Dock */}
      <nav
        aria-label="Mobile quick navigation"
        className="fixed bottom-3 left-1/2 z-40 flex -translate-x-1/2 items-center gap-1 rounded-full border border-theme bg-[var(--bg-elevated)]/88 px-2 py-1.5 shadow-xl backdrop-blur-xl backdrop-saturate-150 lg:hidden"
      >
        {MOBILE_DOCK.map((item) => {
          const Icon = item.icon;
          return (
            <a
              key={item.href}
              href={item.href}
              className="flex min-w-[54px] flex-col items-center justify-center gap-0.5 rounded-full px-2.5 py-1 text-[10px] font-medium text-muted-theme transition active:scale-95 hover:text-[var(--text-primary)]"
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

import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Command,
  Copy,
  Moon,
  Search,
  Sparkles,
  Sun,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { PROFILE, PROJECTS, SOCIAL_CHANNELS } from '../data/profile';
import { sanitizeContactHref, sanitizeExternalUrl } from '../utils/security';

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  soundEnabled: boolean;
  onToggleSound: () => void;
  onNotify: (message: string) => void;
}

interface PaletteAction {
  id: string;
  label: string;
  category: string;
  run: () => void;
}

export function CommandPalette({
  open,
  onClose,
  theme,
  onToggleTheme,
  soundEnabled,
  onToggleSound,
  onNotify,
}: CommandPaletteProps) {
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const actions = useMemo<PaletteAction[]>(() => {
    const sections: PaletteAction[] = [
      { id: 'nav-top', label: 'Jump to Top / Hero', category: 'Navigate', run: () => { window.location.hash = '#top'; } },
      { id: 'nav-toybox', label: 'Jump to Playful Toybox', category: 'Navigate', run: () => { window.location.hash = '#toybox'; } },
      { id: 'nav-hobbies', label: 'Jump to Off-Clock Hobbies', category: 'Navigate', run: () => { window.location.hash = '#hobbies'; } },
      { id: 'nav-projects', label: 'Jump to Projects & GitHub', category: 'Navigate', run: () => { window.location.hash = '#projects'; } },
      { id: 'nav-journey', label: 'Jump to Experience & Skills', category: 'Navigate', run: () => { window.location.hash = '#journey'; } },
      { id: 'nav-connect', label: 'Jump to Direct Connect', category: 'Navigate', run: () => { window.location.hash = '#connect'; } },
    ];

    const utilities: PaletteAction[] = [
      {
        id: 'util-theme',
        label: `Switch to ${theme === 'dark' ? 'Light' : 'Dark'} Mode`,
        category: 'Settings',
        run: onToggleTheme,
      },
      {
        id: 'util-sound',
        label: `${soundEnabled ? 'Mute' : 'Enable'} Sound Effects`,
        category: 'Settings',
        run: onToggleSound,
      },
      {
        id: 'util-email',
        label: `Copy Email (${PROFILE.email})`,
        category: 'Quick Copy',
        run: () => {
          void navigator.clipboard?.writeText(PROFILE.email);
          onNotify('Email copied to clipboard!');
        },
      },
      {
        id: 'util-phone',
        label: `Copy Phone (${PROFILE.phoneDisplay})`,
        category: 'Quick Copy',
        run: () => {
          void navigator.clipboard?.writeText(PROFILE.phoneDisplay);
          onNotify('Phone number copied!');
        },
      },
      {
        id: 'util-confetti',
        label: 'Fire Confetti — DO WHAT YOU CAN’T',
        category: 'Fun',
        run: () => {
          try {
            void confetti({ particleCount: 70, spread: 75 });
          } catch {
            // Ignore in JSDOM.
          }
          onNotify('DO WHAT YOU CAN’T!');
        },
      },
    ];

    const socials: PaletteAction[] = SOCIAL_CHANNELS.map((s) => ({
      id: `soc-${s.id}`,
      label: `${s.label} — ${s.handle}`,
      category: 'Social',
      run: () => {
        const href = sanitizeContactHref(s.href);
        if (href.startsWith('https://')) {
          window.open(href, '_blank', 'noopener,noreferrer');
        } else {
          window.location.href = href;
        }
      },
    }));

    const projects: PaletteAction[] = PROJECTS.filter((p) => sanitizeExternalUrl(p.githubUrl || p.liveUrl)).map((p) => ({
      id: `proj-${p.id}`,
      label: `Open ${p.name}`,
      category: 'Project',
      run: () => {
        const target = sanitizeExternalUrl(p.liveUrl ?? p.githubUrl);
        if (target) window.open(target, '_blank', 'noopener,noreferrer');
      },
    }));

    return [...sections, ...utilities, ...socials, ...projects];
  }, [theme, soundEnabled, onToggleTheme, onToggleSound, onNotify]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions.slice(0, 12);
    return actions.filter(
      (a) => a.label.toLowerCase().includes(q) || a.category.toLowerCase().includes(q),
    );
  }, [actions, query]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Command palette"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-start justify-center bg-black/45 px-4 pt-20 backdrop-blur-md"
        >
          <motion.div
            initial={{ scale: 0.96, y: -10 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.96, y: -8 }}
            onClick={(e) => e.stopPropagation()}
            className="bento-elevated w-full max-w-lg overflow-hidden rounded-[26px] shadow-2xl"
          >
            <div className="flex items-center gap-2 border-b border-theme px-4 py-3">
              <Search className="h-4 w-4 text-muted-theme" />
              <input
                autoFocus
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search sections, socials, projects, actions…"
                aria-label="Command search"
                className="w-full bg-transparent text-sm focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close command palette"
                className="rounded-lg p-1 text-muted-theme hover:bg-muted-theme"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="max-h-80 overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <div className="p-6 text-center text-xs text-muted-theme">
                  No matching commands found.
                </div>
              ) : (
                filtered.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      item.run();
                      setQuery('');
                      onClose();
                    }}
                    className="flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-sm transition hover:bg-muted-theme"
                  >
                    <span className="flex items-center gap-2 font-medium">
                      {item.id === 'util-theme' &&
                        (theme === 'dark' ? <Sun className="h-4 w-4 text-amber-400" /> : <Moon className="h-4 w-4" />)}
                      {item.id === 'util-sound' &&
                        (soundEnabled ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />)}
                      {item.id.startsWith('util-email') || item.id.startsWith('util-phone') ? (
                        <Copy className="h-4 w-4 text-orange-500" />
                      ) : null}
                      {item.id === 'util-confetti' && <Sparkles className="h-4 w-4 text-amber-500" />}
                      {!item.id.startsWith('util-') && <Command className="h-3.5 w-3.5 text-muted-theme" />}
                      {item.label}
                    </span>
                    <span className="rounded-md bg-muted-theme px-2 py-0.5 font-mono text-[10px] text-muted-theme">
                      {item.category}
                    </span>
                  </button>
                ))
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

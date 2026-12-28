import { Suspense, lazy, useCallback, useEffect, useRef, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { ConnectSection } from './components/ConnectSection';
import { ExperienceSection } from './components/ExperienceSection';
import { HeroSection } from './components/HeroSection';
import { HobbiesSection } from './components/HobbiesSection';
import { Navbar } from './components/Navbar';
import { ProjectsSection } from './components/ProjectsSection';
import { Toast, type ToastPayload } from './components/Toast';
import { ToyboxSection } from './components/ToyboxSection';
import { PROFILE } from './data/profile';
import { FALLBACK_GITHUB_SNAPSHOT, fetchGitHubSnapshot, type GitHubSnapshot } from './services/github';

const loadCommandPalette = () =>
  import('./components/CommandPalette').then((m) => ({ default: m.CommandPalette }));

const CommandPalette = lazy(loadCommandPalette);

function getInitialTheme(): 'light' | 'dark' {
  if (typeof window === 'undefined') return 'light';
  try {
    const saved = window.localStorage.getItem('meet_shubham_theme');
    if (saved === 'dark' || saved === 'light') return saved;
  } catch {
    // Ignore storage read errors.
  }
  return 'light';
}

function getInitialSound(): boolean {
  if (typeof window === 'undefined') return true;
  try {
    const saved = window.localStorage.getItem('meet_shubham_sound');
    if (saved === 'false') return false;
    if (saved === 'true') return true;
  } catch {
    // Ignore storage read errors.
  }
  return true;
}

export function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>(getInitialTheme);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(getInitialSound);
  const [commandOpen, setCommandOpen] = useState(false);
  const [paletteMounted, setPaletteMounted] = useState(false);
  const [toast, setToast] = useState<ToastPayload | null>(null);
  const [github, setGithub] = useState<GitHubSnapshot>(FALLBACK_GITHUB_SNAPSHOT);
  const toastSeq = useRef(1);

  const notify = useCallback((text: string) => {
    setToast({ id: toastSeq.current++, text });
  }, []);

  const openCommand = useCallback(() => {
    setPaletteMounted(true);
    setCommandOpen(true);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const id = window.setTimeout(() => setToast(null), 2600);
    return () => window.clearTimeout(id);
  }, [toast]);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('dark', theme === 'dark');
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', theme === 'dark' ? '#000000' : '#ffffff');
    }
    try {
      window.localStorage.setItem('meet_shubham_theme', theme);
    } catch {
      // Ignore storage write errors.
    }
  }, [theme]);

  useEffect(() => {
    try {
      window.localStorage.setItem('meet_shubham_sound', String(soundEnabled));
    } catch {
      // Ignore storage write errors.
    }
  }, [soundEnabled]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteMounted(true);
        setCommandOpen((open) => !open);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, []);

  // Preload command palette chunk during browser idle time so Cmd+K opens instantaneously.
  useEffect(() => {
    const idleWin = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    if (typeof idleWin.requestIdleCallback === 'function') {
      const id = idleWin.requestIdleCallback(() => void loadCommandPalette(), { timeout: 2500 });
      return () => idleWin.cancelIdleCallback?.(id);
    }
    const id = window.setTimeout(() => void loadCommandPalette(), 1400);
    return () => window.clearTimeout(id);
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    void fetchGitHubSnapshot(controller.signal).then((snapshot) => {
      setGithub(snapshot);
    });
    return () => controller.abort();
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen pb-[calc(6rem+env(safe-area-inset-bottom))] lg:pb-14">
        <Navbar
          theme={theme}
          onToggleTheme={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
          soundEnabled={soundEnabled}
          onToggleSound={() => setSoundEnabled((s) => !s)}
          onOpenCommand={openCommand}
        />

        <main className="mx-auto mt-6 flex max-w-6xl flex-col gap-14 px-4 sm:mt-8 sm:gap-20 sm:px-6">
          <HeroSection soundEnabled={soundEnabled} onNotify={notify} />
          <ToyboxSection soundEnabled={soundEnabled} onNotify={notify} />
          <HobbiesSection soundEnabled={soundEnabled} />
          <ProjectsSection github={github} soundEnabled={soundEnabled} />
          <ExperienceSection soundEnabled={soundEnabled} />
          <ConnectSection soundEnabled={soundEnabled} onNotify={notify} />
        </main>

        <footer className="mx-auto mt-16 max-w-6xl border-t border-theme px-4 pt-6 sm:mt-20 sm:px-6">
          <div className="flex flex-col items-center justify-between gap-2 text-center text-xs text-muted-theme sm:flex-row sm:text-left">
            <div>
              © {new Date().getFullYear()} {PROFILE.name} · {PROFILE.location}
            </div>
            <div className="font-mono">
              “{PROFILE.motto}” · Press <kbd className="rounded bg-muted-theme px-1.5 py-0.5">⌘K</kbd>
            </div>
          </div>
        </footer>

        {paletteMounted && (
          <Suspense fallback={null}>
            <CommandPalette
              open={commandOpen}
              onClose={() => setCommandOpen(false)}
              theme={theme}
              onToggleTheme={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
              soundEnabled={soundEnabled}
              onToggleSound={() => setSoundEnabled((s) => !s)}
              onNotify={notify}
            />
          </Suspense>
        )}

        <Toast toast={toast} />
      </div>
    </MotionConfig>
  );
}

export default App;

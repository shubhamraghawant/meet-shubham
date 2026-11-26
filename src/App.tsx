import { useCallback, useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { CommandPalette } from './components/CommandPalette';
import { ConnectSection } from './components/ConnectSection';
import { ExperienceSection } from './components/ExperienceSection';
import { HeroSection } from './components/HeroSection';
import { HobbiesSection } from './components/HobbiesSection';
import { Navbar } from './components/Navbar';
import { ProjectsSection } from './components/ProjectsSection';
import { Toast } from './components/Toast';
import { ToyboxSection } from './components/ToyboxSection';
import { PROFILE } from './data/profile';
import { FALLBACK_GITHUB_SNAPSHOT, fetchGitHubSnapshot, type GitHubSnapshot } from './services/github';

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

export function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>(getInitialTheme);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [commandOpen, setCommandOpen] = useState(false);
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const [github, setGithub] = useState<GitHubSnapshot>(FALLBACK_GITHUB_SNAPSHOT);

  const notify = useCallback((message: string) => {
    setToastMsg(message);
  }, []);

  useEffect(() => {
    if (!toastMsg) return;
    const id = window.setTimeout(() => setToastMsg(null), 2600);
    return () => window.clearTimeout(id);
  }, [toastMsg]);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('dark', theme === 'dark');
    try {
      window.localStorage.setItem('meet_shubham_theme', theme);
    } catch {
      // Ignore storage write errors.
    }
  }, [theme]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCommandOpen((open) => !open);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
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
      <div className="min-h-screen pb-14">
        <Navbar
          theme={theme}
          onToggleTheme={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
          soundEnabled={soundEnabled}
          onToggleSound={() => setSoundEnabled((s) => !s)}
          onOpenCommand={() => setCommandOpen(true)}
        />

        <main className="mx-auto mt-5 flex max-w-6xl flex-col gap-12 px-3 sm:px-6">
          <HeroSection
            avatarUrl={github.avatarUrl}
            soundEnabled={soundEnabled}
            onNotify={notify}
          />
          <ToyboxSection soundEnabled={soundEnabled} onNotify={notify} />
          <HobbiesSection soundEnabled={soundEnabled} />
          <ProjectsSection github={github} soundEnabled={soundEnabled} />
          <ExperienceSection />
          <ConnectSection soundEnabled={soundEnabled} onNotify={notify} />
        </main>

        <footer className="mx-auto mt-14 max-w-6xl px-3 sm:px-6">
          <div className="bento-surface flex flex-col items-center justify-between gap-2 rounded-2xl px-5 py-4 text-xs text-muted-theme sm:flex-row">
            <div>
              © {new Date().getFullYear()} {PROFILE.name} · Built in {PROFILE.location}
            </div>
            <div className="font-mono">
              “{PROFILE.motto}” · Press <kbd className="rounded bg-muted-theme px-1.5 py-0.5">⌘K</kbd> anywhere
            </div>
          </div>
        </footer>

        <CommandPalette
          open={commandOpen}
          onClose={() => setCommandOpen(false)}
          theme={theme}
          onToggleTheme={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
          soundEnabled={soundEnabled}
          onToggleSound={() => setSoundEnabled((s) => !s)}
          onNotify={notify}
        />

        <Toast message={toastMsg} />
      </div>
    </MotionConfig>
  );
}

export default App;

import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowRight,
  ChevronDown,
  ChevronUp,
  Code2,
  ExternalLink,
  GitFork,
  Layers,
  Lock,
  Search,
  Star,
  X,
} from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/profile';
import type { GitHubSnapshot } from '../services/github';
import { sanitizeExternalUrl } from '../utils/security';
import { playTone } from '../utils/sound';
import { BentoCard } from './BentoCard';
import { GitHubIcon } from './icons/BrandIcons';

interface ProjectsSectionProps {
  github: GitHubSnapshot;
  soundEnabled: boolean;
}

const CATEGORIES = [
  { id: 'all', label: 'All' },
  { id: 'distributed', label: 'Backend' },
  { id: 'ai', label: 'AI & Lab' },
  { id: 'fullstack', label: 'Apps' },
  { id: 'creative', label: 'Native & 3D' },
] as const;

const SMOOTH_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function ProjectsSection({ github, soundEnabled }: ProjectsSectionProps) {
  const [activeCat, setActiveCat] = useState<(typeof CATEGORIES)[number]['id']>('all');
  const [query, setQuery] = useState('');
  const [showAll, setShowAll] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const lastTriggerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!selectedProject) return;
    lastTriggerRef.current = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        setSelectedProject(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevOverflow;
      lastTriggerRef.current?.focus?.();
    };
  }, [selectedProject]);

  const mergedProjects = useMemo(() => {
    const knownNames = new Set(PROJECTS.map((p) => p.id.toLowerCase()));
    const hiddenNames = new Set(['rentflow']);
    const dynamicExtras: ProjectItem[] = github.repos
      .filter(
        (r) =>
          !knownNames.has(r.name.toLowerCase()) &&
          !hiddenNames.has(r.name.toLowerCase()) &&
          r.name.toLowerCase() !== github.login.toLowerCase(),
      )
      .map((r) => ({
        id: r.name.toLowerCase(),
        name: r.name,
        tagline: `GitHub Repo · ${r.language}`,
        summary: r.description,
        category: 'fullstack',
        badge: 'GitHub Live',
        stack: [r.language],
        highlights: [`Synced from github.com/${github.login}/${r.name}`],
        architectureFlow: ['GitHub Source', r.language, r.homepage ? 'Live Site' : 'Repo'],
        githubUrl: r.url,
        liveUrl: r.homepage ?? undefined,
      }));

    return [...PROJECTS, ...dynamicExtras];
  }, [github]);

  const filteredProjects = useMemo(() => {
    const q = query.trim().toLowerCase();
    return mergedProjects.filter((project) => {
      const catOk = activeCat === 'all' || project.category === activeCat;
      if (!catOk) return false;
      if (!q) return true;
      return (
        project.name.toLowerCase().includes(q) ||
        project.tagline.toLowerCase().includes(q) ||
        project.summary.toLowerCase().includes(q) ||
        project.stack.some((s) => s.toLowerCase().includes(q))
      );
    });
  }, [mergedProjects, activeCat, query]);

  const isFiltered = activeCat !== 'all' || query.trim().length > 0;
  const visibleProjects =
    isFiltered || showAll ? filteredProjects : filteredProjects.slice(0, 6);

  const repoMetaById = useMemo(() => {
    const map = new Map<string, (typeof github.repos)[number]>();
    for (const r of github.repos) {
      map.set(r.name.toLowerCase(), r);
    }
    return map;
  }, [github]);

  return (
    <section id="projects" className="scroll-mt-20 space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-2">
        <div>
          <span className="font-mono text-[11px] font-medium uppercase tracking-widest text-[#0071e3] dark:text-[#2997ff]">
            GitHub & Craft
          </span>
          <h2 className="mt-1 font-display text-2xl font-semibold tracking-tight sm:text-3xl">
            Featured Projects.
          </h2>
        </div>
        <p className="text-xs text-muted-theme sm:text-sm">
          Tap <strong className="font-medium text-[var(--text-primary)]">Architecture</strong> on any build to inspect its system flow.
        </p>
      </div>

      {/* Minimal Live GitHub Strip */}
      <BentoCard className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center" tactile={false}>
        <div className="flex items-center gap-3.5">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-zinc-900 text-white dark:bg-white dark:text-zinc-950">
            <GitHubIcon className="h-5 w-5" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-display text-base font-semibold">github.com/{github.login}</span>
              <span className="rounded-full bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[10px] font-medium tabular-nums text-emerald-600 dark:text-emerald-300">
                {github.publicRepos} Public Repos
              </span>
            </div>
            <div className="mt-1 flex flex-wrap gap-1.5 font-mono text-[10px] text-muted-theme">
              {github.topLanguages.slice(0, 4).map((lang) => (
                <span key={lang.name} className="rounded-full bg-muted-theme px-2 py-0.5">
                  {lang.name}
                </span>
              ))}
            </div>
          </div>
        </div>

        {sanitizeExternalUrl(github.profileUrl) && (
          <a
            href={sanitizeExternalUrl(github.profileUrl) ?? '#'}
            target="_blank"
            rel="noopener noreferrer"
            className="tactile-press inline-flex min-h-[38px] items-center justify-center gap-1.5 rounded-full bg-zinc-900 px-4 py-2 text-xs font-medium text-white hover:bg-zinc-800 dark:bg-white dark:text-zinc-950"
          >
            <span>GitHub Profile</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        )}
      </BentoCard>

      {/* Apple Segmented Filter Pills + Search */}
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div
          className="inline-flex flex-wrap gap-1 self-start rounded-full bg-muted-theme p-1"
          role="tablist"
          aria-label="Filter projects by category"
        >
          {CATEGORIES.map((cat) => {
            const active = activeCat === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  playTone(soundEnabled, 520, 0.045);
                  setActiveCat(cat.id);
                }}
                className={`tactile-press relative min-h-[32px] rounded-full px-3.5 py-1 text-xs font-medium transition-colors ${
                  active ? 'text-[var(--text-primary)]' : 'text-muted-theme hover:text-[var(--text-primary)]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="project-filter-pill"
                    transition={{ type: 'spring', stiffness: 450, damping: 32 }}
                    className="bento-elevated absolute inset-0 rounded-full shadow-xs"
                  />
                )}
                <span className="relative z-10">{cat.label}</span>
              </button>
            );
          })}
        </div>

        <label className="relative flex items-center">
          <Search className="pointer-events-none absolute left-3.5 h-3.5 w-3.5 text-muted-theme" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search Kafka, Swift, React…"
            aria-label="Search projects"
            className="min-h-[38px] w-full rounded-full border border-theme bg-[var(--bg-card)] py-1.5 pl-9 pr-4 text-xs transition-colors focus:border-[#0071e3] focus:outline-none sm:w-56"
          />
        </label>
      </div>

      {/* Responsive 1 / 2 / 3 Column Project Grid */}
      {visibleProjects.length === 0 ? (
        <div className="bento-surface flex flex-col items-center justify-center gap-3 rounded-[28px] p-10 text-center">
          <p className="font-display text-base font-semibold">No matching projects found</p>
          <p className="text-xs text-muted-theme">Try clearing your search term or switching categories.</p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setActiveCat('all');
            }}
            className="tactile-press rounded-full bg-[#0071e3] px-4 py-1.5 text-xs font-medium text-white hover:bg-[#0077ed]"
          >
            Clear filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout" initial={false}>
            {visibleProjects.map((project, idx) => {
              const liveRepo = repoMetaById.get(project.id);
              const safeGithub = sanitizeExternalUrl(project.githubUrl ?? liveRepo?.url);
              const safeLive = sanitizeExternalUrl(project.liveUrl ?? liveRepo?.homepage);

              return (
                <motion.article
                  key={project.id}
                  layout="position"
                  initial={{ opacity: 0, y: 10, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{
                    duration: 0.28,
                    delay: Math.min(idx * 0.025, 0.12),
                    ease: SMOOTH_EASE,
                  }}
                  className="bento-surface bento-tactile flex flex-col justify-between gap-4 rounded-[28px] p-5 sm:p-6"
                >
                  <div className="space-y-2.5">
                    <div className="flex items-start justify-between gap-2">
                      <span className="inline-flex items-center gap-1 rounded-full bg-muted-theme px-2.5 py-0.5 font-mono text-[10px] font-medium text-muted-theme">
                        {project.visibilityNote ? <Lock className="h-3 w-3" /> : <Code2 className="h-3 w-3" />}
                        {project.badge}
                      </span>

                      {liveRepo && (
                        <div className="flex items-center gap-2 font-mono text-[11px] tabular-nums text-muted-theme">
                          <span className="inline-flex items-center gap-0.5">
                            <Star className="h-3 w-3 text-amber-500" />
                            {liveRepo.stars}
                          </span>
                          <span className="inline-flex items-center gap-0.5">
                            <GitFork className="h-3 w-3" />
                            {liveRepo.forks}
                          </span>
                        </div>
                      )}
                    </div>

                    <div>
                      <h3 className="font-display text-lg font-semibold tracking-tight">
                        {project.name}
                      </h3>
                      <p className="text-[11px] text-muted-theme">{project.tagline}</p>
                    </div>

                    <p className="line-clamp-2 text-xs leading-relaxed text-muted-theme">
                      {project.summary}
                    </p>

                    <div className="flex flex-wrap gap-1">
                      {project.stack.slice(0, 3).map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full bg-[var(--bg-elevated)] px-2.5 py-0.5 font-mono text-[10px] text-muted-theme"
                        >
                          {tech}
                        </span>
                      ))}
                      {project.stack.length > 3 && (
                        <span className="rounded-full bg-muted-theme px-2 py-0.5 font-mono text-[10px] text-muted-theme">
                          +{project.stack.length - 3}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 border-t border-theme pt-3.5">
                    <button
                      type="button"
                      onClick={() => {
                        playTone(soundEnabled, 590, 0.05);
                        setSelectedProject(project);
                      }}
                      className="tactile-press inline-flex min-h-[34px] items-center gap-1 rounded-full bg-[var(--bg-elevated)] px-3.5 py-1.5 text-xs font-medium hover:bg-[#0071e3] hover:text-white"
                    >
                      <Layers className="h-3.5 w-3.5" />
                      Architecture
                    </button>

                    <div className="flex items-center gap-1.5">
                      {safeLive && (
                        <a
                          href={safeLive}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="tactile-press inline-flex min-h-[34px] items-center gap-1 rounded-full bg-[#0071e3] px-3 py-1.5 text-xs font-medium text-white hover:bg-[#0077ed]"
                        >
                          <span>Live</span>
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      )}
                      {safeGithub && (
                        <a
                          href={safeGithub}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="tactile-press inline-flex min-h-[34px] items-center gap-1 rounded-full border border-theme px-3 py-1.5 text-xs font-medium hover:border-[var(--border-card-hover)]"
                        >
                          <GitHubIcon className="h-3.5 w-3.5" />
                          <span>Repo</span>
                        </a>
                      )}
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </div>
      )}

      {!isFiltered && filteredProjects.length > 6 && (
        <div className="flex justify-center pt-1">
          <button
            type="button"
            onClick={() => {
              playTone(soundEnabled, 510, 0.05);
              setShowAll((v) => !v);
            }}
            className="tactile-press inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-theme bg-[var(--bg-card)] px-5 py-2 text-xs font-medium hover:border-[var(--border-card-hover)]"
          >
            {showAll ? (
              <>
                <ChevronUp className="h-4 w-4" />
                Show Less
              </>
            ) : (
              <>
                <ChevronDown className="h-4 w-4" />
                Show All {filteredProjects.length} Projects (+{filteredProjects.length - 6} more)
              </>
            )}
          </button>
        </div>
      )}

      {/* Frosted Architecture Sheet Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`${selectedProject.name} architecture details`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18, ease: SMOOTH_EASE }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-3 backdrop-blur-md sm:p-4"
          >
            <motion.div
              initial={{ scale: 0.96, y: 12, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.96, y: 8, opacity: 0 }}
              transition={{ duration: 0.24, ease: SMOOTH_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="bento-elevated scrollbar-subtle max-h-[86vh] w-full max-w-2xl overscroll-contain overflow-y-auto rounded-[28px] p-6 shadow-2xl sm:p-7"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="font-mono text-[11px] font-medium uppercase text-[#0071e3] dark:text-[#2997ff]">
                    {selectedProject.badge}
                  </span>
                  <h3 className="mt-1 font-display text-xl font-semibold sm:text-2xl">
                    {selectedProject.name}
                  </h3>
                  <p className="text-xs text-muted-theme sm:text-sm">{selectedProject.tagline}</p>
                </div>
                <button
                  type="button"
                  autoFocus
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close modal"
                  className="tactile-press rounded-full border border-theme p-2 text-muted-theme hover:text-[var(--text-primary)]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-muted-theme">
                {selectedProject.summary}
              </p>

              <div className="mt-5 rounded-2xl border border-theme bg-[var(--bg-card)] p-4">
                <div className="mb-2.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-muted-theme">
                  System Flow
                </div>
                <div className="flex flex-wrap items-center gap-1.5">
                  {selectedProject.architectureFlow.map((node, index) => (
                    <div key={node} className="flex items-center gap-1.5">
                      <span className="rounded-full border border-theme bg-[var(--bg-elevated)] px-3 py-1 font-mono text-[11px] font-medium">
                        {node}
                      </span>
                      {index < selectedProject.architectureFlow.length - 1 && (
                        <ArrowRight className="h-3.5 w-3.5 text-muted-theme" />
                      )}
                    </div>
                  ))}
                </div>
              </div>

              <ul className="mt-5 space-y-2 text-xs sm:text-sm">
                {selectedProject.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0071e3]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-5 flex flex-wrap gap-1.5">
                {selectedProject.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full bg-muted-theme px-2.5 py-0.5 font-mono text-[11px]"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-6 flex flex-wrap justify-end gap-2">
                {sanitizeExternalUrl(selectedProject.liveUrl) && (
                  <a
                    href={sanitizeExternalUrl(selectedProject.liveUrl) ?? '#'}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="tactile-press inline-flex min-h-[38px] items-center gap-1.5 rounded-full bg-[#0071e3] px-4 py-2 text-xs font-medium text-white hover:bg-[#0077ed]"
                  >
                    <span>Open Live App</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
                {sanitizeExternalUrl(selectedProject.githubUrl) && (
                  <a
                    href={sanitizeExternalUrl(selectedProject.githubUrl) ?? '#'}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="tactile-press inline-flex min-h-[38px] items-center gap-1.5 rounded-full bg-zinc-900 px-4 py-2 text-xs font-medium text-white dark:bg-white dark:text-zinc-950"
                  >
                    <GitHubIcon className="h-4 w-4" />
                    <span>Source on GitHub</span>
                  </a>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

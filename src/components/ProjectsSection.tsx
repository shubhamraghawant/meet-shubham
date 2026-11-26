import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowRight,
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
  { id: 'all', label: 'All Builds' },
  { id: 'distributed', label: 'Distributed & Java' },
  { id: 'ai', label: 'AI & Automation' },
  { id: 'fullstack', label: 'Full-Stack & Apps' },
  { id: 'creative', label: 'Native & 3D' },
] as const;

export function ProjectsSection({ github, soundEnabled }: ProjectsSectionProps) {
  const [activeCat, setActiveCat] = useState<(typeof CATEGORIES)[number]['id']>('all');
  const [query, setQuery] = useState('');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const mergedProjects = useMemo(() => {
    const knownNames = new Set(PROJECTS.map((p) => p.id.toLowerCase()));
    const dynamicExtras: ProjectItem[] = github.repos
      .filter((r) => !knownNames.has(r.name.toLowerCase()) && r.name.toLowerCase() !== github.login.toLowerCase())
      .map((r) => ({
        id: r.name.toLowerCase(),
        name: r.name,
        tagline: `Live GitHub Repository · ${r.language}`,
        summary: r.description,
        category: 'fullstack',
        badge: 'GitHub Live',
        stack: [r.language],
        highlights: [`Synced directly from github.com/${github.login}/${r.name}`],
        architectureFlow: ['GitHub Source', r.language, r.homepage ? 'Live Deployment' : 'Repository'],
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

  const repoMetaById = useMemo(() => {
    const map = new Map<string, (typeof github.repos)[number]>();
    for (const r of github.repos) {
      map.set(r.name.toLowerCase(), r);
    }
    return map;
  }, [github]);

  const totalLangCount =
    github.topLanguages.reduce((sum, item) => sum + item.count, 0) || 1;

  return (
    <section id="projects" className="space-y-4">
      <div className="flex flex-wrap items-end justify-between gap-2">
        <div>
          <span className="font-mono text-xs font-semibold uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
            GitHub & Engineering Craft
          </span>
          <h2 className="font-display text-2xl font-bold tracking-tight sm:text-3xl">
            Projects & Live GitHub Profile
          </h2>
        </div>
        <p className="text-sm text-muted-theme">
          Click any project card to inspect its architecture flow & highlights.
        </p>
      </div>

      {/* Live GitHub Profile Summary Bento */}
      <BentoCard className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center" tactile={false}>
        <div className="flex items-center gap-3.5">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-zinc-900 text-white dark:bg-white dark:text-zinc-950">
            <GitHubIcon className="h-6 w-6" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="font-display text-lg font-bold">
                github.com/{github.login}
              </h3>
              <span
                className={`rounded-full px-2 py-0.5 font-mono text-[10px] font-semibold ${
                  github.source === 'live'
                    ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-300'
                    : 'bg-amber-500/15 text-amber-700 dark:text-amber-300'
                }`}
              >
                {github.source === 'live' ? '● Live API Synced' : '● Cached Snapshot'}
              </span>
            </div>
            <p className="text-xs text-muted-theme">
              {github.publicRepos} public repositories · Distributed Java systems, AI tooling, PWAs & native Swift experiments
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="flex flex-col gap-1">
            <div className="flex items-center gap-1.5 font-mono text-[11px] text-muted-theme">
              {github.topLanguages.map((lang) => (
                <span key={lang.name} className="rounded-md bg-muted-theme px-2 py-0.5 font-semibold">
                  {lang.name} ({Math.round((lang.count / totalLangCount) * 100)}%)
                </span>
              ))}
            </div>
          </div>

          {sanitizeExternalUrl(github.profileUrl) && (
            <a
              href={sanitizeExternalUrl(github.profileUrl) ?? '#'}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl bg-zinc-900 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-zinc-800 dark:bg-white dark:text-zinc-950"
            >
              <span>View GitHub Profile</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          )}
        </div>
      </BentoCard>

      {/* Filter Tabs + Search */}
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Filter projects by category">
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
                className={`relative rounded-xl px-3 py-1.5 text-xs font-semibold transition ${
                  active ? 'text-white dark:text-zinc-950' : 'border border-theme bg-[var(--bg-card)] text-muted-theme hover:text-[var(--text-primary)]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="project-filter-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 30 }}
                    className="absolute inset-0 rounded-xl bg-zinc-900 dark:bg-white"
                  />
                )}
                <span className="relative z-10">{cat.label}</span>
              </button>
            );
          })}
        </div>

        <label className="relative flex items-center">
          <Search className="pointer-events-none absolute left-3 h-3.5 w-3.5 text-muted-theme" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter by Kafka, Swift, React…"
            aria-label="Search projects"
            className="w-full rounded-xl border border-theme bg-[var(--bg-card)] py-1.5 pl-8 pr-3 text-xs focus:border-orange-500 focus:outline-none sm:w-60"
          />
        </label>
      </div>

      {/* Project Grid */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {filteredProjects.map((project, idx) => {
          const liveRepo = repoMetaById.get(project.id);
          const safeGithub = sanitizeExternalUrl(project.githubUrl ?? liveRepo?.url);
          const safeLive = sanitizeExternalUrl(project.liveUrl ?? liveRepo?.homepage);

          return (
            <motion.article
              key={project.id}
              layout
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.35, delay: Math.min(idx * 0.04, 0.2) }}
              className="bento-surface bento-tactile flex flex-col justify-between gap-4 rounded-3xl p-5"
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <span className="inline-flex items-center gap-1 rounded-full bg-orange-500/12 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-orange-600 dark:text-orange-300">
                    {project.visibilityNote ? <Lock className="h-3 w-3" /> : <Code2 className="h-3 w-3" />}
                    {project.badge}
                  </span>

                  {liveRepo && (
                    <div className="flex items-center gap-2 font-mono text-[11px] text-muted-theme">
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
                  <h3 className="font-display text-lg font-bold tracking-tight">
                    {project.name}
                  </h3>
                  <p className="text-xs font-medium text-muted-theme">{project.tagline}</p>
                </div>

                <p className="text-xs leading-relaxed text-muted-theme">{project.summary}</p>

                <div className="flex flex-wrap gap-1.5">
                  {project.stack.slice(0, 5).map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-theme bg-muted-theme px-2 py-0.5 font-mono text-[10px] font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.stack.length > 5 && (
                    <span className="rounded-lg bg-muted-theme px-2 py-0.5 font-mono text-[10px] text-muted-theme">
                      +{project.stack.length - 5}
                    </span>
                  )}
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-theme pt-3">
                <button
                  type="button"
                  onClick={() => {
                    playTone(soundEnabled, 590, 0.05);
                    setSelectedProject(project);
                  }}
                  className="inline-flex items-center gap-1 rounded-xl bg-muted-theme px-2.5 py-1.5 text-xs font-semibold transition hover:bg-orange-500 hover:text-zinc-950"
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
                      className="inline-flex items-center gap-1 rounded-xl bg-emerald-600 px-2.5 py-1.5 text-xs font-semibold text-white transition hover:bg-emerald-500"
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
                      className="inline-flex items-center gap-1 rounded-xl border border-theme px-2.5 py-1.5 text-xs font-semibold transition hover:border-orange-500"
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
      </div>

      {/* Interactive Architecture Deep-Dive Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`${selectedProject.name} architecture details`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs"
          >
            <motion.div
              initial={{ scale: 0.94, y: 16 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="bento-surface max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-3xl p-6"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="font-mono text-xs font-semibold uppercase text-orange-500">
                    {selectedProject.badge}
                  </span>
                  <h3 className="mt-1 font-display text-2xl font-bold">{selectedProject.name}</h3>
                  <p className="text-sm text-muted-theme">{selectedProject.tagline}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close modal"
                  className="rounded-xl border border-theme p-2 text-muted-theme hover:text-[var(--text-primary)]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-muted-theme">
                {selectedProject.summary}
              </p>

              {/* System Flow Diagram */}
              <div className="mt-5 rounded-2xl border border-theme bg-muted-theme/70 p-4">
                <div className="mb-2.5 font-mono text-[11px] font-bold uppercase tracking-wider text-muted-theme">
                  System & Data Flow
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  {selectedProject.architectureFlow.map((node, index) => (
                    <div key={node} className="flex items-center gap-2">
                      <span className="rounded-xl border border-theme bg-[var(--bg-card)] px-3 py-1.5 font-mono text-xs font-semibold">
                        {node}
                      </span>
                      {index < selectedProject.architectureFlow.length - 1 && (
                        <ArrowRight className="h-3.5 w-3.5 text-orange-500" />
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Engineering Highlights */}
              <div className="mt-5 space-y-2">
                <div className="font-mono text-[11px] font-bold uppercase tracking-wider text-muted-theme">
                  Key Engineering Highlights
                </div>
                <ul className="space-y-2 text-sm">
                  {selectedProject.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-orange-500" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-5 flex flex-wrap gap-1.5">
                {selectedProject.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-theme bg-muted-theme px-2.5 py-1 font-mono text-xs"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {selectedProject.visibilityNote && (
                <p className="mt-4 rounded-xl bg-amber-500/12 px-3 py-2 font-mono text-xs text-amber-700 dark:text-amber-300">
                  {selectedProject.visibilityNote}
                </p>
              )}

              <div className="mt-6 flex flex-wrap justify-end gap-2">
                {sanitizeExternalUrl(selectedProject.liveUrl) && (
                  <a
                    href={sanitizeExternalUrl(selectedProject.liveUrl) ?? '#'}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-semibold text-white"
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
                    className="inline-flex items-center gap-1.5 rounded-xl bg-zinc-900 px-4 py-2 text-xs font-semibold text-white dark:bg-white dark:text-zinc-950"
                  >
                    <GitHubIcon className="h-4 w-4" />
                    <span>Inspect Source on GitHub</span>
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

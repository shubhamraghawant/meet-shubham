import { useState } from 'react';
import { motion } from 'motion/react';
import { BookOpen, Cpu, ExternalLink, Headphones, Radio } from 'lucide-react';
import { BOOK_SHELF, PODCASTS, PROFILE, TECH_RADAR } from '../data/profile';
import { sanitizeContactHref, sanitizeExternalUrl } from '../utils/security';
import { playTone } from '../utils/sound';
import { BentoCard } from './BentoCard';

interface HobbiesSectionProps {
  soundEnabled: boolean;
}

export function HobbiesSection({ soundEnabled }: HobbiesSectionProps) {
  const [activeRadar, setActiveRadar] = useState<'hardware' | 'software' | 'ai'>('hardware');
  const [activePodcastIdx, setActivePodcastIdx] = useState(0);
  const [eqPlaying, setEqPlaying] = useState(true);
  const [selectedBookId, setSelectedBookId] = useState(BOOK_SHELF[0].id);

  const currentRadar = TECH_RADAR.find((g) => g.id === activeRadar) ?? TECH_RADAR[0];
  const currentPodcast = PODCASTS[activePodcastIdx];
  const currentBook = BOOK_SHELF.find((b) => b.id === selectedBookId) ?? BOOK_SHELF[0];

  const bookRecHref = sanitizeContactHref(
    `mailto:${PROFILE.email}?subject=${encodeURIComponent('Book Recommendation for Shubham')}`,
  );

  return (
    <section id="hobbies" className="space-y-4">
      <div className="flex flex-wrap items-end justify-between gap-2">
        <div>
          <span className="font-mono text-xs font-semibold uppercase tracking-widest text-violet-500">
            Hobbies & Curiosities
          </span>
          <h2 className="font-display text-2xl font-bold tracking-tight sm:text-3xl">
            Off the Clock
          </h2>
        </div>
        <p className="text-sm text-muted-theme">
          Consumer tech hardware, OS ecosystems, frontier AI, podcasts & books.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        {/* Tech Product & AI Radar */}
        <BentoCard className="flex flex-col justify-between gap-4 lg:col-span-5">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-orange-500">
                <Cpu className="h-4 w-4" />
                TECH PRODUCT RADAR
              </span>
            </div>
            <h3 className="font-display text-xl font-bold">
              Tracking Hardware, OS & AI Releases
            </h3>
            <p className="text-xs text-muted-theme">{currentRadar.subtitle}</p>

            <div className="flex flex-wrap gap-1.5">
              {TECH_RADAR.map((group) => (
                <button
                  key={group.id}
                  type="button"
                  onClick={() => {
                    playTone(soundEnabled, 540, 0.05);
                    setActiveRadar(group.id);
                  }}
                  className={`rounded-xl px-3 py-1.5 font-mono text-xs font-semibold transition ${
                    activeRadar === group.id
                      ? 'bg-zinc-900 text-white dark:bg-orange-500 dark:text-zinc-950'
                      : 'border border-theme bg-muted-theme text-muted-theme hover:text-[var(--text-primary)]'
                  }`}
                >
                  {group.label}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2.5">
            {currentRadar.items.map((item) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                className="rounded-2xl border border-theme bg-muted-theme/70 p-3"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-display text-sm font-bold">{item.title}</span>
                  <span className="rounded-md bg-[var(--bg-card)] px-2 py-0.5 font-mono text-[10px] font-semibold text-orange-500">
                    {item.tag}
                  </span>
                </div>
                <p className="mt-1 text-xs leading-relaxed text-muted-theme">{item.detail}</p>
              </motion.div>
            ))}
          </div>
        </BentoCard>

        {/* Podcast Deck */}
        <BentoCard className="flex flex-col justify-between gap-4 lg:col-span-4" delay={0.05}>
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-violet-500">
              <Headphones className="h-4 w-4" />
              PODCAST ROTATION
            </span>
            <button
              type="button"
              onClick={() => {
                playTone(soundEnabled, 480, 0.05);
                setEqPlaying((v) => !v);
              }}
              className="inline-flex items-center gap-1 rounded-lg border border-theme bg-muted-theme px-2 py-1 font-mono text-[11px]"
              aria-label={eqPlaying ? 'Pause visualizer' : 'Animate visualizer'}
            >
              <Radio className="h-3 w-3 text-rose-500" />
              {eqPlaying ? 'Live EQ' : 'Paused'}
            </button>
          </div>

          {/* Active Show Card */}
          <div className={`rounded-2xl bg-gradient-to-br p-4 text-white shadow-md ${currentPodcast.color}`}>
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="font-mono text-[11px] uppercase opacity-85">On Deck</div>
                <h3 className="mt-0.5 font-display text-lg font-bold leading-snug">
                  {currentPodcast.name}
                </h3>
                <p className="mt-0.5 text-xs opacity-90">{currentPodcast.hosts}</p>
              </div>
              <div className="flex h-7 items-end gap-1" aria-hidden="true">
                <span className={`w-1.5 origin-bottom rounded-full bg-white/90 ${eqPlaying ? 'h-6 animate-eq-1' : 'h-2'}`} />
                <span className={`w-1.5 origin-bottom rounded-full bg-white/90 ${eqPlaying ? 'h-7 animate-eq-2' : 'h-3'}`} />
                <span className={`w-1.5 origin-bottom rounded-full bg-white/90 ${eqPlaying ? 'h-5 animate-eq-3' : 'h-2'}`} />
                <span className={`w-1.5 origin-bottom rounded-full bg-white/90 ${eqPlaying ? 'h-6 animate-eq-4' : 'h-3'}`} />
              </div>
            </div>

            <p className="mt-3 text-xs leading-relaxed opacity-95">{currentPodcast.vibe}</p>

            <div className="mt-3 flex flex-wrap gap-1.5">
              {currentPodcast.topics.map((topic) => (
                <span
                  key={topic}
                  className="rounded-full bg-black/20 px-2.5 py-0.5 font-mono text-[10px] font-medium"
                >
                  {topic}
                </span>
              ))}
            </div>

            {sanitizeExternalUrl(currentPodcast.url) && (
              <a
                href={sanitizeExternalUrl(currentPodcast.url) ?? '#'}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-1 rounded-xl bg-white/20 px-3 py-1.5 text-xs font-semibold backdrop-blur-xs transition hover:bg-white/30"
              >
                <span>Open Show</span>
                <ExternalLink className="h-3 w-3" />
              </a>
            )}
          </div>

          {/* Switcher List */}
          <div className="space-y-1.5">
            {PODCASTS.map((pod, idx) => (
              <button
                key={pod.id}
                type="button"
                onClick={() => {
                  playTone(soundEnabled, 500 + idx * 50, 0.05);
                  setActivePodcastIdx(idx);
                }}
                className={`flex w-full items-center justify-between rounded-xl border px-3 py-2 text-left text-xs font-semibold transition ${
                  idx === activePodcastIdx
                    ? 'border-violet-500/60 bg-violet-500/10'
                    : 'border-theme bg-muted-theme/50 text-muted-theme hover:text-[var(--text-primary)]'
                }`}
              >
                <span className="truncate">{pod.name}</span>
                <span className="font-mono text-[10px] opacity-75">
                  {idx === activePodcastIdx ? 'Playing' : 'Select'}
                </span>
              </button>
            ))}
          </div>
        </BentoCard>

        {/* Interactive Bookworm Shelf */}
        <BentoCard className="flex flex-col justify-between gap-4 lg:col-span-3" delay={0.1}>
          <div>
            <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-emerald-600 dark:text-emerald-400">
              <BookOpen className="h-4 w-4" />
              BOOKWORM SHELF
            </span>
            <h3 className="mt-1 font-display text-lg font-bold">Tap a Spine</h3>
            <p className="text-xs text-muted-theme">
              Reading fuels how I design calm tools and resilient systems.
            </p>
          </div>

          <div className="flex h-36 items-end justify-center gap-2 rounded-2xl border border-theme bg-muted-theme/65 p-3">
            {BOOK_SHELF.map((book) => {
              const active = book.id === selectedBookId;
              return (
                <motion.button
                  key={book.id}
                  type="button"
                  onClick={() => {
                    playTone(soundEnabled, 580, 0.05, 'triangle');
                    setSelectedBookId(book.id);
                  }}
                  animate={{ y: active ? -10 : 0, rotate: active ? -3 : 0 }}
                  whileHover={{ y: -6 }}
                  aria-label={`Inspect reading topic ${book.title}`}
                  className={`flex h-28 w-11 flex-col items-center justify-center rounded-lg border border-zinc-900/20 px-1 shadow-sm ${book.spineColor} ${book.textColor}`}
                >
                  <span className="line-clamp-1 [writing-mode:vertical-rl] rotate-180 font-mono text-[10px] font-bold tracking-wide">
                    {book.title}
                  </span>
                </motion.button>
              );
            })}
          </div>

          <div className="rounded-2xl border border-theme bg-muted-theme/70 p-3">
            <div className="font-display text-sm font-bold">{currentBook.title}</div>
            <div className="text-[11px] font-medium text-orange-500">{currentBook.subtitle}</div>
            <p className="mt-1.5 text-xs leading-relaxed text-muted-theme">{currentBook.note}</p>
            <a
              href={bookRecHref}
              className="mt-2.5 inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-emerald-600 hover:underline dark:text-emerald-400"
            >
              Recommend your favorite book →
            </a>
          </div>
        </BentoCard>
      </div>
    </section>
  );
}

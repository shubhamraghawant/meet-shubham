import { useState } from 'react';
import { motion } from 'motion/react';
import { BookOpen, Cpu, ExternalLink, Headphones, Radio, Sparkles } from 'lucide-react';
import { BOOK_SHELF, CREATOR_VENTURES, PODCASTS, PROFILE, TECH_RADAR } from '../data/profile';
import { sanitizeContactHref, sanitizeExternalUrl } from '../utils/security';
import { playTone } from '../utils/sound';
import { BentoCard } from './BentoCard';

interface HobbiesSectionProps {
  soundEnabled: boolean;
}

export function HobbiesSection({ soundEnabled }: HobbiesSectionProps) {
  const [activeRadar, setActiveRadar] = useState<'desk' | 'hardware' | 'software' | 'ai'>('desk');
  const [activePodcastIdx, setActivePodcastIdx] = useState(0);
  const [eqPlaying, setEqPlaying] = useState(true);
  const [shelfTab, setShelfTab] = useState<'books' | 'ventures'>('books');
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
            Off the Clock
          </span>
          <h2 className="font-display text-2xl font-bold tracking-tight sm:text-3xl">
            Gear, Podcasts, Books & Ventures
          </h2>
        </div>
        <p className="text-xs text-muted-theme sm:text-sm">
          Tech launches, long-form podcasts, reading & side creations.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-12">
        {/* Card 1: Daily Gear & Tech Radar */}
        <BentoCard className="flex flex-col justify-between gap-3 lg:col-span-4">
          <div className="space-y-2.5">
            <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-orange-500">
              <Cpu className="h-4 w-4" />
              GEAR & TECH RADAR
            </span>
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
                  className={`min-h-[32px] rounded-xl px-2.5 py-1 font-mono text-[11px] font-semibold transition ${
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

          <div className="space-y-2">
            {currentRadar.items.map((item) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                className="rounded-2xl border border-theme bg-muted-theme/70 p-2.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-display text-xs font-bold sm:text-sm">{item.title}</span>
                  <span className="rounded-md bg-[var(--bg-card)] px-2 py-0.5 font-mono text-[10px] font-semibold text-orange-500">
                    {item.tag}
                  </span>
                </div>
                <p className="mt-0.5 text-[11px] text-muted-theme">{item.detail}</p>
              </motion.div>
            ))}
          </div>
        </BentoCard>

        {/* Card 2: Podcast Deck */}
        <BentoCard className="flex flex-col justify-between gap-3 lg:col-span-4" delay={0.05}>
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-violet-500">
              <Headphones className="h-4 w-4" />
              PODCAST DECK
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

          <div className={`rounded-2xl bg-gradient-to-br p-4 text-white shadow-md ${currentPodcast.color}`}>
            <div className="flex items-start justify-between gap-2">
              <div>
                <h3 className="font-display text-base font-bold leading-snug sm:text-lg">
                  {currentPodcast.name}
                </h3>
                <p className="mt-0.5 text-[11px] opacity-90">{currentPodcast.hosts}</p>
              </div>
              <div className="flex h-6 items-end gap-1" aria-hidden="true">
                <span className={`w-1.5 origin-bottom rounded-full bg-white/90 ${eqPlaying ? 'h-5 animate-eq-1' : 'h-2'}`} />
                <span className={`w-1.5 origin-bottom rounded-full bg-white/90 ${eqPlaying ? 'h-6 animate-eq-2' : 'h-3'}`} />
                <span className={`w-1.5 origin-bottom rounded-full bg-white/90 ${eqPlaying ? 'h-4 animate-eq-3' : 'h-2'}`} />
              </div>
            </div>

            <p className="mt-2.5 text-xs leading-relaxed opacity-95">{currentPodcast.vibe}</p>

            <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap gap-1">
                {currentPodcast.topics.map((topic) => (
                  <span key={topic} className="rounded-full bg-black/20 px-2 py-0.5 font-mono text-[10px]">
                    {topic}
                  </span>
                ))}
              </div>
              {sanitizeExternalUrl(currentPodcast.url) && (
                <a
                  href={sanitizeExternalUrl(currentPodcast.url) ?? '#'}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-xl bg-white/20 px-2.5 py-1 text-[11px] font-semibold hover:bg-white/30"
                >
                  Open
                  <ExternalLink className="h-3 w-3" />
                </a>
              )}
            </div>
          </div>

          <div className="grid grid-cols-3 gap-1.5">
            {PODCASTS.map((pod, idx) => (
              <button
                key={pod.id}
                type="button"
                onClick={() => {
                  playTone(soundEnabled, 500 + idx * 50, 0.05);
                  setActivePodcastIdx(idx);
                }}
                className={`min-h-[36px] truncate rounded-xl border px-2 py-1.5 text-[11px] font-semibold transition ${
                  idx === activePodcastIdx
                    ? 'border-violet-500/60 bg-violet-500/12'
                    : 'border-theme bg-muted-theme/50 text-muted-theme hover:text-[var(--text-primary)]'
                }`}
              >
                {pod.id === 'waveform' ? 'Waveform' : pod.id === 'vergecast' ? 'Vergecast' : 'Gurman'}
              </button>
            ))}
          </div>
        </BentoCard>

        {/* Card 3: Books & Side Ventures Switcher */}
        <BentoCard className="flex flex-col justify-between gap-3 md:col-span-2 lg:col-span-4" delay={0.1}>
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-emerald-600 dark:text-emerald-400">
              {shelfTab === 'books' ? <BookOpen className="h-4 w-4" /> : <Sparkles className="h-4 w-4" />}
              {shelfTab === 'books' ? 'BOOKWORM SHELF' : 'CREATOR LAB'}
            </span>
            <div className="flex rounded-xl border border-theme bg-muted-theme p-0.5 font-mono text-[11px]">
              <button
                type="button"
                onClick={() => setShelfTab('books')}
                className={`rounded-lg px-2.5 py-1 ${shelfTab === 'books' ? 'bg-[var(--bg-card)] font-bold shadow-xs' : 'text-muted-theme'}`}
              >
                Books
              </button>
              <button
                type="button"
                onClick={() => setShelfTab('ventures')}
                className={`rounded-lg px-2.5 py-1 ${shelfTab === 'ventures' ? 'bg-[var(--bg-card)] font-bold shadow-xs' : 'text-muted-theme'}`}
              >
                Ventures
              </button>
            </div>
          </div>

          {shelfTab === 'books' ? (
            <>
              <div className="flex h-28 items-end justify-center gap-2 rounded-2xl border border-theme bg-muted-theme/65 p-2.5">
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
                      animate={{ y: active ? -8 : 0, rotate: active ? -3 : 0 }}
                      whileHover={{ y: -5 }}
                      aria-label={`Inspect reading topic ${book.title}`}
                      className={`flex h-22 w-11 flex-col items-center justify-center rounded-lg border border-zinc-900/20 px-1 shadow-xs ${book.spineColor} ${book.textColor}`}
                    >
                      <span className="line-clamp-1 [writing-mode:vertical-rl] rotate-180 font-mono text-[10px] font-bold">
                        {book.title}
                      </span>
                    </motion.button>
                  );
                })}
              </div>

              <div className="rounded-2xl border border-theme bg-muted-theme/70 p-3">
                <div className="font-display text-sm font-bold">{currentBook.title}</div>
                <p className="mt-1 text-xs leading-relaxed text-muted-theme">{currentBook.note}</p>
                <a
                  href={bookRecHref}
                  className="mt-2 inline-flex font-mono text-[11px] font-semibold text-emerald-600 hover:underline dark:text-emerald-400"
                >
                  Recommend a book →
                </a>
              </div>
            </>
          ) : (
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-1">
              {CREATOR_VENTURES.map((v) => (
                <div key={v.id} className={`rounded-2xl border p-2.5 ${v.accent}`}>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-display text-xs font-bold sm:text-sm">{v.name}</span>
                    <span className="rounded-md bg-[var(--bg-card)] px-2 py-0.5 font-mono text-[10px] font-semibold">
                      {v.badge}
                    </span>
                  </div>
                  <p className="mt-0.5 text-[11px] text-muted-theme">{v.summary}</p>
                </div>
              ))}
            </div>
          )}
        </BentoCard>
      </div>
    </section>
  );
}

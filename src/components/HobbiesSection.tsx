import { memo, useState } from 'react';
import { motion } from 'motion/react';
import { BookOpen, Cpu, ExternalLink, Headphones, Radio, Sparkles } from 'lucide-react';
import { BOOK_SHELF, CREATOR_VENTURES, PODCASTS, PROFILE, TECH_RADAR } from '../data/profile';
import { sanitizeContactHref, sanitizeExternalUrl } from '../utils/security';
import { playTone } from '../utils/sound';
import { BentoCard } from './BentoCard';

interface HobbiesSectionProps {
  soundEnabled: boolean;
}

const SNAPPY_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
const PILL_SPRING = { type: 'spring' as const, stiffness: 580, damping: 38, mass: 0.65 };

export const HobbiesSection = memo(function HobbiesSection({ soundEnabled }: HobbiesSectionProps) {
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
    <section id="hobbies" className="scroll-mt-20 space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-2">
        <div>
          <span className="font-mono text-[11px] font-medium uppercase tracking-widest text-[#0071e3] dark:text-[#2997ff]">
            Off the Clock
          </span>
          <h2 className="mt-1 font-display text-2xl font-semibold tracking-tight sm:text-3xl">
            Gear, Podcasts, Books & Ventures.
          </h2>
        </div>
        <p className="text-xs text-muted-theme sm:text-sm">
          Tech launches, long-form podcasts, reading & side creations.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-12">
        {/* Card 1: Daily Gear & Tech Radar */}
        <BentoCard className="flex flex-col justify-between gap-4 lg:col-span-4">
          <div className="space-y-3">
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-medium text-muted-theme">
              <Cpu className="h-3.5 w-3.5 text-[#0071e3] dark:text-[#2997ff]" />
              GEAR & TECH RADAR
            </span>
            <p className="text-xs text-muted-theme">{currentRadar.subtitle}</p>

            <div
              className="inline-flex flex-wrap gap-1 rounded-full bg-muted-theme p-1"
              role="tablist"
              aria-label="Tech radar categories"
            >
              {TECH_RADAR.map((group) => {
                const active = activeRadar === group.id;
                return (
                  <button
                    key={group.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => {
                      playTone(soundEnabled, 540, 0.05);
                      setActiveRadar(group.id);
                    }}
                    className={`tactile-press relative rounded-full px-2.5 py-1 font-mono text-[10px] font-medium transition-colors duration-150 ${
                      active ? 'text-[var(--text-primary)]' : 'text-muted-theme hover:text-[var(--text-primary)]'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="radar-pill"
                        transition={PILL_SPRING}
                        className="bento-elevated absolute inset-0 rounded-full shadow-xs"
                      />
                    )}
                    <span className="relative z-10">{group.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <motion.div
            key={activeRadar}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.16, ease: SNAPPY_EASE }}
            className="space-y-2"
          >
            {currentRadar.items.map((item) => (
              <div key={item.title} className="bento-elevated rounded-2xl p-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-display text-xs font-semibold sm:text-sm">{item.title}</span>
                  <span className="rounded-full bg-muted-theme px-2 py-0.5 font-mono text-[10px] text-muted-theme">
                    {item.tag}
                  </span>
                </div>
                <p className="mt-1 text-[11px] text-muted-theme">{item.detail}</p>
              </div>
            ))}
          </motion.div>
        </BentoCard>

        {/* Card 2: Podcast Deck */}
        <BentoCard className="flex flex-col justify-between gap-4 lg:col-span-4" delay={0.03}>
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-medium text-muted-theme">
              <Headphones className="h-3.5 w-3.5 text-[#0071e3] dark:text-[#2997ff]" />
              PODCAST DECK
            </span>
            <button
              type="button"
              onClick={() => {
                playTone(soundEnabled, 480, 0.05);
                setEqPlaying((v) => !v);
              }}
              className="tactile-press inline-flex items-center gap-1 rounded-full border border-theme bg-[var(--bg-elevated)] px-2.5 py-1 font-mono text-[10px]"
              aria-label={eqPlaying ? 'Pause visualizer' : 'Animate visualizer'}
            >
              <Radio className="h-3 w-3 text-emerald-500" />
              {eqPlaying ? 'Live EQ' : 'Paused'}
            </button>
          </div>

          <motion.div
            key={currentPodcast.id}
            initial={{ opacity: 0.78, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.16, ease: SNAPPY_EASE }}
            className={`rounded-2xl bg-gradient-to-br p-4 text-white shadow-sm ${currentPodcast.color}`}
          >
            <div className="flex items-start justify-between gap-2">
              <div>
                <h3 className="font-display text-base font-semibold leading-snug sm:text-lg">
                  {currentPodcast.name}
                </h3>
                <p className="mt-0.5 text-[11px] opacity-75">{currentPodcast.hosts}</p>
              </div>
              <div className="flex h-6 items-end gap-1" aria-hidden="true">
                <span className={`w-1 origin-bottom rounded-full bg-white/85 ${eqPlaying ? 'h-5 animate-eq-1' : 'h-2'}`} />
                <span className={`w-1 origin-bottom rounded-full bg-white/85 ${eqPlaying ? 'h-6 animate-eq-2' : 'h-3'}`} />
                <span className={`w-1 origin-bottom rounded-full bg-white/85 ${eqPlaying ? 'h-4 animate-eq-3' : 'h-2'}`} />
              </div>
            </div>

            <p className="mt-3 text-xs leading-relaxed opacity-85">{currentPodcast.vibe}</p>

            <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap gap-1">
                {currentPodcast.topics.map((topic) => (
                  <span key={topic} className="rounded-full bg-white/12 px-2.5 py-0.5 font-mono text-[10px]">
                    {topic}
                  </span>
                ))}
              </div>
              {sanitizeExternalUrl(currentPodcast.url) && (
                <a
                  href={sanitizeExternalUrl(currentPodcast.url) ?? '#'}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="tactile-press inline-flex items-center gap-1 rounded-full bg-white/18 px-3 py-1 text-[11px] font-medium hover:bg-white/28"
                >
                  Open
                  <ExternalLink className="h-3 w-3" />
                </a>
              )}
            </div>
          </motion.div>

          <div
            className="grid grid-cols-3 gap-1 rounded-full bg-muted-theme p-1"
            role="tablist"
            aria-label="Podcast selection"
          >
            {PODCASTS.map((pod, idx) => {
              const active = idx === activePodcastIdx;
              return (
                <button
                  key={pod.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    playTone(soundEnabled, 500 + idx * 50, 0.05);
                    setActivePodcastIdx(idx);
                  }}
                  className={`tactile-press relative min-h-[34px] truncate rounded-full px-2 py-1 text-[11px] font-medium transition-colors duration-150 ${
                    active ? 'text-[var(--text-primary)]' : 'text-muted-theme hover:text-[var(--text-primary)]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="podcast-pill"
                      transition={PILL_SPRING}
                      className="bento-elevated absolute inset-0 rounded-full shadow-xs"
                    />
                  )}
                  <span className="relative z-10">
                    {pod.id === 'waveform' ? 'Waveform' : pod.id === 'vergecast' ? 'Vergecast' : 'Gurman'}
                  </span>
                </button>
              );
            })}
          </div>
        </BentoCard>

        {/* Card 3: Books & Side Ventures Switcher */}
        <BentoCard className="flex flex-col justify-between gap-4 md:col-span-2 lg:col-span-4" delay={0.05}>
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-medium text-muted-theme">
              {shelfTab === 'books' ? (
                <BookOpen className="h-3.5 w-3.5 text-[#0071e3] dark:text-[#2997ff]" />
              ) : (
                <Sparkles className="h-3.5 w-3.5 text-[#0071e3] dark:text-[#2997ff]" />
              )}
              {shelfTab === 'books' ? 'BOOKWORM SHELF' : 'CREATOR LAB'}
            </span>
            <div
              className="flex rounded-full bg-muted-theme p-1 font-mono text-[10px]"
              role="tablist"
              aria-label="Books and creator ventures"
            >
              {(['books', 'ventures'] as const).map((tab) => {
                const active = shelfTab === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => {
                      playTone(soundEnabled, 530, 0.045);
                      setShelfTab(tab);
                    }}
                    className={`tactile-press relative rounded-full px-2.5 py-1 transition-colors duration-150 ${
                      active ? 'font-semibold text-[var(--text-primary)]' : 'text-muted-theme'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="shelf-pill"
                        transition={PILL_SPRING}
                        className="bento-elevated absolute inset-0 rounded-full shadow-xs"
                      />
                    )}
                    <span className="relative z-10 capitalize">{tab}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <motion.div
            key={shelfTab}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.16, ease: SNAPPY_EASE }}
            className="flex flex-col gap-4"
          >
            {shelfTab === 'books' ? (
              <>
                <div className="bento-elevated flex h-28 items-end justify-center gap-2 rounded-2xl p-2.5">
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
                        animate={{ y: active ? -8 : 0, rotate: active ? -2 : 0 }}
                        whileHover={{ y: -5 }}
                        whileTap={{ scale: 0.96 }}
                        transition={{ type: 'spring', stiffness: 460, damping: 28 }}
                        aria-label={`Inspect reading topic ${book.title}`}
                        className={`flex h-22 w-11 flex-col items-center justify-center rounded-lg px-1 shadow-xs ${book.spineColor} ${book.textColor}`}
                      >
                        <span className="line-clamp-1 [writing-mode:vertical-rl] rotate-180 font-mono text-[10px] font-semibold">
                          {book.title}
                        </span>
                      </motion.button>
                    );
                  })}
                </div>

                <motion.div
                  key={currentBook.id}
                  initial={{ opacity: 0, y: 3 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.14, ease: SNAPPY_EASE }}
                  className="bento-elevated rounded-2xl p-3.5"
                >
                  <div className="font-display text-sm font-semibold">{currentBook.title}</div>
                  <p className="mt-1 text-xs leading-relaxed text-muted-theme">{currentBook.note}</p>
                  <a
                    href={bookRecHref}
                    className="mt-2 inline-flex font-mono text-[11px] font-medium text-[#0071e3] hover:underline dark:text-[#2997ff]"
                  >
                    Recommend a book →
                  </a>
                </motion.div>
              </>
            ) : (
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-1">
                {CREATOR_VENTURES.map((v) => (
                  <div key={v.id} className={`rounded-2xl border p-3 ${v.accent}`}>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-display text-xs font-semibold sm:text-sm">{v.name}</span>
                      <span className="rounded-full bg-muted-theme px-2 py-0.5 font-mono text-[10px] text-muted-theme">
                        {v.badge}
                      </span>
                    </div>
                    <p className="mt-0.5 text-[11px] text-muted-theme">{v.summary}</p>
                  </div>
                ))}
              </div>
            )}
          </motion.div>
        </BentoCard>
      </div>
    </section>
  );
});

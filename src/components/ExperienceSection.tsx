import { memo, useState } from 'react';
import { motion } from 'motion/react';
import { Award, Briefcase, GraduationCap, Wrench } from 'lucide-react';
import { CERTIFICATIONS, EDUCATION, EXPERIENCE, RECOGNITION, SKILL_GROUPS } from '../data/profile';
import { playTone } from '../utils/sound';
import { BentoCard } from './BentoCard';

interface ExperienceSectionProps {
  soundEnabled?: boolean;
}

const SNAPPY_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
const PILL_SPRING = { type: 'spring' as const, stiffness: 580, damping: 38, mass: 0.65 };

export const ExperienceSection = memo(function ExperienceSection({ soundEnabled = true }: ExperienceSectionProps) {
  const [careerTab, setCareerTab] = useState<'work' | 'edu'>('work');
  const [rightTab, setRightTab] = useState<'skills' | 'praise'>('skills');

  return (
    <section id="journey" className="scroll-mt-20 space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-2">
        <div>
          <span className="font-mono text-[11px] font-medium uppercase tracking-widest text-[#0071e3] dark:text-[#2997ff]">
            Track Record
          </span>
          <h2 className="mt-1 font-display text-2xl font-semibold tracking-tight sm:text-3xl">
            Experience & Toolkit.
          </h2>
        </div>
        <p className="text-xs text-muted-theme sm:text-sm">
          4+ years in distributed Java systems, cloud & AI engineering.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-12">
        {/* Card 1: Career / Education Tabs */}
        <BentoCard className="space-y-4 lg:col-span-7">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-medium uppercase text-muted-theme">
              {careerTab === 'work' ? (
                <Briefcase className="h-3.5 w-3.5 text-[#0071e3] dark:text-[#2997ff]" />
              ) : (
                <GraduationCap className="h-3.5 w-3.5 text-[#0071e3] dark:text-[#2997ff]" />
              )}
              {careerTab === 'work' ? 'Work Timeline' : 'Education & Certs'}
            </span>
            <div
              className="flex rounded-full bg-muted-theme p-1 font-mono text-[10px]"
              role="tablist"
              aria-label="Career and education"
            >
              {([
                { id: 'work', label: 'Work' },
                { id: 'edu', label: 'Edu & Certs' },
              ] as const).map((tab) => {
                const active = careerTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => {
                      playTone(soundEnabled, 520, 0.045);
                      setCareerTab(tab.id);
                    }}
                    className={`tactile-press relative rounded-full px-3 py-1 transition-colors duration-150 ${
                      active ? 'font-semibold text-[var(--text-primary)]' : 'text-muted-theme'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="career-pill"
                        transition={PILL_SPRING}
                        className="bento-elevated absolute inset-0 rounded-full shadow-xs"
                      />
                    )}
                    <span className="relative z-10">{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <motion.div
            key={careerTab}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.16, ease: SNAPPY_EASE }}
          >
            {careerTab === 'work' ? (
              <div className="space-y-2.5">
                {EXPERIENCE.map((item) => (
                  <div key={item.id} className="bento-elevated rounded-2xl p-4">
                    <div className="flex flex-wrap items-center justify-between gap-1.5">
                      <h3 className="font-display text-sm font-semibold sm:text-base">{item.role}</h3>
                      <span className="rounded-full bg-muted-theme px-2.5 py-0.5 font-mono text-[10px] font-medium tabular-nums text-muted-theme">
                        {item.period}
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-muted-theme">{item.summary}</p>
                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      {item.metrics.map((metric) => (
                        <span
                          key={metric}
                          className="rounded-full bg-muted-theme px-2.5 py-0.5 font-mono text-[10px] font-medium"
                        >
                          {metric}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="space-y-3">
                {EDUCATION.map((edu) => (
                  <div key={edu.degree} className="bento-elevated rounded-2xl p-4">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-display text-sm font-semibold">{edu.degree}</h3>
                      <span className="font-mono text-[10px] tabular-nums text-muted-theme">{edu.period}</span>
                    </div>
                    <p className="mt-0.5 text-xs font-medium text-[#0071e3] dark:text-[#2997ff]">{edu.school}</p>
                    <p className="mt-1 text-xs text-muted-theme">{edu.note}</p>
                  </div>
                ))}
                <div className="bento-elevated rounded-2xl p-4">
                  <div className="mb-2 font-mono text-[10px] font-semibold uppercase text-muted-theme">
                    Certifications
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {CERTIFICATIONS.map((cert) => (
                      <span
                        key={cert}
                        className="rounded-full bg-muted-theme px-2.5 py-1 font-mono text-[10px] font-medium"
                      >
                        {cert}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        </BentoCard>

        {/* Card 2: Toolkit / Recognition Tabs */}
        <BentoCard className="space-y-4 lg:col-span-5" delay={0.03}>
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-medium uppercase text-muted-theme">
              {rightTab === 'skills' ? (
                <Wrench className="h-3.5 w-3.5 text-[#0071e3] dark:text-[#2997ff]" />
              ) : (
                <Award className="h-3.5 w-3.5 text-[#0071e3] dark:text-[#2997ff]" />
              )}
              {rightTab === 'skills' ? 'Tech Stack' : 'Recognition'}
            </span>
            <div
              className="flex rounded-full bg-muted-theme p-1 font-mono text-[10px]"
              role="tablist"
              aria-label="Stack and recognition"
            >
              {([
                { id: 'skills', label: 'Stack' },
                { id: 'praise', label: 'Feedback' },
              ] as const).map((tab) => {
                const active = rightTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => {
                      playTone(soundEnabled, 540, 0.045);
                      setRightTab(tab.id);
                    }}
                    className={`tactile-press relative rounded-full px-3 py-1 transition-colors duration-150 ${
                      active ? 'font-semibold text-[var(--text-primary)]' : 'text-muted-theme'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="right-pill"
                        transition={PILL_SPRING}
                        className="bento-elevated absolute inset-0 rounded-full shadow-xs"
                      />
                    )}
                    <span className="relative z-10">{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <motion.div
            key={rightTab}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.16, ease: SNAPPY_EASE }}
          >
            {rightTab === 'skills' ? (
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-1">
                {SKILL_GROUPS.map((group) => (
                  <div key={group.group} className="bento-elevated rounded-2xl p-3.5">
                    <h3 className="font-mono text-[10px] font-semibold uppercase tracking-wider text-muted-theme">
                      {group.group}
                    </h3>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {group.items.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-full bg-muted-theme px-2.5 py-0.5 font-mono text-[11px] font-medium"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="space-y-2.5">
                {RECOGNITION.map((rec) => (
                  <div key={rec.source} className="bento-elevated rounded-2xl p-4">
                    <div className="font-mono text-[11px] font-semibold text-[#0071e3] dark:text-[#2997ff]">
                      {rec.source}
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-muted-theme">{rec.quote}</p>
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

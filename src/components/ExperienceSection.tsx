import { useState } from 'react';
import { Award, Briefcase, GraduationCap, Wrench } from 'lucide-react';
import { CERTIFICATIONS, EDUCATION, EXPERIENCE, RECOGNITION, SKILL_GROUPS } from '../data/profile';
import { BentoCard } from './BentoCard';

export function ExperienceSection() {
  const [careerTab, setCareerTab] = useState<'work' | 'edu'>('work');
  const [rightTab, setRightTab] = useState<'skills' | 'praise'>('skills');

  return (
    <section id="journey" className="space-y-4">
      <div className="flex flex-wrap items-end justify-between gap-2">
        <div>
          <span className="font-mono text-xs font-semibold uppercase tracking-widest text-sky-500">
            Track Record
          </span>
          <h2 className="font-display text-2xl font-bold tracking-tight sm:text-3xl">
            Experience & Toolkit
          </h2>
        </div>
        <p className="text-xs text-muted-theme sm:text-sm">
          4+ years in distributed Java systems, cloud & AI engineering.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-12">
        {/* Card 1: Career / Education Tabs */}
        <BentoCard className="space-y-3 lg:col-span-7">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase text-sky-500">
              {careerTab === 'work' ? <Briefcase className="h-4 w-4" /> : <GraduationCap className="h-4 w-4" />}
              {careerTab === 'work' ? 'Work Timeline' : 'Education & Certs'}
            </span>
            <div className="flex rounded-xl border border-theme bg-muted-theme p-0.5 font-mono text-[11px]">
              <button
                type="button"
                onClick={() => setCareerTab('work')}
                className={`rounded-lg px-2.5 py-1 ${careerTab === 'work' ? 'bg-[var(--bg-card)] font-bold shadow-xs' : 'text-muted-theme'}`}
              >
                Work
              </button>
              <button
                type="button"
                onClick={() => setCareerTab('edu')}
                className={`rounded-lg px-2.5 py-1 ${careerTab === 'edu' ? 'bg-[var(--bg-card)] font-bold shadow-xs' : 'text-muted-theme'}`}
              >
                Edu & Certs
              </button>
            </div>
          </div>

          {careerTab === 'work' ? (
            <div className="space-y-2.5">
              {EXPERIENCE.map((item) => (
                <div key={item.id} className="rounded-2xl border border-theme bg-muted-theme/60 p-3.5">
                  <div className="flex flex-wrap items-center justify-between gap-1.5">
                    <h3 className="font-display text-sm font-bold sm:text-base">{item.role}</h3>
                    <span className="rounded-lg bg-[var(--bg-card)] px-2 py-0.5 font-mono text-[10px] font-semibold text-orange-500">
                      {item.period}
                    </span>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-muted-theme">{item.summary}</p>
                  <div className="mt-2 flex flex-wrap gap-1">
                    {item.metrics.map((metric) => (
                      <span
                        key={metric}
                        className="rounded-full border border-theme bg-[var(--bg-card)] px-2 py-0.5 font-mono text-[10px] font-semibold"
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
                <div key={edu.degree} className="rounded-2xl border border-theme bg-muted-theme/60 p-3.5">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-display text-sm font-bold">{edu.degree}</h3>
                    <span className="font-mono text-[10px] text-muted-theme">{edu.period}</span>
                  </div>
                  <p className="text-xs font-medium text-orange-500">{edu.school}</p>
                  <p className="mt-1 text-xs text-muted-theme">{edu.note}</p>
                </div>
              ))}
              <div className="rounded-2xl border border-theme bg-muted-theme/60 p-3.5">
                <div className="mb-2 font-mono text-[11px] font-bold text-violet-500">
                  CERTIFICATIONS
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {CERTIFICATIONS.map((cert) => (
                    <span
                      key={cert}
                      className="rounded-xl border border-theme bg-[var(--bg-card)] px-2.5 py-1 font-mono text-[10px] font-medium"
                    >
                      {cert}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )}
        </BentoCard>

        {/* Card 2: Toolkit / Recognition Tabs */}
        <BentoCard className="space-y-3 lg:col-span-5" delay={0.05}>
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase text-orange-500">
              {rightTab === 'skills' ? <Wrench className="h-4 w-4" /> : <Award className="h-4 w-4" />}
              {rightTab === 'skills' ? 'Tech Stack' : 'Recognition'}
            </span>
            <div className="flex rounded-xl border border-theme bg-muted-theme p-0.5 font-mono text-[11px]">
              <button
                type="button"
                onClick={() => setRightTab('skills')}
                className={`rounded-lg px-2.5 py-1 ${rightTab === 'skills' ? 'bg-[var(--bg-card)] font-bold shadow-xs' : 'text-muted-theme'}`}
              >
                Stack
              </button>
              <button
                type="button"
                onClick={() => setRightTab('praise')}
                className={`rounded-lg px-2.5 py-1 ${rightTab === 'praise' ? 'bg-[var(--bg-card)] font-bold shadow-xs' : 'text-muted-theme'}`}
              >
                Feedback
              </button>
            </div>
          </div>

          {rightTab === 'skills' ? (
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-1">
              {SKILL_GROUPS.map((group) => (
                <div key={group.group} className="rounded-2xl border border-theme bg-muted-theme/60 p-3">
                  <h3 className="font-display text-xs font-bold uppercase tracking-wide text-muted-theme">
                    {group.group}
                  </h3>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {group.items.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-lg border border-theme bg-[var(--bg-card)] px-2 py-0.5 font-mono text-[11px] font-medium"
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
                <div key={rec.source} className="rounded-2xl border border-theme bg-muted-theme/60 p-3.5">
                  <div className="font-mono text-[11px] font-bold text-amber-600 dark:text-amber-400">
                    {rec.source}
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-muted-theme">{rec.quote}</p>
                </div>
              ))}
            </div>
          )}
        </BentoCard>
      </div>
    </section>
  );
}

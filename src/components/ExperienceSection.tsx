import { Award, BadgeCheck, Briefcase, GraduationCap, Wrench } from 'lucide-react';
import { CERTIFICATIONS, EDUCATION, EXPERIENCE, RECOGNITION, SKILL_GROUPS } from '../data/profile';
import { BentoCard } from './BentoCard';

export function ExperienceSection() {
  return (
    <section id="journey" className="space-y-4">
      <div className="flex flex-wrap items-end justify-between gap-2">
        <div>
          <span className="font-mono text-xs font-semibold uppercase tracking-widest text-sky-500">
            Track Record
          </span>
          <h2 className="font-display text-2xl font-bold tracking-tight sm:text-3xl">
            Experience, Education & Toolkit
          </h2>
        </div>
        <p className="text-sm text-muted-theme">
          4+ years shipping Tier-1 telecom activation systems, CI/CD & AI developer tools.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        {/* Experience Timeline */}
        <BentoCard className="space-y-4 lg:col-span-7">
          <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase text-sky-500">
            <Briefcase className="h-4 w-4" />
            Professional Timeline
          </div>

          <div className="space-y-4">
            {EXPERIENCE.map((item) => (
              <div
                key={item.id}
                className="rounded-2xl border border-theme bg-muted-theme/60 p-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-display text-base font-bold">{item.role}</h3>
                  <span className="rounded-lg bg-[var(--bg-card)] px-2.5 py-0.5 font-mono text-[11px] font-semibold text-orange-500">
                    {item.period}
                  </span>
                </div>
                <p className="text-xs font-medium text-muted-theme">{item.company}</p>
                <p className="mt-2 text-xs leading-relaxed text-muted-theme">{item.summary}</p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {item.metrics.map((metric) => (
                    <span
                      key={metric}
                      className="rounded-full border border-theme bg-[var(--bg-card)] px-2.5 py-0.5 font-mono text-[10px] font-semibold"
                    >
                      {metric}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </BentoCard>

        {/* Education & Recognition */}
        <div className="flex flex-col gap-4 lg:col-span-5">
          <BentoCard className="space-y-3" delay={0.05}>
            <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase text-emerald-500">
              <GraduationCap className="h-4 w-4" />
              Education
            </div>
            {EDUCATION.map((edu) => (
              <div key={edu.degree} className="rounded-2xl border border-theme bg-muted-theme/60 p-3.5">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-display text-sm font-bold">{edu.degree}</h3>
                  <span className="shrink-0 font-mono text-[11px] text-muted-theme">{edu.period}</span>
                </div>
                <p className="text-xs font-medium text-orange-500">{edu.school}</p>
                <p className="mt-1 text-xs text-muted-theme">{edu.note}</p>
              </div>
            ))}
          </BentoCard>

          <BentoCard className="space-y-3" delay={0.08}>
            <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase text-amber-500">
              <Award className="h-4 w-4" />
              Client & Leadership Recognition
            </div>
            <div className="space-y-2.5">
              {RECOGNITION.map((rec) => (
                <div key={rec.source} className="rounded-2xl border border-theme bg-muted-theme/60 p-3">
                  <div className="font-mono text-[11px] font-bold">{rec.source}</div>
                  <p className="mt-1 text-xs leading-relaxed text-muted-theme">{rec.quote}</p>
                </div>
              ))}
            </div>
          </BentoCard>

          <BentoCard className="space-y-2.5" delay={0.09}>
            <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase text-violet-500">
              <BadgeCheck className="h-4 w-4" />
              Certifications
            </div>
            <div className="flex flex-wrap gap-1.5">
              {CERTIFICATIONS.map((cert) => (
                <span
                  key={cert}
                  className="rounded-xl border border-theme bg-muted-theme/70 px-2.5 py-1 font-mono text-[11px] font-medium"
                >
                  {cert}
                </span>
              ))}
            </div>
          </BentoCard>
        </div>

        {/* Core Engineering Toolkit */}
        <BentoCard className="lg:col-span-12" delay={0.1}>
          <div className="mb-3 flex items-center gap-2 font-mono text-xs font-semibold uppercase text-orange-500">
            <Wrench className="h-4 w-4" />
            Core Engineering Stack
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {SKILL_GROUPS.map((group) => (
              <div key={group.group} className="rounded-2xl border border-theme bg-muted-theme/65 p-3.5">
                <h3 className="font-display text-sm font-bold">{group.group}</h3>
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border border-theme bg-[var(--bg-card)] px-2 py-1 font-mono text-[11px] font-medium"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </BentoCard>
      </div>
    </section>
  );
}

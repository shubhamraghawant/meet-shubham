import { useState } from 'react';
import { Check, Copy, Mail, MapPin, Phone, Send } from 'lucide-react';
import { PROFILE, SOCIAL_CHANNELS, type SocialChannel } from '../data/profile';
import { sanitizeContactHref } from '../utils/security';
import { playTone } from '../utils/sound';
import { BentoCard } from './BentoCard';
import {
  BlueskyIcon,
  GitHubIcon,
  InstagramIcon,
  LinkedInIcon,
  ThreadsIcon,
  WhatsAppIcon,
  XBrandIcon,
} from './icons/BrandIcons';

interface ConnectSectionProps {
  soundEnabled: boolean;
  onNotify: (message: string) => void;
}

function renderSocialIcon(id: SocialChannel['id']) {
  switch (id) {
    case 'instagram':
      return <InstagramIcon className="h-5 w-5" />;
    case 'x':
      return <XBrandIcon className="h-5 w-5" />;
    case 'threads':
      return <ThreadsIcon className="h-5 w-5" />;
    case 'bluesky':
      return <BlueskyIcon className="h-5 w-5" />;
    case 'linkedin':
      return <LinkedInIcon className="h-5 w-5" />;
    case 'github':
      return <GitHubIcon className="h-5 w-5" />;
    case 'email':
      return <Mail className="h-5 w-5" />;
    case 'phone':
      return <Phone className="h-5 w-5" />;
  }
}

const TOPICS = ['SSE / Backend Role', 'AI & Tooling Collab', 'Tech & Gadgets Chat', 'Book Swap'] as const;

export function ConnectSection({ soundEnabled, onNotify }: ConnectSectionProps) {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [topic, setTopic] = useState<(typeof TOPICS)[number]>(TOPICS[0]);
  const [message, setMessage] = useState('');

  const handleCopy = async (id: string, value: string, label: string) => {
    playTone(soundEnabled, 640, 0.06);
    try {
      await navigator.clipboard.writeText(value);
      setCopiedId(id);
      onNotify(`${label} copied to clipboard!`);
      window.setTimeout(() => setCopiedId(null), 1800);
    } catch {
      onNotify(`${label}: ${value}`);
    }
  };

  const composedBody = message.trim()
    ? message.trim()
    : `Hi Shubham! Reaching out regarding ${topic}.`;

  const mailComposeHref = sanitizeContactHref(
    `mailto:${PROFILE.email}?subject=${encodeURIComponent(`[meet-shubham] ${topic}`)}&body=${encodeURIComponent(composedBody)}`,
  );

  const whatsappComposeHref = sanitizeContactHref(
    `${PROFILE.whatsappUrl}?text=${encodeURIComponent(`[${topic}] ${composedBody}`)}`,
  );

  return (
    <section id="connect" className="space-y-4">
      <div className="flex flex-wrap items-end justify-between gap-2">
        <div>
          <span className="font-mono text-xs font-semibold uppercase tracking-widest text-rose-500">
            Say Hello
          </span>
          <h2 className="font-display text-2xl font-bold tracking-tight sm:text-3xl">
            Direct Connect & Socials
          </h2>
        </div>
        <div className="inline-flex items-center gap-1.5 rounded-full border border-theme bg-[var(--bg-card)] px-3 py-1 font-mono text-xs text-muted-theme">
          <MapPin className="h-3.5 w-3.5 text-orange-500" />
          <span>{PROFILE.location}</span>
        </div>
      </div>

      {/* Social Bento Tiles */}
      <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
        {SOCIAL_CHANNELS.map((channel, idx) => {
          const safeHref = sanitizeContactHref(channel.href);
          const isExternalHttp = safeHref.startsWith('https://');
          const copyValue =
            channel.id === 'email'
              ? PROFILE.email
              : channel.id === 'phone'
                ? PROFILE.phoneDisplay
                : channel.handle;

          return (
            <BentoCard
              key={channel.id}
              delay={Math.min(idx * 0.03, 0.18)}
              className="flex flex-col justify-between gap-3"
            >
              <div className="flex items-start justify-between gap-2">
                <div
                  className={`flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br shadow-sm ${channel.accent}`}
                >
                  {renderSocialIcon(channel.id)}
                </div>

                <button
                  type="button"
                  onClick={() => void handleCopy(channel.id, copyValue, channel.label)}
                  className="inline-flex items-center gap-1 rounded-lg border border-theme bg-muted-theme px-2 py-1 font-mono text-[10px] font-semibold text-muted-theme transition hover:text-[var(--text-primary)]"
                  aria-label={`Copy ${channel.label}`}
                >
                  {copiedId === channel.id ? (
                    <>
                      <Check className="h-3 w-3 text-emerald-500" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" />
                      Copy
                    </>
                  )}
                </button>
              </div>

              <div>
                <h3 className="font-display text-base font-bold">{channel.label}</h3>
                <p className="truncate font-mono text-xs font-medium text-orange-500">
                  {channel.handle}
                </p>
                <p className="mt-1 text-xs text-muted-theme">{channel.description}</p>
              </div>

              {channel.id === 'phone' ? (
                <div className="flex flex-wrap gap-1.5 pt-1">
                  <a
                    href={safeHref}
                    className="inline-flex flex-1 items-center justify-center gap-1 rounded-xl bg-zinc-900 px-3 py-2 text-xs font-semibold text-white transition hover:bg-zinc-800 dark:bg-white dark:text-zinc-950"
                  >
                    <Phone className="h-3.5 w-3.5" />
                    Call
                  </a>
                  <a
                    href={sanitizeContactHref(channel.whatsappHref)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex flex-1 items-center justify-center gap-1 rounded-xl bg-emerald-600 px-3 py-2 text-xs font-semibold text-white transition hover:bg-emerald-500"
                  >
                    <WhatsAppIcon className="h-3.5 w-3.5" />
                    WhatsApp
                  </a>
                </div>
              ) : (
                <a
                  href={safeHref}
                  target={isExternalHttp ? '_blank' : undefined}
                  rel={isExternalHttp ? 'noopener noreferrer' : undefined}
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-theme bg-muted-theme px-3 py-2 text-xs font-semibold transition hover:border-orange-500 hover:bg-orange-500 hover:text-zinc-950"
                >
                  <span>Connect on {channel.label}</span>
                </a>
              )}
            </BentoCard>
          );
        })}
      </div>

      {/* Quick Ping Composer */}
      <BentoCard className="grid grid-cols-1 gap-5 lg:grid-cols-12" tactile={false}>
        <div className="space-y-2 lg:col-span-5">
          <span className="font-mono text-xs font-semibold uppercase text-orange-500">
            Instant Ping Composer
          </span>
          <h3 className="font-display text-2xl font-bold">
            Let’s build something unforgettable.
          </h3>
          <p className="text-sm leading-relaxed text-muted-theme">
            Pick a topic and draft a quick message — it opens pre-filled in your Email client or WhatsApp with zero tracking or third-party data forms.
          </p>
        </div>

        <div className="space-y-3 lg:col-span-7">
          <div className="flex flex-wrap gap-1.5">
            {TOPICS.map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => {
                  playTone(soundEnabled, 520, 0.04);
                  setTopic(t);
                }}
                className={`rounded-xl px-3 py-1.5 font-mono text-xs font-semibold transition ${
                  topic === t
                    ? 'bg-zinc-900 text-white dark:bg-orange-500 dark:text-zinc-950'
                    : 'border border-theme bg-muted-theme text-muted-theme'
                }`}
              >
                {t}
              </button>
            ))}
          </div>

          <textarea
            rows={3}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder={`Write a quick note about ${topic}…`}
            aria-label="Quick message text"
            className="w-full rounded-2xl border border-theme bg-muted-theme/70 p-3 text-sm focus:border-orange-500 focus:outline-none"
          />

          <div className="flex flex-wrap gap-2">
            <a
              href={mailComposeHref}
              className="inline-flex items-center gap-1.5 rounded-xl bg-zinc-900 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-zinc-800 dark:bg-white dark:text-zinc-950"
            >
              <Send className="h-3.5 w-3.5" />
              Send via Email
            </a>
            <a
              href={whatsappComposeHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-emerald-500"
            >
              <WhatsAppIcon className="h-3.5 w-3.5" />
              Send on WhatsApp
            </a>
          </div>
        </div>
      </BentoCard>
    </section>
  );
}

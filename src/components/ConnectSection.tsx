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
      return <InstagramIcon className="h-4 w-4" />;
    case 'x':
      return <XBrandIcon className="h-4 w-4" />;
    case 'threads':
      return <ThreadsIcon className="h-4 w-4" />;
    case 'bluesky':
      return <BlueskyIcon className="h-4 w-4" />;
    case 'linkedin':
      return <LinkedInIcon className="h-4 w-4" />;
    case 'github':
      return <GitHubIcon className="h-4 w-4" />;
    case 'email':
      return <Mail className="h-4 w-4" />;
    case 'phone':
      return <Phone className="h-4 w-4" />;
  }
}

const TOPICS = ['SSE / AI Role', 'Tech & Gadgets', 'Collab', 'Book Swap'] as const;

export function ConnectSection({ soundEnabled, onNotify }: ConnectSectionProps) {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [topic, setTopic] = useState<(typeof TOPICS)[number]>(TOPICS[0]);
  const [message, setMessage] = useState('');

  const handleCopy = async (id: string, value: string, label: string) => {
    playTone(soundEnabled, 640, 0.06);
    try {
      await navigator.clipboard.writeText(value);
      setCopiedId(id);
      onNotify(`${label} copied!`);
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

  const socialGrid = SOCIAL_CHANNELS.filter((c) => c.id !== 'email' && c.id !== 'phone');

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

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        {/* Direct Phone, Email & Social Grid */}
        <BentoCard className="space-y-4 lg:col-span-6">
          <div className="flex items-center gap-3">
            <img
              src={PROFILE.avatarUrl}
              alt={PROFILE.name}
              className="h-12 w-12 rounded-2xl border border-theme object-cover"
            />
            <div>
              <h3 className="font-display text-base font-bold sm:text-lg">Reach Me Directly</h3>
              <p className="text-xs text-muted-theme">Call, WhatsApp, Email, or pick a social handle.</p>
            </div>
          </div>

          {/* Phone & Email Direct Rows */}
          <div className="space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-theme bg-muted-theme/70 p-3">
              <div>
                <div className="font-mono text-[10px] uppercase text-muted-theme">Phone & WhatsApp</div>
                <div className="font-mono text-xs font-bold sm:text-sm">{PROFILE.phoneDisplay}</div>
              </div>
              <div className="flex flex-wrap items-center gap-1.5">
                <a
                  href={sanitizeContactHref(`tel:${PROFILE.phoneE164}`)}
                  className="inline-flex min-h-[34px] items-center gap-1 rounded-xl bg-zinc-900 px-3 py-1.5 text-xs font-semibold text-white dark:bg-white dark:text-zinc-950"
                >
                  <Phone className="h-3.5 w-3.5" />
                  Call
                </a>
                <a
                  href={sanitizeContactHref(PROFILE.whatsappUrl)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[34px] items-center gap-1 rounded-xl bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white"
                >
                  <WhatsAppIcon className="h-3.5 w-3.5" />
                  WhatsApp
                </a>
                <button
                  type="button"
                  onClick={() => void handleCopy('phone', PROFILE.phoneDisplay, 'Phone')}
                  aria-label="Copy Phone"
                  className="inline-flex min-h-[34px] items-center gap-1 rounded-xl border border-theme bg-[var(--bg-card)] px-2.5 py-1.5 font-mono text-[11px]"
                >
                  {copiedId === 'phone' ? <Check className="h-3.5 w-3.5 text-emerald-500" /> : <Copy className="h-3.5 w-3.5" />}
                </button>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-theme bg-muted-theme/70 p-3">
              <div className="min-w-0">
                <div className="font-mono text-[10px] uppercase text-muted-theme">Email</div>
                <div className="truncate font-mono text-xs font-bold sm:text-sm">{PROFILE.email}</div>
              </div>
              <div className="flex items-center gap-1.5">
                <a
                  href={sanitizeContactHref(`mailto:${PROFILE.email}`)}
                  className="inline-flex min-h-[34px] items-center gap-1 rounded-xl bg-orange-500 px-3 py-1.5 text-xs font-semibold text-zinc-950"
                >
                  <Mail className="h-3.5 w-3.5" />
                  Email
                </a>
                <button
                  type="button"
                  onClick={() => void handleCopy('email', PROFILE.email, 'Email')}
                  aria-label="Copy Email"
                  className="inline-flex min-h-[34px] items-center gap-1 rounded-xl border border-theme bg-[var(--bg-card)] px-2.5 py-1.5 font-mono text-[11px]"
                >
                  {copiedId === 'email' ? <Check className="h-3.5 w-3.5 text-emerald-500" /> : <Copy className="h-3.5 w-3.5" />}
                </button>
              </div>
            </div>
          </div>

          {/* Compact 6-Social Grid */}
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
            {socialGrid.map((channel) => (
              <a
                key={channel.id}
                href={sanitizeContactHref(channel.href)}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Connect on ${channel.label}`}
                className="flex min-h-[46px] items-center gap-2.5 rounded-2xl border border-theme bg-muted-theme/60 px-3 py-2 transition hover:border-orange-500 hover:bg-[var(--bg-card)]"
              >
                <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${channel.accent}`}>
                  {renderSocialIcon(channel.id)}
                </span>
                <div className="min-w-0">
                  <div className="text-xs font-bold">{channel.label}</div>
                  <div className="truncate font-mono text-[10px] text-muted-theme">{channel.handle}</div>
                </div>
              </a>
            ))}
          </div>
        </BentoCard>

        {/* Quick Ping Composer */}
        <BentoCard className="flex flex-col justify-between gap-3 lg:col-span-6" delay={0.05}>
          <div className="space-y-1.5">
            <span className="font-mono text-xs font-semibold uppercase text-orange-500">
              Instant Ping
            </span>
            <h3 className="font-display text-xl font-bold sm:text-2xl">
              Let’s build something unforgettable.
            </h3>
            <p className="text-xs leading-relaxed text-muted-theme sm:text-sm">
              Pick a topic and open a pre-filled note in your Email app or WhatsApp — zero tracking forms.
            </p>
          </div>

          <div className="space-y-3">
            <div className="flex flex-wrap gap-1.5">
              {TOPICS.map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => {
                    playTone(soundEnabled, 520, 0.04);
                    setTopic(t);
                  }}
                  className={`min-h-[34px] rounded-xl px-3 py-1.5 font-mono text-xs font-semibold transition ${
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
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-zinc-900 px-4 py-2 text-xs font-semibold text-white hover:bg-zinc-800 dark:bg-white dark:text-zinc-950"
              >
                <Send className="h-3.5 w-3.5" />
                Send via Email
              </a>
              <a
                href={whatsappComposeHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-500"
              >
                <WhatsAppIcon className="h-3.5 w-3.5" />
                Send on WhatsApp
              </a>
            </div>
          </div>
        </BentoCard>
      </div>
    </section>
  );
}

import { memo, useEffect, useRef, useState } from 'react';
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

export const ConnectSection = memo(function ConnectSection({ soundEnabled, onNotify }: ConnectSectionProps) {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [topic, setTopic] = useState<(typeof TOPICS)[number]>(TOPICS[0]);
  const [message, setMessage] = useState('');
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const handleCopy = async (id: string, value: string, label: string) => {
    playTone(soundEnabled, 640, 0.06);
    if (copyTimerRef.current !== null) {
      window.clearTimeout(copyTimerRef.current);
    }
    try {
      await navigator.clipboard.writeText(value);
      setCopiedId(id);
      onNotify(`${label} copied`);
      copyTimerRef.current = window.setTimeout(() => {
        copyTimerRef.current = null;
        setCopiedId(null);
      }, 1800);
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
    <section id="connect" className="scroll-mt-20 space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-2">
        <div>
          <span className="font-mono text-[11px] font-medium uppercase tracking-widest text-[#0071e3] dark:text-[#2997ff]">
            Say Hello
          </span>
          <h2 className="mt-1 font-display text-2xl font-semibold tracking-tight sm:text-3xl">
            Direct Connect.
          </h2>
        </div>
        <div className="inline-flex items-center gap-1.5 rounded-full border border-theme bg-[var(--bg-card)] px-3 py-1 font-mono text-[11px] text-muted-theme">
          <MapPin className="h-3 w-3" />
          <span>{PROFILE.location}</span>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Direct Phone, Email & Social Grid */}
        <BentoCard className="space-y-4 lg:col-span-6">
          <div className="flex items-center gap-3.5">
            <picture className="block h-12 w-12 shrink-0">
              <source srcSet={PROFILE.avatarWebpUrl} type="image/webp" />
              <img
                src={PROFILE.avatarUrl}
                alt={PROFILE.name}
                width={48}
                height={48}
                loading="lazy"
                decoding="async"
                className="h-12 w-12 rounded-full border border-theme object-cover"
              />
            </picture>
            <div>
              <h3 className="font-display text-base font-semibold sm:text-lg">Reach Me Directly</h3>
              <p className="text-xs text-muted-theme">Call, WhatsApp, Email, or pick a social handle.</p>
            </div>
          </div>

          <div className="space-y-2.5">
            <div className="bento-elevated flex flex-wrap items-center justify-between gap-2 rounded-2xl p-3.5">
              <div>
                <div className="font-mono text-[10px] uppercase text-muted-theme">Phone & WhatsApp</div>
                <div className="font-mono text-xs font-semibold tabular-nums sm:text-sm">{PROFILE.phoneDisplay}</div>
              </div>
              <div className="flex flex-wrap items-center gap-1.5">
                <a
                  href={sanitizeContactHref(`tel:${PROFILE.phoneE164}`)}
                  className="tactile-press inline-flex min-h-[34px] items-center gap-1 rounded-full bg-zinc-900 px-3.5 py-1.5 text-xs font-medium text-white dark:bg-white dark:text-zinc-950"
                >
                  <Phone className="h-3.5 w-3.5" />
                  Call
                </a>
                <a
                  href={sanitizeContactHref(PROFILE.whatsappUrl)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="tactile-press inline-flex min-h-[34px] items-center gap-1 rounded-full bg-emerald-600 px-3.5 py-1.5 text-xs font-medium text-white hover:bg-emerald-700"
                >
                  <WhatsAppIcon className="h-3.5 w-3.5" />
                  WhatsApp
                </a>
                <button
                  type="button"
                  onClick={() => void handleCopy('phone', PROFILE.phoneDisplay, 'Phone')}
                  aria-label="Copy Phone"
                  className="tactile-press inline-flex min-h-[34px] items-center justify-center rounded-full border border-theme px-2.5 py-1.5 hover:border-[var(--border-card-hover)]"
                >
                  {copiedId === 'phone' ? <Check className="h-3.5 w-3.5 text-emerald-500" /> : <Copy className="h-3.5 w-3.5" />}
                </button>
              </div>
            </div>

            <div className="bento-elevated flex flex-wrap items-center justify-between gap-2 rounded-2xl p-3.5">
              <div className="min-w-0">
                <div className="font-mono text-[10px] uppercase text-muted-theme">Email</div>
                <div className="truncate font-mono text-xs font-semibold sm:text-sm">{PROFILE.email}</div>
              </div>
              <div className="flex items-center gap-1.5">
                <a
                  href={sanitizeContactHref(`mailto:${PROFILE.email}`)}
                  className="tactile-press inline-flex min-h-[34px] items-center gap-1 rounded-full bg-[#0071e3] px-3.5 py-1.5 text-xs font-medium text-white hover:bg-[#0077ed]"
                >
                  <Mail className="h-3.5 w-3.5" />
                  Email
                </a>
                <button
                  type="button"
                  onClick={() => void handleCopy('email', PROFILE.email, 'Email')}
                  aria-label="Copy Email"
                  className="tactile-press inline-flex min-h-[34px] items-center justify-center rounded-full border border-theme px-2.5 py-1.5 hover:border-[var(--border-card-hover)]"
                >
                  {copiedId === 'email' ? <Check className="h-3.5 w-3.5 text-emerald-500" /> : <Copy className="h-3.5 w-3.5" />}
                </button>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
            {socialGrid.map((channel) => (
              <a
                key={channel.id}
                href={sanitizeContactHref(channel.href)}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Connect on ${channel.label}`}
                className="bento-elevated tactile-press flex min-h-[46px] items-center gap-2.5 rounded-2xl px-3 py-2 hover:border-[var(--border-card-hover)]"
              >
                <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${channel.accent}`}>
                  {renderSocialIcon(channel.id)}
                </span>
                <div className="min-w-0">
                  <div className="text-xs font-semibold">{channel.label}</div>
                  <div className="truncate font-mono text-[10px] text-muted-theme">{channel.handle}</div>
                </div>
              </a>
            ))}
          </div>
        </BentoCard>

        {/* Quick Ping Composer */}
        <BentoCard className="flex flex-col justify-between gap-4 lg:col-span-6" delay={0.03}>
          <div className="space-y-1.5">
            <span className="font-mono text-[11px] font-medium uppercase text-[#0071e3] dark:text-[#2997ff]">
              Instant Ping
            </span>
            <h3 className="font-display text-xl font-semibold sm:text-2xl">
              Let’s build something meaningful.
            </h3>
            <p className="text-xs leading-relaxed text-muted-theme sm:text-sm">
              Pick a topic and launch a pre-filled note in your Email client or WhatsApp — zero tracking forms.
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
                  className={`tactile-press min-h-[32px] rounded-full px-3 py-1 font-mono text-xs font-medium ${
                    topic === t
                      ? 'bg-zinc-900 text-white dark:bg-white dark:text-zinc-950'
                      : 'border border-theme bg-[var(--bg-elevated)] text-muted-theme hover:border-[var(--border-card-hover)]'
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
              className="bento-elevated w-full rounded-2xl p-3.5 text-sm focus:border-[#0071e3] focus:outline-none"
            />

            <div className="flex flex-wrap gap-2">
              <a
                href={mailComposeHref}
                className="tactile-press inline-flex min-h-[40px] items-center gap-1.5 rounded-full bg-[#0071e3] px-5 py-2 text-xs font-medium text-white hover:bg-[#0077ed]"
              >
                <Send className="h-3.5 w-3.5" />
                Send via Email
              </a>
              <a
                href={whatsappComposeHref}
                target="_blank"
                rel="noopener noreferrer"
                className="tactile-press inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-theme bg-[var(--bg-elevated)] px-5 py-2 text-xs font-medium hover:border-[var(--border-card-hover)]"
              >
                <WhatsAppIcon className="h-3.5 w-3.5 text-emerald-500" />
                Send on WhatsApp
              </a>
            </div>
          </div>
        </BentoCard>
      </div>
    </section>
  );
});

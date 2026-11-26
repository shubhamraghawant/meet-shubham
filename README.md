# Meet Shubham (`meet-shubham`)

Interactive **Bento + Playful Toybox** personal website for **Shubham Raghawant** — Software Engineer & AI Builder in Pune, India. Inspired by Framer's *Bento Folio* and *Studio Mallow*, built with React 19, TypeScript 6, Tailwind CSS v4, Motion, and Zod.

## Highlights
- **Interactive Hero & Bento-Bot:** Eye-tracking toy companion, draggable physics sticker tray, live Pune IST clock, and interactive Casey Neistat `"DO WHAT YOU CAN'T"` motto card.
- **Playful Toybox:**
  - Live PayFlow / Kafka sliding-window event simulator
  - Interactive `shubham@pune:~$` terminal + global `⌘K` Command Palette
  - Calm Bubble Wrap + Blooming Lotus garden with synthesized Web Audio pop FX
  - Focus Sprint Timer (`1m`, `5m`, `25m`) + `4-4-4-4` Box Breathing guide
  - Mechanical-to-AI career story dial
- **Off-Clock Hobbies, Fitness & Ventures:** Daily Desk Gear & Tech Product Radar (MacBook Air M5, iPhone 16 Pro Max, Mobile OS, AI Models), Podcast Deck (*Waveform*, *The Vergecast*, *Mark Gurman / Power On*), Interactive Bookworm Shelf, 6-Day Gym Stamina Tracker, and Creator & Publishing Ventures (*Trrendzz*, *Ghumzo*, *silent_progress_ps*, *1000+ Why* interactive cards).
- **Live GitHub Integration:** Fetches `github.com/shubhamraghawant` repositories dynamically with Zod validation and offline/rate-limit fallback, plus interactive architecture modals for 10 flagship projects (`TAP`, `PayFlow`, `TaskPulse`, `LogLens`, `SmartHire`, `FeelGood Productivity`, `Vidyasphere`, `ReelForge & YouTube Clipper`, `Tech Richie`, `Folio v1`).
- **Direct Connect:** Instagram, X, Threads, Bluesky, LinkedIn, GitHub, Email, and clickable Phone (`Call`, `WhatsApp`, `Copy`) + static Ping Composer.

## Tech Stack
- **React 19** + **TypeScript 6** + **Vite 8**
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **Motion** (`motion/react`) + **canvas-confetti** + **Web Audio API**
- **Zod v4** + **Vitest** + **Testing Library** + **ESLint 10**

## Local Development
```bash
npm install
npm run dev
```

## Quality & Security Checks
```bash
npm run lint
npm run typecheck
npm test
npm run build
npm audit --audit-level=high
```

## Free Lifetime Hosting (GitHub Pages from `develop`)
This repository includes [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) which runs lint, typecheck, tests, `npm audit`, and builds automatically on every push to `develop`.

To enable live hosting on GitHub:
1. Push this repository's `develop` branch to `https://github.com/shubhamraghawant/meet-shubham`.
2. In GitHub **Settings → Pages → Build and deployment**, set **Source** to **GitHub Actions**.
3. Your site will be live at `https://shubhamraghawant.github.io/meet-shubham/` for free!

*(Alternative free hosts such as Cloudflare Pages or Vercel also work out of the box using `npm run build` and output directory `dist` with included `_headers` / `vercel.json` security headers.)*

# Bolz 360

Bolz 360 is a free web app where football fans talk face to face in small video and voice rooms called **Corners** (max 4 fans), before, during and after every match, and any day in between.

**Repo status (19 Nov 2026):** the app is scaffolded and the first screen (Welcome and sign-up, email magic link only) is built; see [Working in the code](#working-in-the-code). The other 10 screens and the database schema do not exist yet. `DESIGN_GUIDELINES.md` is derived from two source documents (a Product Spec and a Brand canvas) that are kept out of the public repo; team members have them in a git-ignored `documentations/` folder, and private notes live in the git-ignored `CLAUDE.local.md`. This file summarises the source documents; when it and a PDF disagree, the PDF wins, and the Product Spec wins over the Brand canvas (it is newer).

## Working in the code

| Command | Does |
|---|---|
| `npm run dev` | Dev server at http://localhost:5173 |
| `npm run build` | Type-check (`tsc -b`), then production build into `dist/` |
| `npm run lint` | oxlint |
| `npm run preview` | Serve the production build |

There are no tests yet.

- **Stack in the repo:** Vite 8, React 19, TypeScript 7, Tailwind 4 (via `@tailwindcss/vite`), `@supabase/supabase-js`.
- **Design tokens** live in the `@theme` block of `src/index.css`; there is no `tailwind.config`. Use the token classes (`bg-cone`, `text-chalk`, `font-display`, `text-title`, `max-w-app`, `label`), not raw hex values.
- **Fonts are self-hosted** through `@fontsource` packages imported in `src/main.tsx`, not loaded from Google's servers (keeps fan IP addresses in the app, for GDPR).
- **Layout:** `src/screens/` one file per screen, `src/components/` shared pieces (`Logo`, `Button`, `Header`), `src/lib/` Supabase client and auth calls.
- **Supabase keys** go in `.env.local` (git-ignored; template in `.env.example`). Without them the app still runs and shows a "not connected" notice. Only the publishable (anon) key belongs there, never `service_role`.
- **Sign-up consent:** the 18+ and house-rules timestamps are stored in the auth user's metadata for now. Move them to a server-controlled `profiles` table when it exists.
- **Prototype guest sign-in:** "Skip email" on the Welcome wall signs in as a Supabase anonymous user (still asks 18+ and house rules). Shown in `npm run dev`, or in builds with `VITE_ALLOW_GUEST=true`. Needs "Allow anonymous sign-ins" on in Supabase. Remove before anyone outside the team joins (Spec: real profiles, no anonymous accounts).
- **Environments:** local and Vercel previews use the dev Supabase project; `main` deploys to Vercel production (https://bolz360.vercel.app, the closed founders' beta) on the main Supabase project (`yulevmojardublnmbyec`, Ireland), with anonymous sign-ins and new sign-ups off. Until a separate dev project is added (needed before the first migration), local and previews also use main. Never set `VITE_ALLOW_GUEST` for Production. Setup and running steps: `docs/DEPLOYMENT.md`. `vercel.json` sets the build and a `noindex` header.
- **Database changes are migrations** in `supabase/migrations/` (`npm run db:new -- <name>`), pushed to dev with `npm run db:push`; Supabase's GitHub integration applies them to main on merge to `main`. Never change main's schema in the dashboard.
- **No router yet.** `src/App.tsx` switches on the session: signed out shows Welcome, signed in shows a placeholder.

## Table of contents

Use this to jump to the right section here, or to the right page of the source PDFs.

| If you are working on… | Read here | Source |
|---|---|---|
| What the product is, who it is for, v1 principles | [Product overview](#product-overview) | Spec p.1 |
| Naming things, UI copy, taglines | [Vocabulary and copy](#vocabulary-and-copy) | Spec p.2, Brand p.1, p.5 |
| Colours, fonts, textures, logo usage | [Design system](#design-system) | Brand p.1, p.3–5, Spec p.2–3 |
| Components, screen layouts, the live Corner UI, safety UX, contrast rules, Tailwind tokens | `DESIGN_GUIDELINES.md` | Derived from both PDFs plus patterns from similar apps; the PDFs win on conflict |
| Which screens exist and what goes on each | [Screens](#screens) | Spec p.6–7, Brand p.2 (mock-up) |
| How Corners, requests, chats, news, pods, badges behave | [Feature rules](#feature-rules) | Spec p.7–8 |
| Age gate, report/block, kick votes, moderation, privacy | [Safety rules](#safety-rules) | Spec p.8 |
| Whether a feature belongs in v1 at all | [Out of scope for v1](#out-of-scope-for-v1) | Spec p.8–9 |
| Stack choice and vendors | [Tech stack](#tech-stack) | Spec p.9 |
| What to build next, and in what order | [Build order](#build-order) | Spec p.10 |
| Analytics events and what to measure | [Success metrics](#success-metrics) | Spec p.9–10 |
| Undecided items and conflicts between the docs | [Open questions and known inconsistencies](#open-questions-and-known-inconsistencies) | both |

Source files (not in the public repo; team members keep them in the git-ignored `documentations/` folder):

- `documentations/Bolz 360 Product Spec v1.pdf` (10 pages): product, rules, stack, plan.
- `documentations/Bolz 360 Brand.pdf` (5 pages, Brand Foundation v0.1): p.1 moodboard, p.2 first app screen mock-up, p.3 logo round 1, p.4 logo round 2, p.5 The Ring (chosen direction).

## Product overview

One-line pitch: *Your club. Your crew. Your voice. Football talk with real fans, face to face, any time.*

Principles for v1:

- **Fans talk, not just listen.** 4 people max per Corner. No hosts with an audience.
- **Face to face.** Video and voice are both core; camera is a choice, one tap to switch.
- **Any time.** Match Corners around kick-off; one-to-ones and news Corners any day.
- **Safe from day one.** 18+, report and block always visible.
- **Small and real first.** A few clubs with full Corners beats every club with empty ones.
- **Free for fans.** Revenue comes later (pubs, sponsors, premium).

Audience: open worldwide, launch push at English-speaking Premier League fans aged 18+. First fans are expats and internationals in Berlin, invited personally.

- **Launch clubs (6):** Arsenal, Liverpool, Manchester United, Manchester City, Chelsea, Tottenham.
- **Competitions:** Premier League and Champions League fixtures for those clubs.
- **Widen when** a club's Corners are full on most matchdays (then Bundesliga, La Liga, Serie A).

## Vocabulary and copy

Use these exact terms in UI copy and, where practical, in code identifiers.

| Term | Meaning |
|---|---|
| Corner | A live video and voice room, max 4 fans |
| Build your corner | Start a public or private Corner |
| Find a corner | Join a Corner with a free seat |
| Pull up | Take a free seat |
| Your corner. Any time. | Line for notifications, store listing, ads |

Taglines: *Everyone gets a touch.* / *Before. During. After. Always.* / *Your club. Your crew. Your voice.*

Voice: loud, open to all, street not stadium, fans not pundits. Users are "fans", never "users". The name: *bolzen* is German for kicking a ball around with your mates; 360 is football all the way round.

Say "Corner", not "room". The Brand canvas p.1 still says "match rooms"; that wording predates the spec.

## Design system

Colours (Spec p.2 values):

| Name | Hex | Use |
|---|---|---|
| Cone Orange | `#FF5B1A` | Main brand colour, live states |
| Tarmac | `#0B0B0B` | Wall background, text |
| Concrete | `#D8D6D0` | Light background |
| Chalk | `#F6F4EE` | Cards, lines |
| Floodlight Blue | `#2F5BFF` | Buttons, links |
| Yellow | `#FFD21F` | Second accent (ring arrow, 360 tag) |

Type (all free Google fonts):

- **Archivo Black**: headlines, uppercase.
- **Archivo**: everything else.
- **Permanent Marker**: stickers and spray tags only, never body or UI text.

Look: flat colour blocks, hard edges, thick dark borders, no rounded cards or soft shadows (see the mock-up, Brand p.2). Textures: cage fence, chalk lines, tilted sticker badges, spray tags.

Logo: **The Ring** (Brand p.5). BOLZ with the O drawn as a ring and arrow, plus a sprayed 360.

- *Clean* version: app, website, anything small.
- *Street* version (3D extrude, tilt, on the black wall): posters, merch, social.
- The ring alone is the app icon and doubles as the loading spinner.
- Lockups: horizontal on Chalk for the website header; on orange for stickers and ads.
- All logos are drafts in free fonts, to be redrawn by a designer. Brand p.3–4 are rejected explorations; do not use them.

## Screens

v1 is 11 screens. Stage 1 is the matchday loop; stage 2 is everything around it.

| Screen | Shows | Main actions | Stage |
|---|---|---|---|
| Welcome and sign-up | Logo, taglines, house rules | Sign up with email, Google or Apple; confirm 18+; accept house rules | 1 |
| Pick your club | Crests for the 6 launch clubs | Pick a main club, follow others | 1 |
| Matches (home) | Your club's upcoming and live matches, Corner status | Open a match | 1 |
| Match page | Kick-off time, TV service, Berlin pubs, Corners with free seats | Find a corner, Build your corner, open Match chat | 1 |
| Corner (live) | Up to 4 video or voice tiles, reactions | Camera and mic on/off, react, leave, hop to next Corner, report, block | 1 |
| Profile | Name, photo, club, badges | Edit profile, blocked fans, settings, log out | 1 |
| Chats | Club chat, one-to-one requests | Send messages, accept or decline requests | 2 |
| Fans online | Fans of your club online now | Request a one-to-one Corner | 2 |
| News | Breaking story Corners | Join or build a news Corner | 2 |
| Pods | Top football podcasts with links | Open a podcast, start a "who wants to discuss?" Corner | 2 |
| Watch | Where to watch each match, pubs showing it | Open the TV service or a pub's details | 2 |

Bottom navigation, in order: **MATCHES · CHATS · NEWS · PODS · WATCH**. Profile opens from the avatar in the header.

Reference mock-up: Brand p.2 (also Spec p.5–6). It shows a match card with Corner rows (seat avatars, free seats as dashed circles, JOIN), "Build your corner" and "Match chat" buttons, a breaking-news banner and a "fans online now" strip.

## Feature rules

**Corners**

- Max 4 fans. When one fills, offer the next Corner with a free seat.
- Match Corners open 60 minutes before kick-off and close 60 minutes after the final whistle.
- Public Corners show in the list. Private Corners are invite-only by link.
- Anyone can leave any time and hop to another Corner in one tap.
- Camera off by default, mic on. One tap switches video or voice.
- An empty Corner closes after 5 minutes.

**One-to-one requests**

- You see fans of your club who are online and can send a request.
- They accept or decline. Nobody is ever dropped into a call they did not choose.
- Max 3 open requests at a time.

**Club chat and match chat**

- Every launch club has one always-on text chat. Every match has a live text chat.
- Reactions in chats and Corners: fire, ball, goal celebration, frustration.

**Breaking news Corners**: opened by a founder or a moderator when a big story breaks. Many Corners can run on one story.

**Where to watch and pubs**: each match shows the licensed TV service in Germany and Berlin pubs that usually show that competition. Updated by hand weekly, so it is admin-entered data, not an API.

**Podcasts**: hand-picked list linking out to Spotify or Apple, with a button to start a Corner about an episode.

**Badges**: simple street-style badges for showing up, e.g. "Ever-present" for joining a Corner every matchday this month.

## Safety rules

These are requirements, not polish. Report, block and house rules must exist before anyone outside the team joins.

- **18+ only.** Age confirmed at sign-up.
- **Real profiles.** Name, photo and club. No anonymous accounts.
- **Report and block always visible** in Corners, chats and profiles. A blocked fan cannot see or join your Corners.
- **Kick from a Corner.** If 2 of the other 3 fans vote to remove someone, they are out.
- **House rules** accepted at sign-up: banter yes; abuse, racism and hate no. Three strikes means a ban.
- **Reports** go to the founders, reviewed within 24 hours.
- **No recording** of Corners. Nothing from a call is saved or shared.
- **Privacy:** the app runs from Germany, so GDPR applies. Privacy policy and terms are required before opening up.

## Out of scope for v1

Do not build these, and do not add dependencies for them, until Corners fill regularly:

- Native iPhone and Android apps (v1 is a web app that works on phones)
- Push notifications (v1 uses email reminders)
- Live scores and match data from a data provider
- Pub check-ins and meeting fans in person
- Monthly watch parties
- Fan-hosted Corners for podcasters and creators
- More clubs and leagues beyond the launch 6
- Premium membership, pub listings, sponsors, merch
- A mode for under-18s

## Tech stack

| Part | Tool | Does |
|---|---|---|
| App screens | Vite + React + TypeScript + Tailwind, coded in this repo | The web app |
| Accounts, chat, data | Supabase | Sign-up, profiles, club and match chat, presence |
| Live video and voice | Daily | Corners and one-to-one calls |

- Target: close to zero running cost. Live video is the only usage-based cost (billed per participant minute), which is why empty Corners close after 5 minutes.
- Backup video provider: LiveKit.
- **Lovable is dropped (decided 15 Nov 2026).** The Spec p.9 names Lovable for the app screens; the app is instead coded directly in this repo. This is a deliberate deviation from the Spec, so the "PDF wins" rule does not apply here.
- A Supabase free account exists (created Nov 2026). Daily account not yet set up.
- Build, run and lint commands are in [Working in the code](#working-in-the-code).

## Build order

1. Set up Supabase and a Daily account (no Lovable, see Tech stack)
2. Build stage 1: sign-up, pick your club, matches, match page, Corner, profile
3. Add report, block and house rules before anyone outside the team joins
4. Invite 20–30 fans for one big matchday test
5. Review the numbers and feedback, fix what felt flat
6. Build stage 2: chats, fans online and one-to-ones, news, pods, watch
7. Write the privacy policy and terms, then open it up

## Success metrics

The number that matters most: do fans come back for the next matchday.

Measures to track: fans signed up; Corners filled to 3 or 4 fans on a big matchday; average time in a Corner; fans who join a Corner on 2 or more matchdays; reports per 100 Corner sessions.

If Corners stay half-empty, narrow to fewer clubs before adding features.

## Open questions and known inconsistencies

Open in the spec:

- Whether to swap one launch club for a club the first fans actually support.

Conflicts between the documents (ask before relying on either side):

- **Tarmac** is `#1B1C1E` on the Brand canvas p.1 and `#0B0B0B` in the Spec. This file uses the Spec value.
- **Yellow** `#FFD21F` appears only in the Spec and on Brand p.5, not in the p.1 palette.
- The mock-up (Brand p.2) is headed "YOUR MATCHES", but the Spec calls it the **Match page**, and its content (pubs, Corners, Build your corner) matches the Match page row. Its fixture, Nott'm Forest v Arsenal, is sample content.
- In the Spec, the captions under the images on p.3 and p.4 are attached to the wrong images (the moodboard caption sits under The Ring, the app-screen caption under the moodboard).

# Bolz 360

Technical and development notes for this repo. Bolz 360 is a web app where football fans talk face to face in small video and voice rooms called **Corners** (max 4 fans).

**Product description lives in Notion**, not here: [Bolz 360: Product overview](https://app.notion.com/p/4317556283ec815a8102c74f6b5c5c22) (vocabulary, screens, feature and safety rules, out-of-scope list, build order, metrics), under the [Bolz 360: Minimum prototype](https://app.notion.com/p/4317556283ec814789dcc10232ca2910) project page with the sprints and tasks. Read the relevant section there before building a screen or feature. UI patterns and tokens are in `DESIGN_GUIDELINES.md`. The source PDFs (Product Spec, Brand canvas) are in the git-ignored `documentations/` folder; private notes are in the git-ignored `CLAUDE.local.md`.

**Repo status (20 Dec 2026):** sign-up to Match page works on real data, without video: Welcome and sign-up (email magic link only), Pick your club, Matches and the Match page with Build your corner, Join and Leave are built on the v1 schema. Profile is a placeholder, Chats, News, Pods and Watch show "Coming soon", and the live video Corner does not exist yet (Sprint 2).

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
- **Layout:** `src/screens/` one file per screen, `src/components/` shared pieces (`Logo`, `Button`, `Header`, `AppShell`, `BottomNav`), `src/lib/` Supabase client, auth calls and route guards.
- **Supabase keys** go in `.env.local` (git-ignored; template in `.env.example`). Without them the app still runs and shows a "not connected" notice. Only the publishable (anon) key belongs there, never `service_role`.
- **Sign-up consent:** Welcome sends 18+ and house rules as sign-up metadata; a database trigger stamps `profiles.adult_confirmed_at` and `house_rules_accepted_at` with the server's time. Clients cannot read or write those columns. A seat in a Corner is refused without both (`consent_required`); the Match page then shows the house rules and calls `confirm_consent()`. The list of rules is in `src/lib/houseRules.ts`.
- **Prototype guest sign-in:** "Skip email" on the Welcome wall signs in as a Supabase anonymous user (still asks 18+ and house rules). Shown in `npm run dev`, or in builds with `VITE_ALLOW_GUEST=true`. Needs "Allow anonymous sign-ins" on in Supabase. Remove before anyone outside the team joins (Spec: real profiles, no anonymous accounts).
- **Environments:** local and Vercel previews use the dev Supabase project; `main` deploys to Vercel production (https://bolz360.vercel.app, the closed founders' beta) on the main Supabase project (`yulevmojardublnmbyec`, Ireland), with anonymous sign-ins and new sign-ups off. Until a separate dev project is added (needed before the first migration), local and previews also use main. Never set `VITE_ALLOW_GUEST` for Production. Setup and running steps: Sprint 1 task OPS-4 ("Hosting with per-PR preview deploys") in Notion. `vercel.json` sets the build and a `noindex` header.
- **Database changes are migrations** in `supabase/migrations/` (`npm run db:new -- <name>`), pushed to dev with `npm run db:push`; Supabase's GitHub integration applies them to main on merge to `main`. Never change main's schema in the dashboard. Local stack (needs Docker): `npm run db:start`, `db:reset` (migrations, then `supabase/data/` fixtures and `seed.sql`), `db:diff`, `db:types`. `src/lib/database.types.ts` is generated and types the Supabase client; regenerate it with `db:types` after every migration, never edit it by hand.
- **Routing:** React Router 8 in data mode (no framework mode, no SSR). Routes are in `src/router.tsx`; the guards in `src/lib/guards.ts` run as loaders (signed out → `/`, signed in without a main club → `/onboarding/club`, otherwise `/matches`). Signed-in screens render inside `AppShell` (header, bottom nav) and read the session with `useRouteLoaderData(SHELL)`. `vercel.json` rewrites every path to `index.html`.
- **Data access:** `src/lib/db.ts` holds every read and write. The main club is `profiles.main_club_id`, saved with follows through `save_clubs()`. Corners and seats change only through the database functions (`build_corner`, `pull_up`, `join_by_invite`, `leave_corner`), which enforce consent, the match window (60 minutes before kick-off to 60 minutes after the final whistle) and 4 fans per Corner; a Corner closes when its last fan leaves. Route loaders are in `src/lib/loaders.ts`: a failed background refresh keeps the last good data (`stale`) instead of going to the error screen.

## Conventions

- **Product vocabulary in code and copy:** "Corner", never "room"; "fan", never "user" (in UI copy always, in identifiers where practical). Full list on the Notion Product overview page.
- **Do not add dependencies for out-of-scope features** (native apps, push notifications, live-score providers, and the rest of the Notion "Out of scope for v1" list).
- **Video provider:** Daily (backup: LiveKit). Daily account not yet set up.
- **Lovable is not used** (decided 15 Nov 2026), although the Spec names it: screens are coded in this repo.

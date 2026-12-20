# Bolz 360

A free web app where football fans talk face to face in small video and voice rooms called **Corners** (max 4 fans), before, during and after every match.

> **Status: early prototype.** The Welcome and sign-up screen is built. Pick your club, Matches, Match page, Corner and Profile are next. There is no database schema and no live video yet.

**Stack:** Vite 8 · React 19 · TypeScript · Tailwind CSS 4 · Supabase (accounts and data). Live video will use Daily.

---

## Quick start

You need **Node.js 20.19+ or 22.12+** and npm.

```bash
npm install
cp .env.example .env.local     # then fill in the two Supabase values, see below
npm run dev
```

Open **http://localhost:5173**. The page reloads when you save a file.

The app also runs **without** Supabase keys. It then shows a "Not connected to Supabase" notice and sign-in is disabled. That is enough for working on layout and styling.

## Connecting Supabase

1. Ask the team for access to the **dev** Supabase project, or create your own at [supabase.com](https://supabase.com) (the free tier is enough).
2. In **Project Settings → API**, copy the project URL and the **publishable (anon)** key into `.env.local`:

   ```
   VITE_SUPABASE_URL=https://<your-project>.supabase.co
   VITE_SUPABASE_ANON_KEY=<publishable key>
   ```

   Never put the `service_role` key here. Everything prefixed `VITE_` is shipped to the browser.
3. In **Authentication → URL Configuration → Redirect URLs**, add `http://localhost:5173`, so sign-in links bring you back to your local app.
4. To use the prototype guest sign-in, turn on **Authentication → Sign In / Providers → Allow anonymous sign-ins**, in a dev project only. Never on the main project: it would let anyone into the live beta.
5. Restart `npm run dev`. Vite reads `.env.local` only at start-up.

`.env.local` is git-ignored. Do not commit keys.

### Environment variables

| Variable | Required | What it does |
|---|---|---|
| `VITE_SUPABASE_URL` | Yes, for sign-in | Your Supabase project URL |
| `VITE_SUPABASE_ANON_KEY` | Yes, for sign-in | The publishable (anon) key |
| `VITE_ALLOW_GUEST` | No | `true` shows the guest sign-in in production builds. It is always shown in `npm run dev`. Never set it for the live beta |

## Environments

| | Local (`npm run dev`) | Preview (Vercel, every branch) | Live beta (Vercel, `main`) |
|---|---|---|---|
| Supabase project | dev | dev | main (EU West, Ireland) |
| Who can sign in | anyone, guest sign-in on | team, guest sign-in on | the founders only |

Until a separate dev project exists, local and previews use the main project, with guest sign-in off. Create the dev project before the first migration (see the Sprint 1 task OPS-4 in Notion).

- **Try a change:** push a branch. Vercel posts a preview link on the commit or pull request.
- **Ship:** merge to `main`. The live beta updates within about a minute. A failed build does not replace it.
- Never point `.env.local` or `supabase link` at the main project.

Setting up and running the live beta (Vercel, the main Supabase project, rollbacks) is documented on the Sprint 1 task OPS-4, "Hosting with per-PR preview deploys", in Notion.

## Local database

A full Supabase stack (Postgres, auth, API, Studio) on your machine, built from the migrations in this repo. Use it to try schema changes before they reach a cloud project.

**You need** Docker running (Docker Desktop, OrbStack or Colima). The first start downloads the images, which takes a few minutes.

| Command | Does |
|---|---|
| `npm run db:start` | Start the local stack and print its URLs and keys |
| `npm run db:reset` | Rebuild the local database: every migration, then the fixtures and `supabase/seed.sql` |
| `npm run db:diff` | Show schema changes made in local Studio that are not in a migration yet (`-- -f <name>` saves them as one) |
| `npm run db:types` | Regenerate `src/lib/database.types.ts` from the local database |
| `npm run db:stop` | Stop the stack. The data is kept until the next reset |

To run the app against it, put the local values in `.env.local` and restart `npm run dev`:

```
VITE_SUPABASE_URL=http://127.0.0.1:54321
VITE_SUPABASE_ANON_KEY=<the publishable (anon) key printed by db:start>
```

`npx supabase status` prints the URL and keys again. They are the same on every machine and only work locally.

- **Studio** (tables, SQL editor): http://127.0.0.1:54323
- **Sign-in emails** are not sent. Read them in Mailpit at http://127.0.0.1:54324. The guest sign-in also works: anonymous sign-ins are on in `supabase/config.jsonc`, for the local stack only.
- **Seed data:** the launch clubs come from a migration. `db:reset` adds the fixtures in `supabase/data/` and one test match that is always live.
- **After every schema change** run `npm run db:reset`, then `npm run db:types`, and commit the updated types file with the migration. The Supabase client is typed with it, so the build fails when code and schema disagree.

## Database changes

Every change to the database is a migration file in `supabase/migrations/`, committed like code. Never create or change tables in the main project's dashboard.

1. Once per machine: `npx supabase login`, then `npx supabase link --project-ref <dev project ref>` (the ref is in the dev project's dashboard URL).
2. `npm run db:new -- add_profiles` creates `supabase/migrations/<timestamp>_add_profiles.sql`. Write the SQL, with row-level security on for every new table.
3. `npm run db:reset` applies it to your local database (see Local database). Then `npm run db:types`.
4. `npm run db:push` applies it to **dev**. Try it on a preview link.
5. Merge to `main`. Supabase's GitHub integration applies it to **main**. If it fails, fix it with a new migration rather than editing the old one.

## Commands

| Command | Does |
|---|---|
| `npm run dev` | Dev server at http://localhost:5173 |
| `npm run dev -- --host` | Same, also reachable from a phone on your Wi-Fi |
| `npm run build` | Type-check (`tsc -b`), then production build into `dist/` |
| `npm run preview` | Serve the production build at http://localhost:4173 |
| `npm run lint` | Lint with oxlint |
| `npm run db:new -- <name>` | New database migration file |
| `npm run db:push` | Apply new migrations to the linked (dev) Supabase project |
| `npm run db:start`, `db:stop`, `db:reset`, `db:diff`, `db:types` | Local database, see Local database above |

There are no tests yet. Run `npm run build` and `npm run lint` before you push. The build fails on type errors.

## Project layout

```
src/
  main.tsx          Entry point: fonts, global CSS, renders <App />
  App.tsx           Switches on the session: signed out → Welcome, signed in → app
  index.css         Design tokens (@theme) and the base styles
  screens/          One file per screen (Welcome.tsx, SignedIn.tsx)
  components/       Shared pieces (Button, Header, Logo)
  lib/              Supabase client (supabase.ts) and auth calls (auth.ts)
public/             Static files served as-is (favicon)
supabase/           Supabase config and database migrations
vercel.json         Vercel build settings and headers
DESIGN_GUIDELINES.md  Components, screen layouts, contrast and copy rules
CLAUDE.md         Technical and development notes (also read by Claude Code)
```

There is no router yet. `App.tsx` decides what to show.

---

## How to

### Sign in while developing

Email magic links work, but Supabase's built-in mailer only sends a few emails an hour. To skip email, use the guest sign-in:

1. Turn on anonymous sign-ins in Supabase (Connecting Supabase, step 4).
2. On the Welcome screen, tap **"Prototype: skip email, go straight in"**.
3. Confirm 18+ and accept the house rules. You are signed in as a guest with a real Supabase user ID.

To sign out, use **Log out** on the signed-in screen.

The guest sign-in is for the prototype only. It must be removed before anyone outside the team joins: v1 requires real profiles.

### Add a screen

1. Create `src/screens/YourScreen.tsx` and export a named component.
2. Start from the existing page frame:

   ```tsx
   import { Header } from '../components/Header.tsx'

   export function YourScreen() {
     return (
       <div className="min-h-dvh bg-concrete">
         <Header />
         <main className="mx-auto max-w-app px-4 py-6">
           <div className="border-2 border-tarmac bg-chalk p-5">
             <h1 className="font-display text-title uppercase">Title</h1>
           </div>
         </main>
       </div>
     )
   }
   ```

3. Show it from `App.tsx`. Until a router is added, switch on state there.
4. Check the screen's section in `DESIGN_GUIDELINES.md` (section 8) for layout and content.

### Style with the design tokens

All colours, fonts and sizes are defined in the `@theme` block of `src/index.css`. There is no `tailwind.config`. Use the token classes, never raw hex values:

| Kind | Classes |
|---|---|
| Colours | `bg-cone` (live), `bg-flood` (actions), `bg-tarmac`, `bg-concrete`, `bg-chalk`, `bg-spray` (and `text-*`, `border-*`) |
| Fonts | `font-display` (headlines, uppercase), `font-sans` (default), `font-sticker` (stickers only) |
| Sizes | `text-display`, `text-title`, `text-card`, `text-body`, `text-small`, `label` |
| Layout | `max-w-app` (480 px column) |
| Texture | `fence` (decoration only, never behind text) |

The look is hard-edged: thick dark borders, flat colour blocks, no rounded cards and no soft shadows. The radius and shadow scales are switched off on purpose. `rounded-full` still works for avatars, and `shadow-sticker` gives the hard sticker shadow.

On dark backgrounds (Tarmac or blue), add `on-dark` to the container so the focus ring turns Chalk.

### Use buttons

```tsx
import { Button } from '../components/Button.tsx'

<Button onClick={go}>Find a corner</Button>              // primary: the one main action
<Button variant="solid">Join</Button>                    // repeated actions in a list
<Button variant="outline">Back</Button>                  // secondary actions
<Button variant="onColour">Log in</Button>               // on a blue, orange or Tarmac block
```

Buttons are full width and 48 px tall by default. Pass `className` for spacing (`mt-3`).

### Talk to Supabase

Import the shared client. It is `null` when keys are missing, so check for that:

```ts
import { supabase } from './lib/supabase.ts'

if (supabase) {
  const { data, error } = await supabase.from('clubs').select('*')
}
```

Put calls in `src/lib/` rather than inside screens, and return friendly messages for errors (see `lib/auth.ts`). Turn on row-level security for every table you create.

### Add a font weight

Fonts are self-hosted through `@fontsource` (no requests to Google's servers, for GDPR). To add a weight, import it in `src/main.tsx`, for example `import '@fontsource/archivo/latin-600.css'`.

### Test on a phone

Run `npm run dev -- --host` and open the "Network" address from a phone on the same Wi-Fi. Magic links still point to `localhost`, so use the guest sign-in on the phone.

---

## Writing UI copy

Use the product's words: **Corner** (never "room"), **fans** (never "users"), **Build your corner**, **Find a corner**, **Pull up**. Voice is loud, plain and street, not pundit. The full list is on the "Bolz 360: Product overview" page in Notion and in `DESIGN_GUIDELINES.md` section 11.

## Troubleshooting

| Problem | Fix |
|---|---|
| "Not connected to Supabase" | `.env.local` is missing or empty. Fill it in and restart `npm run dev` |
| Magic link email never arrives | The built-in mailer's hourly limit is reached. Wait, or use the guest sign-in |
| Magic link opens the wrong site or errors | Add `http://localhost:5173` to Redirect URLs in Supabase |
| "Guest sign-in is off in Supabase" | Turn on Allow anonymous sign-ins (see Connecting Supabase, step 4) |
| `npm install` or `dev` fails on start-up | Check `node -v` is 20.19+ or 22.12+ |

## Licence

All rights reserved. The code is public for reference only; using, copying or deploying it needs written permission. The Bolz 360 name and logo are not licensed for any use. See [LICENSE](LICENSE).

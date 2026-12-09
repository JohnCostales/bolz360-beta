# Deploying Bolz 360

One-time setup and running notes for the live beta. For working on the code, see the [README](../README.md).

The live beta is a closed test for the two founders.

| Part | Where |
|---|---|
| App | Vercel project `bolz360` (team `bolz360`, Hobby), https://bolz360.vercel.app, deploys every push to `main` |
| Previews | Vercel, every other branch, login-protected links |
| Database and sign-in | Supabase project `yulevmojardublnmbyec` (**main**, EU West, Ireland) |

For now, local development and previews use the main project too, with guest sign-in off. Before the first database migration, add a second, **dev** project (the free tier allows two), point `.env.local`, the Vercel Preview variables and `supabase link` at it, and turn on anonymous sign-ins there.

## One-time setup

Steps marked ✓ are done.

**A. Vercel ✓**

- Project `bolz360` is connected to the `bolz360-beta` GitHub repo. `vercel.json` sets the build.
- Production and Preview have `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` for the main project. `VITE_ALLOW_GUEST` is not set for Production.
- Check **Settings → Deployment Protection**: **Vercel Authentication** on (Standard Protection), so preview links need a Vercel login. The production address stays public; sign-in is what keeps it closed.

**B. Supabase main project**

1. **Organization → Team**: invite your co-founder. Supabase's built-in mailer only sends to members of the organization's team, so without this their magic links never arrive.
2. **Authentication → Sign In / Providers**: Email on ✓, anonymous sign-ins off ✓, **Allow new users to sign up** on for now (step D turns it off).
3. **Authentication → Users**: delete leftover test and guest accounts from the prototype.

**C. Point sign-in links at the right site**

Supabase main → **Authentication → URL Configuration**:

- Site URL: `https://bolz360.vercel.app`
- Redirect URLs: `https://bolz360.vercel.app`, `https://*-bolz360.vercel.app/**` (previews) and `http://localhost:5173` (local)

**D. Sign up, then lock the door**

1. Each founder opens the production address, taps Sign up, confirms 18+ and the house rules, and opens the emailed link. (This records the consent timestamps. Inviting from the dashboard would skip them.)
2. Supabase main → **Authentication → Users** shows exactly two fans.
3. **Authentication → Sign In / Providers**: turn **Allow new users to sign up off**. Anyone else who tries now sees "Bolz 360 is invite-only for now". To add someone later, turn it on, let them sign up, turn it off.

**E. Connect Supabase to this GitHub repo (database changes)**

Every change to the database is a migration file in `supabase/migrations/`, committed like code. Supabase's GitHub integration applies new migrations to **main** when they land on the `main` branch. This works on the free plan. Preview databases per pull request ("Branching") need Pro, so the dev project (once it exists) is updated by hand with the CLI.

1. Supabase **main** → **Project Settings → Integrations → GitHub → Connect**, and authorize the Supabase GitHub app for `bolz360-beta` only.
2. Supabase directory: `supabase`. Production branch: `main`. Turn **Deploy to production** on. Leave automatic branching off.
3. When a dev project exists, do **not** connect it to the repo.

**F. Smoke test on a phone**

- No "skip email" button on the production address.
- Sign up with a third email address: the invite-only message, no email sent.
- Log in with an unknown address: "check your email", and no email arrives (no account check possible).
- Both founders can log in and log out.

## Running the beta

- **Ship:** push or merge to `main`. Vercel builds and the beta updates within about a minute. A failed build (type error) does not replace the live version.
- **Try a change first:** push a branch. Vercel posts a preview link on the commit or PR, running against the dev project (the main project until a dev one exists).
- **Roll back:** Vercel → **Deployments** → pick the last good one → **Promote to Production**.

## Free-tier limits to know

- **Supabase pauses a free project after a week without activity.** If the beta looks dead, restore it from the dashboard.
- **Built-in mailer:** a few emails an hour, team members only. Set up custom SMTP (for example Resend, free tier) before inviting the 20–30 test fans.
- **Vercel Hobby is for non-commercial use.** Move to Vercel Pro or another host before Bolz 360 earns money.
- The closed beta does not cover opening up: report, block, house rules, privacy policy and terms come first (see `CLAUDE.md`, Safety rules and Build order).

# Deploying Bolz 360

One-time setup and running notes for the live beta. For working on the code, see the [README](../README.md).

The live beta is a closed test for the two founders. It runs on Vercel, with its own Supabase project (**main**), separate from the **dev** project used for development and Vercel previews.

## One-time setup

Do these in order. Steps A, B and E need a browser.

**A. Supabase main project**

1. In [supabase.com](https://supabase.com), **New project** in the existing organization: name `bolz360-main`, region **Central EU (Frankfurt)** (GDPR), free plan. Keep the database password in a password manager.
2. **Organization → Team**: invite your co-founder. Supabase's built-in mailer only sends to members of the organization's team, so without this their magic links never arrive.
3. **Authentication → Sign In / Providers**: Email on; **Allow anonymous sign-ins off**; **Allow new users to sign up on** for now (step D turns it off).
4. **Project Settings → API**: copy the project URL and the publishable (anon) key for step B.

**B. Vercel**

1. In Vercel (team `bolz360`, Hobby plan), **Add New → Project → Import** `bolz360-beta`. `vercel.json` sets the build. Name the project `bolz360` if it is free: the address becomes `bolz360.vercel.app`.
2. Before the first deploy, under **Environment Variables**, add:

   | Variable | Production | Preview |
   |---|---|---|
   | `VITE_SUPABASE_URL` | main project URL | dev project URL |
   | `VITE_SUPABASE_ANON_KEY` | main publishable key | dev publishable key |
   | `VITE_ALLOW_GUEST` | *(leave out)* | `true` |

3. **Deploy**. Note the production address (`https://<project>.vercel.app`).
4. **Settings → Deployment Protection**: keep **Vercel Authentication** on (Standard Protection), so preview links need a Vercel login. The production address stays public; sign-in is what keeps it closed.

**C. Point sign-in links at the right site**

1. Supabase **main** → **Authentication → URL Configuration**: Site URL = the production address; add it to Redirect URLs too.
2. Supabase **dev** → Redirect URLs: add `https://*-<your-vercel-account>.vercel.app/**` so magic links from preview builds come back to the preview.

**D. Sign up, then lock the door**

1. Each founder opens the production address, taps Sign up, confirms 18+ and the house rules, and opens the emailed link. (This records the consent timestamps. Inviting from the dashboard would skip them.)
2. Supabase main → **Authentication → Users** shows exactly two fans.
3. **Authentication → Sign In / Providers**: turn **Allow new users to sign up off**. Anyone else who tries now sees "Bolz 360 is invite-only for now". To add someone later, turn it on, let them sign up, turn it off.

**E. Connect Supabase to this GitHub repo (database changes)**

Every change to the database is a migration file in `supabase/migrations/`, committed like code. Supabase's GitHub integration applies new migrations to **main** when they land on the `main` branch. This works on the free plan. Preview databases per pull request ("Branching") need Pro, so the dev project is updated by hand with the CLI.

1. Supabase **main** → **Project Settings → Integrations → GitHub → Connect**, and authorize the Supabase GitHub app for `bolz360-beta` only.
2. Supabase directory: `supabase`. Production branch: `main`. Turn **Deploy to production** on. Leave automatic branching off.
3. Do **not** connect the dev project to the repo.

**F. Smoke test on a phone**

- No "skip email" button on the production address.
- Sign up with a third email address: the invite-only message, no email sent.
- Log in with an unknown address: "check your email", and no email arrives (no account check possible).
- Both founders can log in and log out.

## Running the beta

- **Ship:** push or merge to `main`. Vercel builds and the beta updates within about a minute. A failed build (type error) does not replace the live version.
- **Try a change first:** push a branch. Vercel posts a preview link on the commit or PR, running against the dev project.
- **Roll back:** Vercel → **Deployments** → pick the last good one → **Promote to Production**.

## Free-tier limits to know

- **Supabase pauses a free project after a week without activity.** If the beta looks dead, restore it from the dashboard.
- **Built-in mailer:** a few emails an hour, team members only. Set up custom SMTP (for example Resend, free tier) before inviting the 20–30 test fans.
- **Vercel Hobby is for non-commercial use.** Move to Vercel Pro or another host before Bolz 360 earns money.
- The closed beta does not cover opening up: report, block, house rules, privacy policy and terms come first (see `CLAUDE.md`, Safety rules and Build order).

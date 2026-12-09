# Bolz 360 design guidelines

How Bolz 360 should look, behave and read in v1. It sits between the brand canvas (what the brand feels like) and the build (what goes on screen).

**Where the rules come from.** Each rule is one of three kinds, and is marked where it is not obvious:

- **Source**: stated in `documentations/Bolz 360 Product Spec v1.pdf` or `documentations/Bolz 360 Brand.pdf`. These are fixed. If this file disagrees with a PDF, the PDF wins.
- **Profile**: a pattern borrowed from apps with a similar profile (section 1). These are proven elsewhere, and adapted here.
- **Proposal**: a value the sources leave open (sizes, spacing, timings). These are a starting point and can change freely.

The comparisons to other apps come from general knowledge of those products, not from a fresh audit of their current versions. Check the live app before copying a detail.

## Contents

1. [Application profile](#1-application-profile)
2. [Design principles](#2-design-principles)
3. [Colour](#3-colour)
4. [Type](#4-type)
5. [Shape, spacing and texture](#5-shape-spacing-and-texture)
6. [Logo and motion](#6-logo-and-motion)
7. [Components](#7-components)
8. [Screens](#8-screens)
9. [The live Corner](#9-the-live-corner)
10. [Safety in the interface](#10-safety-in-the-interface)
11. [Voice and copy](#11-voice-and-copy)
12. [Accessibility and performance](#12-accessibility-and-performance)
13. [Tokens for the build](#13-tokens-for-the-build)
14. [Open questions](#14-open-questions)

## 1. Application profile

Bolz 360 is not one kind of app. It overlaps five profiles, and each one has already solved part of the problem.

| Profile | Similar apps | What Bolz 360 shares with them |
|---|---|---|
| Drop-in small-group video and voice | Houseparty, Clubhouse, Discord voice channels, X Spaces | Rooms you can see into before joining, and join in one tap |
| Video calling | Google Meet, FaceTime, Whereby, Daily's own prebuilt UI | Tiles, camera and mic controls, permissions, poor-network states |
| Football matchday | OneFootball, FotMob, Sofascore | Club picked at onboarding, a fixture list as home, match states |
| Live community chat | Twitch chat, Discord text channels, WhatsApp communities | Fast group chat during an event, reactions, chat rules |
| Meeting strangers safely | Bumble, Hinge, WhatsApp's unknown-sender screen | Mutual consent before contact, report and block within reach |

### What to borrow

| Pattern | Seen in | How it applies here |
|---|---|---|
| Show who is inside before you join | Houseparty, Discord, Clubhouse | A Corner row shows the seated fans and the free seats. The mock-up already does this. Never hide a Corner behind a blind "Join" button. |
| One tap in, one tap out | Discord, Clubhouse ("Leave quietly") | JOIN from the list takes a seat. LEAVE is always on screen in a Corner and needs no confirmation. |
| Speaking indicator on the tile | Discord (ring around the avatar), Meet | A thick Cone Orange border on the tile of whoever is talking. Essential in voice-only Corners. |
| Check camera and mic before others see you | Google Meet's pre-join screen | A short "Pull up" sheet with mic and camera toggles (section 9). |
| Explain the permission before the browser asks | Meet, Whereby | One sentence in our own words, then the browser prompt. A denied prompt gets a recovery screen, not a dead end. |
| Club first, everything filtered by it | OneFootball, FotMob | Pick your club is the second screen. Matches, chats and fans online all default to that club. |
| Match state is the loudest thing on a fixture | FotMob, Sofascore | One status badge per match card: upcoming, Corners open, live, closed (section 7). |
| Rules shown before the first message | Twitch chat rules, Discord rules screening | House rules are accepted at sign-up and linked from every chat and Corner. |
| Both sides agree before a private call | Bumble, Hinge | One-to-one requests are accept or decline. Declining is silent. |
| Report and block on the person, not in settings | WhatsApp, Discord | Every tile, message and profile has the menu. Two taps to block. |

### What not to borrow

- **Stage and audience** (Clubhouse, X Spaces). The spec rules it out: 4 fans, no hosts.
- **Stats-dense match screens** (FotMob, Sofascore). There is no match data in v1. A fixture is a time, a channel and its Corners.
- **Infinite feeds, follower counts, streaks.** The measure is fans coming back on matchday, not time on screen.
- **Being dropped into a call** (Houseparty's friends could walk into your room). The spec says nobody is ever put into a call they did not choose.
- **Soft, rounded, pastel social UI.** It is the default look of this category and the opposite of the brand.
- **Dark-pattern permission nags.** No repeated prompts to turn the camera on. Camera is a choice.

## 2. Design principles

1. **The Corner is the product.** On any screen, the shortest path leads to a seat. If a screen has a match on it, it has a way into a Corner.
2. **Faces before features.** Show the fans who are there (avatars, seats, tiles) ahead of counts, labels and settings.
3. **Free seats are an invitation.** The dashed circle is the most important shape in the app. An empty seat reads as "this one is yours", not as absence.
4. **Loud layout, quiet controls.** Headlines, colour blocks and stickers carry the energy. Buttons, toggles and forms stay plain and predictable.
5. **Safety is furniture.** Report, block and leave look like part of the screen, at the same weight as other controls, in the same place every time.
6. **One accent per job.** Orange means live. Blue means tap here. Neither is used for decoration (section 3).
7. **Built for a phone in one hand, with a match on the telly.** Short glances, big targets, nothing that needs reading twice.

## 3. Colour

### Roles

| Token | Hex | Role | Never use for |
|---|---|---|---|
| Cone Orange | `#FF5B1A` | Live and "now": open Corners badge, live dot, speaking border, active nav tab, the "360" in the wordmark | Buttons, links, body text on light backgrounds |
| Floodlight Blue | `#2F5BFF` | Actions: primary buttons, links, the fan's own avatar, breaking-news banner | Status, decoration |
| Tarmac | `#0B0B0B` | Text, borders, header bar, secondary filled buttons, the live Corner background | |
| Concrete | `#D8D6D0` | Page background | Card fill |
| Chalk | `#F6F4EE` | Cards, bottom nav, text on Tarmac and on blue | Page background |
| Yellow | `#FFD21F` | Second accent on Tarmac only: ring arrow, sprayed 360, stickers | Anything on Chalk or Concrete |

The role split between orange and blue is the rule most worth protecting. The spec gives orange "live states" and blue "buttons, links". Apps in the matchday profile train fans to read one colour as "happening now"; if orange also marks buttons, the live signal stops working.

### Pairings and contrast

Measured WCAG 2 contrast ratios. Body text needs 4.5, large or bold text and interface shapes need 3.

| Text or shape | Background | Ratio | Use |
|---|---|---|---|
| Tarmac | Chalk | 17.9 | Default text on cards |
| Tarmac | Concrete | 13.5 | Default text on the page |
| Chalk | Tarmac | 17.9 | Header, dark banners, live Corner |
| Yellow | Tarmac | 13.6 | Stickers and tags on the wall |
| Tarmac | Cone Orange | 6.3 | **The only text colour allowed on orange** |
| Cone Orange | Tarmac | 6.3 | Orange text is allowed on Tarmac only |
| Chalk | Floodlight Blue | 4.7 | Button labels and banner text on blue |
| Floodlight Blue | Chalk | 4.7 | Links inside cards |
| Floodlight Blue | Tarmac | 3.8 | Shapes and large text only |
| Floodlight Blue | Concrete | 3.6 | **Fails for body text.** Put links on Chalk, or underline Tarmac text instead |
| Chalk or white | Cone Orange | 2.8 / 3.1 | **Not allowed** |
| Cone Orange | Chalk or Concrete | 2.8 / 2.1 | **Not allowed for text.** Fills and borders only |
| Yellow | Chalk | 1.3 | **Not allowed** |

Two more rules:

- **Never signal with colour alone.** "Live" is an orange block and the word. A muted mic is an icon with a slash, not a grey icon.
- **No tints, gradients or opacity steps** of brand colours for hierarchy. Hierarchy comes from size, weight and blocks. Disabled controls are the one exception (section 7).

### Light and dark

Proposal: no theme switch in v1. Browsing screens are light (Concrete page, Chalk cards). The live Corner is always dark (Tarmac), because video reads better on black and the brand's "black wall" belongs there. The brand canvas mentions a night mode; treat it as later work.

## 4. Type

Source: Archivo Black for headlines in uppercase, Archivo for everything else, Permanent Marker for stickers and spray tags only.

Proposed scale (mobile, in px; size / line height):

| Style | Font | Size | Case | Used for |
|---|---|---|---|---|
| Display | Archivo Black | 36 / 36 | Upper | Welcome screen, empty states |
| Screen title | Archivo Black | 28 / 30 | Upper | "YOUR MATCHES" |
| Card title | Archivo Black | 22 / 24 | Upper | Fixture name |
| Button | Archivo 800 | 16 / 20 | Upper | All buttons |
| Label | Archivo 700 | 12 / 16, tracking 0.12em | Upper | "PREMIER LEAGUE · 17:30", nav tabs, badges |
| Strong | Archivo 700 | 16 / 22 | Sentence | Corner name, fan name |
| Body | Archivo 400 | 16 / 24 | Sentence | Everything else |
| Small | Archivo 400 | 14 / 20 | Sentence | Meta lines, timestamps |
| Sticker | Permanent Marker | 18 and up | Either | Stickers, spray tags, badge art |

Rules:

- **Uppercase is for short things**: titles, labels, buttons. Nothing longer than about four words. Sentences are in sentence case.
- **Permanent Marker never carries information a fan needs.** It decorates. If the sticker fails to load or is hidden from a screen reader, nothing is lost.
- **Minimum size is 12 px**, and only for uppercase labels. Chat text and form inputs are 16 px (this also stops iOS Safari zooming on focus).
- **Numbers that update** (kick-off countdown, seats free) use tabular figures so they do not shift.
- Self-host the three fonts (the build uses `@fontsource` packages, which set `font-display: swap`), and only the weights in the table. Do not load them from Google's servers: that sends each fan's IP address to Google, a GDPR risk for an app run from Germany.

## 5. Shape, spacing and texture

Source: flat colour blocks, hard edges, thick dark borders, no rounded cards or soft shadows.

**Shape**

- **Corner radius is 0** on cards, buttons, inputs, banners, sheets and video tiles.
- **Circles are reserved for people and the ring**: avatars, seats, the live dot, The Ring. A circle on screen always means "a fan" or "the brand".
- **Borders**: 2 px Tarmac around cards and outline buttons, 2 px Tarmac rules between rows inside a card. 4 px for the speaking border and the active tab bar.
- **No soft shadows, blurs or glass.** Layers separate by border and colour block. Stickers may use a hard offset shadow (4 px right and down, solid Tarmac, no blur).

**Spacing** (proposal): a 4 px base. Use 4, 8, 12, 16, 24, 32, 48.

- Page gutter 16. Card padding 16 to 20. Gap between cards 16.
- Touch targets at least 44 × 44 px, with 8 px between neighbours. The JOIN button in the mock-up is the reference size.
- Content column is at most 480 px wide, centred, on larger screens. v1 is a phone-first web app; desktop gets the phone layout on a Concrete background, not a second design.
- Respect `env(safe-area-inset-*)` at the top bar and bottom nav, and size full-height screens with `100dvh`.

**Texture** (source: cage fence, chalk lines, tilted sticker badges, spray tags)

- Texture goes where there is no content: the welcome screen, empty states, loading, profile badge area, the header of the live Corner while waiting for others.
- **Never behind text, lists, chat or video.**
- At most one sticker or tag per screen. Tilt between 2° and 6°. A sticker is never a button.

**Icons** (proposal): one outline set at a 2 px stroke with square caps to match the borders (Lucide, which Lovable ships by default, fits). Any icon without a visible label gets an accessible name. Control-bar icons in the Corner always have a text label beneath.

## 6. Logo and motion

**Logo** (source: The Ring, Brand p.5)

- In the app: the *clean* version only. The header uses the horizontal lockup in Chalk and orange on Tarmac, as in the mock-up.
- The *street* version (extrude and tilt) is for posters, merch and social. It does not appear inside the product, except as artwork on the welcome screen.
- The ring alone is the app icon, the favicon and the loading spinner.
- Do not use the round 1 and round 2 explorations (Brand p.3 and p.4).
- All logo files are drafts until a designer redraws them. Keep the logo in one component so it can be swapped once.

**Motion** (proposal)

- **Fast and direct**: 120 to 200 ms, ease-out. Things snap into place; nothing bounces or drifts.
- **The ring spins** as the only loading indicator, one turn per second.
- **Motion with meaning only**: a seat filling, a fan starting to speak, a reaction rising from a tile, a sheet sliding up. No decorative animation on scroll.
- **Reactions** rise from the sender's tile and fade within 2 seconds. A burst is capped so it never covers a face.
- With `prefers-reduced-motion`, replace movement with an instant state change. The spinner becomes a static ring with the text "Loading".

## 7. Components

### Buttons

| Kind | Look | Use |
|---|---|---|
| Primary | Floodlight Blue fill, Chalk label | The one main action on a screen: BUILD YOUR CORNER |
| Solid | Tarmac fill, Chalk label | Repeated actions in a list: JOIN |
| Outline | Chalk fill, 2 px Tarmac border, Tarmac label | Secondary actions: MATCH CHAT |
| On colour | Chalk fill, Tarmac label | Buttons sitting on a blue or orange block: TALK IT |
| Danger | Chalk fill, 2 px Tarmac border, Tarmac label, icon | Report, block, kick. Danger is said in words, not in red; the palette has no red |

- One primary button per screen. Height 48 px, label in the Button style, never more than three words.
- Pressed: the button shifts 2 px down and right. Focus: 3 px Floodlight Blue outline with a 2 px offset (use Chalk on blue and Tarmac backgrounds).
- Disabled: Concrete fill, Tarmac label at 40% opacity, no border. Say why next to it ("Corner is full").

### Match card

The reference is Brand p.2. Top to bottom:

1. Label line (competition, kick-off time) with the status badge on the right.
2. Fixture in Card title style.
3. Meta line: TV service, and a link to pubs showing it.
4. One row per Corner with a free seat (up to 3, then "See all Corners").
5. Action row: BUILD YOUR CORNER (primary) and MATCH CHAT (outline).

On the Matches home screen the card collapses to rows 1 to 3 plus a single line of Corner status ("3 Corners open · 5 seats free").

### Status badge

One per fixture. This vocabulary is a proposal built on the spec's timing rules.

| State | When | Badge |
|---|---|---|
| Upcoming | More than 60 min before kick-off | No block; "Corners open at 16:30" in Small text |
| Corners open | From 60 min before kick-off | Orange block, Tarmac text: CORNERS OPEN |
| Live | Kick-off to final whistle | Orange block with a pulsing dot: LIVE |
| Full time | Up to 60 min after the whistle | Tarmac block, Chalk text: FULL TIME · CORNERS OPEN |
| Closed | After that | Outline block: CLOSED |

There are no live scores in v1, so "Live" is driven by the scheduled kick-off time. Do not show a score or a match minute.

### Corner row and seats

- **Four seat circles, always**, 40 px, so every row has the same rhythm. Taken seats come first.
- **Taken seat**: the fan's photo, or initials on a colour block if there is no photo. The fan's own seat is Floodlight Blue.
- **Free seat**: dashed 2 px Tarmac circle with a plus. It is tappable and does the same as JOIN.
- **Text**: Corner name in Strong, then seats free and mode in Small ("1 seat free · pull up", "3 seats free · voice only").
- **Full Corner**: no JOIN button. Show "Full" and offer the next Corner with a free seat, as the spec requires.
- **Private Corner**: not listed. Its invite link opens the Pull up sheet directly.
- A Corner containing a fan you have blocked, or who has blocked you, does not appear at all.

### Banners

- **Breaking news**: Floodlight Blue block, BREAKING label, headline, TALK IT button. One at a time, placed under the first match card.
- **Fans online**: Tarmac strip with an orange live dot and a sticker tag. Opens Fans online.
- **System notices** (reconnecting, Corner closing in 5 minutes): Tarmac strip at the top of the screen, plain text, no sticker.

### Navigation

- **Header**: Tarmac bar, horizontal lockup on the left, the fan's avatar on the right opening Profile.
- **Bottom nav**: Chalk bar with a 2 px Tarmac top rule, five text tabs in Label style: MATCHES · CHATS · NEWS · PODS · WATCH. The active tab has a 4 px Cone Orange bar above it and heavier weight. Text only, no icons, as in the mock-up.
- Stage 2 tabs are hidden until they are built. Do not ship "coming soon" tabs.
- The bottom nav is hidden inside a live Corner. The Corner has its own control bar.

### Chat

- Messages are flat rows, not bubbles: avatar, name in Strong, time in Small, then text. A 1 px Tarmac rule at 15% between messages is the only divider.
- Your own messages get a Floodlight Blue 4 px bar on the left edge instead of moving to the right.
- The four reactions from the spec (fire, ball, goal celebration, frustration) sit in a fixed row above the input. No emoji picker in v1.
- Long-press or the "more" button on a message opens Report and Block.
- New messages while scrolled up: a Tarmac "New messages" pill at the bottom, rather than jumping the list.

### Forms, sheets and feedback

- **Inputs**: Chalk fill, 2 px Tarmac border, label above in Label style, 48 px high, 16 px text. Errors are a sentence under the field with an icon, and the border goes to 4 px.
- **Sheets** slide up from the bottom with a 2 px Tarmac top border and a Tarmac scrim at 60%. Use them for Pull up, Report, Build your corner. Full-screen dialogs are for sign-up steps only.
- **Toasts**: Tarmac block, Chalk text, bottom of the screen above the nav, 4 seconds. For confirmations only ("Request sent"). Errors that need action stay on screen until dealt with.
- **Empty states** carry the brand: a Display headline in the brand voice, one line of body, one button, and a texture or sticker. "NO CORNERS YET. Build the first one."
- **Loading**: the spinning ring for anything over 400 ms. Lists use flat Concrete blocks in the shape of the content, with no shimmer.

## 8. Screens

What matters most on each of the 11 v1 screens. Contents and actions are in the spec (p.6 to 7) and on the "Bolz 360: Product overview" page in Notion.

| Screen | Design priority |
|---|---|
| Welcome and sign-up | The one place the brand goes full volume: Tarmac wall, the logo, a tagline, a sticker. Then three plain steps: sign-in method, 18+ confirmation, house rules. The 18+ and house rules steps are separate, explicit taps, never pre-ticked. |
| Pick your club | Six large equal tiles in a 2 × 3 grid, one tap to pick a main club, then optional follows. No search, no scrolling. |
| Matches (home) | A dated list of collapsed match cards for your club. The next match with open Corners is first and expanded. If nothing is on today, lead with the next kick-off and the club chat. |
| Match page | The full match card from the mock-up. Corners with free seats are above the fold on a small phone. |
| Corner (live) | Section 9. |
| Profile | Photo, name and club at the top; badges as tilted stickers on a Tarmac panel; then plain rows for edit, blocked fans, settings, log out. On someone else's profile, Report and Block are visible buttons, not hidden in a menu. |
| Chats | Club chat pinned first, then one-to-one requests with ACCEPT and DECLINE on the row. Open requests show "2 of 3" so the cap is understood. |
| Fans online | A list of faces: photo, name, club, a REQUEST button. No distance, no "last seen". A sent request changes the button to "Requested" with a way to cancel. |
| News | One blue block per breaking story, with its Corners listed underneath in the same row pattern as a match. Empty most days, so the empty state matters. |
| Pods | Artwork, show name, one line, two buttons: open the podcast (leaves the app, so mark it with an external-link icon) and START A CORNER. |
| Watch | Per match: the TV service as a link, then pubs as rows (name, area). It is hand-entered data, so show "Updated" with a date. |

## 9. The live Corner

This screen has the most borrowed from the video-calling profile and the least room for brand decoration.

**Before joining: the Pull up sheet** (profile: Google Meet's pre-join screen, kept much shorter)

- Shows who is in the Corner, a mic toggle (on) and a camera toggle (off), matching the spec's defaults, and one button: PULL UP.
- If the camera is switched on, show the fan their own preview before they join.
- The first time, explain the permission in one line ("Bolz 360 needs your mic so the others can hear you") and then trigger the browser prompt.
- If permission is denied, show how to fix it in the browser, plus a "Join and listen only" route. Never a dead end.
- Tapping JOIN or PULL UP is also the user gesture that mobile browsers need before audio can play. Do not auto-join from a link without a tap.

**Tile layout** (portrait phone; no radius, 2 px gaps on Tarmac)

| Fans | Layout |
|---|---|
| 1 | One full tile, with free seats shown as dashed circles and "Waiting for fans. Share the link." |
| 2 | Two tiles stacked |
| 3 | Two tiles on top, one full-width below |
| 4 | 2 × 2 grid |

- **Video tile**: the video, cropped to fill, with a name label bottom left (Chalk on a Tarmac block).
- **Voice tile**: a flat colour block with the fan's photo or initials in a large circle and the name beneath. Voice tiles are full-size tiles, not second-class thumbnails; voice is core.
- **Speaking**: a 4 px Cone Orange border on the tile. **Muted**: a mic-off icon in the name label.
- **Your own tile** is mirrored, marked "You", and uses the same size as the others.
- Free seats stay visible as dashed circles in the top bar, so the Corner always shows there is room.

**Control bar** (bottom, Tarmac, fixed, icons with labels)

In this order: MIC · CAMERA · REACT · HOP · LEAVE.

- Mic and camera are toggles whose off state is a filled Chalk block with a slashed icon, so the state is readable at a glance.
- HOP takes the fan to the next Corner with a free seat in one tap, as the spec requires.
- LEAVE is the rightmost control, always visible, and needs no confirmation.
- Report and block are on each fan's tile (a "more" button, top right of the tile), and in the top bar for the Corner as a whole.

**States to design, not just the happy path**

- Connecting (ring spinner on the tile), reconnecting (Tarmac notice strip), poor network (camera drops to voice with a short notice).
- A fan leaves: their tile becomes a free seat immediately.
- Alone in the Corner: a countdown notice from the spec's 5 minute rule ("This Corner closes in 4:00 unless someone pulls up").
- Match Corner closing 60 minutes after the whistle: a notice 5 minutes before.
- Kick vote in progress (section 10).
- No recording, by spec. Say so once in the Pull up sheet: "Corners are never recorded."

## 10. Safety in the interface

The spec treats these as requirements. The design job is to make them reachable without making the app feel hostile.

- **Same place, every time.** The "more" button sits top right on a tile, a message, a profile. It opens the same sheet: Report, Block, and in a Corner, Vote to remove.
- **Two taps to block.** Block takes effect at once and confirms with a toast. No reason is asked for.
- **Report is three steps at most**: what happened (four or five options plus "something else"), optional detail, send. Confirm with what happens next: "We review reports within 24 hours." The reporter stays anonymous to the fan reported.
- **Kick vote.** Starting a vote is private. The other two fans get a quiet prompt ("Remove Sam from this Corner?" REMOVE / KEEP). The fan being voted on sees nothing until the result. Two of three removes them, and they land on the match page with a plain message and a link to the house rules.
- **Declines and blocks are silent.** A declined one-to-one request simply expires on the sender's side. A blocked fan is not told.
- **18+ and house rules** are their own steps at sign-up, in plain sentences. House rules stay one tap away from every chat and Corner.
- **Real profiles.** Name and photo are required fields at sign-up, explained as part of the deal ("Real fans, real faces"), not as form validation.
- **Tone.** Safety copy is calm and literal. No banter, no stickers, no Permanent Marker on any safety surface.
- **Privacy by default.** No online status visible outside your own club, no location, no read receipts. Ask for nothing at sign-up that the spec does not need.

## 11. Voice and copy

Source: loud, open to all, street not stadium, fans not pundits. People are "fans", never "users". Say "Corner", never "room".

| Do | Don't |
|---|---|
| "Pull up" | "Join room" |
| "Build your corner" | "Create a new session" |
| "3 seats free" | "1/4 participants" |
| "No Corners yet. Build the first one." | "No results found" |
| "Lost you for a second. Getting you back in." | "Connection error 1006" |
| "Arsenal fans are online now" | "12 users active" |

- **Buttons are verbs**, two or three words, uppercase.
- **Capital C for Corner** as a noun in sentences; the fixed phrases keep the spec's lower case ("Build your corner", "Find a corner").
- **Banter in the brand's voice, never about a club or a fan.** The app does not take sides between the six clubs.
- **Errors say what happened and what to do next**, in one or two sentences, with no blame and no codes.
- **British football English**: match, kick-off, full time, fixture, pitch, "v" between teams.
- **Times** in 24-hour format in the fan's local time zone. Dates as "Sun 18 Oct".
- Safety, legal and account copy is plain and literal (section 10).

## 12. Accessibility and performance

- **Contrast**: follow the pairing table in section 3. The pairs marked not allowed are the common mistakes with this palette.
- **Targets**: 44 × 44 px minimum. Controls in the Corner bar are at least 56 px.
- **Keyboard and focus**: every control reachable and visibly focused. Sheets trap focus and close on Escape.
- **Screen readers**: status changes are announced politely ("Sam pulled up", "You are muted"). Seats read as "Seat 3, free" or "Seat 2, Sam". Reaction animations are hidden from assistive tech; the reaction itself is announced once.
- **Captions for meaning**: mute, camera, speaking and live states all have a text or icon form besides colour.
- **Reduced motion** is honoured (section 6).
- **Text scaling**: layouts hold at 200% zoom. Uppercase titles wrap rather than truncate.
- **Performance is part of the design.** Fans open this on mobile data minutes before kick-off. The Matches screen should be usable before the fonts finish loading; video code loads only when a fan pulls up; images are sized for a 480 px column.
- **Browser support**: current iOS Safari and Android Chrome first. Test camera and mic permission flows on both, including the denied and "ask every time" cases.

## 13. Tokens for the build

**As built (19 Nov 2026):** Lovable is dropped and the app is coded in the repo with Tailwind 4, which has no `tailwind.config.ts`. The tokens below live in the `@theme` block of `src/index.css` under the same names (`cone`, `flood`, `tarmac`, `concrete`, `chalk`, `spray`). The config block and the Lovable and shadcn/ui notes below are kept for reference only.

These tokens turn the rules above into config. Names are a proposal; values for colour and fonts are from the spec.

```ts
// tailwind.config.ts (theme.extend)
colors: {
  cone: '#FF5B1A',      // live
  flood: '#2F5BFF',     // actions
  tarmac: '#0B0B0B',    // text, borders, wall
  concrete: '#D8D6D0',  // page
  chalk: '#F6F4EE',     // cards
  spray: '#FFD21F',     // second accent, on tarmac only
},
fontFamily: {
  display: ['"Archivo Black"', 'Impact', 'sans-serif'],
  sans: ['Archivo', 'system-ui', 'sans-serif'],
  sticker: ['"Permanent Marker"', 'cursive'],
},
borderRadius: { none: '0', full: '9999px' },   // remove every other radius
borderWidth: { DEFAULT: '2px', 0: '0', 1: '1px', 2: '2px', 4: '4px' },
boxShadow: { none: 'none', sticker: '4px 4px 0 0 #0B0B0B' },
maxWidth: { app: '480px' },
```

Notes for prompting Lovable or restyling shadcn/ui:

- shadcn components ship with rounded corners, soft shadows and a neutral grey palette. Set `--radius: 0`, remove shadow classes, and map `primary` to Floodlight Blue, `foreground` and `border` to Tarmac, `background` to Concrete and `card` to Chalk.
- Put a short version of sections 3 to 5 at the top of each Lovable prompt: "Flat colour blocks, 2 px black borders, no rounded corners except avatars, no shadows, no gradients. Orange means live only. Blue means buttons and links."
- Keep the logo, status badge, seat row and Corner tile as single shared components, so a brand change lands in one place.

## 14. Open questions

Carried over from the sources, or raised while writing this.

- **Tarmac value.** `#0B0B0B` in the spec, `#1B1C1E` on the brand canvas, and the mock-up is drawn with the lighter one. This file uses the spec value. Both pass every contrast pairing above.
- **Headline width.** The brand canvas sets headlines in regular-width Archivo Black (p.1); the mock-up and logo page use a wider cut (p.2, p.5). Archivo Black on Google Fonts has one width. Decide whether the wide look is wanted before a designer redraws the logo.
- **Club crests.** The spec asks for crests on Pick your club. Crests are club trademarks. Until that is cleared, use the club name on a colour block.
- **Fan avatars without a photo.** The spec requires a photo; the mock-up shows initials. Initials are treated here as the loading and fallback state only.
- **Red for danger.** The palette has none, on purpose or by omission. This file says danger in words and icons. Add a red only if testing shows report and block are being missed.
- **Night mode.** Mentioned on the brand canvas, absent from the spec. Deferred here.
- **Status badge wording** (section 7) and **control-bar order** (section 9) are proposals to test on the first matchday.

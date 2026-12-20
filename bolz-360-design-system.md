# Bolz 360 Design System

*The Markdown edition of the [Bolz 360 design system](https://claude.ai/artifact/UbYoKvWbAgPVh4upjT3rNx). Generated from the same files as the live system: the brand book, every token, and every component's guidelines and props. Live previews, the cover and the image assets are in the artifact.*

## Contents

1. [Overview](#overview)
2. [Foundations](#foundations)
3. [The mark](#the-mark)
4. [Iconography](#iconography)
5. [Motion](#motion)
6. [States and accessibility](#states-and-accessibility)
7. [Voice and content](#voice-and-content)
8. [Token reference](#token-reference)
9. [Components](#components)
10. [Patterns](#patterns)
11. [Assets](#assets)

---

## Overview

Everyone gets a touch.

The design system for Bolz 360, an app where football fans talk face to face in small live video and voice rooms. **Bolz** (from German *bolzen*): to kick a ball around with your mates, just for the love of it; every Berlin Kiez has a Bolzplatz, the cage pitch where anyone can play. **360**: football all the way round.

This system holds the brand's foundations, its components and the few patterns built from them. Product behaviour (what a feature does, when it opens, who can see it) lives in the product spec, not here.

### The feeling

> LOUD. OPEN TO ALL.
> STREET, NOT STADIUM.
> FANS, NOT PUNDITS.

Every rule in this system comes back to one of those lines.

### Five principles

1. **Chalk on tarmac.** Flat fills, hard 3px outlines, square corners. Depth is drawn with lines and two grounds, never with shadows, gradients or glass. If a surface looks like a broadcaster's graphics package, it is wrong.
2. **Colour means something.** Floodlight Blue is *do this*. Cone Orange is *happening now*. Danger red is *careful*. Nothing else carries colour, so every colour on screen is a signal.
3. **Shout with case, talk in sentences.** Headlines, buttons and labels are upper case; anything a fan reads to understand is sentence case. The marker hand is for stickers only.
4. **Everyone gets a touch.** Every target is at least 44px, every control has a visible focus ring, every text pair passes 4.5:1 in both themes, and open slots are always drawn, never hidden.
5. **Fast hands.** Controls answer on touch-down, nothing locks while it moves, and motion settles without bounce unless your thumb threw it.

### How the system is organised

| Layer | What it holds | Where |
| --- | --- | --- |
| **Foundations** | Colour, type, space and layout, shape and stroke, layering, textures | *Foundations*, `tokens.json` |
| **The mark** | The Ring, lockups, the app icon, clear space | *The mark*, `assets/Logos`, `assets/App Icons` |
| **Iconography** | One 24px line set, drawn to match the type | *Iconography*, `Icon` |
| **Motion** | Durations, easings, springs, reduced motion | *Motion*, `tokens.json` |
| **States and access** | Hover, pressed, focus, selected, disabled, error, for every control | *States and accessibility* |
| **Content** | Voice, copy rules, the app's vocabulary | *Voice and content* |
| **Components** | Ring, Icon, Button, TextField, Checkbox, Toggle, Tag, Card, ListRow, Avatar, AvatarStack, Strip, Toast, Sheet, TabBar, Sticker | `components/` |
| **Patterns** | CornerCard, CornerTile, CornerControls: compositions of the components above, for the app's live rooms | `components/` (group *Patterns*) |

Build screens from components. Reach for a pattern only when the screen is the thing the pattern was made for; if a pattern does not fit, compose the components directly rather than adding props to the pattern.

### Using it

Load, in this order: the three Google Fonts faces (Archivo 400/700, Archivo Black, Permanent Marker), `tokens.css`, `components/bundle.css`, React 18, then `components/bundle.js`, which defines `window.Bolz`. Set `data-theme="day"` or `data-theme="night"` on `<html>`. Every colour, length, duration and z-index is a CSS custom property named after its token (`var(--action)`, `var(--space-4)`, `var(--z-sheet)`); never paste a raw value.

### Sources

Built from the Bolz 360 Brand Foundation v0.1 deck (Berlin) for palette, type, textures and the mark, and the Product Spec v1 for the second accent and the black wall. Spacing, layout, sizing, layering, motion, icons and the Night theme's supporting greys are this system's first call; each token's note says so where it matters.

---

## Foundations

### Colour

Six brand colours, used flat and at full value, then a small set of semantic tokens that the components actually use. Design with the semantic tokens; the brand tokens are there so the semantics have something to point at.

#### Brand palette

| Token | Hex | From the deck |
| --- | --- | --- |
| `concrete` | #D8D6D0 | ground |
| `tarmac` | #1B1C1E | text, night mode |
| `cone-orange` | #FF5B1A | live, energy |
| `floodlight-blue` | #2F5BFF | actions, links |
| `chalk` | #F6F4EE | cards, lines |
| `marker-yellow` | #FFD21F | second accent: the 360 tag, the arrow tip |
| `wall` | #0B0B0B | the black wall the street logo is sprayed on (posters, splash only) |

#### Semantic tokens

Two themes: **Day** (Concrete ground, Chalk surfaces, Tarmac ink) and **Night** (Tarmac ground, a dark surface, Chalk ink).

| Role | Tokens | Rule |
| --- | --- | --- |
| Grounds | `ground`, `surface`, `surface-raised`, `field` | Screens sit on `ground`; anything you read closely or tap sits on `surface` inside a `stroke-card` outline. `field` is the slot inside a text field. |
| Ink | `ink`, `ink-muted` | Headlines and body in `ink`; meta, hints and unselected tabs in `ink-muted`. |
| Lines | `line`, `line-soft` | `line` is the 3px outline and the rule between rows in a card. `line-soft` is a 1px divider in a plain list, decoration only. |
| Action | `action`, `action-ink`, `action-hover`, `link` | The primary button, checked controls, links. One primary per view region. |
| Live | `live`, `live-ink`, `speaking` | Something happening now. A state, never a button colour. Text on it is always Tarmac. |
| Inverse | `inverse`, `inverse-ink` | The other theme's ground: dark strips and toasts in Day, pale ones in Night. |
| Danger | `danger`, `danger-on-light` | Destructive and safety actions and error text. Text, icon and outline only; never a fill. |
| Focus | `focus` | The 3px ring: Orange in Day, Marker Yellow in Night. |
| Overlay | `scrim` | Flat dim behind a sheet. |
| People and media | `avatar-1..3`, `seat-free`, `tile`, `tile-ink`, `sticker`, `sticker-ink` | Fixed rotations and fields for the components that use them. |

#### Contrast

Every text pair is at least 4.5:1 in both themes: `ink` on `ground` 13:1 (Day) and 14:1 (Night); `ink-muted` on `ground` 6:1 and 8.7:1; `action-ink` on `action` 5.2:1; `live-ink` on `live` 5.6:1; `link` on `surface` 4.7:1 and 5.4:1; `danger` on `surface` 6:1 and 6.5:1.

Two pairs from the deck fail and are never used: **Chalk on Cone Orange** (3.1:1) and **Floodlight Blue on Concrete** (3.6:1). Text on orange is Tarmac; a link on bare ground is `ink`, underlined.

Colours that must be told apart (live vs. action, error vs. normal) also differ in lightness, shape or text, never hue alone: a live tag is filled, an action is a button with a verb, an error carries a message.

### Typography

Three faces, all on Google Fonts.

| Face | Role | Case |
| --- | --- | --- |
| **Archivo Black** | Headlines: `display-xl`, `display-l`, `headline`, `title` | Always upper case |
| **Archivo** | Everything else: `body`, `body-strong`, `body-s`, `label`, `button` | Sentence case; `label` and `button` upper case |
| **Permanent Marker** | Stickers only: `sticker`, `sticker-s` | Sentence case, never upper |

| Style | Size / leading | Weight | Tracking | Use |
| --- | --- | --- | --- | --- |
| `display-xl` | 64 / 56 | Black | −0.01em | One per screen at most: splash, poster |
| `display-l` | 40 / 38 | Black | 0 | Screen titles |
| `headline` | 28 / 30 | Black | 0 | Card titles |
| `title` | 20 / 24 | Black | 0 | Section heads, sheet titles |
| `body` | 16 / 22 | 400 | 0 | Default reading text |
| `body-strong` | 16 / 22 | 700 | 0 | Row titles, names, lead-ins |
| `body-s` | 14 / 20 | 400 | 0 | Meta lines, hints |
| `label` | 13 / 16 | 700 | +0.12em | Kickers, tags, tab and field labels |
| `button` | 17 / 20 | 700 | +0.02em | Button labels |
| `sticker` | 24 / 28 | Marker | 0 | Stickers, reactions, poster slogans |
| `sticker-s` | 18 / 22 | Marker | 0 | Small reactions |

Rules:

- Tracking follows size: tightened only at `display-xl`, opened only on `label`. Nothing else is tracked.
- Headlines wrap; they never shrink to fit or truncate. Body text never truncates either; only names inside fixed chips ellipsise.
- Separate facts on one line with a middle dot (`PREMIER LEAGUE · 17:30`), never a pipe or a slash.
- Numbers are tabular wherever they update live (`font-variant-numeric: tabular-nums`): scores, counts, timers.
- The marker face is never used for navigation, labels, numbers or anything a person must read to use the app.

### Space and layout

An 8px grid with a 4 and a 12 for the inside of controls: `space-1` 4, `space-2` 8, `space-3` 12, `space-4` 16, `space-6` 24, `space-8` 32, `space-12` 48.

- **Phone first.** One column inside a `layout-gutter` (16px), cards full width, `space-6` between cards, `space-8` between sections.
- **Wider screens.** The column stops at `layout-column` (480px) and centres. From `breakpoint-tablet` (768px) cards may sit two-up inside `layout-wide` (960px).
- **Bottom navigation.** The tab bar is `layout-tabbar` (56px) plus the device safe-area inset; scrolling content gets the same bottom padding so nothing hides behind it.
- **Sizes.** `touch-min` 44px for every tap target; `control-m` 48px for buttons, fields and one-line rows; `control-s` 36px for a small button inside a row (its tap area still reaches 44px). Icons at `icon-s` 16, `icon-m` 20, `icon-l` 24; avatars at `avatar-s` 32, `avatar-m` 44, `avatar-l` 72.

### Shape and stroke

- **Square.** `radius-none` on cards, buttons, fields, tags, checkboxes, switches, sheets and toasts. Curves belong to people (`radius-full` avatars and empty-slot rings), the live dot and the Ring. Stickers get `radius-sticker` (2px), the cut of a real sticker.
- **Outlines carry the UI.** `stroke-card` (3px) in `line` around every card, field, secondary button, checkbox and switch, and between rows inside a card. `stroke-hair` (1px) in `line-soft` between rows in a plain list. `stroke-seat` (2px, dashed) for an empty slot. `stroke-focus` (3px) for the focus ring, 2px off the control.

### Layering

There are no shadows on UI. Depth comes from three things only: the ground under a surface, the 3px outline, and a flat `scrim`.

| Layer | z-index | Holds |
| --- | --- | --- |
| `z-base` | 0 | Page content |
| `z-sticky` | 10 | Tab bar, sticky headers |
| `z-scrim` | 90 | The dim behind a sheet |
| `z-sheet` | 100 | Bottom sheets and dialogs |
| `z-toast` | 200 | Toasts |

The brand's one shadow, `shadow-extrude` (a hard 4px offset in `line`, no blur), is paint: it goes behind a sticker or a street headline on a poster, never on a card, and it never animates.

### Textures

Four textures from the deck, as pictures under `assets/Textures/`. They are backgrounds and marketing art; never behind running text.

1. **Cage fence**: a diagonal diamond lattice in `line` on `ground`. Hero bands, empty states.
2. **Chalk lines**: the centre circle and halfway line, Chalk on Tarmac. Dividers in marketing; empty-state art.
3. **Sticker badges**: a Chalk sticker tilted 2 to 4 degrees, Archivo Black upper case, on Floodlight Blue. Achievements; the `Sticker` component is the live version.
4. **Spray tag**: Permanent Marker in Tarmac on Cone Orange. Notification art, social.

---

## The mark

**The Ring** is the main direction: the O of BOLZ drawn as a ring with an arrow, football all the way round, with `360` sprayed under the Z.

### Two cuts

- **Clean**: a rounder ring, a sharper arrow, `360` in Cone Orange marker. For the app, the website and anything small.
- **Street**: the same logo sprayed on the `wall`, Cone Orange letters with a Chalk 3D extrude and a tilt, the 360 and arrow tip in Marker Yellow. Posters, merch, social.

### Lockups

- **Horizontal**: ring + `BOLZ 360`, the 360 in Cone Orange, on Chalk. Website header.
- **On orange**: all Tarmac on Cone Orange. Stickers, ads.

### The ring alone

The ring alone is the app icon, on Tarmac (default), Cone Orange or Chalk tiles. It reads at tiny sizes and doubles as the loading spinner (`Ring` with `spin`). It rotates only as a spinner; in a lockup it never turns.

### Rules

- Clear space: one ring-stroke width on every side.
- Colours: Tarmac on light grounds, Chalk on dark, Tarmac on Cone Orange; the ring itself may be Cone Orange on any of them. Nothing else.
- Never stretch, outline, add a drop shadow or set the wordmark in type: Archivo Black `BOLZ` is close, but the ring O is drawn, not set.

### Files

`assets/Logos/` and `assets/App Icons/` hold exact crops of the deck's renders (JPEG). There is no vector master yet: use the crops for comps and social at native size, and the `Ring` component (an SVG reconstruction from the deck's proportions) at UI sizes. The deck's own note applies: a designer should redraw the letters by hand before the mark is final and trademarked.

---

## Iconography

One line set, drawn to sit beside Archivo: a 24px grid, a 2.5px stroke, square caps and mitred corners. Hard ends to match the 3px outlines; no rounded, duotone or filled variants. Rendered by the `Icon` component in `currentColor`.

### The set

| Group | Icons |
| --- | --- |
| Actions | `plus`, `close`, `check`, `search`, `link`, `more` |
| Direction | `arrow-right`, `arrow-left`, `chevron-right`, `chevron-down` |
| Media | `mic`, `mic-off`, `camera`, `camera-off` |
| Sections | `chat`, `news`, `pods`, `watch`, `bell`, `user` |
| Safety | `flag` (report), `block`, `leave` |

### Rules

- **Sizes**: `icon-s` 16 inside tags and tile labels, `icon-m` 20 inside buttons, fields and rows, `icon-l` 24 standalone. The stroke scales with the size; don't redraw.
- **Colour**: the icon takes the text colour it sits with. A lone icon in a coloured state takes that state's token (`danger` for `flag` and `block`, `live` for a live indicator).
- **With words**: icons accompany labels; they don't replace them. An icon-only control (a sheet's `close`) must carry an accessible label and is the exception, not the pattern.
- **Off states** add a slash through the same drawing (`mic-off`, `camera-off`) so the pair reads as one control.
- **Not icons**: the Ring is the mark, not an icon; reactions are emoji on stickers; the brand has no illustration set.

---

## Motion

The brand is flat and hard-edged, so its feel comes from behaviour rather than decoration: controls answer the moment a thumb lands, follow it one-to-one, keep its momentum, and can be grabbed back mid-flight. These rules adapt Apple's fluid-interface principles to that look.

### Principles

1. **Respond on touch-down.** Every control changes the instant it is pressed, not on release. Buttons and tags nudge 1px down-right (a sticker pressed onto the wall); checkboxes and switches fill immediately. Commit on release; cancel if the thumb slides off.
2. **Nothing locks.** Every transition can be interrupted and reversed. Animate from the value on screen, never from the target; never disable input while something moves.
3. **Settle, don't bounce.** Motion is critically damped by default. One small overshoot is allowed only when a gesture carried momentum (a flicked sheet, a thrown reaction).
4. **Flat, not floating.** No blur, glass, parallax or shadows that grow. Things move; they don't lift.
5. **Same way out as in.** A sheet that rises from the bottom leaves through the bottom; a popover grows from the control that opened it.

### Tokens

| Token | Value | Use |
| --- | --- | --- |
| `duration-press` | 80ms | Touch-down feedback |
| `duration-quick` | 150ms | Small changes; every transition under reduced motion |
| `duration-default` | 240ms | Settle: switch thumb, tab bar, sheet from a tap |
| `duration-flick` | 320ms | After a gesture with momentum |
| `ease-settle` | cubic-bezier(0.2, 0.8, 0.2, 1) | Default; no overshoot |
| `ease-flick` | cubic-bezier(0.3, 1.3, 0.4, 1) | One overshoot, only after a flick |
| `ease-exit` | cubic-bezier(0.4, 0, 1, 1) | Leaving the screen |

CSS transitions use these. Code that can spring uses two numbers, **damping** (1.0 means no bounce) and **response** (seconds to arrive; not a duration):

| Spring | Damping | Response | Matches |
| --- | --- | --- | --- |
| Default | 1.0 | 0.3 | `duration-default` + `ease-settle` |
| Flick | 0.8 | 0.35 | `duration-flick` + `ease-flick` |

With Motion / Framer Motion that is `{ type: 'spring', bounce: 0, duration: 0.3 }` and `{ type: 'spring', bounce: 0.2, duration: 0.35 }`, with the pointer's release velocity passed in so the drag and the animation join without a seam.

### Patterns

- **Press**: colour and the 1px nudge on `:active`, `duration-press`, ease-out. Always on, even under reduced motion.
- **Sheets**: rise on `duration-default` / `ease-settle`, scrim fades in alongside. Draggable the whole way; past the top they resist progressively (rubber-band) instead of stopping. On release, go wherever the velocity points, not the nearest position.
- **Swipe between views**: track the thumb one-to-one after a 10px threshold; at release, project where the swipe is heading from its velocity and snap to the nearest view to that point. Decide by the velocity's direction, not by how far it travelled.
- **Selection**: the tab bar's orange bar and a switch's thumb slide to the new value on `ease-settle`; the content they control cross-fades, it doesn't slide.
- **Stickers and reactions**: grow from the control that sent them (`transform-origin` on the button) on `ease-flick`; many can be in flight and none blocks another.
- **Toasts**: rise from the bottom edge on `ease-settle`, leave the same way on `ease-exit`.
- **Loading**: the Ring spins, one turn in 0.9s. No skeleton shimmer.

### Reduced motion

Under `prefers-reduced-motion: reduce`, slides and springs become `duration-quick` cross-fades, overshoot is dropped, stickers appear in place and the Ring slows to one turn in 2.4s. Press feedback stays: it isn't vestibular.

---

## States and accessibility

### States

Every interactive component draws each state the same way, so a fan learns it once.

| State | Treatment | Tokens |
| --- | --- | --- |
| **Rest** | Fill and 3px outline per variant | per component |
| **Hover** (pointer only) | Primary darkens; outlined controls fill one step up | `action-hover`, `surface-raised` |
| **Pressed** | Instant 1px nudge down-right; switches and checkboxes fill on press | `duration-press` |
| **Focus** (keyboard) | 3px ring, 2px off the control, on every control | `focus`, `stroke-focus` |
| **Selected / checked / on** | Filled with action; selected tab gets the live bar | `action`, `action-ink`, `live` |
| **Disabled** | 40% opacity, no pointer, no hover; prefer hiding the action | `opacity-disabled` |
| **Error** | Outline and message in danger, message under the field, written as what to do | `danger` |
| **Live** | Live tag, live dot or speaking outline; never animated colour cycling | `live`, `speaking` |
| **Empty slot** | Dashed ring with a plus, tappable | `seat-free`, `stroke-seat` |

### Accessibility

- **Contrast**: 4.5:1 for text, 3:1 for icons, outlines and the focus ring, in both themes. See *Foundations › Contrast* for the pairs and the two that are banned.
- **Targets**: at least `touch-min` (44px) in both directions. A `control-s` button pads its hit area out to 44px.
- **Focus**: visible on every control and never removed; order follows reading order. Sheets trap focus while open and return it to the control that opened them.
- **Names**: icon-only controls carry an `aria-label`; switches use `role="switch"` with `aria-checked`; tabs use `role="tab"` with `aria-selected`; toggles that aren't switches use `aria-pressed`.
- **Announcements**: toasts are `role="status"`, danger toasts `role="alert"`; the spinner is `role="status"` with "Loading".
- **Text size**: layouts must survive 200% text. Headlines wrap, rows grow, nothing truncates except names in fixed chips.
- **More contrast**: under `prefers-contrast: more`, soft dividers become full lines, muted ink becomes ink and the focus ring doubles.
- **Reduced motion**: see *Motion*.

---

## Voice and content

Copy is a mate in the room, not a commentator. Short, second person, present tense.

### Voice

- **Shout with case.** Headlines, buttons, tags and kickers are upper case: `YOUR MATCHES`, `BUILD YOUR CORNER`, `CORNERS OPEN`.
- **Talk in sentences.** Everything a fan reads to understand is sentence case and plain: *Three rooms have a free seat. Jump in and talk it through.*
- **Verbs on buttons.** Two or three words, a verb first: JOIN, PULL UP, TALK IT, MATCH CHAT is the one noun exception (it names the place).
- **Exclamation marks live on stickers**, nowhere else: *Get in!! What a strike*, *Up!*, *Bolz tonight?*
- **Errors say what to do**, not what went wrong: *Pick your club to carry on*, not *Club is required*.
- **Fans, not pundits.** No stats-speak, no hype words, no "experience". If a pundit would say it, rewrite it.

### Formats

- Facts on one line are joined by a middle dot: `PREMIER LEAGUE · 17:30`, `1 seat free · pull up`.
- Times in 24-hour (`17:30`), dates as `Sun 18 Oct`.
- Team names as fans say them: *Forest v Arsenal* in sentences, the full `NOTT'M FOREST V ARSENAL` in headlines, `v` not `vs`.
- English with a Berlin accent: Kiez, Bolzplatz and pub names stay as they are.

### Vocabulary

Use these words, in this case, everywhere a fan reads them.

| Word | Means |
| --- | --- |
| **Corner** | A live video and voice room. Capital C in sentences. |
| **Build your corner** | Start a Corner. |
| **Find a corner** | Join a Corner with a free seat. |
| **Pull up** | Take a free seat. |
| **Hop** | Leave one Corner for the next with a free seat. |
| **Match chat**, **Club chat** | The text chats. |
| **Crew** | The fans of your club. |

### Slogans

In order of reach: *Everyone gets a touch.* · *Before. During. After. Always.* · *Your club. Your crew. Your voice.* · *Your corner. Any time.*

---

## Token reference

Every token, as CSS custom properties named after the token (`var(--name)`). Aliases show the token they point to and the value it resolves to.

### Colour

| Token | Day | Night | Usage |
| --- | --- | --- | --- |
| `concrete` | `#d8d6d0` | `#d8d6d0` | Brand palette. The ground: the cage pitch floor. Page background in Day. |
| `tarmac` | `#1b1c1e` | `#1b1c1e` | Brand palette. Text in Day; the night wall. Page background in Night. The brand deck's value; the product spec lists Tarmac as #0B0B0B for the wall, kept here as wall. |
| `wall` | `#0b0b0b` | `#0b0b0b` | The black wall the street logos are sprayed on: posters, the Street wordmark, splash screens. Not a UI surface; Night UI sits on tarmac. (The spec calls #0B0B0B Tarmac; the deck's Tarmac #1B1C1E stays the UI value.) |
| `cone-orange` | `#ff5b1a` | `#ff5b1a` | Brand palette. Live, energy: live tags, the live dot, the 360 spray. Put Tarmac text on it (5.6:1); never Chalk text on it (3.1:1). |
| `floodlight-blue` | `#2f5bff` | `#2f5bff` | Brand palette. Actions and links. Chalk text on it reads 5.2:1. |
| `chalk` | `#f6f4ee` | `#f6f4ee` | Brand palette. Cards and lines: the chalk on the tarmac. |
| `marker-yellow` | `#ffd21f` | `#ffd21f` | Brand palette, second accent: the 360 tag and the arrow tip on the Street logo, sticker grounds, the Night focus ring. Tarmac text on it only (14:1). The spec's Yellow; the deck renders it at about #FFD52A. |
| `ground` | `concrete` → `#d8d6d0` | `tarmac` → `#1b1c1e` | Page and screen background. |
| `surface` | `chalk` → `#f6f4ee` | `#26272a` | Cards, sheets, fields, the tab bar. |
| `surface-raised` | `#ffffff` | `#303134` | Hover on a row or a secondary button; a menu on a card. |
| `ink` | `tarmac` → `#1b1c1e` | `chalk` → `#f6f4ee` | Headlines and body text on ground and surface. |
| `ink-muted` | `#4a4b4e` | `#b8b6b0` | Secondary text: meta lines, hints, timestamps, unselected tabs. 6:1 on ground in both themes. |
| `line` | `tarmac` → `#1b1c1e` | `chalk` → `#f6f4ee` | The 3px card and button outline (stroke-card). Chalk lines on tarmac, tarmac lines on chalk; never a grey hairline. |
| `line-soft` | `#b9b7b1` | `#45464a` | Dividers inside a card at stroke-hair. Decoration only; never the only thing separating two actions. |
| `action` | `floodlight-blue` → `#2f5bff` | `floodlight-blue` → `#2f5bff` | Primary button, checked checkbox and switch, selected control. One per view region. |
| `action-ink` | `chalk` → `#f6f4ee` | `chalk` → `#f6f4ee` | Text on action. |
| `action-hover` | `#1f47e6` | `#4d74ff` | Primary button hover and pressed. |
| `live` | `cone-orange` → `#ff5b1a` | `cone-orange` → `#ff5b1a` | Something happening now: live tags, the live dot, the selected tab bar, the speaking outline, the Ring. A state, never a second button colour. |
| `live-ink` | `tarmac` → `#1b1c1e` | `tarmac` → `#1b1c1e` | Text on live. Always Tarmac, in both themes. |
| `link` | `floodlight-blue` → `#2f5bff` | `#7d97ff` | Inline links, underlined. On surface only (4.7:1 on Chalk); on Concrete ground Floodlight Blue reads 3.6:1, so links there sit on a card or use ink with an underline. |
| `focus` | `cone-orange` → `#ff5b1a` | `marker-yellow` → `#ffd21f` | Keyboard focus ring: 3px, 2px offset, on every control. Orange on Day (3.5:1 vs Concrete), Marker Yellow on Night (12:1 vs Tarmac). |
| `inverse` | `tarmac` → `#1b1c1e` | `chalk` → `#f6f4ee` | The other theme's ground: dark strips and toasts in Day, pale ones in Night; the dense inverse button. |
| `inverse-ink` | `chalk` → `#f6f4ee` | `tarmac` → `#1b1c1e` | Text on inverse. |
| `sticker` | `marker-yellow` → `#ffd21f` | `marker-yellow` → `#ffd21f` | Sticker ground when the sticker is not Chalk or Cone Orange. |
| `sticker-ink` | `tarmac` → `#1b1c1e` | `tarmac` → `#1b1c1e` | Marker text on any sticker ground. |
| `avatar-1` | `floodlight-blue` → `#2f5bff` | `floodlight-blue` → `#2f5bff` | Avatar fill, first of three. Initials in Chalk. |
| `avatar-2` | `tarmac` → `#1b1c1e` | `tarmac` → `#1b1c1e` | Avatar fill, second. Initials in Chalk. In Night it renders Chalk with Tarmac initials (see Avatar). |
| `avatar-3` | `cone-orange` → `#ff5b1a` | `cone-orange` → `#ff5b1a` | Avatar fill, third. Initials in Tarmac. |
| `seat-free` | `tarmac` → `#1b1c1e` | `chalk` → `#f6f4ee` | The dashed ring and plus of an empty slot (an open seat in AvatarStack and CornerTile). |
| `tile` | `#2b2c2f` | `#111214` | Media tile field: the dark ground behind a video tile with the camera off. Chalk text on it in both themes (11:1 / 17:1). |
| `tile-ink` | `chalk` → `#f6f4ee` | `chalk` → `#f6f4ee` | Labels on a media tile. |
| `speaking` | `cone-orange` → `#ff5b1a` | `cone-orange` → `#ff5b1a` | The outline on the media tile of whoever is talking. |
| `danger` | `#c8102e` | `#ff5c6c` | Destructive and safety actions (report, block, leave, delete) and error text: text, icon and outline only, never a fill. 6:1 on surface in Day, 6.5:1 on tarmac in Night. |
| `danger-on-light` | `#c8102e` | `#c8102e` | Danger text on a fixed Chalk chip that sits on a dark media tile, in both themes (6:1 on Chalk). |
| `scrim` | `rgba(11, 11, 11, 0.6)` | `rgba(0, 0, 0, 0.7)` | Flat dim behind a modal sheet. No blur: the brand has no glass. |
| `field` | `#ffffff` | `#1f2023` | Text field background: one step brighter than surface in Day, darker than surface in Night, so the field reads as a slot cut into the card. |

### Type

| Family key | Stack |
| --- | --- |
| `display` | `"Archivo Black", "Archivo", Impact, "Arial Narrow Bold", sans-serif` |
| `sans` | `"Archivo", "Helvetica Neue", Arial, sans-serif` |
| `marker` | `"Permanent Marker", "Marker Felt", "Comic Sans MS", cursive` |

| Style | Family | Size | Line height | Weight | Tracking | Usage |
| --- | --- | --- | --- | --- | --- | --- |
| `display-xl` | display | 64px | 56px | 400 | -0.01em | The wordmark size. Posters, the splash, one line per screen at most. Always upper case. |
| `display-l` | display | 40px | 38px | 400 | 0 | Screen titles. Upper case. |
| `headline` | display | 28px | 30px | 400 | 0 | The fixture on a match card. Upper case; wraps to two lines, never shrinks. |
| `title` | display | 20px | 24px | 400 | 0 | Section heads and button labels at full size. Upper case. |
| `body` | sans | 16px | 22px | 400 | 0 | Default reading size. Sentence case, no tracking. |
| `body-strong` | sans | 16px | 22px | 700 | 0 | The lead of a row, a name, the first words of a strip (Your club. Your crew.). |
| `body-s` | sans | 14px | 20px | 400 | 0 | Secondary lines under a lead, meta text in ink-muted. |
| `label` | sans | 13px | 16px | 700 | 0.12em | Kickers, tags, tab labels. Upper case, tracked wide. The one place Archivo is tracked. |
| `button` | sans | 17px | 20px | 700 | 0.02em | Button labels. Upper case. |
| `sticker` | marker | 24px | 28px | 400 | 0 | Stickers, reactions, the 360 tag, the slogan on a poster. Never for UI text, never for anything a person has to read to use the app. |
| `sticker-s` | marker | 18px | 22px | 400 | 0 | A small reaction sticker inside a strip or a chat bubble. |

### Spacing

An 8px grid with a 4 and a 12 for inside controls.

| Token | Value | Usage |
| --- | --- | --- |
| `space-1` | `4px` | Icon-to-label gap inside a chip; tightest pairing. |
| `space-2` | `8px` | Inside a tag; between a kicker and a title; between avatars. |
| `space-3` | `12px` | Button vertical padding; gap between a row's leading item and its text. |
| `space-4` | `16px` | Card padding; screen gutter; row padding. |
| `space-6` | `24px` | Between cards; button horizontal padding. |
| `space-8` | `32px` | Between sections; above a screen title. |
| `space-12` | `48px` | Large breathing room: hero blocks, empty states. |

### Radius

Square. Cards, buttons, fields, tags, sheets and toasts have no radius: they are stickers and chalk boxes. Only people, the live dot and the Ring are round.

| Token | Value | Usage |
| --- | --- | --- |
| `radius-none` | `0px` | Cards, buttons, fields, tags, sheets, toasts, checkboxes, switches. |
| `radius-sticker` | `2px` | A sticker's corners: the cut of a real sticker, nothing softer. |
| `radius-icon` | `22%` | App icon tile only (the OS mask). |
| `radius-full` | `9999px` | Avatars, empty-slot rings, the live dot, the Ring. |

### Stroke

Outlines carry the UI: there are no shadows on cards.

| Token | Value | Usage |
| --- | --- | --- |
| `stroke-card` | `3px` | Card, field, secondary button, checkbox, switch and tag outline in line; rules between rows inside a card. |
| `stroke-hair` | `1px` | Divider inside a card in line-soft. |
| `stroke-seat` | `2px` | Dashed empty-slot ring; the inner speaking outline on a media tile. |
| `stroke-focus` | `3px` | Focus ring width, 2px offset. |

### Shadow

One shadow, and it is paint: the hard Street extrude. Posters, stickers and the Street wordmark; never on UI cards.

| Token | Day | Night | Usage |
| --- | --- | --- | --- |
| `shadow-extrude` | `4px 4px 0 #1b1c1e` | `4px 4px 0 #f6f4ee` | Hard offset in the line colour behind a sticker or a street headline. No blur, ever. |
| `shadow-none` | `none` | `none` | Cards, buttons, sheets, toasts: depth is drawn with stroke-card, never a shadow. |

### Size

Control and icon sizes. Every tap target is at least touch-min.

| Token | Value | Usage |
| --- | --- | --- |
| `touch-min` | `44px` | Smallest tap target, any control. Pad small visuals out to this. |
| `control-m` | `48px` | Default height: buttons, fields, rows with one line. |
| `control-s` | `36px` | Small button inside a row; its tap area still extends to touch-min. |
| `icon-s` | `16px` | Icon inside a tag or a tile label. |
| `icon-m` | `20px` | Icon inside a button, field or row. |
| `icon-l` | `24px` | Standalone icon: tab bar, sheet close, empty state. |
| `avatar-s` | `32px` | Avatar in a dense list or chat line. |
| `avatar-m` | `44px` | Avatar in a list row. |
| `avatar-l` | `72px` | Avatar centred on a media tile. |

### Layout

Phone first: one column, full-bleed cards inside a 16px gutter. Wider screens centre the column and may set cards two-up.

| Token | Value | Usage |
| --- | --- | --- |
| `layout-gutter` | `16px` | Screen side padding at every width. |
| `layout-column` | `480px` | Max width of the single reading column; centred on wider screens. |
| `layout-wide` | `960px` | Max width when cards go two-up (at breakpoint-tablet and above). |
| `breakpoint-tablet` | `768px` | From here cards may sit two-up with space-6 between them. |
| `layout-tabbar` | `56px` | Tab bar height before the device safe-area inset; content gets this much bottom padding. |

### Z-index

Five layers. Nothing else gets a z-index.

| Token | Value | Usage |
| --- | --- | --- |
| `z-base` | `0` | Page content. |
| `z-sticky` | `10` | Tab bar, sticky headers, a media tile's controls bar. |
| `z-scrim` | `90` | The scrim behind a sheet. |
| `z-sheet` | `100` | Bottom sheets and dialogs. |
| `z-toast` | `200` | Toasts: above everything, never blocking. |

### Opacity

| Token | Value | Usage |
| --- | --- | --- |
| `opacity-disabled` | `0.4` | A disabled control. Prefer hiding an action to disabling it. |
| `opacity-pressed` | `0.85` | Image or tile under a press, when a colour change is not possible. |

### Duration

Times for CSS transitions. In code that can spring, use the damping/response pairs in the Motion section instead.

| Token | Value | Usage |
| --- | --- | --- |
| `duration-press` | `80ms` | Press feedback: the 1px nudge, the colour change on touch-down. |
| `duration-quick` | `150ms` | Small state changes; every transition under reduced motion (as a cross-fade). |
| `duration-default` | `240ms` | Settle: a switch thumb, the tab bar, a sheet opening from a tap. |
| `duration-flick` | `320ms` | A thrown reaction, a flicked sheet: the one overshoot. |

### Easing

| Token | Value | Usage |
| --- | --- | --- |
| `ease-settle` | `cubic-bezier(0.2, 0.8, 0.2, 1)` | Default: fast out, no overshoot (looks like a critically damped spring). |
| `ease-flick` | `cubic-bezier(0.3, 1.3, 0.4, 1)` | One small overshoot, only after a gesture that carried momentum. |
| `ease-exit` | `cubic-bezier(0.4, 0, 1, 1)` | Leaving the screen: accelerates away, the mirror of settle. |

---

## Components

React 18 components on `window.Bolz`. Load the fonts, `tokens.css`, `components/bundle.css`, React 18 and `components/bundle.js`, and set `data-theme` on `<html>`.

### Ring

The mark at UI sizes: the O of BOLZ as a ring with an arrow; alone, it is the app icon and the loading spinner.

An SVG reconstruction from the deck's proportions (ring stroke about a sixth of the diameter, a gap at one o'clock, the arrow pointing clockwise) until a vector master exists. For print and comps use the crops in `assets/Logos`.

#### Use

- `size`: 24 beside a wordmark, 40 default, 64 or more as a full-screen loader.
- `tone` colours the ring (`live` by default; `ink`, `chalk`, `tarmac`, `action`); `tip` colours the arrow (Chalk on an orange ring, orange otherwise). On a Cone Orange ground use `tone="tarmac"`.
- `spin` makes it the loader: `role="status"`, one turn in 0.9s (2.4s under reduced motion). Only the loader rotates.
- Clear space: one ring-stroke width on every side. Never stretch, outline or shadow it.

**Props**

```ts
/** The Ring mark at UI sizes; `spin` makes it the loader. An SVG reconstruction of the deck's mark until a vector master lands. */
export interface RingProps {
  /** Diameter in px. 24 beside a wordmark, 40 default, 64+ as a loader. */
  size?: number;
  /** Ring colour token. Default "live". */
  tone?: Exclude<ColorToken, "marker-yellow">;
  /** Arrow-tip colour token. Defaults to chalk on a live ring, live otherwise. */
  tip?: ColorToken;
  /** Rotate as a loader (role=status). */
  spin?: boolean;
  /** Accessible name. Defaults to "Bolz 360" or "Loading". */
  label?: string;
  className?: string;
  style?: React.CSSProperties;
}
```

### Icon

One icon from the 24px line set: 2.5px stroke, square caps, mitred corners, drawn in `currentColor`.

#### Use

- `name` from the set (see *Iconography*); `Icon.names` lists them.
- `size` 16 (`icon-s`) in tags and tile labels, 20 (`icon-m`) in buttons, fields and rows, 24 (`icon-l`) standalone.
- Beside a text label, leave `label` unset: the icon is decorative and hidden from assistive tech. Alone, set `label` (or label the button around it).
- Colour comes from the surrounding text. Safety icons (`flag`, `block`, `leave`) sit in `danger`.

Pass `weight` only to match a heavier context (the checkbox tick uses 3).

**Props**

```ts
export type IconName =
  | "plus" | "close" | "check" | "search" | "link" | "more"
  | "arrow-right" | "arrow-left" | "chevron-right" | "chevron-down"
  | "mic" | "mic-off" | "camera" | "camera-off"
  | "chat" | "news" | "pods" | "watch" | "bell" | "user"
  | "flag" | "block" | "leave";

/** One icon from the 24px line set, drawn in currentColor. */
export interface IconProps {
  name: IconName;
  /** 16 (icon-s), 20 (icon-m), 24 (icon-l, default). */
  size?: number;
  /** Stroke width on the 24 grid. Default 2.5. */
  weight?: number;
  /** Accessible name. Omit when the icon sits beside a text label (it is then hidden from assistive tech). */
  label?: string;
  className?: string;
  style?: React.CSSProperties;
}
```

### Button

A square, hard-edged button with an upper-case label that starts with a verb.

#### Variants

- `primary`: `action` fill, `action-ink` text. The one thing this region is for; one per card, sheet or screen section.
- `secondary`: `surface` fill, 3px `line` outline. The second choice beside a primary.
- `inverse`: the other theme's ground. A compact action inside a dense row.
- `danger`: outlined in `danger`, never filled. Destructive or safety actions (Report, Block, Delete).
- `ghost`: underlined text, no box. Tertiary choices: *Not now*, *Undo*.
- `live`: Cone Orange with Tarmac text. Marketing and splash screens only; inside the product orange is a state, not a button.

#### Rules

- `size="m"` is `control-m` (48px); `size="s"` is `control-s` (36px) for actions inside a row, with its hit area padded to `touch-min`.
- `icon` / `iconAfter` add a 20px (16px small) icon. Icons accompany the label; icon-only actions use a labelled icon button, not this component.
- States: hover darkens primary to `action-hover` and lifts outlined variants to `surface-raised`; pressed nudges 1px down-right on touch-down; focus is the 3px `focus` ring; disabled is `opacity-disabled`. Prefer hiding an action to disabling it.
- Labels are two or three words, upper case, no full stops. Never two primaries side by side.

Pass `href` for a link, `block` for full width; other props go to the element.

**Props**

```ts
export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** primary = action fill; secondary = outlined on surface; inverse = the other theme's ground; live = orange (marketing only); danger = outlined red; ghost = underlined text. */
  variant?: "primary" | "secondary" | "inverse" | "live" | "danger" | "ghost";
  /** m = 48px (control-m); s = 36px (control-s) with a 44px hit area. */
  size?: "m" | "s";
  /** Full width. */
  block?: boolean;
  /** Icon before the label. */
  icon?: IconName;
  /** Icon after the label. */
  iconAfter?: IconName;
  /** Renders an <a> when set. */
  href?: string;
  /** Element override. */
  as?: string;
}
```

### TextField

A labelled text input: an upper-case label above, a 3px outlined slot, and a hint or error below.

#### Rules

- Always set `label`. A placeholder is an example (*e.g. Kreuzberg*), never the label.
- The slot is `field` with a `line` outline at `control-m` height; text is `body` in `ink`.
- Focus draws the 3px `focus` ring around the whole slot.
- `error` replaces the hint, turns the outline `danger` and is written as what to do: *Use the email you signed up with*. Validate on blur, not on every keystroke, and never only on submit.
- `icon` puts a leading icon in the slot (`search` for search fields).
- `multiline` renders a textarea, 96px tall, resizable vertically.

**Props**

```ts
/** A labelled text input: label above, 3px outlined slot, hint or error below. */
export interface TextFieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
  /** Upper-case label above the slot. Always set one; a placeholder is not a label. */
  label?: string;
  /** Helper text under the slot. */
  hint?: string;
  /** Error message; replaces the hint and turns the outline danger. Say what to do. */
  error?: string;
  /** Leading icon inside the slot (e.g. "search"). */
  icon?: IconName;
  /** Render a textarea. */
  multiline?: boolean;
}
```

### Checkbox

A square box with its label to the right, for choices inside a form that is submitted together.

#### Rules

- The box is 24px with a 3px `line` outline on `field`; checked fills `action` with a Chalk tick. The whole label is the tap target, at least `touch-min` tall.
- `hint` adds a second line in `ink-muted`.
- Use a checkbox when the choice takes effect on submit (agreeing to rules, picking several options). For a setting that applies at once, use `Toggle`.
- Labels are sentence case and say what is true when checked: *I'm 18 or older*.

**Props**

```ts
/** A square checkbox with its label to the right. */
export interface CheckboxProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: React.ReactNode;
  /** Second line under the label. */
  hint?: string;
  children?: React.ReactNode;
}
```

### Toggle

An on/off switch for a setting that takes effect immediately.

#### Rules

- Square track (52×30) with a 3px `line` outline and a square `ink` thumb; on fills `action` and slides the thumb right on `duration-default` / `ease-settle`. Pressing widens the thumb on touch-down.
- `role="switch"` with `aria-checked`; the label sits to the left and is part of the tap target.
- Use for settings (camera on join, notifications). In a form that submits, use `Checkbox`.
- The label names the setting, not the state: *Camera on when I join*, not *On*.

**Props**

```ts
/** An on/off switch (role=switch). Use for settings that apply at once; use Checkbox inside forms that submit. */
export interface ToggleProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "onChange"> {
  checked?: boolean;
  onChange?: (checked: boolean) => void;
  /** Label to the left of the switch. */
  label?: React.ReactNode;
}
```

### Tag

A tracked upper-case label in a flat box: a state or a fact, never an action.

- `live` (default): Cone Orange, Tarmac text. Something happening now: LIVE, CORNERS OPEN, KICK-OFF.
- `action`: Floodlight Blue, Chalk text. Something waiting for you: NEW REQUEST.
- `outline`: `line` outline, no fill. A fact: VOICE ONLY, PRIVATE, 18+.
- `inverse`: the other theme's ground. A label over a photo or a media tile.
- `danger`: outlined in `danger`. A warning state: CLOSING SOON, REPORTED.

Text is `label` (13/16, 700, +0.12em), two or three words; `icon` adds a 16px icon before it. One tag per card head. Tags are never clickable: if it needs a tap, it is a small `Button`.

**Props**

```ts
/** A tracked upper-case label in a flat box. Never clickable. */
export interface TagProps {
  /** live = happening now; action = to do next; outline = a fact; inverse = on a busy ground; danger = a warning state. */
  tone?: "live" | "action" | "outline" | "inverse" | "danger";
  icon?: IconName;
  className?: string;
  children?: React.ReactNode;
}
```

### Card

The chalk box that holds almost everything: a head, a body and a row of actions, divided by 3px rules.

#### Anatomy

1. **Head** (`space-4` padding): `kicker` in `label` with an optional `tag` on the right; `title` in `headline` (Archivo Black, upper case, wraps, never shrinks); `meta` in `body` muted, which may hold one link.
2. **Body**: anything. `padded={false}` when it holds `ListRow`s, which bring their own padding and get 3px rules between them.
3. **Footer**: buttons in equal columns. At most one primary.

#### Rules

- `surface` fill, `stroke-card` outline in `line`, `radius-none`, no shadow. Cards stack with `space-6` between them and run full width inside the gutter.
- A card is not clickable as a whole; put the action in the footer or make a row interactive.
- Don't nest cards. A second level is a `ListRow` or a divider, not a card inside a card.

**Props**

```ts
/** The chalk box: a head (kicker + tag, title, meta), a body, and a footer of actions, divided by 3px rules. */
export interface CardProps extends React.HTMLAttributes<HTMLElement> {
  /** Small upper-case line above the title. */
  kicker?: React.ReactNode;
  /** Tag on the kicker line, right-aligned. */
  tag?: string;
  tagTone?: TagProps["tone"];
  /** Headline in Archivo Black. */
  title?: React.ReactNode;
  /** Muted line under the title; may hold one link. */
  meta?: React.ReactNode;
  /** Buttons, laid out in equal columns. */
  footer?: React.ReactNode;
  /** Body padding. Set false when the body holds ListRows. Default true. */
  padded?: boolean;
  /** Element override. Default "section". */
  as?: string;
}
```

### ListRow

One row: a leading item, a title and subtitle, and a trailing item.

#### Rules

- `leading`: an `Avatar`, `AvatarStack` or `Icon`. `title` in `body-strong`; `subtitle` in `body-s` muted, facts joined by a middle dot.
- `trailing`: a small `Button`, a `Tag` or a `Toggle`. `chevron` shows the row opens something.
- With `onClick` or `href` the whole row is the target: hover and press fill `surface-raised`, focus draws an inset ring. A clickable row never also holds a button.
- Inside a `Card` (`padded={false}`) rows are separated by 3px `line` rules. In a plain list (`.bz-list`) they use 1px `line-soft`.
- Rows grow with their text; titles wrap rather than truncate.

**Props**

```ts
/** One row: leading item, title and subtitle, trailing item. Interactive with onClick or href. */
export interface ListRowProps extends React.HTMLAttributes<HTMLElement> {
  /** Avatar, AvatarStack or Icon. */
  leading?: React.ReactNode;
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  /** Small Button, Tag or Toggle. Don't put a button in a row that is itself clickable. */
  trailing?: React.ReactNode;
  /** Show a chevron: the row opens something. */
  chevron?: boolean;
  href?: string;
}
```

### Avatar

A person as a disc: two initials on one of three flat fills, or a photo; or an open slot as a dashed ring with a plus.

- Fills rotate `avatar-1` Floodlight Blue (Chalk initials), `avatar-2` Tarmac (Chalk initials; Chalk with Tarmac initials in Night), `avatar-3` Cone Orange (Tarmac initials). Omit `fill` and it derives from the name, so a person keeps their colour everywhere.
- `src` shows a photo; the initials and `name` still provide the accessible label.
- `seat="free"` draws an open slot: `stroke-seat` dashed in `seat-free` with a plus. It is always tappable where it appears.
- Sizes: 32 (`avatar-s`) in dense lists, 44 (`avatar-m`) in rows, 48 default, 72 (`avatar-l`) on a media tile.

The disc is the system's one round shape besides the Ring and the live dot.

**Props**

```ts
export interface AvatarProps {
  /** Full name; initials are derived. */
  name?: string;
  /** Explicit initials, two letters. */
  initials?: string;
  /** Photo URL. */
  src?: string;
  /** 1 = Floodlight Blue, 2 = Tarmac (Chalk in Night), 3 = Cone Orange. Derived from the name when omitted. */
  fill?: 1 | 2 | 3;
  /** "free" draws an open slot: a dashed ring with a plus. */
  seat?: "free";
  /** Diameter in px: 32 (avatar-s), 44 (avatar-m), 48 default, 72 (avatar-l). */
  size?: number;
  /** Accessible name for an open slot. Default "Open slot". */
  label?: string;
  className?: string;
  style?: React.CSSProperties;
}
```

### AvatarStack

People in a row, then the open slots as dashed rings.

- `people`: names or `Avatar` props, in order; fills rotate 1-2-3 unless pinned.
- `freeSeats`: how many open slots follow. The stack draws what it is given; the caller decides the total.
- Discs sit side by side with a `space-2` gap, never overlapping, so every person and every open slot can be counted at a glance.
- `size` 44 in a row, 32 in a dense list. Accessible label: "3 in, 1 open".

**Props**

```ts
/** People, then open slots, side by side. */
export interface AvatarStackProps {
  people?: Array<string | AvatarProps>;
  /** Number of open slots drawn after the people. */
  freeSeats?: number;
  size?: number;
  className?: string;
}
```

### Strip

A full-width flat band between cards that invites or nudges.

- `tone="action"`: `action` fill, Chalk text. An invitation with one action: a `kicker` over the text and a Chalk secondary `Button` on the right.
- `tone="inverse"`: the other theme's ground. A quiet nudge: optional live `dot`, a bold `lead`, the text, and at most one small `Sticker`.
- `tone="live"`: Cone Orange, Tarmac text. Marketing and splash screens.

One strip per screen at most; it is a shout, not a list. Square, no outline, `space-4` padding, full width inside the gutter.

**Props**

```ts
/** A full-width band between cards. One per screen at most. */
export interface StripProps {
  /** action = an invitation; inverse = a quiet nudge; live = marketing. */
  tone?: "action" | "inverse" | "live";
  /** Show the Cone Orange live dot. */
  dot?: boolean;
  /** Upper-case line above the text. */
  kicker?: string;
  /** Bold lead-in before the text. */
  lead?: string;
  /** Right-hand node: a small Button or a Sticker. */
  action?: React.ReactNode;
  role?: string;
  className?: string;
  children?: React.ReactNode;
}
```

### Toast

A short message that rises from the bottom edge, confirms something and goes.

- `neutral` (default): `inverse` fill. Confirmation: *Link copied*, *Request sent*.
- `live`: Cone Orange, Tarmac text. Something just started: *Your room is live*.
- `danger`: `surface` with a `danger` outline and icon, `role="alert"`. It didn't work, and what to do: *Couldn't join. Try the next room.*

#### Rules

- One line, sentence case, no exclamation marks. At most one `action`, a ghost button (UNDO, RETRY).
- Sits in a fixed container at `z-toast`, `layout-gutter` from the edges, above the tab bar. Rises on `ease-settle`, leaves on `ease-exit`; a cross-fade under reduced motion.
- Stays 4 seconds, 6 with an action; danger toasts stay until dismissed or the problem is fixed. One at a time.

**Props**

```ts
/** A short message from the bottom edge. Place it in a fixed container at z-toast. */
export interface ToastProps {
  /** neutral = confirmation; live = something just started; danger = it didn't work (role=alert). */
  tone?: "neutral" | "live" | "danger";
  icon?: IconName;
  /** One ghost Button, e.g. UNDO. */
  action?: React.ReactNode;
  /** Animate out when false. Default true. */
  open?: boolean;
  className?: string;
  children?: React.ReactNode;
}
```

### Sheet

A bottom sheet over a flat scrim for a short task: a form, a choice, a confirmation.

#### Anatomy

A handle, a `title` in Archivo Black with a close button, the body, and the `footer` actions stacked full width (primary first).

#### Rules

- `surface` with a 3px top rule; no radius, no shadow, no blur. The `scrim` dims the page; tapping it closes the sheet when `onClose` is set.
- Rises from the bottom on `ease-settle` and leaves the same way on `ease-exit`; draggable down to dismiss, rubber-banding at the top (see *Motion*).
- `role="dialog"`, `aria-modal`; focus moves into the sheet and returns to the opener on close.
- One task per sheet, never a sheet on a sheet. Confirm only destructive or safety actions (block, report); everything else just happens and can be undone.
- `contained` positions it inside its parent instead of the viewport, for previews and embedded demos.

**Props**

```ts
/** A bottom sheet over a flat scrim, at z-sheet. */
export interface SheetProps {
  open?: boolean;
  /** Title in Archivo Black; also the dialog's accessible name. */
  title?: string;
  /** Shows the close button and closes on scrim tap. */
  onClose?: () => void;
  /** Buttons, stacked full width. */
  footer?: React.ReactNode;
  /** Position inside the parent instead of the viewport (previews, embedded demos). */
  contained?: boolean;
  className?: string;
  children?: React.ReactNode;
}
```

### TabBar

Bottom navigation between the app's top-level sections, with the selected tab marked by a Cone Orange bar along its top edge.

#### Rules

- Three to five `items`, each a specific noun (MATCHES, CHATS, NEWS), never *Home* or *More*. Order stays fixed; a section that isn't ready yet still keeps its slot so the bar never shifts.
- Labels in `label` style, `ink-muted`; the selected tab is `ink` with the `live` bar, which slides in on `ease-settle`.
- Optional `icon` per item sits above a smaller label; use icons on all tabs or none.
- `surface` fill, 3px top rule, `layout-tabbar` (56px) plus the safe-area inset, fixed at `z-sticky`.
- `role="tablist"` / `role="tab"` with `aria-selected`; `onChange(id)`.

**Props**

```ts
export interface TabBarProps {
  /** Three to five destinations, each a specific noun. */
  items: Array<{ id: string; label: string; icon?: IconName }>;
  value: string;
  onChange?: (id: string) => void;
  /** Accessible name of the nav. Default "Sections". */
  label?: string;
  className?: string;
}
```

### Sticker

Permanent Marker on a tilted sticker ground: reactions, badges and slogans. The only place the marker face appears in the UI.

- `ground`: `yellow` (Marker Yellow, default), `orange` (Cone Orange), `chalk`, or `none` (bare marker text).
- `tilt`: degrees, default −3; keep within ±4 so it reads as slapped on, not falling off.
- `size="s"` for a reaction in a strip or a chat; default for badges and slogans.
- `extrude` adds `shadow-extrude`, the hard 4px paint offset: posters and splash screens, never on a card.
- `pop` plays the thrown entrance on mount (`duration-flick` / `ease-flick`; a cross-fade under reduced motion). Set `transform-origin` toward the control that sent it.
- Text is sentence case, one line, and carries the system's only exclamation marks. Badges that are titles may set Archivo Black inside the sticker. Never for navigation, labels or numbers a person must read.

**Props**

```ts
/** Permanent Marker on a tilted sticker. The only place the marker face appears in UI. */
export interface StickerProps {
  ground?: "yellow" | "orange" | "chalk" | "none";
  size?: "m" | "s";
  /** Degrees, default -3. Keep within ±4. */
  tilt?: number;
  /** Hard 4px extrude in the line colour (posters, not cards). */
  extrude?: boolean;
  /** Mount with the thrown entrance (ease-flick); a cross-fade under reduced motion. */
  pop?: boolean;
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
}
```

---

## Patterns

Compositions of the components above, for the app's live rooms. If a pattern doesn't fit, compose the components directly.

### CornerCard

**Pattern.** A match with its live rooms, composed from `Card`, `ListRow`, `AvatarStack` and `Button`.

#### Composition

- `Card` head: `kicker` (competition · time), optional `tag`, `fixture` as the title, `meta` for where to watch.
- One `ListRow` per room in `corners`: an `AvatarStack` (people + open slots, 44px) leading, the room name and its seat line, and a small `inverse` JOIN trailing. A room with no open slots shows no button.
- `Card` footer: `primaryLabel` (primary) and `secondaryLabel` (secondary).

#### When to use it

For a fixture that has rooms to join. A fixture without rooms is a plain `Card`; a list of rooms outside a fixture is `ListRow`s in a `.bz-list`. Don't extend this pattern with props for other cases: compose the components instead.

**Props**

```ts
export interface Corner {
  /** "Corner 1" */
  name: string;
  /** "1 seat free · pull up" */
  seats?: string;
  people?: Array<string | AvatarProps>;
  /** Open slots; 0 hides the join button. */
  freeSeats?: number;
  /** Defaults to "Join". */
  joinLabel?: string;
  onJoin?: () => void;
}

/** Pattern: a match with its rooms. Card + ListRow + AvatarStack + Button. */
export interface CornerCardProps {
  /** "PREMIER LEAGUE · 17:30" */
  kicker: string;
  /** "CORNERS OPEN" */
  tag?: string;
  tagTone?: TagProps["tone"];
  /** "NOTT'M FOREST V ARSENAL" */
  fixture: string;
  /** "On Sky / WOW · 5 Berlin pubs showing it" — may hold one link. */
  meta?: React.ReactNode;
  corners?: Corner[];
  primaryLabel?: string;
  onPrimary?: () => void;
  secondaryLabel?: string;
  onSecondary?: () => void;
  className?: string;
}
```

### CornerTile

**Pattern.** One media tile in a live room, composed from `Avatar` and `Icon`: a person on video, a person on voice, or an open slot.

#### States

- **Voice**: `Avatar` at `avatar-l` (72px) centred on the `tile` field, the name in a Tarmac chip bottom-left.
- **Video** (`video` + `src`): the frame fills the tile; the name chip stays.
- **Speaking**: the `speaking` outline, 3px outside plus 2px inset. It moves between tiles; it never flashes.
- **Mic off**: a Chalk chip with `mic-off` beside the name.
- **You**: labelled YOU, without safety actions.
- **Open slot** (`free`): a dashed `seat-free` tile with a plus and PULL UP. It is a button.

#### Rules

- Report and Block sit top-right on every other person's tile as Chalk chips with `danger-on-light` text and icons: always visible, never behind a long-press or a menu.
- Tiles are square and sit in a 2-column grid (`.bz-corner-grid`, `space-2` gap), so every slot is the same size whatever is in it. Open slots are drawn, never collapsed.

**Props**

```ts
/** Pattern: one media tile in a live room — video, voice (avatar on the tile field) or an open slot. Avatar + Icon. */
export interface CornerTileProps {
  name?: string;
  initials?: string;
  /** Video frame or poster URL; shown only when `video` is true. */
  src?: string;
  /** Camera on. Default false: the avatar on the tile field. */
  video?: boolean;
  /** Mic on. Default true; false shows the MIC OFF label. */
  mic?: boolean;
  /** Draws the speaking outline. */
  speaking?: boolean;
  /** The viewer's own tile: labelled "You", no Report/Block. */
  you?: boolean;
  fill?: 1 | 2 | 3;
  /** An open slot: dashed tile with a plus and PULL UP. */
  free?: boolean;
  onPullUp?: () => void;
  onReport?: () => void;
  onBlock?: () => void;
  className?: string;
}
```

### CornerControls

**Pattern.** The bar under the media tiles, composed from `Button` and `Icon`.

#### Composition

- **Camera and mic**: small toggle `Button`s with `aria-pressed`, `inverse` when on and `secondary` when off, each with its icon and a word (CAM ON / CAM OFF). The icon and the word both change, so state never rests on colour alone.
- **Hop**: the one `primary`, with a trailing arrow.
- **Leave**: `danger` text with the `leave` icon at the far end, never a filled button, so a thumb doesn't hit it by accident.
- **Reactions**: equal outlined buttons on `ground`; each one sends a `Sticker` with `pop`. Pass `reactions` to change the set.

The bar is `surface` with a 3px top rule, `space-3` × `space-4` padding, and stays at the bottom of the room view. Safety actions live on the tiles, not here.

**Props**

```ts
/** Pattern: the bar under the media tiles. Button + Icon. */
export interface CornerControlsProps {
  video?: boolean;
  mic?: boolean;
  onVideo?: () => void;
  onMic?: () => void;
  /** Override the reaction set. Default: fire, ball, goal, frustration. */
  reactions?: Array<{ id: string; glyph: string; label: string }>;
  onReact?: (reaction: string) => void;
  onHop?: () => void;
  onLeave?: () => void;
  className?: string;
}
```

---

## Assets

Stored in the artifact. Each group's notes:

### Logos

The Ring, the main direction from page 5 of the Brand Foundation deck. These are exact crops of the deck's renders (JPEG, ~1900px wide): good for reference, comps and social at native size, not for print or for scaling up. A vector master is still to come; until then the `Ring` component draws the mark at UI sizes.

- `bolz360-wordmark-clean.jpg` — Clean cut on Concrete. App, website, anything small.
- `bolz360-wordmark-street.jpg` — Street cut on Tarmac: Cone Orange letters, Chalk extrude, Marker Yellow 360. Posters, merch, social.
- `bolz360-lockup-horizontal-chalk.jpg` — Horizontal lockup on Chalk, 360 in Cone Orange. Website header.
- `bolz360-lockup-horizontal-orange.jpg` — Horizontal lockup, all Tarmac on Cone Orange. Stickers, ads.

Clear space: one ring-stroke width all round. Never recolour the Clean mark beyond Tarmac-on-light, Chalk-on-dark, or Tarmac-on-Orange.

### App Icons

The ring alone is the icon. It reads at tiny sizes and works as a loading spinner in the app. Three tiles from page 5 of the deck, cropped at render size (~310px): reference only; store builds need a vector or a 1024px master.

- `app-icon-tarmac.jpg` — Cone Orange ring with a Chalk arrow tip on Tarmac. Default.
- `app-icon-orange.jpg` — Tarmac ring on Cone Orange. Alternate / marketing.
- `app-icon-chalk.jpg` — Tarmac ring with an orange arrow tip on Chalk. Light alternate.

The tile corner is the OS mask (`radius-icon`); the ring sits centred at about 60% of the tile width.

### Textures

The four textures from page 1 of the deck, cropped at render size (~445px square). Backgrounds and marketing art; never behind running text.

- `cage-fence.jpg` — diagonal diamond lattice, Tarmac on Concrete. Hero bands, empty states.
- `chalk-lines.jpg` — centre circle and halfway line, Chalk on Tarmac. Dividers, empty-state art.
- `sticker-badge.jpg` — a tilted Chalk sticker with Archivo Black (`ULTRA · 10 IN A ROW`) on Floodlight Blue. Achievements, crew badges; the `Sticker` component is the live version.
- `spray-tag.jpg` — Permanent Marker (`Bolz tonight?`) in Tarmac on Cone Orange. Notification art, social.

### Reference

Pages of the Brand Foundation v0.1 deck kept for context, not for reuse.

- `brand-foundation-v0.1.jpg` — page 1: the name, the feeling, colours, type, textures.
- `app-home-matches.jpg` — page 2: the YOUR MATCHES screen the `CornerCard`, `Strip`, `Tag`, `AvatarStack` and `TabBar` components are built from.

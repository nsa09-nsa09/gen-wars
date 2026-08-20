# GEN WARS

A light anime-glassmorphism report on four generations — Boomers, Millennials, Gen Z, Gen Alpha —
built in **Vue 3 + TypeScript + Vite**.

It is two things in one codebase:

- **The website** (`/`) — a normal responsive scrolling page: hero, a four-card overview, a full section per
  generation, a cross-generation matrix table, the verdict and a footer. Sticky technical nav, scroll
  progress, scroll-reveal animations, works down to phone width.
- **Presentation mode** (`/#present`) — the same content as a 16:9 slide deck on a fixed 1920×1080 stage for
  screen-recording, reached from the `▶ PRESENT` button in the nav (or the footer / hero CTA) and left with
  `✕ EXIT DECK`. Slides live under `#present/3`, so deck navigation never fights the site's routing.

## Theme

Warm frosted glass over a blurred backdrop, amber accents, blackletter display type. All of it comes from
CSS custom properties in `src/styles/tokens.css`:

| Token | Value | Role |
|-------|-------|------|
| `--bg-base` | `#EAE4DA` | warm sand under the backdrop |
| `--glass` / `--glass-strong` | `rgba(255,255,255,.42 / .74)` | frosted panels |
| `--glass-solid` | `#FFFFFF` | pill buttons and stat tiles |
| `--accent` | `#F5B31F` | amber — CTAs, arrow badges, active states |
| `--accent-deep` | `#E09B0C` | hover, gradient end, taglines |
| `--accent-soft` | `#FFE7A8` | tints and image frames |
| `--ink` / `--ink-2` | `#1A1A1A` / `#3D3A34` | headings / body |
| `--muted` | `#7C766B` | labels and metadata |

Geometry and depth do most of the work: `--r-lg: 34px`, `--r-md: 22px`, `--r-pill: 999px`,
`--blur: blur(26px) saturate(160%)`, `--shadow-soft`, `--shadow-card`, `--shadow-lift`, `--glow-amber`.

**Type**: `--font-display` is **Grenze Gotisch** (uppercase blackletter — the wordmark, generation names,
section titles, the punchline); `--font-ui` is **Poppins** for everything else. There is no mono face.

Reusable classes in `src/styles/global.css`:

- `.glass` / `.glass-strong` — the frosted panel, used by every card, bar and table.
- `.btn-pill` — white capsule with a circular amber `↗` badge (`.btn-pill__go`), the signature CTA.
- `.btn-amber` — solid amber capsule; `.btn-ghost` — translucent one; `.btn-round` — the round icon
  button used by the floating rail (`.btn-round--on` fills it amber).
- `.chip` — small metadata capsule. `.kicker` — tracked uppercase label. `.display` — blackletter heading.

### Backdrop

`src/components/BackdropLayer.vue` paints what the glass floats on: a warm cream→amber gradient, three
slow-drifting blurred blooms, faint wing-vein line art and a light grain — no image files needed.

**Drop your own artwork in**: save any image as `public/backdrop.jpg` and it renders blurred behind the
glass automatically. Change the path (or turn it off) with `--backdrop-image` in `src/styles/tokens.css`.

### Chrome

- `site/SiteNav.vue` — floating glass capsule: `世代戦争` kicker over the wordmark, pill links with an
  amber active pill, `Present` CTA, scroll-progress rail along its bottom edge.
- `site/SiteRail.vue` — the floating column of round glass icon buttons; the active one fills amber.
- `SiteHeader.vue` / `DeckHud.vue` / `HudRail.vue` — the same treatment inside presentation mode.
- Image frames (`GenPortrait.vue`) are rounded `--r-md` cards with a cream→amber duotone, a halftone
  silhouette in deep brown, corner `+` ticks and a floating index capsule.

Each generation shifts hue by `0 / -9 / -18 / -27°`, which walks the cards from amber to orange while
keeping them one family.

## Run

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # type-check + production bundle into dist/
npm run preview  # serve the built bundle
```

## Website

| Section | id | What it does |
|---------|----|--------------|
| Hero | `top` | Title, thesis paragraph, CTAs, file-metadata strip, ticker |
| Overview | `overview` | The four cards side by side — click one to jump to its section |
| Per generation | `boomer` `millennial` `genz` `alpha` | Alternating portrait / text sections with full bullets and stat bars |
| Matrix | `matrix` | One table, the same question asked of all four, outlier cells flagged red |
| Verdict | `verdict` | The four-line verdict and the punchline |

Breakpoints: 4-up grid → 2-up at 1280px → 1-up at 680px; the hero panel stacks at 980px; the floating rail
and inline nav collapse at 1100px (burger menu). Section content is fluid via `clamp()` — no fixed pixel
layout outside the deck.

## Presentation mode controls

| Key | Action |
|-----|--------|
| `→` / `Space` / click right half | next slide |
| `←` / click left half | previous slide |
| click a card | focus that generation |
| `1` … `7` | jump to a slide |
| `P` | autoplay (advances every 8 s, stops at the end) |
| `H` | hide the header + footer for clean recording |
| `G` | slide overview |
| `F` | fullscreen |
| `Home` / `End` | first / last slide |

Any manual move cancels autoplay. The URL hash tracks the slide (`#/4`), so you can reload straight onto
one.

## Slides

1. Intro — GEN WARS title
2. All four — four equal cards, the compare view
3. Boomers focused (the other three shrink and dim)
4. Millennials focused
5. Gen Z focused
6. Gen Alpha focused
7. Verdict

The card row never unmounts between slides 2–6: only the active card changes, and the grid columns
animate, so the four cards stay put and morph instead of cutting.

## Recording for YouTube

1. `npm run dev`, open the page, hit `▶ PRESENT`, then `F` for fullscreen on a 1080p (or higher) display.
2. Press `H` to drop the header and footer — the row expands to fill the frame.
3. Advance with `→`, or press `P` and let it run hands-free at 8 s per slide.
4. Each transition takes ~0.6 s to settle, so hold a beat after every cut.

## Editing the content

All copy and numbers live in `src/data/generations.ts` — name, years, tagline, the big `hook` headline,
bullets, stat bars, glyph, `hue` (shifts the card's pink→violet duotone) and `silhouette` (1–4, picks the
portrait's accessory: hat, headphones, hood, halo). Slide order is the `SLIDES` array in the same file,
and `COMPARE_HEADLINE` is the headline over the four-equal-cards slide.

A card shows different depth per state: `focus` gets every bullet, `equal` (compare slide) shows the first
two, `muted` shows none — all three keep the stat bars, which is what makes the row comparable.

## Structure

```
src/
  App.vue                       switches website ⇄ presentation mode on the #present hash
  views/SiteView.vue            the scrolling website
  views/DeckView.vue            the 16:9 deck (was the old App.vue)
  data/generations.ts           all copy, the matrix rows and the section list, typed
  types.ts
  composables/
    useDeck.ts                  slide state, keyboard, autoplay, #present hash sync
    useStageScale.ts            fits 1920×1080 to the viewport (deck only)
    useScrollSpy.ts             active section + scroll progress (site only)
    useReveal.ts                v-reveal scroll-reveal directive
  components/
    BackdropLayer.vue           the blurred glass backdrop (+ optional public/backdrop.jpg)
    GenCard.vue                 one card — equal / focus / muted, deck or site variant
    GenPortrait.vue             the CSS halftone portrait + crosshair frame (shared)
    StatBars.vue                the stat bar block (shared)
    site/
      SiteNav.vue               sticky technical nav + scroll progress + burger
      SiteRail.vue              fixed vertical HUD rail
      SiteHero.vue  OverviewSection.vue  GenSection.vue
      CompareTable.vue  VerdictSection.vue  SiteFooter.vue
    Stage.vue  CompareRow.vue  SiteHeader.vue  DeckHud.vue  HudRail.vue  FxLayer.vue
    slides/IntroSlide.vue  slides/OutroSlide.vue        (all deck-only)
  styles/tokens.css             palette, glass, radii, shadows, type, motion
  styles/global.css             reset, glass primitives, buttons, chips, sections, scroll-reveal
```

No image files required and no runtime dependencies beyond Vue — every visual is CSS/SVG.
Fonts come from Google Fonts (Grenze Gotisch, Poppins) with system fallbacks.
All motion is disabled under `prefers-reduced-motion`.

The stats are rounded pop-culture figures chosen for the video's argument, not sourced research —
the outro says as much on screen.

import type { Generation, GenId, MatrixRow, SiteSection, Slide } from '../types'

export const GENERATIONS: Generation[] = [
  {
    id: 'boomer',
    name: 'BOOMERS',
    years: '1946 — 1964',
    tagline: 'they got the cheat codes and deleted the save file',
    hook: 'ONE SALARY.\nONE HOUSE.\nONE JOB FOR LIFE.',
    bullets: [
      'Built the institutions — then locked the door behind them.',
      'A single income bought a house, a car and three kids.',
      'Loyalty to one company for 40 years was a normal career.',
      'Analog brains running a world that went digital without them.',
    ],
    stats: [
      { label: 'Owned a home by 30', value: '~65%', fill: 65 },
      { label: 'Employers in a lifetime', value: '2—3', fill: 20 },
      { label: 'Screen time per day', value: '3.5 h', fill: 30 },
    ],
    glyph: '☎',
    hue: 0,
    silhouette: 1,
  },
  {
    id: 'millennial',
    name: 'MILLENNIALS',
    years: '1981 — 1996',
    tagline: 'built the machine, forgot to build a life',
    hook: 'THEY BUILT\nINSTAGRAM.\nAND THE AI.',
    bullets: [
      'Instagram, TikTok-era feeds, the App Store, the whole cloud — millennial engineers shipped it.',
      'Then they shipped artificial intelligence, and it started eating entry-level work.',
      'Self-improvement over settling down: degrees, side hustles, 5AM routines, therapy, the grind.',
      'Winning every competition became the point — family, kids and community got postponed to "later".',
      'They optimised themselves so hard the system underneath them cracked.',
    ],
    stats: [
      { label: 'Optimised themselves', value: 'MAX', fill: 100 },
      { label: 'Owned a home by 30', value: '~35%', fill: 35 },
      { label: 'Started a family by 30', value: 'later.', fill: 22 },
    ],
    glyph: '✦',
    hue: -9,
    silhouette: 2,
  },
  {
    id: 'genz',
    name: 'GEN Z',
    years: '1997 — 2012',
    tagline: 'inherited the machine, not the keys',
    hook: 'DEGREE: YES.\nJOB: PENDING.',
    bullets: [
      'Walked into a job market where the entry-level rung was already automated away.',
      '"3 years of experience required" for an entry-level role. Apply 400 times, hear back twice.',
      'Rent takes the salary the previous generation used for a mortgage.',
      'Raised by the algorithm millennials wrote — attention span sold in 15-second slices.',
      'Burnout isn’t a phase here, it’s the default setting.',
    ],
    stats: [
      { label: 'Applications per offer', value: '100+', fill: 92 },
      { label: 'Owns a home by 30', value: '~20%', fill: 20 },
      { label: 'Screen time per day', value: '7.5 h', fill: 78 },
    ],
    glyph: '⌁',
    hue: -18,
    silhouette: 3,
  },
  {
    id: 'alpha',
    name: 'GEN ALPHA',
    years: '2013 — NOW',
    tagline: 'never met a world before the feed',
    hook: 'FIRST WORD:\n"ALEXA".',
    bullets: [
      'Tablets before pencils. Swipe before speech.',
      'Homework, friends and imagination all run through a model that answers instantly.',
      'They will never know what "offline" meant as a place you could go.',
      'Whatever they build next has to fix what the three generations above them left.',
    ],
    stats: [
      { label: 'Born online', value: '100%', fill: 100 },
      { label: 'Uses AI daily', value: 'always', fill: 96 },
      { label: 'Remembers dial-up', value: 'zero', fill: 3 },
    ],
    glyph: '◈',
    hue: -27,
    silhouette: 4,
  },
]

export const GEN_BY_ID: Record<GenId, Generation> = GENERATIONS.reduce(
  (acc, gen) => {
    acc[gen.id] = gen
    return acc
  },
  {} as Record<GenId, Generation>,
)

export const SLIDES: Slide[] = [
  { kind: 'intro', label: 'GEN WARS' },
  { kind: 'compare', label: 'ALL FOUR' },
  { kind: 'gen', label: 'BOOMERS', gen: 'boomer' },
  { kind: 'gen', label: 'MILLENNIALS', gen: 'millennial' },
  { kind: 'gen', label: 'GEN Z', gen: 'genz' },
  { kind: 'gen', label: 'GEN ALPHA', gen: 'alpha' },
  { kind: 'outro', label: 'VERDICT' },
]

/** Headline above the row on the compare slide. */
export const COMPARE_HEADLINE = 'FOUR GENERATIONS.\nONE BROKEN SYSTEM.'
export const COMPARE_KICKER = 'same planet · different game'

/** Slide index of each generation's focus slide — used by the header nav. */
export const SLIDE_OF_GEN: Record<GenId, number> = GENERATIONS.reduce(
  (acc, gen) => {
    acc[gen.id] = SLIDES.findIndex((s) => s.gen === gen.id)
    return acc
  },
  {} as Record<GenId, number>,
)

/** Scrolling ticker text on the intro slide. */
export const TICKER =
  'BOOMERS BOUGHT THE HOUSE ✦ MILLENNIALS BUILT THE APP ✦ GEN Z SENT 400 APPLICATIONS ✦ ALPHA ASKED THE AI ✦ '

export const VERDICT_LINES: string[] = [
  'Boomers wrote the rules for a game that no longer exists.',
  'Millennials built the technology that rewrote the rules — and chose the grind over the family plan.',
  'Gen Z got handed the controller after the difficulty was set to nightmare.',
  'Alpha starts the level with an AI co-pilot and no memory of the old map.',
]

/** Cross-generation matrix — the same question asked of all four. */
export const COMPARE_MATRIX: MatrixRow[] = [
  {
    label: 'Owned a home by 30',
    note: 'share of the generation',
    values: { boomer: '~65%', millennial: '~35%', genz: '~20%', alpha: 'unknown' },
    worst: 'genz',
  },
  {
    label: 'Employers in a lifetime',
    note: 'career shape',
    values: { boomer: '2—3', millennial: '7—9', genz: '12+', alpha: 'gig by default' },
  },
  {
    label: 'Screen time per day',
    values: { boomer: '3.5 h', millennial: '6 h', genz: '7.5 h', alpha: '9 h+' },
    worst: 'alpha',
  },
  {
    label: 'Defining technology',
    values: { boomer: 'television', millennial: 'the smartphone', genz: 'the algorithm', alpha: 'the model' },
  },
  {
    label: 'Family by 30',
    values: { boomer: 'expected', millennial: 'postponed', genz: 'unaffordable', alpha: 'undecided' },
  },
  {
    label: 'Entry-level job market',
    values: {
      boomer: 'walk in, ask',
      millennial: 'apply, interview',
      genz: '400 applications',
      alpha: 'automated away?',
    },
    worst: 'genz',
  },
  {
    label: 'Role in the system',
    values: {
      boomer: 'built the rules',
      millennial: 'built the machine',
      genz: 'inherited the bill',
      alpha: 'rewrites it next',
    },
  },
]

/** Anchor sections of the scrolling site, in document order. */
export const SITE_SECTIONS: SiteSection[] = [
  { id: 'overview', label: 'Overview' },
  { id: 'boomer', label: 'Boomers' },
  { id: 'millennial', label: 'Millennials' },
  { id: 'genz', label: 'Gen Z' },
  { id: 'alpha', label: 'Gen Alpha' },
  { id: 'matrix', label: 'Matrix' },
  { id: 'verdict', label: 'Verdict' },
]

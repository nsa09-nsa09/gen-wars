export type GenId = 'boomer' | 'millennial' | 'genz' | 'alpha'

export interface GenStat {
  /** Short label, shown uppercase next to the bar. */
  label: string
  /** Value rendered inside the bar, e.g. "68%" or "1.2 jobs". */
  value: string
  /** 0–100, drives the bar fill width. */
  fill: number
}

export interface Generation {
  id: GenId
  /** Display name, gets the glitch treatment. */
  name: string
  years: string
  /** One line under the name. */
  tagline: string
  /** The punchline of the slide — big quote text. */
  hook: string
  bullets: string[]
  stats: GenStat[]
  /** Single glyph used as the card watermark. */
  glyph: string
  /** Accent hue in degrees, shifts the amber→orange duotone per generation. */
  hue: number
  /** Portrait silhouette variant, see GenCard.vue. */
  silhouette: 1 | 2 | 3 | 4
}

export type CardState = 'equal' | 'focus' | 'muted'

export type SlideKind = 'intro' | 'compare' | 'gen' | 'outro'

export interface Slide {
  kind: SlideKind
  /** Label shown in the HUD and the overview grid. */
  label: string
  /** Only set for kind === 'gen'. */
  gen?: GenId
}

/** One row of the cross-generation comparison table. */
export interface MatrixRow {
  label: string
  /** Short note under the label. */
  note?: string
  values: Record<GenId, string>
  /** Which column reads as the outlier — highlighted in the table. */
  worst?: GenId
}

export interface SiteSection {
  id: string
  label: string
}

import type { LangKey, ThemeKey } from '@/app/lib/highlighter'
import type { OutputFormatKey } from '@/app/lib/outputFormats'

export type StudioCategoryId =
  | 'ui-screens'
  | 'product-ui'
  | 'landing-pages'
  | 'algorithms'

export interface StudioCategory {
  id: StudioCategoryId
  label: string
  description: string
}

export interface StudioCodeTab {
  id: string
  label: string
  filename: string
  language: LangKey
  code: string
}

export type SoundCueId = 'click' | 'lift'

interface BaseStudioScene {
  id: string
  label: string
  description: string
  durationInFrames: number
  tabId: string
  highlightLine: number
  cue?: SoundCueId
  accentLabel?: string
}

export interface LoginStudioScene extends BaseStudioScene {
  visualKind: 'login'
  backdropLabel: string
  focusField?: 'username' | 'password' | 'button'
  showSuccess?: boolean
  statusLabel: string
}

export interface DashboardStudioScene extends BaseStudioScene {
  visualKind: 'dashboard'
  metricLabel: string
  metricValue: string
  metricDelta: string
  selectedPanel: 'overview' | 'revenue' | 'pipeline'
  focusTile: 'mrr' | 'activation' | 'retention'
}

export interface HeroStudioScene extends BaseStudioScene {
  visualKind: 'hero'
  eyebrow: string
  headline: string
  subcopy: string
  selectedChip: 'reels' | 'snaps' | 'templates'
  ctaLabel: string
}

export interface BarsStudioScene extends BaseStudioScene {
  visualKind: 'bars'
  bars: number[]
  activeIndices: number[]
  sortedIndices: number[]
  stepValue: string
}

export type StudioScene =
  | LoginStudioScene
  | DashboardStudioScene
  | HeroStudioScene
  | BarsStudioScene

export interface StudioTemplate {
  id: string
  categoryId: StudioCategoryId
  label: string
  shortLabel: string
  description: string
  headline: string
  subheadline: string
  tags: string[]
  defaultTheme: ThemeKey
  defaultFormat: OutputFormatKey
  exportBasename: string
  tabs: StudioCodeTab[]
  scenes: StudioScene[]
}

import type { ThemeKey } from '@/app/lib/highlighter'

export interface StudioAppearance {
  background: string
  surface: string
  surfaceSoft: string
  border: string
  text: string
  muted: string
  accent: string
  accentSoft: string
}

export function getStudioAppearance(theme: ThemeKey): StudioAppearance {
  switch (theme) {
    case 'github':
      return {
        background: '#0e1116',
        surface: '#141922',
        surfaceSoft: '#0b0f15',
        border: 'rgba(148, 163, 184, 0.18)',
        text: '#edf2f7',
        muted: '#94a3b8',
        accent: '#cda56a',
        accentSoft: 'rgba(205, 165, 106, 0.12)',
      }
    case 'dracula':
      return {
        background: '#13121a',
        surface: '#1a1822',
        surfaceSoft: '#121018',
        border: 'rgba(168, 162, 158, 0.18)',
        text: '#f8f7fb',
        muted: '#a3a3b2',
        accent: '#d9b784',
        accentSoft: 'rgba(217, 183, 132, 0.12)',
      }
    case 'night':
      return {
        background: '#091018',
        surface: '#101924',
        surfaceSoft: '#09111a',
        border: 'rgba(125, 211, 252, 0.16)',
        text: '#edf7ff',
        muted: '#8ea8bb',
        accent: '#cda56a',
        accentSoft: 'rgba(205, 165, 106, 0.12)',
      }
    default:
      return {
        background: '#0b0d10',
        surface: '#14171d',
        surfaceSoft: '#0d1015',
        border: 'rgba(161, 161, 170, 0.16)',
        text: '#f5f7fa',
        muted: '#9499a6',
        accent: '#cda56a',
        accentSoft: 'rgba(205, 165, 106, 0.12)',
      }
  }
}

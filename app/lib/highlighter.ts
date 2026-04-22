import { createHighlighter, type Highlighter } from 'shiki'

// Singleton — create once, reuse everywhere
let highlighter: Highlighter | null = null

export const THEMES = {
  mocha:    'catppuccin-mocha',
  onedark:  'one-dark-pro',
  dracula:  'dracula',
  night:    'night-owl',
  github:   'github-dark',
} as const

export type ThemeKey = keyof typeof THEMES

export const LANGUAGES = [
  'javascript',
  'typescript',
  'tsx',
  'python',
  'rust',
  'go',
  'java',
  'cpp',
  'bash',
  'html',
  'css',
] as const

export type LangKey = typeof LANGUAGES[number]

export async function getHighlighter(): Promise<Highlighter> {
  if (!highlighter) {
    highlighter = await createHighlighter({
      themes: Object.values(THEMES),
      langs: [...LANGUAGES],
    })
  }
  return highlighter
}

export interface HighlightedLine {
  tokens: Array<{ content: string; color: string }>
  raw: string
}

export async function highlightCode(
  code: string,
  lang: LangKey,
  theme: ThemeKey
): Promise<HighlightedLine[]> {
  const hl = await getHighlighter()
  const themeName = THEMES[theme]

  const result = hl.codeToTokens(code, {
    lang,
    theme: themeName,
  })

  return result.tokens.map((lineTokens, i) => ({
    tokens: lineTokens.map(t => ({
      content: t.content,
      color: t.color ?? '#e8e6e1',
    })),
    raw: code.split('\n')[i] ?? '',
  }))
}

export async function getThemeBackground(theme: ThemeKey): Promise<string> {
  const hl = await getHighlighter()
  const t = hl.getTheme(THEMES[theme])
  return (t.bg ?? '#1e1e2e')
}

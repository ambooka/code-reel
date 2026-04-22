import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./app/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          bg:         '#0a0a0f',
          surface:    '#111118',
          border:     '#1e1e2e',
          accent:     '#c9a84c',
          'accent-dim': '#8a6f2e',
          text:       '#e8e6e1',
          'text-dim': '#6b6b7a',
          'text-muted': '#3a3a4a',
        }
      },
      fontFamily: {
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
      }
    },
  },
  plugins: [],
}

export default config

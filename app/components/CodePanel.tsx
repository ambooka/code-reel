'use client'

import { startTransition, useEffect, useState } from 'react'
import clsx from 'clsx'
import {
  highlightCode,
  type HighlightedLine,
  type LangKey,
  type ThemeKey,
} from '@/app/lib/highlighter'
import { getVisibleWindow } from '@/app/lib/codeWindow'

interface Props {
  code: string
  lang: LangKey
  filename: string
  highlightLine?: number
  theme: ThemeKey
  maxVisibleLines?: number
  size?: 'sm' | 'md'
  label?: string
}

function buildFallbackLines(code: string): HighlightedLine[] {
  return code.split('\n').map((raw) => ({
    raw,
    tokens: [{ content: raw || ' ', color: '#e8e6e1' }],
  }))
}

export default function CodePanel({
  code,
  lang,
  filename,
  highlightLine = -1,
  theme,
  maxVisibleLines,
  size = 'md',
  label = 'Source',
}: Props) {
  const [lines, setLines] = useState<HighlightedLine[]>(() => buildFallbackLines(code))

  useEffect(() => {
    let cancelled = false

    highlightCode(code, lang, theme)
      .then((nextLines) => {
        if (cancelled) {
          return
        }

        startTransition(() => {
          setLines(nextLines)
        })
      })
      .catch(() => {
        if (cancelled) {
          return
        }

        startTransition(() => {
          setLines(buildFallbackLines(code))
        })
      })

    return () => {
      cancelled = true
    }
  }, [code, lang, theme])

  const { start, end } = getVisibleWindow(lines.length, highlightLine, maxVisibleLines)
  const visibleLines = lines.slice(start, end)
  const isCompact = size === 'sm'

  return (
    <div className="overflow-hidden rounded-[14px] border border-[var(--code-border)] bg-[var(--code-bg)]">
      <div
        className={clsx(
          'flex items-center gap-2 border-b border-white/6 bg-[var(--code-bar)]',
          isCompact ? 'px-3 py-2.5' : 'px-4 py-3'
        )}
      >
        <div className={clsx('rounded-full bg-[#ff5f57]', isCompact ? 'h-2.5 w-2.5' : 'h-3 w-3')} />
        <div className={clsx('rounded-full bg-[#ffbd2e]', isCompact ? 'h-2.5 w-2.5' : 'h-3 w-3')} />
        <div className={clsx('rounded-full bg-[#28c840]', isCompact ? 'h-2.5 w-2.5' : 'h-3 w-3')} />

        <div className="ml-2 flex min-w-0 flex-col">
          <span className="text-[10px] uppercase tracking-[0.2em] text-brand-text-muted">
            {label}
          </span>
          <span className={clsx('truncate font-mono text-brand-text-dim', isCompact ? 'text-[11px]' : 'text-xs')}>
            {filename}
          </span>
        </div>

        <span className={clsx('ml-auto uppercase tracking-[0.2em] text-brand-text-muted', isCompact ? 'text-[9px]' : 'text-[10px]')}>
          {theme}
        </span>
      </div>

      <div className={clsx('overflow-auto px-0', isCompact ? 'py-2.5' : 'py-4')}>
        {visibleLines.map((line, index) => {
          const actualIndex = start + index
          const isHighlighted = actualIndex === highlightLine

          return (
            <div
              key={`${filename}-${actualIndex}`}
              className={clsx(
                'flex items-start border-l-2 px-4 transition-colors',
                isCompact ? 'min-h-[24px]' : 'min-h-[28px]',
                isHighlighted
                  ? 'border-brand-accent bg-white/[0.035]'
                  : 'border-transparent'
              )}
            >
              <span className={clsx(
                'shrink-0 pr-4 pt-[2px] text-right font-mono text-brand-text-muted',
                isCompact ? 'w-8 text-[11px]' : 'w-10 text-xs'
              )}>
                {actualIndex + 1}
              </span>

              <span
                className={clsx(
                  'code-mono flex-1 whitespace-pre-wrap break-words pt-[2px] text-brand-text',
                  isCompact ? 'text-[12.5px] leading-6' : 'text-sm leading-7'
                )}
              >
                {line.tokens.length > 0 ? (
                  line.tokens.map((token, tokenIndex) => (
                    <span key={`${actualIndex}-${tokenIndex}`} style={{ color: token.color }}>
                      {token.content || ' '}
                    </span>
                  ))
                ) : (
                  <span>{line.raw || ' '}</span>
                )}
              </span>
            </div>
          )
        })}
      </div>
    </div>
  )
}

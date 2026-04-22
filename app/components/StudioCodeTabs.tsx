'use client'

import clsx from 'clsx'
import CodePanel from '@/app/components/CodePanel'
import type { ThemeKey } from '@/app/lib/highlighter'
import { getOutputFormat, type OutputFormatKey } from '@/app/lib/outputFormats'
import type { StudioTemplate } from '@/app/lib/studio/types'

interface Props {
  template: StudioTemplate
  activeTabId: string
  highlightLine: number
  theme: ThemeKey
  formatId: OutputFormatKey
}

export default function StudioCodeTabs({
  template,
  activeTabId,
  highlightLine,
  theme,
  formatId,
}: Props) {
  const format = getOutputFormat(formatId)
  const activeTab = template.tabs.find((tab) => tab.id === activeTabId) ?? template.tabs[0]
  const compact = format.layout === 'reel' || format.layout === 'codesnap'
  const shellHeightClass =
    format.layout === 'reel'
      ? 'min-h-[300px]'
      : format.layout === 'codesnap'
        ? 'min-h-[340px]'
        : format.layout === 'square'
          ? 'min-h-[360px]'
          : 'min-h-[380px]'

  return (
    <section className={clsx('overflow-hidden rounded-[26px] border border-white/10 bg-black/20', shellHeightClass)}>
      <div className="flex items-center justify-between gap-4 border-b border-white/8 px-4 py-3">
        <div className="flex flex-wrap gap-2">
          {template.tabs.map((tab) => (
            <span
              key={tab.id}
              className={clsx(
                'rounded-full border px-3 py-1.5 text-[11px] uppercase tracking-[0.16em] transition-colors',
                tab.id === activeTab.id
                  ? 'border-[var(--studio-accent)] bg-[var(--studio-accent-soft)] text-[var(--studio-text)]'
                  : 'border-white/8 text-[var(--studio-muted)]'
              )}
            >
              {tab.label}
            </span>
          ))}
        </div>

        <div className="text-right">
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--studio-muted)]">
            Auto switch
          </p>
          <p className="text-xs text-[var(--studio-text)]">{activeTab.filename}</p>
        </div>
      </div>

      <div className="p-3">
        <CodePanel
          code={activeTab.code}
          lang={activeTab.language}
          filename={activeTab.filename}
          highlightLine={highlightLine}
          theme={theme}
          maxVisibleLines={format.maxVisibleLines}
          size={compact ? 'sm' : 'md'}
          label="Code"
        />
      </div>
    </section>
  )
}

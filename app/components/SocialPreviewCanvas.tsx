import clsx from 'clsx'
import StudioCodeTabs from '@/app/components/StudioCodeTabs'
import StudioPreviewRenderer from '@/app/components/StudioPreviewRenderer'
import type { ThemeKey } from '@/app/lib/highlighter'
import { getOutputFormat, type OutputFormatKey } from '@/app/lib/outputFormats'
import { getStudioAppearance } from '@/app/lib/studio/appearance'
import type { StudioScene, StudioTemplate } from '@/app/lib/studio/types'

interface Props {
  exportRef?: React.RefObject<HTMLDivElement | null>
  template: StudioTemplate
  scene: StudioScene
  currentSceneIndex: number
  totalScenes: number
  theme: ThemeKey
  formatId: OutputFormatKey
  sceneOffset?: number
  fullBleed?: boolean
}

export default function SocialPreviewCanvas({
  exportRef,
  template,
  scene,
  currentSceneIndex,
  totalScenes,
  theme,
  formatId,
  sceneOffset = 0,
  fullBleed = false,
}: Props) {
  const format = getOutputFormat(formatId)
  const appearance = getStudioAppearance(theme)
  const sceneLabel = `${currentSceneIndex + 1}/${Math.max(1, totalScenes)}`

  return (
    <div className={clsx('w-full', !fullBleed && 'mx-auto', !fullBleed && format.studioWidthClass)}>
      <div
        ref={exportRef}
        className="overflow-hidden rounded-[32px] border shadow-[0_30px_90px_rgba(0,0,0,0.42)]"
        style={{
          aspectRatio: `${format.width} / ${format.height}`,
          background: appearance.background,
          borderColor: appearance.border,
          color: appearance.text,
          ['--studio-bg' as string]: appearance.background,
          ['--studio-surface' as string]: appearance.surface,
          ['--studio-surface-soft' as string]: appearance.surfaceSoft,
          ['--studio-border' as string]: appearance.border,
          ['--studio-text' as string]: appearance.text,
          ['--studio-muted' as string]: appearance.muted,
          ['--studio-accent' as string]: appearance.accent,
          ['--studio-accent-soft' as string]: appearance.accentSoft,
        }}
      >
        <div className="relative flex h-full flex-col overflow-hidden bg-[radial-gradient(circle_at_top,rgba(205,165,106,0.12),transparent_26%)] p-4 sm:p-5">
          <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.02),transparent_24%),linear-gradient(90deg,rgba(255,255,255,0.015),transparent_24%)]" />

          <header className="relative z-10 flex items-start justify-between gap-4 border-b border-white/8 pb-4">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-[var(--studio-muted)]">
                Code Reel Studio
              </p>
              <h2 className="mt-2 text-[clamp(1.4rem,3.5vw,2.8rem)] font-semibold leading-[0.98] tracking-[-0.05em] text-[var(--studio-text)]">
                {template.headline}
              </h2>
              <p className="mt-3 max-w-[42rem] text-sm leading-6 text-[var(--studio-muted)]">
                {scene.description}
              </p>
            </div>

            <div className="flex shrink-0 flex-col items-end gap-2">
              <span className="rounded-full border border-white/10 px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--studio-text)]">
                @ambooka
              </span>
              <span className="rounded-full border border-white/10 px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--studio-muted)]">
                {format.aspectLabel}
              </span>
            </div>
          </header>

          <div className="relative z-10 mt-4 flex min-h-0 flex-1 flex-col gap-4">
            {format.layout === 'reel' ? (
              <div className="flex min-h-0 flex-1 flex-col gap-4">
                <CanvasBlock label="Preview" meta={scene.accentLabel ?? template.shortLabel} className="flex-[1.15]">
                  <StudioPreviewRenderer template={template} scene={scene} sceneOffset={sceneOffset} />
                </CanvasBlock>
                <CanvasBlock label="Code" meta={scene.label} className="flex-[0.9]">
                  <StudioCodeTabs
                    template={template}
                    activeTabId={scene.tabId}
                    highlightLine={scene.highlightLine}
                    theme={theme}
                    formatId={formatId}
                  />
                </CanvasBlock>
              </div>
            ) : null}

            {format.layout === 'codesnap' ? (
              <div className="flex min-h-0 flex-1 flex-col gap-4">
                <CanvasBlock label="Preview" meta={template.shortLabel} className="flex-[0.76]">
                  <StudioPreviewRenderer template={template} scene={scene} sceneOffset={sceneOffset} />
                </CanvasBlock>
                <CanvasBlock label="Code" meta="Timeline tabs" className="flex-1">
                  <StudioCodeTabs
                    template={template}
                    activeTabId={scene.tabId}
                    highlightLine={scene.highlightLine}
                    theme={theme}
                    formatId={formatId}
                  />
                </CanvasBlock>
              </div>
            ) : null}

            {format.layout === 'square' ? (
              <div className="flex min-h-0 flex-1 flex-col gap-4">
                <CanvasBlock label="Preview" meta={scene.accentLabel ?? template.shortLabel} className="flex-[0.95]">
                  <StudioPreviewRenderer template={template} scene={scene} sceneOffset={sceneOffset} />
                </CanvasBlock>
                <CanvasBlock label="Code" meta={scene.label} className="flex-1">
                  <StudioCodeTabs
                    template={template}
                    activeTabId={scene.tabId}
                    highlightLine={scene.highlightLine}
                    theme={theme}
                    formatId={formatId}
                  />
                </CanvasBlock>
              </div>
            ) : null}

            {format.layout === 'landscape' ? (
              <div className="grid min-h-0 flex-1 gap-4 lg:grid-cols-[1.05fr_0.95fr]">
                <CanvasBlock label="Preview" meta={scene.accentLabel ?? template.shortLabel}>
                  <StudioPreviewRenderer template={template} scene={scene} sceneOffset={sceneOffset} />
                </CanvasBlock>
                <CanvasBlock label="Code" meta={scene.label}>
                  <StudioCodeTabs
                    template={template}
                    activeTabId={scene.tabId}
                    highlightLine={scene.highlightLine}
                    theme={theme}
                    formatId={formatId}
                  />
                </CanvasBlock>
              </div>
            ) : null}
          </div>

          <footer className="relative z-10 mt-4 flex items-center justify-between gap-4 border-t border-white/8 pt-4">
            <div className="flex flex-wrap gap-2">
              {template.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-white/10 px-3 py-1.5 text-[11px] uppercase tracking-[0.18em] text-[var(--studio-muted)]"
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--studio-muted)]">
              <span>{scene.label}</span>
              <span className="text-[var(--studio-accent)]">Scene {sceneLabel}</span>
            </div>
          </footer>
        </div>
      </div>
    </div>
  )
}

function CanvasBlock({
  label,
  meta,
  className,
  children,
}: {
  label: string
  meta: string
  className?: string
  children: React.ReactNode
}) {
  return (
    <section
      className={clsx(
        'flex min-h-0 flex-col rounded-[28px] border border-white/10 bg-[var(--studio-surface)] p-4',
        className
      )}
    >
      <div className="mb-4 flex items-center justify-between gap-3">
        <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--studio-muted)]">
          {label}
        </span>
        <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--studio-muted)]">
          {meta}
        </span>
      </div>
      <div className="min-h-0 flex-1">{children}</div>
    </section>
  )
}

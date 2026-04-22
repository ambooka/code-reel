'use client'

import { useMemo, useRef } from 'react'
import clsx from 'clsx'
import ExportBar from '@/app/components/ExportBar'
import PlaybackBar from '@/app/components/PlaybackBar'
import SocialPreviewCanvas from '@/app/components/SocialPreviewCanvas'
import { THEMES, type ThemeKey } from '@/app/lib/highlighter'
import { getOutputFormat, OUTPUT_FORMAT_KEYS } from '@/app/lib/outputFormats'
import {
  getTemplateById,
  STUDIO_CATEGORIES,
  STUDIO_TEMPLATES_BY_CATEGORY,
} from '@/app/lib/studio/catalog'
import { useStudioStore } from '@/app/store/studioStore'

const THEME_KEYS = Object.keys(THEMES) as ThemeKey[]

const THEME_LABELS: Record<ThemeKey, string> = {
  mocha: 'Mocha',
  onedark: 'One Dark',
  dracula: 'Dracula',
  night: 'Night Owl',
  github: 'GitHub Dark',
}

export default function StudioPage() {
  const exportRef = useRef<HTMLDivElement>(null)
  const {
    selectedCategoryId,
    selectedTemplateId,
    currentSceneIndex,
    theme,
    formatId,
    audioEnabled,
    audioVolume,
    selectCategory,
    selectTemplate,
    setTheme,
    setFormat,
    setAudioEnabled,
    setAudioVolume,
  } = useStudioStore()

  const template = useMemo(() => getTemplateById(selectedTemplateId), [selectedTemplateId])
  const categoryTemplates = STUDIO_TEMPLATES_BY_CATEGORY[selectedCategoryId]
  const currentScene = template.scenes[currentSceneIndex] ?? template.scenes[0]
  const format = getOutputFormat(formatId)
  const selectedCategory = STUDIO_CATEGORIES.find((category) => category.id === selectedCategoryId)

  return (
    <main className="min-h-screen bg-brand-bg px-4 py-5 text-brand-text md:px-6 md:py-6">
      <div className="mx-auto max-w-[1560px]">
        <header className="mb-6 rounded-[32px] border border-white/10 bg-brand-surface/90 p-5 shadow-[0_28px_90px_rgba(0,0,0,0.26)] md:p-6">
          <div className="flex flex-col gap-6 xl:flex-row xl:items-end xl:justify-between">
            <div className="max-w-3xl">
              <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-brand-text-muted">
                Code Reel Studio
              </p>
              <h1 className="mt-3 text-[clamp(2rem,4vw,3.7rem)] font-semibold leading-[0.94] tracking-[-0.06em] text-brand-text">
                Social clips and code snaps for actual UI.
              </h1>
              <p className="mt-4 max-w-2xl text-sm leading-7 text-brand-text-dim md:text-[15px]">
                Build around scenes instead of random panels. Preview the real interface, let the code tabs switch on the timeline, keep the window steady, and export with a persistent <span className="text-brand-text">@ambooka</span> tag in any major social ratio.
              </p>
            </div>

            <div className="grid gap-3 sm:grid-cols-3 xl:min-w-[520px]">
              <HeaderStat label="Template" value={template.label} />
              <HeaderStat label="Format" value={`${format.label} · ${format.aspectLabel}`} />
              <HeaderStat label="Audio" value={audioEnabled ? 'SFX on' : 'Muted'} />
            </div>
          </div>
        </header>

        <div className="grid gap-6 xl:grid-cols-[320px_minmax(0,1fr)_320px]">
          <aside className="space-y-4 xl:sticky xl:top-6 self-start">
            <Panel
              label="Library"
              title="Category"
              description={selectedCategory?.description ?? 'Choose a library section to filter the available templates.'}
            >
              <div className="grid gap-2">
                {STUDIO_CATEGORIES.map((category) => (
                  <button
                    key={category.id}
                    onClick={() => selectCategory(category.id)}
                    className={clsx(
                      'rounded-[18px] border px-4 py-3 text-left transition-colors',
                      selectedCategoryId === category.id
                        ? 'border-brand-accent/70 bg-brand-accent/10'
                        : 'border-white/10 hover:border-white/20'
                    )}
                  >
                    <p className="text-sm font-medium text-brand-text">{category.label}</p>
                    <p className="mt-1 text-xs leading-5 text-brand-text-dim">{category.description}</p>
                  </button>
                ))}
              </div>
            </Panel>

            <Panel
              label="Templates"
              title="Scene Library"
              description="Preview ready-made sequences for UI screens, product views, landing pages, and algorithms."
            >
              <div className="grid gap-2">
                {categoryTemplates.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => selectTemplate(item.id)}
                    className={clsx(
                      'rounded-[18px] border px-4 py-3 text-left transition-colors',
                      selectedTemplateId === item.id
                        ? 'border-brand-accent/70 bg-brand-accent/10'
                        : 'border-white/10 hover:border-white/20'
                    )}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-sm font-medium text-brand-text">{item.label}</span>
                      <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-brand-text-muted">
                        {item.tags.join(' / ')}
                      </span>
                    </div>
                    <p className="mt-2 text-xs leading-5 text-brand-text-dim">{item.description}</p>
                  </button>
                ))}
              </div>
            </Panel>
          </aside>

          <section className="min-w-0 space-y-4">
            <div className="rounded-[28px] border border-white/10 bg-brand-surface/90 p-5 shadow-[0_20px_70px_rgba(0,0,0,0.2)]">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-brand-text-muted">
                    Active Sequence
                  </p>
                  <h2 className="mt-2 text-[clamp(1.6rem,3vw,2.5rem)] font-semibold tracking-[-0.05em] text-brand-text">
                    {template.headline}
                  </h2>
                  <p className="mt-3 max-w-3xl text-sm leading-7 text-brand-text-dim">
                    {template.subheadline}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2">
                  <SceneBadge label="Scene" value={currentScene.label} />
                  <SceneBadge label="Tab" value={currentScene.tabId.toUpperCase()} />
                  <SceneBadge label="Theme" value={THEME_LABELS[theme]} />
                </div>
              </div>
            </div>

            <SocialPreviewCanvas
              exportRef={exportRef}
              template={template}
              scene={currentScene}
              currentSceneIndex={currentSceneIndex}
              totalScenes={template.scenes.length}
              theme={theme}
              formatId={formatId}
            />
          </section>

          <aside className="space-y-4 xl:sticky xl:top-6 self-start">
            <Panel label="Format" title="Export Ratio" description="Swap ratios without rebuilding the timeline. The shell stays stable and only the layout distribution changes.">
              <div className="grid gap-2">
                {OUTPUT_FORMAT_KEYS.map((key) => {
                  const preset = getOutputFormat(key)

                  return (
                    <button
                      key={preset.id}
                      onClick={() => setFormat(preset.id)}
                      className={clsx(
                        'rounded-[18px] border px-4 py-3 text-left transition-colors',
                        formatId === preset.id
                          ? 'border-brand-accent/70 bg-brand-accent/10'
                          : 'border-white/10 hover:border-white/20'
                      )}
                    >
                      <div className="flex items-center justify-between gap-3">
                        <span className="text-sm font-medium text-brand-text">{preset.label}</span>
                        <span className="font-mono text-[11px] text-brand-text-muted">{preset.aspectLabel}</span>
                      </div>
                      <p className="mt-1 text-xs leading-5 text-brand-text-dim">{preset.description}</p>
                    </button>
                  )
                })}
              </div>
            </Panel>

            <Panel label="Playback" title="Scene Timing">
              <PlaybackBar />
            </Panel>

            <Panel label="Code" title="Theme">
              <div className="flex flex-wrap gap-2">
                {THEME_KEYS.map((themeKey) => (
                  <button
                    key={themeKey}
                    onClick={() => setTheme(themeKey)}
                    className={clsx(
                      'rounded-full border px-3 py-1.5 text-xs uppercase tracking-[0.16em] transition-colors',
                      theme === themeKey
                        ? 'border-brand-accent/70 bg-brand-accent/10 text-brand-text'
                        : 'border-white/10 text-brand-text-dim hover:border-white/20'
                    )}
                  >
                    {THEME_LABELS[themeKey]}
                  </button>
                ))}
              </div>
            </Panel>

            <Panel label="Audio" title="Sound Effects" description="Short cue sounds fire on timed scene changes and carry through to the Remotion render preview.">
              <label className="flex items-center justify-between rounded-[18px] border border-white/10 bg-black/20 px-4 py-3">
                <span className="text-sm text-brand-text">Enable cue layer</span>
                <input
                  type="checkbox"
                  checked={audioEnabled}
                  onChange={(event) => setAudioEnabled(event.target.checked)}
                  className="h-4 w-4 accent-brand-accent"
                />
              </label>

              <div className="mt-4">
                <div className="mb-2 flex items-center justify-between text-xs uppercase tracking-[0.16em] text-brand-text-muted">
                  <span>Volume</span>
                  <span>{Math.round(audioVolume * 100)}%</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={1}
                  step={0.05}
                  value={audioVolume}
                  onChange={(event) => setAudioVolume(Number(event.target.value))}
                  disabled={!audioEnabled}
                  className="w-full accent-brand-accent"
                />
              </div>
            </Panel>

            <Panel
              label="Export"
              title={`${format.width}×${format.height}`}
              description="PNG export uses the exact preview shell. Remotion preview uses the same template, timings, and code-tab schedule."
            >
              <ExportBar
                targetRef={exportRef}
                filename={`${template.exportBasename}-${format.id}-scene-${currentSceneIndex + 1}`}
                previewHref={`/render?template=${template.id}&theme=${theme}&format=${format.id}`}
                previewLabel="Open Remotion Preview"
              />
            </Panel>
          </aside>
        </div>
      </div>
    </main>
  )
}

function Panel({
  label,
  title,
  description,
  children,
}: {
  label: string
  title: string
  description?: string
  children: React.ReactNode
}) {
  return (
    <section className="rounded-[28px] border border-white/10 bg-brand-surface/90 p-4 shadow-[0_18px_60px_rgba(0,0,0,0.18)]">
      <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-brand-text-muted">
        {label}
      </p>
      <h3 className="mt-2 text-lg font-semibold tracking-[-0.03em] text-brand-text">
        {title}
      </h3>
      {description ? (
        <p className="mt-2 text-sm leading-6 text-brand-text-dim">
          {description}
        </p>
      ) : null}
      <div className="mt-4">{children}</div>
    </section>
  )
}

function HeaderStat({
  label,
  value,
}: {
  label: string
  value: string
}) {
  return (
    <div className="rounded-[20px] border border-white/10 bg-black/20 px-4 py-3">
      <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-brand-text-muted">
        {label}
      </p>
      <p className="mt-2 text-sm font-medium text-brand-text">{value}</p>
    </div>
  )
}

function SceneBadge({
  label,
  value,
}: {
  label: string
  value: string
}) {
  return (
    <div className="rounded-full border border-white/10 bg-black/20 px-3 py-1.5">
      <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-brand-text-muted">
        {label}
      </span>
      <span className="ml-2 text-xs text-brand-text">{value}</span>
    </div>
  )
}

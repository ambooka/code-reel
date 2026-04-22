'use client'

import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import clsx from 'clsx'
import { Player } from '@remotion/player'
import AlgoComposition from '@/app/remotion/compositions/AlgoComposition'
import { THEMES, type ThemeKey } from '@/app/lib/highlighter'
import { getOutputFormat, OUTPUT_FORMAT_KEYS } from '@/app/lib/outputFormats'
import { getTemplateById, STUDIO_TEMPLATES } from '@/app/lib/studio/catalog'
import { STUDIO_DURATION_IN_FRAMES } from '@/app/lib/studio/timeline'

const THEME_KEYS = Object.keys(THEMES) as ThemeKey[]

function parseTheme(value: string | null): ThemeKey {
  if (value && value in THEMES) {
    return value as ThemeKey
  }

  return 'mocha'
}

export default function RenderPreviewClient() {
  const searchParams = useSearchParams()
  const theme = parseTheme(searchParams.get('theme'))
  const format = getOutputFormat(searchParams.get('format'))
  const templateId = searchParams.get('template') ?? STUDIO_TEMPLATES[0]?.id ?? 'animated-login'
  const template = getTemplateById(templateId)

  return (
    <main className="min-h-screen px-4 py-8 text-brand-text md:px-8">
      <div className="mx-auto flex max-w-[1400px] flex-col gap-8">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="max-w-3xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-brand-text-muted">
              Remotion Preview
            </p>
            <h1 className="mt-2 text-[clamp(2rem,3.5vw,3rem)] font-semibold tracking-[-0.05em] text-brand-text">
              {template.label}
            </h1>
            <p className="mt-3 text-sm leading-7 text-brand-text-dim">
              Preview the exact export shell, timed tab changes, cue sounds, and persistent branding before rendering the final video.
            </p>
          </div>

          <Link
            href="/"
            className="rounded-full border border-white/10 px-4 py-2 text-sm text-brand-text-dim transition-colors hover:border-white/20 hover:text-brand-text"
          >
            Back to Studio
          </Link>
        </div>

        <section className="rounded-[28px] border border-white/10 bg-brand-surface/90 p-5">
          <div className="grid gap-5 xl:grid-cols-[1fr_360px]">
            <div className="space-y-5">
              <ControlGroup label="Template">
                {STUDIO_TEMPLATES.map((item) => (
                  <FilterLink
                    key={item.id}
                    href={`/render?template=${item.id}&theme=${theme}&format=${format.id}`}
                    active={item.id === template.id}
                    label={item.label}
                  />
                ))}
              </ControlGroup>

              <ControlGroup label="Format">
                {OUTPUT_FORMAT_KEYS.map((formatKey) => {
                  const preset = getOutputFormat(formatKey)

                  return (
                    <FilterLink
                      key={preset.id}
                      href={`/render?template=${template.id}&theme=${theme}&format=${preset.id}`}
                      active={preset.id === format.id}
                      label={`${preset.label} · ${preset.aspectLabel}`}
                    />
                  )
                })}
              </ControlGroup>

              <ControlGroup label="Theme">
                {THEME_KEYS.map((themeKey) => (
                  <FilterLink
                    key={themeKey}
                    href={`/render?template=${template.id}&theme=${themeKey}&format=${format.id}`}
                    active={themeKey === theme}
                    label={themeKey}
                  />
                ))}
              </ControlGroup>
            </div>

            <div className="rounded-[22px] border border-white/10 bg-black/20 p-4">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-brand-text-muted">
                Scene Schedule
              </p>
              <div className="mt-4 space-y-3">
                {template.scenes.map((scene, index) => (
                  <div key={scene.id} className="rounded-[18px] border border-white/10 bg-black/20 px-4 py-3">
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-sm font-medium text-brand-text">{scene.label}</span>
                      <span className="font-mono text-[11px] text-brand-text-muted">
                        {Math.round((scene.durationInFrames / 30) * 10) / 10}s
                      </span>
                    </div>
                    <p className="mt-2 text-xs leading-5 text-brand-text-dim">
                      {index + 1}. {scene.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="rounded-[28px] border border-white/10 bg-brand-surface/90 p-5">
          <div className={clsx('mx-auto w-full', format.previewWidthClass)}>
            <Player
              component={AlgoComposition}
              durationInFrames={STUDIO_DURATION_IN_FRAMES}
              fps={30}
              compositionWidth={format.width}
              compositionHeight={format.height}
              controls
              style={{ width: '100%', borderRadius: 28, overflow: 'hidden' }}
              inputProps={{
                templateId: template.id,
                theme,
                format: format.id,
                audioEnabled: true,
              }}
            />
          </div>
        </section>

        <section className="rounded-[28px] border border-white/10 bg-brand-surface/90 p-5">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-brand-text-muted">
            Render Commands
          </p>
          <div className="mt-4 grid gap-3 lg:grid-cols-2">
            <CmdBlock command="npm run remotion:studio" />
            <CmdBlock command="npm run remotion:compositions" />
            <CmdBlock command="npm run remotion:render:reel" />
            <CmdBlock command="npm run remotion:render:square" />
          </div>
        </section>
      </div>
    </main>
  )
}

function ControlGroup({
  label,
  children,
}: {
  label: string
  children: React.ReactNode
}) {
  return (
    <div>
      <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-brand-text-muted">
        {label}
      </p>
      <div className="mt-3 flex flex-wrap gap-2">{children}</div>
    </div>
  )
}

function FilterLink({
  href,
  label,
  active,
}: {
  href: string
  label: string
  active: boolean
}) {
  return (
    <Link
      href={href}
      className={clsx(
        'rounded-full border px-3 py-2 text-xs uppercase tracking-[0.16em] transition-colors',
        active
          ? 'border-brand-accent/70 bg-brand-accent/10 text-brand-text'
          : 'border-white/10 text-brand-text-dim hover:border-white/20 hover:text-brand-text'
      )}
    >
      {label}
    </Link>
  )
}

function CmdBlock({ command }: { command: string }) {
  return (
    <div className="rounded-[18px] border border-white/10 bg-black/20 px-4 py-3 font-mono text-sm text-brand-text">
      {command}
    </div>
  )
}

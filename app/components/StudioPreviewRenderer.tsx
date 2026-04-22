import clsx from 'clsx'
import type { StudioScene, StudioTemplate } from '@/app/lib/studio/types'

interface Props {
  template: StudioTemplate
  scene: StudioScene
  sceneOffset?: number
}

export default function StudioPreviewRenderer({
  template,
  scene,
  sceneOffset = 0,
}: Props) {
  const introShift = Math.max(0, Math.min(1, sceneOffset / 14))

  return (
    <div className="flex h-full items-center justify-center">
      <div className="w-full rounded-[30px] border border-white/10 bg-[#0d1117] p-3 shadow-[0_28px_90px_rgba(0,0,0,0.38)]">
        <div className="overflow-hidden rounded-[24px] border border-white/8 bg-[#0a0d12]">
          <div className="flex items-center justify-between border-b border-white/8 px-4 py-3">
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#ffbd2e]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
            </div>
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-white/42">
              {template.shortLabel}
            </span>
          </div>

          <div
            className="relative aspect-[16/10] overflow-hidden"
            style={{
              transform: `translateY(${(1 - introShift) * 8}px) scale(${0.992 + introShift * 0.008})`,
              transition: 'transform 260ms ease',
            }}
          >
            {scene.visualKind === 'login' ? <LoginScreenScene scene={scene} /> : null}
            {scene.visualKind === 'dashboard' ? <DashboardScene scene={scene} /> : null}
            {scene.visualKind === 'hero' ? <HeroScene scene={scene} /> : null}
            {scene.visualKind === 'bars' ? <BarsScene scene={scene} /> : null}
          </div>
        </div>
      </div>
    </div>
  )
}

function LoginScreenScene({
  scene,
}: {
  scene: Extract<StudioScene, { visualKind: 'login' }>
}) {
  return (
    <div className="relative h-full overflow-hidden bg-[#0b0e13]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(240,141,100,0.18),transparent_34%),linear-gradient(180deg,#1b1a22_0%,#0b0e13_100%)]" />
      <div className="absolute inset-x-0 bottom-[-6%] h-[46%] bg-[radial-gradient(circle_at_center,rgba(241,131,98,0.35),transparent_58%)] blur-2xl" />
      <div className="absolute inset-x-[8%] bottom-[10%] h-[32%] rounded-[48px] bg-[linear-gradient(180deg,rgba(239,156,114,0.5),rgba(68,36,31,0))] blur-xl" />
      <div className="absolute left-[6%] top-[10%]">
        <div className="rounded-full border border-white/10 bg-white/6 px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-white/70">
          {scene.backdropLabel}
        </div>
      </div>

      <div className="relative z-10 grid h-full grid-cols-[1.05fr_0.95fr] items-center gap-6 px-8 py-8">
        <div className="space-y-4">
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-white/58">
            Client Portal
          </p>
          <h3 className="max-w-[8ch] text-[clamp(2rem,4vw,3rem)] font-semibold leading-[0.95] tracking-[-0.06em] text-white">
            Welcome back.
          </h3>
          <p className="max-w-sm text-sm leading-6 text-white/66">
            Access launch files, asset approvals, and content handoff from one clear control panel.
          </p>
        </div>

        <div className="mx-auto w-full max-w-[360px] rounded-[26px] border border-white/14 bg-white/8 p-5 shadow-[0_18px_48px_rgba(0,0,0,0.24)] backdrop-blur-xl">
          <div className="mb-5">
            <p className="text-center text-[10px] uppercase tracking-[0.18em] text-white/52">
              {scene.statusLabel}
            </p>
            <h4 className="mt-2 text-center text-xl font-semibold tracking-[-0.04em] text-white">
              Sign in
            </h4>
          </div>

          <LoginField
            label="Email"
            value="hello@ambooka.dev"
            active={scene.focusField === 'username'}
          />
          <LoginField
            label="Password"
            value="••••••••••••"
            active={scene.focusField === 'password'}
          />

          <button
            className={clsx(
              'mt-3 flex h-12 w-full items-center justify-center rounded-[16px] text-sm font-semibold transition-colors',
              scene.showSuccess
                ? 'bg-[#d2af75] text-[#101215]'
                : 'bg-white text-[#101215]',
              scene.focusField === 'button' && 'shadow-[0_0_0_1px_rgba(210,175,117,0.25)]'
            )}
          >
            {scene.showSuccess ? 'Dashboard ready' : 'Continue'}
          </button>

          <div className="mt-4 flex items-center justify-between text-[11px] text-white/52">
            <span>Forgot password</span>
            <span>@ambooka</span>
          </div>
        </div>
      </div>
    </div>
  )
}

function LoginField({
  label,
  value,
  active,
}: {
  label: string
  value: string
  active?: boolean
}) {
  return (
    <label className="mb-3 block">
      <span className="mb-1.5 block text-[10px] uppercase tracking-[0.18em] text-white/48">
        {label}
      </span>
      <div
        className={clsx(
          'flex h-12 items-center rounded-[16px] border px-4 text-sm text-white/78 transition-colors',
          active
            ? 'border-[#d2af75] bg-white/10 shadow-[0_0_0_1px_rgba(210,175,117,0.1)]'
            : 'border-white/10 bg-white/6'
        )}
      >
        {value}
      </div>
    </label>
  )
}

function DashboardScene({
  scene,
}: {
  scene: Extract<StudioScene, { visualKind: 'dashboard' }>
}) {
  const barsByPanel = {
    overview: [36, 48, 58, 72, 84, 76],
    revenue: [28, 44, 62, 70, 84, 92],
    pipeline: [18, 32, 54, 60, 74, 80],
  }
  const activeBars = barsByPanel[scene.selectedPanel]

  return (
    <div className="grid h-full grid-cols-[88px_minmax(0,1fr)] gap-4 bg-[#090c11] p-4">
      <aside className="flex flex-col justify-between rounded-[22px] border border-white/8 bg-[#11161f] p-4">
        <div className="space-y-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl border border-white/8 bg-white/5 text-xs font-semibold text-white">
            A
          </div>
          {['Overview', 'Revenue', 'Pipeline'].map((item) => {
            const current = item.toLowerCase() === scene.selectedPanel

            return (
              <div
                key={item}
                className={clsx(
                  'rounded-2xl px-3 py-2 text-[11px] uppercase tracking-[0.18em]',
                  current ? 'bg-[#cda56a] text-[#0f1319]' : 'text-white/42'
                )}
              >
                {item}
              </div>
            )
          })}
        </div>

        <div className="text-[10px] uppercase tracking-[0.18em] text-white/34">@ambooka</div>
      </aside>

      <div className="grid min-h-0 gap-4">
        <header className="flex items-center justify-between rounded-[22px] border border-white/8 bg-[#11161f] px-5 py-4">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/42">
              Q2 revenue pulse
            </p>
            <h3 className="mt-1 text-xl font-semibold tracking-[-0.04em] text-white">
              {scene.metricLabel}
            </h3>
          </div>
          <div className="text-right">
            <p className="text-lg font-semibold text-white">{scene.metricValue}</p>
            <p className="text-xs text-[#cda56a]">{scene.metricDelta}</p>
          </div>
        </header>

        <div className="grid grid-cols-3 gap-4">
          {[
            { id: 'mrr', label: 'MRR', value: '$28.4k' },
            { id: 'activation', label: 'Activation', value: '72%' },
            { id: 'retention', label: 'Retention', value: '93%' },
          ].map((card) => (
            <article
              key={card.id}
              className={clsx(
                'rounded-[22px] border bg-[#11161f] p-4 transition-colors',
                scene.focusTile === card.id
                  ? 'border-[#cda56a]/70 shadow-[0_18px_40px_rgba(0,0,0,0.22)]'
                  : 'border-white/8'
              )}
            >
              <p className="text-[10px] uppercase tracking-[0.18em] text-white/42">{card.label}</p>
              <p className="mt-3 text-2xl font-semibold tracking-[-0.04em] text-white">{card.value}</p>
            </article>
          ))}
        </div>

        <div className="grid min-h-0 grid-cols-[1.15fr_0.85fr] gap-4">
          <section className="rounded-[22px] border border-white/8 bg-[#11161f] p-5">
            <div className="mb-4 flex items-center justify-between">
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/42">
                {scene.selectedPanel}
              </span>
              <span className="text-xs text-white/44">{scene.metricDelta}</span>
            </div>
            <div className="flex h-[180px] items-end gap-3">
              {activeBars.map((bar, index) => (
                <div key={`${scene.selectedPanel}-${index}`} className="flex-1 rounded-full bg-white/6 p-1">
                  <div
                    className={clsx(
                      'w-full rounded-full transition-colors',
                      index === activeBars.length - 1 ? 'bg-[#cda56a]' : 'bg-white/70'
                    )}
                    style={{ height: `${bar}%` }}
                  />
                </div>
              ))}
            </div>
          </section>

          <section className="rounded-[22px] border border-white/8 bg-[#11161f] p-5">
            <div className="mb-4 flex items-center justify-between">
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/42">
                Notes
              </span>
              <span className="text-xs text-white/40">Auto cue</span>
            </div>
            <div className="space-y-3">
              {['Steady export shell', 'Timed tab changes', 'Wide and portrait ready'].map((note) => (
                <div key={note} className="rounded-[18px] border border-white/8 bg-black/20 px-4 py-3 text-sm text-white/72">
                  {note}
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}

function HeroScene({
  scene,
}: {
  scene: Extract<StudioScene, { visualKind: 'hero' }>
}) {
  const chips = [
    { id: 'reels', label: 'Reels' },
    { id: 'snaps', label: 'Snaps' },
    { id: 'templates', label: 'Templates' },
  ] as const

  return (
    <div className="relative h-full overflow-hidden bg-[#0a0d11]">
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(205,165,106,0.08),transparent_22%),radial-gradient(circle_at_top_right,rgba(255,255,255,0.06),transparent_30%)]" />

      <div className="relative z-10 flex h-full flex-col justify-between p-7">
        <header className="flex items-center justify-between">
          <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-white/46">
            {scene.eyebrow}
          </div>
          <div className="rounded-full border border-white/8 px-3 py-1.5 text-[11px] uppercase tracking-[0.18em] text-white/46">
            @ambooka
          </div>
        </header>

        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <h3 className="max-w-[10ch] text-[clamp(2.3rem,5vw,4rem)] font-semibold leading-[0.92] tracking-[-0.06em] text-white">
              {scene.headline}
            </h3>
            <p className="mt-5 max-w-[34rem] text-sm leading-7 text-white/66">
              {scene.subcopy}
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {chips.map((chip) => (
                <span
                  key={chip.id}
                  className={clsx(
                    'rounded-full border px-4 py-2 text-xs uppercase tracking-[0.18em]',
                    scene.selectedChip === chip.id
                      ? 'border-[#cda56a]/70 bg-[#cda56a]/10 text-white'
                      : 'border-white/10 text-white/46'
                  )}
                >
                  {chip.label}
                </span>
              ))}
            </div>
          </div>

          <aside className="space-y-4 rounded-[28px] border border-white/8 bg-[#11161d] p-5">
            <div className="rounded-[22px] border border-white/8 bg-black/20 p-4">
              <p className="text-[10px] uppercase tracking-[0.18em] text-white/42">Output ratio</p>
              <p className="mt-2 text-2xl font-semibold tracking-[-0.04em] text-white">9:16, 4:5, 1:1</p>
            </div>
            <div className="rounded-[22px] border border-white/8 bg-black/20 p-4">
              <p className="text-[10px] uppercase tracking-[0.18em] text-white/42">CTA</p>
              <p className="mt-2 text-lg font-semibold text-white">{scene.ctaLabel}</p>
            </div>
          </aside>
        </div>
      </div>
    </div>
  )
}

function BarsScene({
  scene,
}: {
  scene: Extract<StudioScene, { visualKind: 'bars' }>
}) {
  return (
    <div className="flex h-full flex-col justify-between bg-[#0b0d12] p-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/42">Algorithm</p>
          <h3 className="mt-2 text-xl font-semibold tracking-[-0.04em] text-white">Bubble sort</h3>
        </div>
        <span className="rounded-full border border-white/8 px-3 py-1.5 text-[11px] uppercase tracking-[0.18em] text-white/46">
          {scene.stepValue}
        </span>
      </div>

      <div className="mt-6 flex flex-1 items-end gap-3">
        {scene.bars.map((bar, index) => {
          const isActive = scene.activeIndices.includes(index)
          const isSorted = scene.sortedIndices.includes(index)

          return (
            <div key={`${scene.id}-${index}`} className="flex-1 rounded-full bg-white/5 p-1">
              <div
                className={clsx(
                  'w-full rounded-full transition-colors',
                  isSorted
                    ? 'bg-[#cda56a]'
                    : isActive
                      ? 'bg-white'
                      : 'bg-white/55'
                )}
                style={{ height: `${bar}%` }}
              />
            </div>
          )
        })}
      </div>

      <div className="mt-6 flex items-center justify-between text-[11px] uppercase tracking-[0.18em] text-white/42">
        <span>Stable preview shell</span>
        <span>@ambooka</span>
      </div>
    </div>
  )
}

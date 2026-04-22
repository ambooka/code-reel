import type {
  StudioCategory,
  StudioCategoryId,
  StudioTemplate,
} from '@/app/lib/studio/types'

export const STUDIO_CATEGORIES: StudioCategory[] = [
  {
    id: 'ui-screens',
    label: 'UI Screens',
    description: 'Standalone screens for login flows, onboarding, and modal concepts.',
  },
  {
    id: 'product-ui',
    label: 'Product UI',
    description: 'Dashboards, app shells, and polished feature walkthroughs.',
  },
  {
    id: 'landing-pages',
    label: 'Landing Pages',
    description: 'Portfolio and marketing hero sections for reels and code snaps.',
  },
  {
    id: 'algorithms',
    label: 'Algorithms',
    description: 'Educational motion templates when you want data stories in the same studio.',
  },
]

const loginHtml = String.raw`<main class="scene">
  <section class="hero">
    <p class="eyebrow">Client Portal</p>
    <h1>Welcome back</h1>
    <p>Sign in to manage campaigns, approvals, and launch files.</p>
  </section>

  <form class="login-card">
    <label class="field">
      <span>Email</span>
      <input type="email" placeholder="hello@ambooka.dev" />
    </label>

    <label class="field">
      <span>Password</span>
      <input type="password" placeholder="Enter your password" />
    </label>

    <button class="cta" type="submit">Continue</button>
  </form>
</main>`

const loginCss = String.raw`:root {
  --bg-a: #16151b;
  --bg-b: #f08d64;
  --panel: rgba(15, 17, 21, 0.42);
  --border: rgba(255, 255, 255, 0.18);
  --text: #fbfbfb;
  --muted: rgba(255, 255, 255, 0.72);
}

body {
  min-height: 100vh;
  margin: 0;
  display: grid;
  place-items: center;
  background:
    radial-gradient(circle at top, rgba(240, 141, 100, 0.18), transparent 36%),
    linear-gradient(180deg, var(--bg-a) 0%, #0b0d12 100%);
  color: var(--text);
  font-family: "Sora", sans-serif;
}

.login-card {
  width: min(420px, 88vw);
  padding: 28px;
  border-radius: 28px;
  border: 1px solid var(--border);
  background: var(--panel);
  backdrop-filter: blur(24px);
  box-shadow: 0 28px 80px rgba(0, 0, 0, 0.28);
}

.field input {
  border: 1px solid rgba(255, 255, 255, 0.12);
  background: rgba(255, 255, 255, 0.08);
  transition: border-color 180ms ease, transform 180ms ease;
}

.field input:focus {
  border-color: rgba(205, 165, 106, 0.88);
  transform: translateY(-1px);
}

.cta {
  border: 0;
  border-radius: 16px;
  background: linear-gradient(135deg, #f0a36d, #cf8659);
  color: #111215;
}`

const loginJs = String.raw`const form = document.querySelector('.login-card')
const fields = [...document.querySelectorAll('.field input')]
const button = document.querySelector('.cta')

fields.forEach((field) => {
  field.addEventListener('focus', () => {
    form?.classList.add('is-active')
  })
})

button?.addEventListener('click', (event) => {
  event.preventDefault()
  button.textContent = 'Loading...'
  window.setTimeout(() => {
    button.textContent = 'Dashboard ready'
    form?.classList.add('is-success')
  }, 600)
})`

const dashboardTsx = String.raw`export function RevenueDashboard() {
  const metrics = [
    { label: 'MRR', value: '$28.4k', delta: '+14.2%' },
    { label: 'Activation', value: '72%', delta: '+6.8%' },
    { label: 'Retention', value: '93%', delta: '+1.6%' },
  ]

  return (
    <section className="dashboard-shell">
      <aside className="sidebar">Studio</aside>
      <main className="dashboard-main">
        <header className="toolbar">Q2 Revenue Pulse</header>
        <div className="metric-row">
          {metrics.map((metric) => (
            <article key={metric.label} className="metric-card">
              <p>{metric.label}</p>
              <strong>{metric.value}</strong>
              <span>{metric.delta}</span>
            </article>
          ))}
        </div>
      </main>
    </section>
  )
}`

const dashboardCss = String.raw`.dashboard-shell {
  display: grid;
  grid-template-columns: 92px minmax(0, 1fr);
  gap: 20px;
  min-height: 100vh;
  padding: 24px;
  background: #0b0d10;
  color: #f5f7fa;
}

.sidebar,
.metric-card,
.panel {
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 24px;
  background: rgba(18, 21, 27, 0.92);
}

.metric-row {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 16px;
}

.metric-card {
  padding: 18px 20px;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.04);
}

.panel--active {
  border-color: rgba(205, 165, 106, 0.58);
  box-shadow: 0 16px 40px rgba(0, 0, 0, 0.22);
}`

const dashboardMotion = String.raw`export const chartFrames = [
  { label: 'Overview', bars: [34, 42, 58, 72, 80, 76] },
  { label: 'Revenue', bars: [30, 45, 66, 78, 88, 92] },
  { label: 'Pipeline', bars: [24, 40, 54, 60, 73, 82] },
]

export function nextFrame(index: number) {
  const item = chartFrames[index % chartFrames.length]
  return {
    ...item,
    accent: item.bars[item.bars.length - 1],
  }
}`

const heroTsx = String.raw`export function PortfolioHero() {
  return (
    <section className="hero-shell">
      <nav className="hero-nav">
        <span>@ambooka</span>
        <span>Visual Studio</span>
      </nav>

      <div className="hero-copy">
        <p className="eyebrow">Code Reels</p>
        <h1>Turn interfaces into social clips with clean motion and clean code.</h1>
        <p className="lede">
          Build once, preview live, and export vertical, square, or wide assets from the same scene graph.
        </p>
      </div>
    </section>
  )
}`

const heroCss = String.raw`:root {
  --page-bg: #0b0d10;
  --page-surface: #131820;
  --page-border: rgba(255, 255, 255, 0.1);
  --page-text: #f5f7fa;
  --page-muted: #9ba3b1;
  --page-accent: #cda56a;
}

.hero-shell {
  min-height: 100vh;
  padding: 40px;
  display: grid;
  gap: 48px;
  background:
    linear-gradient(180deg, rgba(205, 165, 106, 0.08), transparent 18%),
    var(--page-bg);
}

.hero-copy h1 {
  max-width: 12ch;
  margin: 0;
  font-size: clamp(3rem, 8vw, 6rem);
  line-height: 0.95;
  letter-spacing: -0.06em;
}

.chip {
  padding: 10px 14px;
  border-radius: 999px;
  border: 1px solid var(--page-border);
  color: var(--page-muted);
}

.chip[data-active="true"] {
  border-color: rgba(205, 165, 106, 0.55);
  color: var(--page-text);
  background: rgba(205, 165, 106, 0.08);
}`

const heroInteractions = String.raw`const chips = [...document.querySelectorAll('.chip')]

function activateChip(target) {
  chips.forEach((chip) => {
    chip.dataset.active = String(chip === target)
  })
}

chips.forEach((chip) => {
  chip.addEventListener('mouseenter', () => activateChip(chip))
  chip.addEventListener('focus', () => activateChip(chip))
})`

const bubbleSortTs = String.raw`export function bubbleSort(input: number[]) {
  const values = [...input]

  for (let end = values.length - 1; end > 0; end -= 1) {
    for (let index = 0; index < end; index += 1) {
      if (values[index] > values[index + 1]) {
        const next = values[index]
        values[index] = values[index + 1]
        values[index + 1] = next
      }
    }
  }

  return values
}`

const bubbleViewTsx = String.raw`type BarsProps = {
  values: number[]
  activeIndices: number[]
  sortedIndices: number[]
}

export function BarsView({ values, activeIndices, sortedIndices }: BarsProps) {
  return (
    <div className="bars">
      {values.map((value, index) => (
        <div
          key={index}
          className={getBarClass(index, activeIndices, sortedIndices)}
          style={{ height: value }}
        />
      ))}
    </div>
  )
}`

export const STUDIO_TEMPLATES: StudioTemplate[] = [
  {
    id: 'animated-login',
    categoryId: 'ui-screens',
    label: 'Animated Login Screen',
    shortLabel: 'Login',
    description: 'A refined sign-in concept with a cinematic background, glass card, and polished state changes.',
    headline: 'Animated Login Screen',
    subheadline: 'Social-ready breakdown for a login concept with actual UI, timed tab switches, and clean transitions.',
    tags: ['HTML', 'CSS', 'JavaScript'],
    defaultTheme: 'mocha',
    defaultFormat: 'reel',
    exportBasename: 'animated-login-screen',
    tabs: [
      { id: 'html', label: 'HTML', filename: 'login.html', language: 'html', code: loginHtml },
      { id: 'css', label: 'CSS', filename: 'login.css', language: 'css', code: loginCss },
      { id: 'js', label: 'JS', filename: 'login.js', language: 'javascript', code: loginJs },
    ],
    scenes: [
      {
        id: 'login-structure',
        label: 'Frame',
        description: 'Open on the finished login concept so the reel immediately shows the actual interface before the code starts moving.',
        durationInFrames: 54,
        tabId: 'html',
        highlightLine: 7,
        cue: 'lift',
        accentLabel: 'UI Screen',
        visualKind: 'login',
        backdropLabel: 'Sunset scene',
        focusField: 'username',
        statusLabel: 'Live preview',
      },
      {
        id: 'login-surface',
        label: 'Glass Card',
        description: 'Move into the surface treatment and focus the card shell so the preview stays steady while the CSS tab takes over.',
        durationInFrames: 60,
        tabId: 'css',
        highlightLine: 19,
        cue: 'click',
        accentLabel: 'CSS layer',
        visualKind: 'login',
        backdropLabel: 'Glass depth',
        focusField: 'username',
        statusLabel: 'Backdrop blur',
      },
      {
        id: 'login-focus',
        label: 'Input Motion',
        description: 'Highlight the focus state and button styling without ever reflowing the preview window.',
        durationInFrames: 66,
        tabId: 'css',
        highlightLine: 29,
        cue: 'click',
        accentLabel: 'Focus state',
        visualKind: 'login',
        backdropLabel: 'Warm accent',
        focusField: 'password',
        statusLabel: 'Active field',
      },
      {
        id: 'login-script',
        label: 'Submit Logic',
        description: 'Switch to the JavaScript tab when the interaction starts so the code tab change feels editorial instead of random.',
        durationInFrames: 54,
        tabId: 'js',
        highlightLine: 8,
        cue: 'click',
        accentLabel: 'Logic',
        visualKind: 'login',
        backdropLabel: 'Interaction',
        focusField: 'button',
        statusLabel: 'Submit event',
      },
      {
        id: 'login-success',
        label: 'Success State',
        description: 'Land on the final success state with a subtle swell and a persistent @ambooka tag for export.',
        durationInFrames: 66,
        tabId: 'js',
        highlightLine: 11,
        cue: 'lift',
        accentLabel: 'Final state',
        visualKind: 'login',
        backdropLabel: 'Resolved',
        focusField: 'button',
        showSuccess: true,
        statusLabel: 'Dashboard ready',
      },
    ],
  },
  {
    id: 'analytics-dashboard',
    categoryId: 'product-ui',
    label: 'Analytics Dashboard',
    shortLabel: 'Dashboard',
    description: 'A sharp SaaS dashboard walkthrough that keeps the shell fixed while scenes rotate through product states.',
    headline: 'Analytics Dashboard',
    subheadline: 'Break down polished product UI with timed code tabs, motion cues, and a stable desktop window.',
    tags: ['TSX', 'CSS', 'Motion'],
    defaultTheme: 'github',
    defaultFormat: 'landscape',
    exportBasename: 'analytics-dashboard',
    tabs: [
      { id: 'tsx', label: 'TSX', filename: 'dashboard.tsx', language: 'tsx', code: dashboardTsx },
      { id: 'css', label: 'CSS', filename: 'dashboard.css', language: 'css', code: dashboardCss },
      { id: 'motion', label: 'Motion', filename: 'motion.ts', language: 'typescript', code: dashboardMotion },
    ],
    scenes: [
      {
        id: 'dash-overview',
        label: 'Overview',
        description: 'Start on the overview so the audience understands the product frame before the implementation details rotate in.',
        durationInFrames: 60,
        tabId: 'tsx',
        highlightLine: 8,
        cue: 'lift',
        accentLabel: 'Product UI',
        visualKind: 'dashboard',
        metricLabel: 'MRR',
        metricValue: '$28.4k',
        metricDelta: '+14.2%',
        selectedPanel: 'overview',
        focusTile: 'mrr',
      },
      {
        id: 'dash-cards',
        label: 'Cards',
        description: 'Shift to the layout and card rhythm without changing the outer viewport proportions.',
        durationInFrames: 48,
        tabId: 'css',
        highlightLine: 10,
        cue: 'click',
        accentLabel: 'Card system',
        visualKind: 'dashboard',
        metricLabel: 'Activation',
        metricValue: '72%',
        metricDelta: '+6.8%',
        selectedPanel: 'overview',
        focusTile: 'activation',
      },
      {
        id: 'dash-revenue',
        label: 'Revenue',
        description: 'Move the highlight to the revenue panel and switch the chart cue at a deliberate beat in the timeline.',
        durationInFrames: 66,
        tabId: 'motion',
        highlightLine: 4,
        cue: 'click',
        accentLabel: 'Motion frame',
        visualKind: 'dashboard',
        metricLabel: 'Revenue',
        metricValue: '$92k',
        metricDelta: '+18.4%',
        selectedPanel: 'revenue',
        focusTile: 'mrr',
      },
      {
        id: 'dash-retention',
        label: 'Retention',
        description: 'Bring attention to retention and keep the product shell static so nothing blinks or jumps.',
        durationInFrames: 54,
        tabId: 'tsx',
        highlightLine: 14,
        cue: 'click',
        accentLabel: 'State change',
        visualKind: 'dashboard',
        metricLabel: 'Retention',
        metricValue: '93%',
        metricDelta: '+1.6%',
        selectedPanel: 'pipeline',
        focusTile: 'retention',
      },
      {
        id: 'dash-close',
        label: 'Close',
        description: 'Close on a composed dashboard frame that reads well in both wide and portrait exports.',
        durationInFrames: 72,
        tabId: 'css',
        highlightLine: 20,
        cue: 'lift',
        accentLabel: 'Export frame',
        visualKind: 'dashboard',
        metricLabel: 'Pipeline',
        metricValue: '$41k',
        metricDelta: '+9.1%',
        selectedPanel: 'pipeline',
        focusTile: 'retention',
      },
    ],
  },
  {
    id: 'portfolio-hero',
    categoryId: 'landing-pages',
    label: 'Creator Portfolio Hero',
    shortLabel: 'Hero',
    description: 'A minimalist landing page breakdown with strong typography and deliberate chip transitions.',
    headline: 'Creator Portfolio Hero',
    subheadline: 'Showcase portfolio and landing page work in a format that still reads like a finished brand asset.',
    tags: ['TSX', 'Design Tokens', 'Interaction'],
    defaultTheme: 'night',
    defaultFormat: 'codesnap',
    exportBasename: 'creator-portfolio-hero',
    tabs: [
      { id: 'tsx', label: 'TSX', filename: 'hero.tsx', language: 'tsx', code: heroTsx },
      { id: 'css', label: 'CSS', filename: 'tokens.css', language: 'css', code: heroCss },
      { id: 'interaction', label: 'JS', filename: 'interactions.ts', language: 'typescript', code: heroInteractions },
    ],
    scenes: [
      {
        id: 'hero-copy',
        label: 'Headline',
        description: 'Lead with the final landing page composition so the reel feels like product work, not a coding screencast.',
        durationInFrames: 48,
        tabId: 'tsx',
        highlightLine: 10,
        cue: 'lift',
        accentLabel: 'Landing page',
        visualKind: 'hero',
        eyebrow: 'Code Reels',
        headline: 'Turn interfaces into social clips with clean motion and clean code.',
        subcopy: 'Build once, preview live, and export vertical, square, or wide assets from the same scene graph.',
        selectedChip: 'reels',
        ctaLabel: 'Build a reel',
      },
      {
        id: 'hero-tokens',
        label: 'Tokens',
        description: 'Switch into the design-token layer when the chip row and typography become the focus.',
        durationInFrames: 60,
        tabId: 'css',
        highlightLine: 16,
        cue: 'click',
        accentLabel: 'Design tokens',
        visualKind: 'hero',
        eyebrow: 'Design System',
        headline: 'Editorial typography and spacing can still feel technical in a reel.',
        subcopy: 'Use disciplined spacing, stronger contrast, and fewer gimmicks so the export feels premium.',
        selectedChip: 'snaps',
        ctaLabel: 'Export a snap',
      },
      {
        id: 'hero-chip',
        label: 'Chip Motion',
        description: 'Move the active chip to mirror the video beat and keep the code tab swap tied to the animation.',
        durationInFrames: 60,
        tabId: 'interaction',
        highlightLine: 3,
        cue: 'click',
        accentLabel: 'Interaction',
        visualKind: 'hero',
        eyebrow: 'Pointer states',
        headline: 'Switch chips on cue so the storytelling rhythm matches the code reveal.',
        subcopy: 'The tab changes become part of the edit, not an interruption to it.',
        selectedChip: 'templates',
        ctaLabel: 'Preview templates',
      },
      {
        id: 'hero-grid',
        label: 'Layout',
        description: 'Return to the layout tab once the interface state is established and let the copy hold the frame.',
        durationInFrames: 54,
        tabId: 'tsx',
        highlightLine: 5,
        cue: 'click',
        accentLabel: 'Structure',
        visualKind: 'hero',
        eyebrow: 'Structure',
        headline: 'A steady frame keeps the hero feeling intentional across every social ratio.',
        subcopy: 'Nothing blinks, the chrome stays fixed, and the code window follows the scene schedule.',
        selectedChip: 'reels',
        ctaLabel: 'Lock layout',
      },
      {
        id: 'hero-outro',
        label: 'Outro',
        description: 'Finish on a clean final hero composition that can be exported as a reel or still without reworking the scene.',
        durationInFrames: 78,
        tabId: 'css',
        highlightLine: 26,
        cue: 'lift',
        accentLabel: 'Final frame',
        visualKind: 'hero',
        eyebrow: '@ambooka',
        headline: 'One studio for reels, code snaps, and branded exports.',
        subcopy: 'The same timeline now drives preview, audio cues, tab switches, and Remotion rendering.',
        selectedChip: 'snaps',
        ctaLabel: 'Render now',
      },
    ],
  },
  {
    id: 'bubble-sort-flow',
    categoryId: 'algorithms',
    label: 'Bubble Sort Flow',
    shortLabel: 'Bubble Sort',
    description: 'A cleaner algorithm example inside the same studio so you can mix UI reels with classic teaching content.',
    headline: 'Bubble Sort Flow',
    subheadline: 'Keep algorithm content in the studio when you want it, but with the same shell, tabs, and export controls.',
    tags: ['TypeScript', 'Renderer'],
    defaultTheme: 'dracula',
    defaultFormat: 'reel',
    exportBasename: 'bubble-sort-flow',
    tabs: [
      { id: 'logic', label: 'Logic', filename: 'bubble-sort.ts', language: 'typescript', code: bubbleSortTs },
      { id: 'view', label: 'View', filename: 'bars-view.tsx', language: 'tsx', code: bubbleViewTsx },
    ],
    scenes: [
      {
        id: 'bars-start',
        label: 'Start',
        description: 'Use the same studio shell for algorithm content when you want a cleaner educational reel.',
        durationInFrames: 60,
        tabId: 'logic',
        highlightLine: 3,
        cue: 'lift',
        accentLabel: 'Algorithm',
        visualKind: 'bars',
        bars: [42, 76, 58, 94, 36, 68],
        activeIndices: [0, 1],
        sortedIndices: [],
        stepValue: 'Compare 42 and 76',
      },
      {
        id: 'bars-swap',
        label: 'Swap',
        description: 'Swap the out-of-order pair and keep the code tab movement tied to a scene change, not a sudden jump.',
        durationInFrames: 54,
        tabId: 'logic',
        highlightLine: 6,
        cue: 'click',
        accentLabel: 'Swap logic',
        visualKind: 'bars',
        bars: [42, 58, 76, 94, 36, 68],
        activeIndices: [1, 2],
        sortedIndices: [],
        stepValue: 'Swap 76 and 58',
      },
      {
        id: 'bars-pass',
        label: 'Pass',
        description: 'Mark the completed pass and move to the renderer tab so the visual explanation feels planned.',
        durationInFrames: 60,
        tabId: 'view',
        highlightLine: 8,
        cue: 'click',
        accentLabel: 'Renderer',
        visualKind: 'bars',
        bars: [42, 58, 76, 36, 68, 94],
        activeIndices: [3, 4],
        sortedIndices: [5],
        stepValue: '94 locks into place',
      },
      {
        id: 'bars-finish',
        label: 'Refine',
        description: 'Refine the order while preserving the same preview proportions and code window.',
        durationInFrames: 54,
        tabId: 'logic',
        highlightLine: 1,
        cue: 'click',
        accentLabel: 'Second pass',
        visualKind: 'bars',
        bars: [36, 42, 58, 68, 76, 94],
        activeIndices: [0, 1],
        sortedIndices: [4, 5],
        stepValue: 'Remaining values settle',
      },
      {
        id: 'bars-outro',
        label: 'Sorted',
        description: 'Close with the sorted state so the clip ends on a final frame that still feels branded.',
        durationInFrames: 72,
        tabId: 'view',
        highlightLine: 11,
        cue: 'lift',
        accentLabel: 'Final state',
        visualKind: 'bars',
        bars: [36, 42, 58, 68, 76, 94],
        activeIndices: [],
        sortedIndices: [0, 1, 2, 3, 4, 5],
        stepValue: 'Sorted ascending',
      },
    ],
  },
]

export const STUDIO_TEMPLATES_BY_CATEGORY = STUDIO_CATEGORIES.reduce<Record<StudioCategoryId, StudioTemplate[]>>(
  (accumulator, category) => {
    accumulator[category.id] = STUDIO_TEMPLATES.filter(
      (template) => template.categoryId === category.id
    )

    return accumulator
  },
  {
    'ui-screens': [],
    'product-ui': [],
    'landing-pages': [],
    algorithms: [],
  }
)

export function getTemplateById(templateId: string): StudioTemplate {
  return STUDIO_TEMPLATES.find((template) => template.id === templateId) ?? STUDIO_TEMPLATES[0]
}

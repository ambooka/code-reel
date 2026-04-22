'use client'

import dynamic from 'next/dynamic'

const RenderPreviewClient = dynamic(() => import('./RenderPreviewClient'), {
  ssr: false,
  loading: () => (
    <main className="min-h-screen bg-brand-bg px-4 py-8 text-brand-text md:px-8">
      <div className="mx-auto max-w-5xl rounded-2xl border border-brand-border bg-brand-surface p-6">
        <p className="text-[11px] uppercase tracking-[0.18em] text-brand-text-muted">
          Remotion
        </p>
        <h1 className="mt-2 text-2xl font-semibold tracking-tight">
          Preparing preview
        </h1>
        <p className="mt-2 text-sm text-brand-text-dim">
          Loading the video player and compositions on the client.
        </p>
      </div>
    </main>
  ),
})

export default function RenderPage() {
  return <RenderPreviewClient />
}

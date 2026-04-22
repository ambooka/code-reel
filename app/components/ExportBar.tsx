'use client'

import { useState } from 'react'
import { exportScreenshot, copyToClipboard } from '@/app/lib/export'
import clsx from 'clsx'

interface Props {
  targetRef: React.RefObject<HTMLDivElement | null>
  filename?: string
  previewHref?: string
  previewLabel?: string
}

export default function ExportBar({
  targetRef,
  filename = 'codecanvas',
  previewHref = '/render',
  previewLabel = 'Open Video Preview',
}: Props) {
  const [copying, setCopying] = useState(false)
  const [saving, setSaving] = useState(false)

  async function handleScreenshot() {
    if (!targetRef.current || saving) return
    setSaving(true)
    try {
      await exportScreenshot(targetRef.current, filename)
    } finally {
      setSaving(false)
    }
  }

  async function handleCopy() {
    if (!targetRef.current || copying) return
    setCopying(true)
    try {
      await copyToClipboard(targetRef.current)
    } finally {
      setTimeout(() => setCopying(false), 1500)
    }
  }

  return (
    <div className="grid gap-3 sm:grid-cols-3">
      <ExportBtn
        onClick={handleScreenshot}
        loading={saving}
        icon={
          <svg width={14} height={14} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
            <polyline points="7 10 12 15 17 10"/>
            <line x1="12" y1="15" x2="12" y2="3"/>
          </svg>
        }
      >
        {saving ? 'Saving…' : 'Save PNG'}
      </ExportBtn>

      <ExportBtn
        onClick={handleCopy}
        loading={copying}
        icon={
          <svg width={14} height={14} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
            <rect x={9} y={9} width={13} height={13} rx={2} ry={2}/>
            <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>
          </svg>
        }
      >
        {copying ? 'Copied!' : 'Copy Image'}
      </ExportBtn>

      {/* Remotion video export — triggers the Remotion player */}
      <ExportBtn
        onClick={() => window.open(previewHref, '_blank', 'noopener,noreferrer')}
        icon={
          <svg width={14} height={14} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
            <polygon points="23 7 16 12 23 17 23 7"/>
            <rect x={1} y={5} width={15} height={14} rx={2} ry={2}/>
          </svg>
        }
        accent
      >
        {previewLabel}
      </ExportBtn>
    </div>
  )
}

function ExportBtn({
  children,
  onClick,
  loading,
  icon,
  accent = false,
}: {
  children: React.ReactNode
  onClick: () => void
  loading?: boolean
  icon?: React.ReactNode
  accent?: boolean
}) {
  return (
    <button
      onClick={onClick}
      disabled={loading}
      className={clsx(
        'flex min-h-11 items-center justify-center gap-2 rounded-[12px] border px-4 py-3 text-sm font-medium transition-colors',
        accent
          ? 'border-brand-text bg-white/4 text-brand-text hover:border-white/20'
          : 'border-white/10 text-brand-text-dim hover:border-white/20 hover:text-brand-text',
        loading && 'opacity-50 cursor-not-allowed'
      )}
    >
      {icon}
      {children}
    </button>
  )
}

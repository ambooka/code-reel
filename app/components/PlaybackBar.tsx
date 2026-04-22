'use client'

import { useEffect, useRef } from 'react'
import clsx from 'clsx'
import { playCue } from '@/app/lib/studio/audio'
import { getTemplateById } from '@/app/lib/studio/catalog'
import { getSceneDelayMs } from '@/app/lib/studio/timeline'
import { useStudioStore } from '@/app/store/studioStore'

const SPEEDS = [0.75, 1, 1.25, 1.5]

export default function PlaybackBar() {
  const {
    selectedTemplateId,
    currentSceneIndex,
    isPlaying,
    speedMultiplier,
    audioEnabled,
    audioVolume,
    goToScene,
    nextScene,
    prevScene,
    reset,
    setPlaying,
    setSpeed,
  } = useStudioStore()

  const template = getTemplateById(selectedTemplateId)
  const scenes = template.scenes
  const currentScene = scenes[currentSceneIndex] ?? scenes[0]
  const previousSceneIndexRef = useRef(currentSceneIndex)

  useEffect(() => {
    if (
      previousSceneIndexRef.current !== currentSceneIndex &&
      currentScene?.cue &&
      audioEnabled
    ) {
      playCue(currentScene.cue, audioVolume)
    }

    previousSceneIndexRef.current = currentSceneIndex
  }, [audioEnabled, audioVolume, currentScene?.cue, currentSceneIndex])

  useEffect(() => {
    if (!isPlaying || !currentScene) {
      return
    }

    const timeout = window.setTimeout(() => {
      const state = useStudioStore.getState()
      const activeTemplate = getTemplateById(state.selectedTemplateId)

      if (state.currentSceneIndex >= activeTemplate.scenes.length - 1) {
        state.setPlaying(false)
        return
      }

      state.nextScene()
    }, getSceneDelayMs(currentScene.durationInFrames, speedMultiplier))

    return () => window.clearTimeout(timeout)
  }, [currentScene, isPlaying, nextScene, selectedTemplateId, speedMultiplier])

  if (!currentScene) {
    return null
  }

  return (
    <div className="rounded-[20px] border border-white/10 bg-black/20 p-4">
      <div className="mb-4 flex items-start justify-between gap-4">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-brand-text-muted">
            Scene
          </p>
          <p className="mt-2 text-sm font-medium text-brand-text">{currentScene.label}</p>
        </div>
        <span className="rounded-full border border-white/10 px-3 py-1.5 font-mono text-[11px] text-brand-text-dim">
          {currentSceneIndex + 1}/{Math.max(1, scenes.length)}
        </span>
      </div>

      <div className="mb-4 flex items-center gap-2">
        <ControlBtn onClick={reset} title="Reset">
          <svg width={14} height={14} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2}>
            <path d="M3 12a9 9 0 1 0 3-6.7" />
            <path d="M3 4v5h5" />
          </svg>
        </ControlBtn>
        <ControlBtn onClick={prevScene} disabled={currentSceneIndex === 0} title="Previous scene">
          <svg width={14} height={14} viewBox="0 0 24 24" fill="currentColor">
            <path d="M11 18 5 12l6-6v12Zm1-6 7-6v12l-7-6Z" />
          </svg>
        </ControlBtn>
        <ControlBtn onClick={() => setPlaying(!isPlaying)} title={isPlaying ? 'Pause' : 'Play'}>
          {isPlaying ? (
            <svg width={14} height={14} viewBox="0 0 24 24" fill="currentColor">
              <rect x={6} y={4} width={4} height={16} rx={1} />
              <rect x={14} y={4} width={4} height={16} rx={1} />
            </svg>
          ) : (
            <svg width={14} height={14} viewBox="0 0 24 24" fill="currentColor">
              <path d="M8 5v14l11-7-11-7Z" />
            </svg>
          )}
        </ControlBtn>
        <ControlBtn
          onClick={nextScene}
          disabled={currentSceneIndex >= scenes.length - 1}
          title="Next scene"
        >
          <svg width={14} height={14} viewBox="0 0 24 24" fill="currentColor">
            <path d="m13 18 6-6-6-6v12Zm-1-6-7-6v12l7-6Z" />
          </svg>
        </ControlBtn>
      </div>

      <input
        type="range"
        min={0}
        max={Math.max(0, scenes.length - 1)}
        step={1}
        value={currentSceneIndex}
        onChange={(event) => goToScene(Number(event.target.value))}
        className="w-full accent-[var(--studio-accent)]"
      />

      <p className="mt-3 text-sm leading-6 text-brand-text-dim">
        {currentScene.description}
      </p>

      <div className="mt-4 flex flex-wrap gap-2">
        {SPEEDS.map((speed) => (
          <button
            key={speed}
            onClick={() => setSpeed(speed)}
            className={clsx(
              'rounded-full border px-3 py-1.5 text-xs uppercase tracking-[0.16em] transition-colors',
              speedMultiplier === speed
                ? 'border-[var(--studio-accent)] bg-[var(--studio-accent-soft)] text-brand-text'
                : 'border-white/10 text-brand-text-dim hover:border-white/20'
            )}
          >
            {speed}x
          </button>
        ))}
      </div>
    </div>
  )
}

function ControlBtn({
  children,
  onClick,
  disabled = false,
  title,
}: {
  children: React.ReactNode
  onClick: () => void
  disabled?: boolean
  title?: string
}) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      title={title}
      className={clsx(
        'flex h-11 w-11 items-center justify-center rounded-full border border-white/10 transition-colors',
        disabled
          ? 'cursor-not-allowed opacity-35'
          : 'text-brand-text-dim hover:border-white/20 hover:text-brand-text'
      )}
    >
      {children}
    </button>
  )
}

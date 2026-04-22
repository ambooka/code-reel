import type { StudioScene, StudioTemplate } from '@/app/lib/studio/types'

export const STUDIO_FPS = 30
export const STUDIO_DURATION_IN_FRAMES = 300

export interface SceneFrameState {
  scene: StudioScene
  sceneIndex: number
  sceneStart: number
  sceneOffset: number
}

export function getTemplateDurationInFrames(template: StudioTemplate): number {
  return template.scenes.reduce((total, scene) => total + scene.durationInFrames, 0)
}

export function getSceneDelayMs(
  durationInFrames: number,
  speedMultiplier: number
): number {
  return Math.max(180, (durationInFrames / STUDIO_FPS) * 1000 / speedMultiplier)
}

export function getSceneFrameState(
  template: StudioTemplate,
  frame: number
): SceneFrameState {
  const normalizedFrame = Math.max(0, Math.min(frame, getTemplateDurationInFrames(template) - 1))
  let cursor = 0

  for (const [sceneIndex, scene] of template.scenes.entries()) {
    const end = cursor + scene.durationInFrames

    if (normalizedFrame < end) {
      return {
        scene,
        sceneIndex,
        sceneStart: cursor,
        sceneOffset: normalizedFrame - cursor,
      }
    }

    cursor = end
  }

  const lastScene = template.scenes[template.scenes.length - 1]

  return {
    scene: lastScene,
    sceneIndex: template.scenes.length - 1,
    sceneStart: Math.max(0, cursor - lastScene.durationInFrames),
    sceneOffset: Math.max(0, lastScene.durationInFrames - 1),
  }
}

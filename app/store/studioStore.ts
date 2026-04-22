import { create } from 'zustand'
import type { ThemeKey } from '@/app/lib/highlighter'
import type { OutputFormatKey } from '@/app/lib/outputFormats'
import type { StudioCategoryId } from '@/app/lib/studio/types'
import {
  getTemplateById,
  STUDIO_CATEGORIES,
  STUDIO_TEMPLATES,
  STUDIO_TEMPLATES_BY_CATEGORY,
} from '@/app/lib/studio/catalog'

const defaultTemplate = STUDIO_TEMPLATES[0]

interface StudioState {
  selectedCategoryId: StudioCategoryId
  selectedTemplateId: string
  currentSceneIndex: number
  isPlaying: boolean
  speedMultiplier: number
  theme: ThemeKey
  formatId: OutputFormatKey
  audioEnabled: boolean
  audioVolume: number
  selectCategory: (categoryId: StudioCategoryId) => void
  selectTemplate: (templateId: string) => void
  goToScene: (index: number) => void
  nextScene: () => void
  prevScene: () => void
  reset: () => void
  setPlaying: (value: boolean) => void
  setSpeed: (value: number) => void
  setTheme: (theme: ThemeKey) => void
  setFormat: (formatId: OutputFormatKey) => void
  setAudioEnabled: (value: boolean) => void
  setAudioVolume: (value: number) => void
}

function getInitialCategory(): StudioCategoryId {
  return STUDIO_CATEGORIES[0]?.id ?? 'ui-screens'
}

export const useStudioStore = create<StudioState>((set, get) => ({
  selectedCategoryId: getInitialCategory(),
  selectedTemplateId: defaultTemplate.id,
  currentSceneIndex: 0,
  isPlaying: false,
  speedMultiplier: 1,
  theme: defaultTemplate.defaultTheme,
  formatId: defaultTemplate.defaultFormat,
  audioEnabled: true,
  audioVolume: 0.72,

  selectCategory(categoryId) {
    const templates = STUDIO_TEMPLATES_BY_CATEGORY[categoryId]
    const nextTemplate = templates[0] ?? defaultTemplate

    set({
      selectedCategoryId: categoryId,
      selectedTemplateId: nextTemplate.id,
      currentSceneIndex: 0,
      isPlaying: false,
      theme: nextTemplate.defaultTheme,
      formatId: nextTemplate.defaultFormat,
    })
  },

  selectTemplate(templateId) {
    const template = getTemplateById(templateId)

    set({
      selectedCategoryId: template.categoryId,
      selectedTemplateId: template.id,
      currentSceneIndex: 0,
      isPlaying: false,
      theme: template.defaultTheme,
      formatId: template.defaultFormat,
    })
  },

  goToScene(index) {
    const template = getTemplateById(get().selectedTemplateId)
    const lastScene = Math.max(0, template.scenes.length - 1)
    const clampedIndex = Math.max(0, Math.min(index, lastScene))
    set({ currentSceneIndex: clampedIndex })
  },

  nextScene() {
    const template = getTemplateById(get().selectedTemplateId)

    set((state) => {
      if (state.currentSceneIndex >= template.scenes.length - 1) {
        return { isPlaying: false }
      }

      return { currentSceneIndex: state.currentSceneIndex + 1 }
    })
  },

  prevScene() {
    set((state) => ({
      currentSceneIndex: Math.max(0, state.currentSceneIndex - 1),
    }))
  },

  reset() {
    set({ currentSceneIndex: 0, isPlaying: false })
  },

  setPlaying(value) {
    set({ isPlaying: value })
  },

  setSpeed(value) {
    set({ speedMultiplier: value })
  },

  setTheme(theme) {
    set({ theme })
  },

  setFormat(formatId) {
    set({ formatId })
  },

  setAudioEnabled(value) {
    set({ audioEnabled: value })
  },

  setAudioVolume(value) {
    set({ audioVolume: value })
  },
}))

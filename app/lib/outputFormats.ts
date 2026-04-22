export type OutputFormatKey = 'reel' | 'codesnap' | 'square' | 'landscape'

export interface OutputFormatDefinition {
  id: OutputFormatKey
  label: string
  shortLabel: string
  aspectLabel: string
  description: string
  width: number
  height: number
  studioWidthClass: string
  previewWidthClass: string
  layout: 'reel' | 'codesnap' | 'square' | 'landscape'
  maxVisibleLines: number
}

export const OUTPUT_FORMATS: Record<OutputFormatKey, OutputFormatDefinition> = {
  reel: {
    id: 'reel',
    label: 'Reel Clip',
    shortLabel: 'Clip',
    aspectLabel: '9:16',
    description: 'Vertical walkthroughs for Reels, TikTok, and Shorts.',
    width: 1080,
    height: 1920,
    studioWidthClass: 'max-w-[430px]',
    previewWidthClass: 'max-w-[430px]',
    layout: 'reel',
    maxVisibleLines: 8,
  },
  codesnap: {
    id: 'codesnap',
    label: 'Code Snap',
    shortLabel: 'Snap',
    aspectLabel: '4:5',
    description: 'Portrait-first code cards for feeds, carousels, and thumbnails.',
    width: 1080,
    height: 1350,
    studioWidthClass: 'max-w-[560px]',
    previewWidthClass: 'max-w-[560px]',
    layout: 'codesnap',
    maxVisibleLines: 12,
  },
  square: {
    id: 'square',
    label: 'Square Post',
    shortLabel: 'Square',
    aspectLabel: '1:1',
    description: 'Balanced exports for LinkedIn, X, and square-first carousels.',
    width: 1080,
    height: 1080,
    studioWidthClass: 'max-w-[720px]',
    previewWidthClass: 'max-w-[720px]',
    layout: 'square',
    maxVisibleLines: 11,
  },
  landscape: {
    id: 'landscape',
    label: 'Wide Demo',
    shortLabel: 'Wide',
    aspectLabel: '16:9',
    description: 'Balanced format for YouTube, decks, and desktop demos.',
    width: 1920,
    height: 1080,
    studioWidthClass: 'max-w-[980px]',
    previewWidthClass: 'max-w-[980px]',
    layout: 'landscape',
    maxVisibleLines: 10,
  },
}

export const OUTPUT_FORMAT_KEYS = Object.keys(OUTPUT_FORMATS) as OutputFormatKey[]

export function getOutputFormat(format: string | null | undefined): OutputFormatDefinition {
  if (!format) {
    return OUTPUT_FORMATS.reel
  }

  return OUTPUT_FORMATS[format as OutputFormatKey] ?? OUTPUT_FORMATS.reel
}

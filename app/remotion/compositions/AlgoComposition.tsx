import { AbsoluteFill, Audio, Sequence, useCurrentFrame } from 'remotion'
import SocialPreviewCanvas from '@/app/components/SocialPreviewCanvas'
import type { ThemeKey } from '@/app/lib/highlighter'
import { type OutputFormatKey } from '@/app/lib/outputFormats'
import { getStudioAppearance } from '@/app/lib/studio/appearance'
import { SOUND_EFFECTS } from '@/app/lib/studio/audio'
import { getTemplateById } from '@/app/lib/studio/catalog'
import { getSceneFrameState } from '@/app/lib/studio/timeline'

export interface AlgoCompositionProps extends Record<string, unknown> {
  templateId: string
  theme: ThemeKey
  format: OutputFormatKey
  audioEnabled?: boolean
}

export default function AlgoComposition({
  templateId,
  theme,
  format,
  audioEnabled = true,
}: AlgoCompositionProps) {
  const frame = useCurrentFrame()
  const template = getTemplateById(templateId)
  const appearance = getStudioAppearance(theme)
  const { scene, sceneIndex, sceneOffset } = getSceneFrameState(template, frame)

  let cursor = 0

  return (
    <AbsoluteFill style={{ background: appearance.background }}>
      {audioEnabled
        ? template.scenes.map((item) => {
            const start = cursor
            cursor += item.durationInFrames

            if (!item.cue) {
              return null
            }

            return (
              <Sequence key={item.id} from={start} durationInFrames={18}>
                <Audio src={SOUND_EFFECTS[item.cue].src} volume={SOUND_EFFECTS[item.cue].volume} />
              </Sequence>
            )
          })
        : null}

      <AbsoluteFill style={{ padding: 0 }}>
        <SocialPreviewCanvas
          template={template}
          scene={scene}
          currentSceneIndex={sceneIndex}
          totalScenes={template.scenes.length}
          theme={theme}
          formatId={format}
          sceneOffset={sceneOffset}
          fullBleed
        />
      </AbsoluteFill>
    </AbsoluteFill>
  )
}

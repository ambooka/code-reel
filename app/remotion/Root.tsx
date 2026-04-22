import { Composition, type AnyZodObject } from 'remotion'
import { OUTPUT_FORMATS } from '@/app/lib/outputFormats'
import { STUDIO_DURATION_IN_FRAMES } from '@/app/lib/studio/timeline'
import AlgoComposition, { type AlgoCompositionProps } from './compositions/AlgoComposition'

const DEFAULT_TEMPLATE_ID = 'animated-login'

export default function RemotionRoot() {
  return (
    <>
      <Composition<AnyZodObject, AlgoCompositionProps>
        id="StudioReel"
        component={AlgoComposition}
        durationInFrames={STUDIO_DURATION_IN_FRAMES}
        fps={30}
        width={OUTPUT_FORMATS.reel.width}
        height={OUTPUT_FORMATS.reel.height}
        defaultProps={{
          templateId: DEFAULT_TEMPLATE_ID,
          theme: 'mocha',
          format: 'reel',
          audioEnabled: true,
        }}
      />

      <Composition<AnyZodObject, AlgoCompositionProps>
        id="StudioCodesnap"
        component={AlgoComposition}
        durationInFrames={STUDIO_DURATION_IN_FRAMES}
        fps={30}
        width={OUTPUT_FORMATS.codesnap.width}
        height={OUTPUT_FORMATS.codesnap.height}
        defaultProps={{
          templateId: DEFAULT_TEMPLATE_ID,
          theme: 'night',
          format: 'codesnap',
          audioEnabled: true,
        }}
      />

      <Composition<AnyZodObject, AlgoCompositionProps>
        id="StudioSquare"
        component={AlgoComposition}
        durationInFrames={STUDIO_DURATION_IN_FRAMES}
        fps={30}
        width={OUTPUT_FORMATS.square.width}
        height={OUTPUT_FORMATS.square.height}
        defaultProps={{
          templateId: DEFAULT_TEMPLATE_ID,
          theme: 'github',
          format: 'square',
          audioEnabled: true,
        }}
      />

      <Composition<AnyZodObject, AlgoCompositionProps>
        id="StudioLandscape"
        component={AlgoComposition}
        durationInFrames={STUDIO_DURATION_IN_FRAMES}
        fps={30}
        width={OUTPUT_FORMATS.landscape.width}
        height={OUTPUT_FORMATS.landscape.height}
        defaultProps={{
          templateId: DEFAULT_TEMPLATE_ID,
          theme: 'github',
          format: 'landscape',
          audioEnabled: true,
        }}
      />
    </>
  )
}

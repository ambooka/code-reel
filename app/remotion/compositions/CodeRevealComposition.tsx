import AlgoComposition, { type AlgoCompositionProps } from '@/app/remotion/compositions/AlgoComposition'

export interface CodeRevealCompositionProps extends Record<string, unknown> {
  templateId: string
  theme: AlgoCompositionProps['theme']
  format?: AlgoCompositionProps['format']
  audioEnabled?: boolean
}

export default function CodeRevealComposition({
  templateId,
  theme,
  format = 'codesnap',
  audioEnabled = true,
}: CodeRevealCompositionProps) {
  return (
    <AlgoComposition
      templateId={templateId}
      theme={theme}
      format={format}
      audioEnabled={audioEnabled}
    />
  )
}

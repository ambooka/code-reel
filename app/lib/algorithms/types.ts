export interface AlgoStep {
  /** Unique step index */
  index: number
  /** Human-readable description of this step */
  description: string
  /** Line in the code to highlight (0-indexed) */
  codeLine: number
  /** Generic payload for visualizer — differs per algorithm */
  payload: Record<string, unknown>
}

export interface AlgorithmDefinition {
  id: string
  label: string
  filename: string
  language: 'javascript' | 'typescript' | 'python'
  complexity: { time: string; space: string }
  sampleInput: number[]
  code: string
  generateSteps: (input: number[]) => AlgoStep[]
}

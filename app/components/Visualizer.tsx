import type { AlgoStep } from '@/app/lib/algorithms/types'
import BinarySearchViz from '@/app/components/visualizers/BinarySearchViz'
import BubbleSortViz from '@/app/components/visualizers/BubbleSortViz'
import QuickSortViz from '@/app/components/visualizers/QuickSortViz'

interface Props {
  algoId: string
  step: AlgoStep
}

export default function Visualizer({ algoId, step }: Props) {
  if (algoId === 'binary-search') {
    return <BinarySearchViz step={step} />
  }

  if (algoId === 'quick-sort') {
    return <QuickSortViz step={step} />
  }

  return <BubbleSortViz step={step} />
}

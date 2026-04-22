import type { AlgorithmDefinition } from './types'
import { binarySearchAlgo } from './binarySearch'
import { bubbleSortAlgo } from './bubbleSort'
import { quickSortAlgo } from './quickSort'

export const ALGORITHMS: AlgorithmDefinition[] = [
  bubbleSortAlgo,
  binarySearchAlgo,
  quickSortAlgo,
]

export function getAlgorithmById(id: string): AlgorithmDefinition {
  return ALGORITHMS.find((algorithm) => algorithm.id === id) ?? bubbleSortAlgo
}

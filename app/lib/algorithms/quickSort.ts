import type { AlgorithmDefinition, AlgoStep } from './types'

const CODE = `function quickSort(arr: number[], lo: number, hi: number): void {
  if (lo >= hi) return;

  const pivot = arr[hi];
  let i = lo - 1;

  for (let j = lo; j < hi; j++) {
    if (arr[j] <= pivot) {
      i++;
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
  }

  [arr[i+1], arr[hi]] = [arr[hi], arr[i+1]];
  const pi = i + 1;

  quickSort(arr, lo, pi - 1);
  quickSort(arr, pi + 1, hi);
}`

const DEFAULT_INPUT = [64, 34, 25, 12, 22, 11, 90]

export const quickSortAlgo: AlgorithmDefinition = {
  id: 'quick-sort',
  label: 'Quick Sort',
  filename: 'quickSort.ts',
  language: 'typescript',
  complexity: { time: 'O(n log n) avg', space: 'O(log n)' },
  sampleInput: DEFAULT_INPUT,
  code: CODE,

  generateSteps(input: number[] = DEFAULT_INPUT): AlgoStep[] {
    const steps: AlgoStep[] = []
    const arr = [...input]
    let idx = 0
    const sorted = new Set<number>()

    const push = (
      codeLine: number,
      description: string,
      extra: Record<string, unknown> = {}
    ) => {
      steps.push({
        index: idx++,
        description,
        codeLine,
        payload: { arr: [...arr], sorted: new Set(sorted), ...extra },
      })
    }

    function partition(lo: number, hi: number): number {
      const pivot = arr[hi]
      push(3, `Pivot = arr[${hi}] = ${pivot}`, { pivot: hi, lo, hi, i: lo - 1 })
      let i = lo - 1

      for (let j = lo; j < hi; j++) {
        push(6, `Compare arr[${j}]=${arr[j]} with pivot=${pivot}`, { pivot: hi, lo, hi, i, j })
        if (arr[j] <= pivot) {
          i++
          ;[arr[i], arr[j]] = [arr[j], arr[i]]
          push(9, `Swap arr[${i}]↔arr[${j}]`, { pivot: hi, lo, hi, i, j, swapping: [i, j] })
        }
      }
      ;[arr[i + 1], arr[hi]] = [arr[hi], arr[i + 1]]
      push(13, `Place pivot at index ${i+1}`, { pivot: i + 1, lo, hi, i, swapping: [i+1, hi] })
      return i + 1
    }

    function quickSort(lo: number, hi: number) {
      if (lo >= hi) {
        if (lo === hi) sorted.add(lo)
        return
      }
      const pi = partition(lo, hi)
      sorted.add(pi)
      quickSort(lo, pi - 1)
      quickSort(pi + 1, hi)
    }

    push(0, 'Initial array — unsorted', { lo: 0, hi: arr.length - 1 })
    quickSort(0, arr.length - 1)
    for (let i = 0; i < arr.length; i++) sorted.add(i)
    push(0, 'Array fully sorted')

    return steps
  },
}

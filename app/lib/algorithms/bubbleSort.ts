import type { AlgorithmDefinition, AlgoStep } from './types'

const CODE = `function bubbleSort(arr: number[]): number[] {
  for (let i = 0; i < arr.length - 1; i++) {
    let swapped = false;

    for (let j = 0; j < arr.length - i - 1; j++) {
      if (arr[j] > arr[j + 1]) {
        [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
        swapped = true;
      }
    }

    if (!swapped) {
      break;
    }
  }

  return arr;
}`

const DEFAULT_INPUT = [64, 34, 25, 12, 22, 11, 90]

export const bubbleSortAlgo: AlgorithmDefinition = {
  id: 'bubble-sort',
  label: 'Bubble Sort',
  filename: 'bubbleSort.ts',
  language: 'typescript',
  complexity: { time: 'O(n^2)', space: 'O(1)' },
  sampleInput: DEFAULT_INPUT,
  code: CODE,

  generateSteps(input: number[] = DEFAULT_INPUT): AlgoStep[] {
    const arr = [...input]
    const steps: AlgoStep[] = []
    const sorted = new Set<number>()
    let index = 0

    const push = (
      codeLine: number,
      description: string,
      extra: Record<string, unknown> = {}
    ) => {
      steps.push({
        index: index++,
        description,
        codeLine,
        payload: {
          arr: [...arr],
          sorted: new Set(sorted),
          comparing: [],
          swapping: [],
          ...extra,
        },
      })
    }

    push(0, 'Initial array')

    for (let i = 0; i < arr.length - 1; i++) {
      let swapped = false
      push(1, `Start pass ${i + 1}`, { pass: i })

      for (let j = 0; j < arr.length - i - 1; j++) {
        push(4, `Compare ${arr[j]} and ${arr[j + 1]}`, {
          pass: i,
          comparing: [j, j + 1],
        })

        if (arr[j] > arr[j + 1]) {
          ;[arr[j], arr[j + 1]] = [arr[j + 1], arr[j]]
          swapped = true
          push(5, `Swap ${arr[j + 1]} and ${arr[j]}`, {
            pass: i,
            swapping: [j, j + 1],
          })
        }
      }

      sorted.add(arr.length - i - 1)
      push(10, `Pass ${i + 1} complete`, { pass: i })

      if (!swapped) {
        for (let k = 0; k < arr.length - i - 1; k++) {
          sorted.add(k)
        }
        push(11, 'No swaps on this pass, array is sorted')
        break
      }
    }

    for (let i = 0; i < arr.length; i++) {
      sorted.add(i)
    }

    push(15, 'Array fully sorted')

    return steps
  },
}

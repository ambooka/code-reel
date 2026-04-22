import type { AlgorithmDefinition, AlgoStep } from './types'

const CODE = `function binarySearch(arr: number[], target: number): number {
  let left = 0;
  let right = arr.length - 1;

  while (left <= right) {
    const mid = Math.floor((left + right) / 2);

    if (arr[mid] === target) {
      return mid;           // found!
    } else if (arr[mid] < target) {
      left = mid + 1;       // go right
    } else {
      right = mid - 1;      // go left
    }
  }
  return -1;                // not found
}`

const DEFAULT_INPUT = [2, 5, 8, 12, 16, 23, 38, 56, 72, 91]
const TARGET = 23

export const binarySearchAlgo: AlgorithmDefinition = {
  id: 'binary-search',
  label: 'Binary Search',
  filename: 'binarySearch.ts',
  language: 'typescript',
  complexity: { time: 'O(log n)', space: 'O(1)' },
  sampleInput: DEFAULT_INPUT,
  code: CODE,

  generateSteps(input: number[] = DEFAULT_INPUT): AlgoStep[] {
    const steps: AlgoStep[] = []
    const arr = [...input].sort((a, b) => a - b)
    let left = 0
    let right = arr.length - 1
    let idx = 0
    const target = TARGET

    const push = (
      codeLine: number,
      description: string,
      mid = -1,
      found = false
    ) => {
      steps.push({
        index: idx++,
        description,
        codeLine,
        payload: { arr, left, right, mid, found, target },
      })
    }

    push(0, `Search for target = ${target}`)
    push(1, 'left = 0')
    push(2, `right = ${arr.length - 1}`)

    while (left <= right) {
      const mid = Math.floor((left + right) / 2)
      push(5, `mid = ⌊(${left}+${right})/2⌋ = ${mid}`)

      if (arr[mid] === target) {
        push(7, `arr[${mid}] = ${arr[mid]} = ${target} ✓ Found!`, mid, true)
        break
      } else if (arr[mid] < target) {
        push(10, `arr[${mid}]=${arr[mid]} < ${target} → go right`, mid)
        left = mid + 1
        push(10, `left = ${left}`, mid)
      } else {
        push(12, `arr[${mid}]=${arr[mid]} > ${target} → go left`, mid)
        right = mid - 1
        push(12, `right = ${right}`, mid)
      }
    }

    return steps
  },
}

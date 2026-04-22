'use client'

import type { AlgoStep } from '@/app/lib/algorithms/types'

interface Props {
  step: AlgoStep
}

export default function BubbleSortViz({ step }: Props) {
  const { arr, comparing, swapping, sorted } = step.payload as {
    arr: number[]
    comparing: number[]
    swapping: number[]
    sorted: Set<number>
  }

  const max = Math.max(...arr)
  const BAR_W = 36
  const GAP = 6
  const MAX_H = 140

  function getColor(i: number): string {
    if (swapping?.includes(i)) return '#f38ba8'  // red — swapping
    if (comparing?.includes(i)) return '#fab387'  // orange — comparing
    if (sorted?.has(i)) return '#a6e3a1'           // green — sorted
    return '#3a3a5a'                               // default
  }

  return (
    <div className="w-full overflow-x-auto">
      <svg
        viewBox={`0 0 ${arr.length * (BAR_W + GAP) - GAP} ${MAX_H + 32}`}
        className="w-full max-w-md mx-auto"
        style={{ display: 'block' }}
      >
        {arr.map((val, i) => {
          const barH = Math.max(8, Math.round((val / max) * (MAX_H - 16)))
          const x = i * (BAR_W + GAP)
          const y = MAX_H - barH
          const color = getColor(i)

          return (
            <g key={i}>
              <rect
                x={x}
                y={y}
                width={BAR_W}
                height={barH}
                rx={4}
                fill={color}
                style={{ transition: 'fill 0.2s, y 0.3s, height 0.3s' }}
              />
              <text
                x={x + BAR_W / 2}
                y={MAX_H + 18}
                textAnchor="middle"
                fontSize={10}
                fontFamily="monospace"
                fill={color}
              >
                {val}
              </text>
            </g>
          )
        })}
      </svg>

      <Legend items={[
        { color: '#fab387', label: 'Comparing' },
        { color: '#f38ba8', label: 'Swapping' },
        { color: '#a6e3a1', label: 'Sorted' },
        { color: '#3a3a5a', label: 'Unsorted' },
      ]} />
    </div>
  )
}

function Legend({ items }: { items: Array<{ color: string; label: string }> }) {
  return (
    <div className="flex flex-wrap gap-4 justify-center mt-3">
      {items.map(({ color, label }) => (
        <div key={label} className="flex items-center gap-1.5">
          <div
            className="w-2.5 h-2.5 rounded-full flex-shrink-0"
            style={{ background: color }}
          />
          <span className="text-xs text-brand-text-dim">{label}</span>
        </div>
      ))}
    </div>
  )
}

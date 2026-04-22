'use client'

import type { AlgoStep } from '@/app/lib/algorithms/types'

export default function QuickSortViz({ step }: { step: AlgoStep }) {
  const { arr, sorted, pivot, swapping, lo, hi } = step.payload as {
    arr: number[]
    sorted: Set<number>
    pivot?: number
    swapping?: number[]
    lo?: number
    hi?: number
  }

  const max = Math.max(...arr)
  const BAR_W = 32
  const GAP = 5
  const MAX_H = 140

  function getColor(i: number): string {
    if (swapping?.includes(i)) return '#f38ba8'
    if (i === pivot) return '#cba6f7'
    if (sorted?.has(i)) return '#a6e3a1'
    if (lo !== undefined && hi !== undefined && lo <= i && i <= hi) return '#89b4fa'
    return '#2a2a3a'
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
              <rect x={x} y={y} width={BAR_W} height={barH} rx={4} fill={color} />
              <text x={x + BAR_W / 2} y={MAX_H + 18} textAnchor="middle" fontSize={9} fontFamily="monospace" fill={color}>{val}</text>
            </g>
          )
        })}
      </svg>

      <div className="flex flex-wrap gap-3 justify-center mt-2">
        {[
          { color: '#cba6f7', label: 'Pivot' },
          { color: '#89b4fa', label: 'Partition range' },
          { color: '#f38ba8', label: 'Swapping' },
          { color: '#a6e3a1', label: 'Placed' },
        ].map(({ color, label }) => (
          <div key={label} className="flex items-center gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full" style={{ background: color }} />
            <span className="text-xs text-brand-text-dim">{label}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

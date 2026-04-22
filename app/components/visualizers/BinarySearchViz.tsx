'use client'

import type { AlgoStep } from '@/app/lib/algorithms/types'

export default function BinarySearchViz({ step }: { step: AlgoStep }) {
  const { arr, left, right, mid, found, target } = step.payload as {
    arr: number[]
    left: number
    right: number
    mid: number
    found: boolean
    target: number
  }

  const CELL_W = 38
  const CELL_H = 44
  const GAP = 4

  function getCellStyle(i: number) {
    const inRange = left <= i && i <= right
    const isMid = i === mid
    const isFound = found && isMid

    let bg = '#1a1a28'
    let border = '#2a2a3a'
    let textColor = '#3a3a4a'

    if (inRange) { bg = '#1a2540'; textColor = '#89b4fa'; border = '#2a3a60' }
    if (isMid)   { bg = '#3d3010'; textColor = '#fab387'; border = '#6a5010' }
    if (isFound) { bg = '#0d2e12'; textColor = '#a6e3a1'; border = '#1a5e24' }

    return { bg, border, textColor }
  }

  function getLabel(i: number): string {
    if (found && i === mid) return '✓'
    if (i === mid) return 'M'
    if (i === left && i === right) return 'L=R'
    if (i === left) return 'L'
    if (i === right) return 'R'
    return ''
  }

  const totalW = arr.length * (CELL_W + GAP) - GAP

  return (
    <div className="w-full overflow-x-auto">
      <div className="text-center text-xs text-brand-text-dim mb-3">
        Target: <span className="text-brand-accent font-mono font-bold">{target}</span>
      </div>
      <svg
        viewBox={`0 0 ${totalW} ${CELL_H + 20}`}
        className="w-full max-w-lg mx-auto"
        style={{ display: 'block' }}
      >
        {arr.map((val, i) => {
          const x = i * (CELL_W + GAP)
          const { bg, border, textColor } = getCellStyle(i)
          const label = getLabel(i)
          return (
            <g key={i}>
              <rect
                x={x} y={0}
                width={CELL_W} height={CELL_H}
                rx={8}
                fill={bg}
                stroke={border}
                strokeWidth={1.5}
              />
              <text
                x={x + CELL_W / 2} y={CELL_H / 2 + 5}
                textAnchor="middle"
                fontSize={12}
                fontWeight={500}
                fontFamily="monospace"
                fill={textColor}
              >
                {val}
              </text>
              {label && (
                <text
                  x={x + CELL_W / 2} y={CELL_H + 16}
                  textAnchor="middle"
                  fontSize={9}
                  fontFamily="monospace"
                  fill={textColor}
                >
                  {label}
                </text>
              )}
            </g>
          )
        })}
      </svg>
    </div>
  )
}

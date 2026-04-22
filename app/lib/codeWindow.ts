export interface VisibleWindowRange {
  start: number
  end: number
}

export function getVisibleWindow(
  total: number,
  focusIndex: number,
  maxVisible?: number
): VisibleWindowRange {
  if (!maxVisible || maxVisible >= total) {
    return { start: 0, end: total }
  }

  const safeFocus = Number.isFinite(focusIndex)
    ? Math.max(0, Math.min(focusIndex, total - 1))
    : 0

  const half = Math.floor(maxVisible / 2)
  let start = Math.max(0, safeFocus - half)
  let end = start + maxVisible

  if (end > total) {
    end = total
    start = Math.max(0, end - maxVisible)
  }

  return { start, end }
}

export function getCodeWindowLines(
  code: string,
  focusIndex: number,
  maxVisible?: number
): { lines: string[]; start: number } {
  const lines = code.split('\n')
  const windowRange = getVisibleWindow(lines.length, focusIndex, maxVisible)

  return {
    lines: lines.slice(windowRange.start, windowRange.end),
    start: windowRange.start,
  }
}

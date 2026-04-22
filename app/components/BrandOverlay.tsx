import clsx from 'clsx'

interface Props {
  label?: string
  handle?: string
  url?: string
  compact?: boolean
  className?: string
}

export default function BrandOverlay({
  label = 'CodeCanvas Studio',
  handle = '@ambooka',
  url = 'ambooka.dev',
  compact = false,
  className,
}: Props) {
  return (
    <div
      className={clsx(
        'flex items-center justify-between gap-3 rounded-[14px] border border-white/10 bg-brand-surface',
        compact ? 'px-3 py-2.5' : 'px-4 py-3',
        className
      )}
    >
      <div className="flex items-center gap-2">
        <div className={clsx(
          'flex items-center justify-center rounded-full border border-white/10 bg-[#0e0f12]',
          compact ? 'h-8 w-8' : 'h-9 w-9'
        )}>
          <span className={clsx('font-bold text-brand-text', compact ? 'text-[9px]' : 'text-[10px]')}>
            CC
          </span>
        </div>
        <div className="min-w-0">
          <p className={clsx('truncate text-brand-text', compact ? 'text-sm' : 'text-sm font-medium')}>
            {label}
          </p>
          <p className="font-mono text-[11px] text-brand-text-dim">
            Social clip studio
          </p>
        </div>
      </div>

      <div className="flex items-center gap-3 text-right">
        <span className="font-mono text-[11px] text-brand-text-muted">{handle}</span>
        <span className="font-mono text-[11px] text-brand-text-dim">{url}</span>
      </div>
    </div>
  )
}

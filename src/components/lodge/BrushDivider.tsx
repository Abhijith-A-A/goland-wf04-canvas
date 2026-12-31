import { cn } from '@/lib/utils'

interface BrushDividerProps {
  from?: string
  to?: string
  flip?: boolean
  className?: string
}

/** Subtle organic brushstroke edge echoing the lodge activity labels */
export function BrushDivider({
  from = 'var(--surface-canvas)',
  to = 'var(--surface-basalt)',
  flip = false,
  className,
}: BrushDividerProps) {
  return (
    <div
      aria-hidden="true"
      className={cn('relative -my-px w-full overflow-hidden leading-none select-none', className)}
      style={{ backgroundColor: from }}
    >
      <svg
        viewBox="0 0 1440 72"
        preserveAspectRatio="none"
        className={cn('block h-9 w-full sm:h-12 md:h-16', flip && 'scale-x-[-1]')}
      >
        <path
          d="M0,38 C110,18 220,54 355,34 C495,14 610,56 760,32 C905,10 1030,50 1190,28 C1295,14 1380,38 1440,26 L1440,72 L0,72 Z"
          fill={to}
        />
        <path
          d="M0,48 C150,30 295,60 460,42 C645,22 790,56 965,38 C1120,22 1280,52 1440,36"
          fill="none"
          stroke="rgba(201, 133, 46, 0.28)"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      </svg>
    </div>
  )
}

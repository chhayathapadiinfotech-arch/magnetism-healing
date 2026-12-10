import { cn } from '@/lib/utils'

const RINGS = [110, 175, 240, 305, 370, 435]

export function MagneticRings({ className }: { className?: string }) {
  return (
    <div aria-hidden="true" className={cn('pointer-events-none absolute inset-0 flex items-center justify-center', className)}>
      <svg viewBox="-460 -460 920 920" className="h-[920px] w-[920px] max-w-none">
        <g className="animate-magnetic-spin origin-center">
          {RINGS.map((r, i) => (
            <circle
              key={r}
              r={r}
              fill="none"
              stroke={i % 2 === 0 ? 'var(--gold)' : 'var(--leaf)'}
              strokeOpacity={0.5 - i * 0.065}
              strokeWidth={1}
              strokeDasharray={i % 2 === 0 ? '2 10' : undefined}
            />
          ))}
        </g>
        {RINGS.slice(0, 3).map((r, i) => (
          <circle
            key={`p-${r}`}
            r={r + 30}
            fill="none"
            stroke="var(--gold)"
            strokeWidth={0.75}
            className="animate-magnetic-pulse origin-center"
            style={{ animationDelay: `${i * 1.4}s`, transformBox: 'fill-box' }}
          />
        ))}
      </svg>
    </div>
  )
}

import { useEffect, useRef, useState } from 'react'
import type { IndicatorResult } from '../types/quiz'
import { STATUS_COLORS } from '../utils/constants'

interface IndicatorCardProps {
  indicator: IndicatorResult
  animate?: boolean
}

export function IndicatorCard({ indicator, animate = true }: IndicatorCardProps) {
  const [barWidth, setBarWidth] = useState(0)
  const barRef = useRef<HTMLDivElement>(null)
  const color = STATUS_COLORS[indicator.status]

  useEffect(() => {
    if (!animate) {
      setBarWidth(indicator.score)
      return
    }
    const timer = setTimeout(() => {
      setBarWidth(indicator.score)
    }, 100)
    return () => clearTimeout(timer)
  }, [indicator.score, animate])

  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm border border-brand-muted/20">
      <div className="flex justify-between items-start mb-3">
        <p className="font-semibold text-brand-dark font-heading text-base leading-tight">
          {indicator.name}
        </p>
        <span
          className="text-sm font-bold ml-3 flex-shrink-0"
          style={{ color }}
        >
          {indicator.displayValue}
        </span>
      </div>
      <div className="w-full h-2.5 bg-brand-muted/20 rounded-full overflow-hidden mb-2.5">
        <div
          ref={barRef}
          className="h-full rounded-full transition-all duration-700 ease-out"
          style={{
            width: `${barWidth}%`,
            backgroundColor: color,
          }}
        />
      </div>
      <p className="text-xs font-semibold" style={{ color }}>
        {indicator.label}
      </p>
    </div>
  )
}

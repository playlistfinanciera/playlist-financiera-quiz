import type { Priority } from '../types/quiz'
import { STATUS_COLORS } from '../utils/constants'

interface PriorityListProps {
  priorities: Priority[]
}

export function PriorityList({ priorities }: PriorityListProps) {
  if (priorities.length === 0) {
    return (
      <div className="bg-health-green/10 border border-health-green/30 rounded-2xl p-5">
        <p className="font-bold text-health-green font-heading text-lg mb-1">
          ¡Todos tus indicadores están saludables!
        </p>
        <p className="text-sm text-brand-dark/70">
          Es momento de optimizar y hacer crecer tu patrimonio.
        </p>
      </div>
    )
  }

  return (
    <div className="space-y-3">
      {priorities.map((priority, i) => {
        const color = STATUS_COLORS[priority.indicator.status]
        return (
          <div
            key={priority.indicator.id}
            className="flex gap-3 bg-white rounded-2xl p-4 shadow-sm border border-brand-muted/20"
          >
            <div
              className="w-7 h-7 rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0 mt-0.5"
              style={{ backgroundColor: color }}
            >
              {i + 1}
            </div>
            <div>
              <p className="font-semibold text-brand-dark text-sm font-heading">
                {priority.indicator.name}
              </p>
              <p className="text-sm text-brand-dark/70 mt-0.5 leading-relaxed">
                {priority.action}
              </p>
            </div>
          </div>
        )
      })}
    </div>
  )
}

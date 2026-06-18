import type { GlobalScore } from '../types/quiz'

interface UrgencyBadgeProps {
  result: GlobalScore
}

export function UrgencyBadge({ result }: UrgencyBadgeProps) {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-brand-muted/20">
      <p className="text-xs font-medium text-brand-muted uppercase tracking-wide mb-3">
        Nivel de urgencia
      </p>
      <div className="flex items-start gap-4 flex-col sm:flex-row sm:items-center">
        <div
          className="px-5 py-2.5 rounded-full font-bold text-white font-heading text-lg whitespace-nowrap flex-shrink-0"
          style={{ backgroundColor: result.color }}
        >
          {result.title}
        </div>
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-sm text-brand-muted font-medium">Score global:</span>
            <span className="text-xl font-bold font-heading text-brand-dark">
              {Math.round(result.score)}/100
            </span>
          </div>
          <p className="text-sm text-brand-dark/70 leading-relaxed">{result.description}</p>
        </div>
      </div>
    </div>
  )
}

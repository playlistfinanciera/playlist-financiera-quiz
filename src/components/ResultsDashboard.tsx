import type { QuizData } from '../types/quiz'
import {
  calculateAllIndicators,
  calculateGlobalScore,
  getTopPriorities,
  getTotalMonthlyIncome,
  getTotalFixedExpenses,
  getTotalVariableExpenses,
  getNetWorth,
  getIncomeStabilityFlag,
} from '../utils/calculations'
import { SummaryCards } from './SummaryCards'
import { UrgencyBadge } from './UrgencyBadge'
import { AlertBanner } from './AlertBanner'
import { IndicatorCard } from './IndicatorCard'
import { PriorityList } from './PriorityList'
import { RecommendationCTA } from './RecommendationCTA'

interface ResultsDashboardProps {
  data: QuizData
  onBack: () => void
}

export function ResultsDashboard({ data, onBack }: ResultsDashboardProps) {
  const indicators = calculateAllIndicators(data)
  const globalScore = calculateGlobalScore(indicators)
  const priorities = getTopPriorities(indicators)
  const incomeFlag = getIncomeStabilityFlag(data)
  const netWorth = getNetWorth(data)
  const monthlyIncome = getTotalMonthlyIncome(data)
  const totalExpenses = getTotalFixedExpenses(data) + getTotalVariableExpenses(data)

  const sortedIndicators = [...indicators].sort((a, b) => a.score - b.score)

  return (
    <div className="section-enter space-y-6">
      {/* Header */}
      <div className="text-center">
        <h2 className="text-2xl font-bold text-brand-dark font-heading">Tu diagnóstico financiero</h2>
        <p className="text-brand-muted text-sm mt-1">
          Basado en la información que ingresaste
        </p>
      </div>

      {/* Bloque 1 — Resumen numérico */}
      <SummaryCards
        monthlyIncome={monthlyIncome}
        totalExpenses={totalExpenses}
        netWorth={netWorth}
      />

      {/* Bloque 2 — Nivel de urgencia */}
      <UrgencyBadge result={globalScore} />

      {/* Bloque 3 — Alerta patrimonio neto negativo */}
      {netWorth < 0 && <AlertBanner type="negative-net-worth" />}

      {/* Bloque 4 — Flag estabilidad de ingresos */}
      {incomeFlag.show && (
        <AlertBanner type="income-stability" message={incomeFlag.message} />
      )}

      {/* Bloque 5 — Dashboard de indicadores */}
      <div>
        <h3 className="font-bold text-brand-dark font-heading text-xl mb-4">
          Indicadores de salud financiera
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {sortedIndicators.map((ind) => (
            <IndicatorCard key={ind.id} indicator={ind} />
          ))}
        </div>
      </div>

      {/* Bloque 6 — Top 3 prioridades */}
      <div>
        <h3 className="font-bold text-brand-dark font-heading text-xl mb-4">
          Tus 3 prioridades financieras
        </h3>
        <PriorityList priorities={priorities} />
      </div>

      {/* Bloque 7 — CTA */}
      <RecommendationCTA recommendation={globalScore.recommendation} />

      {/* Volver */}
      <div className="text-center pb-4">
        <button
          onClick={onBack}
          className="text-brand-muted text-sm underline hover:text-brand-dark transition-colors"
        >
          ← Volver al quiz para editar mis datos
        </button>
      </div>
    </div>
  )
}

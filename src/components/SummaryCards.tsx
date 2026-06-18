import { formatCurrency } from '../utils/formatters'

interface SummaryCardsProps {
  monthlyIncome: number
  totalExpenses: number
  netWorth: number
}

export function SummaryCards({ monthlyIncome, totalExpenses, netWorth }: SummaryCardsProps) {
  const netWorthNegative = netWorth < 0

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      <div className="bg-white rounded-2xl p-5 shadow-sm border border-brand-muted/20">
        <p className="text-xs font-medium text-brand-muted uppercase tracking-wide">
          Ingresos mensuales
        </p>
        <p className="text-2xl font-bold text-brand-dark font-heading mt-1">
          {formatCurrency(monthlyIncome)}
        </p>
      </div>
      <div className="bg-white rounded-2xl p-5 shadow-sm border border-brand-muted/20">
        <p className="text-xs font-medium text-brand-muted uppercase tracking-wide">
          Egresos totales
        </p>
        <p className="text-2xl font-bold text-brand-dark font-heading mt-1">
          {formatCurrency(totalExpenses)}
        </p>
      </div>
      <div className="bg-white rounded-2xl p-5 shadow-sm border border-brand-muted/20">
        <p className="text-xs font-medium text-brand-muted uppercase tracking-wide">
          Patrimonio neto
        </p>
        <p
          className={`text-2xl font-bold font-heading mt-1 ${
            netWorthNegative ? 'text-health-red' : 'text-brand-dark'
          }`}
        >
          {formatCurrency(netWorth)}
        </p>
      </div>
    </div>
  )
}

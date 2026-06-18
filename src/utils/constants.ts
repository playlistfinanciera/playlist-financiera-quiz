import type { IndicatorStatus } from '../types/quiz'

export const INDICATOR_WEIGHTS: Record<string, number> = {
  savingsRate: 0.20,
  debtRatio: 0.20,
  debtServiceRatio: 0.15,
  liquidity: 0.15,
  netWorthRatio: 0.15,
  fixedCostRatio: 0.10,
  investmentRatio: 0.05,
}

export const STATUS_COLORS: Record<IndicatorStatus, string> = {
  green: '#2d6a4f',
  yellow: '#e9c46a',
  red: '#c1121f',
  purple: '#7b2d8e',
}

export const STATUS_BG_COLORS: Record<IndicatorStatus, string> = {
  green: 'bg-health-green',
  yellow: 'bg-health-yellow',
  red: 'bg-health-red',
  purple: 'bg-health-purple',
}

export const PRIORITY_MESSAGES: Record<string, Record<string, string>> = {
  debtRatio: {
    red: 'Tu nivel de deuda frente a tus activos es alto. Prioridad: reducir pasivos agresivamente.',
    purple: 'Tu nivel de deuda frente a tus activos es alto. Prioridad: reducir pasivos agresivamente.',
    yellow: 'Tu deuda frente a tus activos merece atención. Conviene un plan para ir reduciéndola.',
  },
  debtServiceRatio: {
    red: 'Tus cuotas de deuda consumen demasiado de tu ingreso mensual. Hay que liberar flujo de caja.',
    yellow: 'Tus cuotas de deuda representan una parte relevante de tu ingreso. Vale la pena optimizarlo.',
  },
  savingsRate: {
    red: 'No estás generando ahorro. Sin margen, cualquier imprevisto se convierte en deuda.',
    yellow: 'Tu tasa de ahorro es baja. Hay espacio para mejorar y construir más margen.',
  },
  liquidity: {
    red: 'Tu fondo de emergencia es insuficiente. Este es el primer colchón que necesitas construir.',
    yellow: 'Tu colchón de emergencia es básico. Sigue construyéndolo hasta cubrir al menos 6 meses.',
  },
  netWorthRatio: {
    red: 'Tu patrimonio acumulado es muy bajo frente a lo que generas. Hay que empezar a construir.',
    purple: 'Tu patrimonio acumulado es muy bajo (o negativo) frente a lo que generas. Hay que empezar a construir.',
    yellow: 'Vas construyendo patrimonio, pero hay oportunidad de acelerar el ritmo.',
  },
  investmentRatio: {
    red: 'Casi nada de tu patrimonio está generando retorno. Tu dinero está quieto.',
    yellow: 'Una parte moderada de tus activos genera retorno, pero hay espacio para crecer.',
  },
  fixedCostRatio: {
    red: 'Tienes demasiados compromisos fijos. Tu ingreso no tiene flexibilidad.',
    yellow: 'Tu margen de maniobra es limitado. Reducir gastos fijos te daría más libertad financiera.',
  },
}

import type {
  QuizData,
  IndicatorResult,
  IndicatorStatus,
  GlobalScore,
  Priority,
  UrgencyLevel,
} from '../types/quiz'
import { INDICATOR_WEIGHTS, PRIORITY_MESSAGES } from './constants'
import { formatPercent, formatRatio, formatMonths } from './formatters'

// ─── Totals ──────────────────────────────────────────────────────────────────

export function getTotalMonthlyIncome(data: QuizData): number {
  return data.income.fixed + data.income.variable
}

export function getTotalAnnualIncome(data: QuizData): number {
  return data.income.fixed * 12 + data.income.variable * 10
}

export function getTotalFixedExpenses(data: QuizData): number {
  const { housing, utilities, transport, insurance, education, debtPayments, custom } =
    data.fixedExpenses
  return (
    housing +
    utilities +
    transport +
    insurance +
    education +
    debtPayments +
    custom.reduce((s, c) => s + c.value, 0)
  )
}

export function getTotalVariableExpenses(data: QuizData): number {
  const { food, entertainment, shopping, subscriptions, discretionary, custom } =
    data.variableExpenses
  return (
    food +
    entertainment +
    shopping +
    subscriptions +
    discretionary +
    custom.reduce((s, c) => s + c.value, 0)
  )
}

export function getTotalAssets(data: QuizData): number {
  const { liquid, investments, realEstate, vehicles, other, custom } = data.assets
  return (
    liquid +
    investments +
    realEstate +
    vehicles +
    other +
    custom.reduce((s, c) => s + c.value, 0)
  )
}

export function getTotalLiabilities(data: QuizData): number {
  const { creditCards, consumerLoans, mortgage, studentLoans, informalDebt, other, custom } =
    data.liabilities
  return (
    creditCards +
    consumerLoans +
    mortgage +
    studentLoans +
    informalDebt +
    other +
    custom.reduce((s, c) => s + c.value, 0)
  )
}

export function getNetWorth(data: QuizData): number {
  return getTotalAssets(data) - getTotalLiabilities(data)
}

// ─── Individual indicators ───────────────────────────────────────────────────

function makeResult(
  id: string,
  name: string,
  value: number,
  displayValue: string,
  score: number,
  status: IndicatorStatus,
  label: string,
  description: string,
): IndicatorResult {
  return { id, name, value, displayValue, score, status, label, description }
}

function calcDebtRatio(data: QuizData): IndicatorResult {
  const assets = getTotalAssets(data)
  const liabilities = getTotalLiabilities(data)

  if (assets === 0 && liabilities === 0) {
    return makeResult(
      'debtRatio',
      'Ratio de Endeudamiento',
      0,
      '0.00x',
      90,
      'green',
      'Saludable — Sin deuda registrada',
      'No tienes activos ni pasivos registrados.',
    )
  }
  if (assets === 0 && liabilities > 0) {
    return makeResult(
      'debtRatio',
      'Ratio de Endeudamiento',
      Infinity,
      '∞',
      0,
      'purple',
      'Muy grave — Debes más de lo que tienes',
      'Tienes deudas pero ningún activo registrado. Tu patrimonio neto es completamente negativo.',
    )
  }

  const ratio = liabilities / assets
  let score: number, status: IndicatorStatus, label: string, desc: string

  if (ratio > 1.0) {
    score = 0; status = 'purple'
    label = 'Muy grave — Debes más de lo que tienes'
    desc = 'Tus deudas superan el valor de todos tus activos. Es una situación crítica que requiere atención inmediata.'
  } else if (ratio >= 0.60) {
    score = 20; status = 'red'
    label = 'Crítico — Nivel de deuda peligroso'
    desc = 'Más del 60% de tus activos está financiado con deuda. Hay que reducir pasivos de forma prioritaria.'
  } else if (ratio >= 0.30) {
    score = 50; status = 'yellow'
    label = 'Precaución — Deuda moderada'
    desc = 'Tu nivel de deuda es manejable pero representa un riesgo que vale la pena reducir con tiempo.'
  } else {
    score = 90; status = 'green'
    label = 'Saludable — Deuda bajo control'
    desc = 'Tu deuda es baja en relación con tus activos. Estás en una posición financiera sólida.'
  }

  return makeResult('debtRatio', 'Ratio de Endeudamiento', ratio, formatRatio(ratio), score, status, label, desc)
}

function calcDebtServiceRatio(data: QuizData): IndicatorResult {
  const income = getTotalMonthlyIncome(data)
  const debtPayments = data.fixedExpenses.debtPayments

  if (debtPayments === 0) {
    return makeResult(
      'debtServiceRatio',
      'Peso de Deuda sobre Ingreso',
      0,
      '0%',
      100,
      'green',
      'Sin deuda activa',
      'No tienes cuotas de deuda activas. Excelente posición de flujo de caja.',
    )
  }
  if (income === 0) {
    return makeResult(
      'debtServiceRatio',
      'Peso de Deuda sobre Ingreso',
      100,
      '100%',
      0,
      'red',
      'Crítico — Sin ingreso registrado',
      'Tienes cuotas de deuda pero no registraste ingresos.',
    )
  }

  const ratio = (debtPayments / income) * 100
  let score: number, status: IndicatorStatus, label: string, desc: string

  if (ratio > 50) {
    score = 10; status = 'red'
    label = 'Crítico — Más de la mitad de tu ingreso se va en deudas'
    desc = 'Más del 50% de lo que ganas se destina al pago de deudas. Esto deja muy poco margen para vivir y ahorrar.'
  } else if (ratio >= 30) {
    score = 40; status = 'yellow'
    label = 'Precaución — Tu deuda consume una parte importante de tu ingreso'
    desc = 'Entre el 30% y el 50% de tu ingreso va a cuotas. Es manejable, pero limita tu capacidad de ahorro.'
  } else {
    score = 85; status = 'green'
    label = 'Saludable — Tus cuotas de deuda son manejables'
    desc = 'Menos del 30% de tu ingreso va a cuotas de deuda. Tienes buen flujo disponible.'
  }

  return makeResult('debtServiceRatio', 'Peso de Deuda sobre Ingreso', ratio, formatPercent(ratio), score, status, label, desc)
}

function calcSavingsRate(data: QuizData): IndicatorResult {
  const income = getTotalMonthlyIncome(data)
  const fixedExp = getTotalFixedExpenses(data)
  const varExp = getTotalVariableExpenses(data)

  if (income === 0) {
    return makeResult(
      'savingsRate',
      'Tasa de Ahorro',
      0,
      '0%',
      5,
      'red',
      'Crítico — Sin ingreso registrado',
      'No registraste ingresos. No es posible calcular tasa de ahorro.',
    )
  }

  const rate = ((income - fixedExp - varExp) / income) * 100
  let score: number, status: IndicatorStatus, label: string, desc: string

  if (rate < 0) {
    score = 5; status = 'red'
    label = 'Crítico — Gastas más de lo que ganas'
    desc = 'Tus egresos superan tus ingresos. Estás en déficit mensual, lo que acumula deuda con el tiempo.'
  } else if (rate < 10) {
    score = 20; status = 'red'
    label = 'Crítico — Margen de ahorro casi nulo'
    desc = 'Ahorras menos del 10% de tu ingreso. Cualquier imprevisto puede desestabilizar tus finanzas.'
  } else if (rate < 20) {
    score = 50; status = 'yellow'
    label = 'Precaución — Ahorro modesto, hay espacio para mejorar'
    desc = 'Ahorras entre el 10% y el 20%. Es un buen inicio, pero hay margen para optimizar tus gastos.'
  } else {
    score = 90; status = 'green'
    label = 'Saludable — Buen margen de ahorro'
    desc = 'Ahorras el 20% o más de tu ingreso mensual. Esto te permite construir patrimonio y enfrentar imprevistos.'
  }

  return makeResult('savingsRate', 'Tasa de Ahorro', rate, formatPercent(rate), score, status, label, desc)
}

function calcLiquidity(data: QuizData): IndicatorResult {
  const fixedExp = getTotalFixedExpenses(data)
  const liquid = data.assets.liquid

  if (fixedExp === 0) {
    return makeResult(
      'liquidity',
      'Liquidez (Meses de Cobertura)',
      liquid > 0 ? Infinity : 0,
      liquid > 0 ? '∞ meses' : '0 meses',
      90,
      'green',
      'Saludable — Sin gastos fijos registrados',
      'No tienes gastos fijos registrados. Tu ahorro líquido cubre completamente.',
    )
  }

  const months = liquid / fixedExp
  let score: number, status: IndicatorStatus, label: string, desc: string

  if (months < 3) {
    score = 15; status = 'red'
    label = 'Crítico — Tu colchón de emergencia es insuficiente'
    desc = 'Tu ahorro líquido cubre menos de 3 meses de gastos fijos. Un imprevisto podría obligarte a endeudarte.'
  } else if (months < 6) {
    score = 55; status = 'yellow'
    label = 'Precaución — Tienes un colchón básico, sigue construyendo'
    desc = 'Tienes entre 3 y 6 meses de cobertura. Es un inicio, pero el objetivo recomendado es 6 meses.'
  } else {
    score = 90; status = 'green'
    label = 'Saludable — Fondo de emergencia sólido'
    desc = 'Tu ahorro líquido cubre 6 meses o más de gastos fijos. Tienes una red de seguridad robusta.'
  }

  return makeResult('liquidity', 'Liquidez (Meses de Cobertura)', months, formatMonths(months), score, status, label, desc)
}

function calcNetWorthRatio(data: QuizData): IndicatorResult {
  const annualIncome = getTotalAnnualIncome(data)
  const netWorth = getNetWorth(data)

  if (annualIncome === 0) {
    return makeResult(
      'netWorthRatio',
      'Patrimonio Neto vs Ingreso Anual',
      0,
      '0.00x',
      netWorth < 0 ? 0 : 20,
      netWorth < 0 ? 'purple' : 'red',
      netWorth < 0 ? 'Muy grave — Patrimonio neto negativo' : 'Crítico — Sin ingreso anual registrado',
      'No registraste ingresos. No es posible calcular este ratio.',
    )
  }

  const ratio = netWorth / annualIncome
  let score: number, status: IndicatorStatus, label: string, desc: string

  if (ratio < 0) {
    score = 0; status = 'purple'
    label = 'Muy grave — Tu patrimonio neto es negativo'
    desc = 'Debes más de lo que tienes en total. Es urgente detener el crecimiento de deuda y empezar a construir activos.'
  } else if (ratio < 0.3) {
    score = 20; status = 'red'
    label = 'Crítico — Has acumulado muy poco patrimonio'
    desc = 'Tu patrimonio neto es menor a un tercio de tu ingreso anual. Hay mucho espacio para construir.'
  } else if (ratio < 1.0) {
    score = 50; status = 'yellow'
    label = 'Precaución — En camino, pero falta construir'
    desc = 'Tu patrimonio equivale a entre 30% y 100% de tu ingreso anual. Vas bien, sigue acumulando.'
  } else {
    score = 85; status = 'green'
    label = 'Saludable — Tu patrimonio supera un año de ingresos'
    desc = 'Tu patrimonio neto supera tu ingreso anual. Estás construyendo riqueza de forma sostenida.'
  }

  return makeResult('netWorthRatio', 'Patrimonio Neto vs Ingreso Anual', ratio, formatRatio(ratio), score, status, label, desc)
}

function calcInvestmentRatio(data: QuizData): IndicatorResult {
  const assets = getTotalAssets(data)
  const investments = data.assets.investments

  if (assets === 0) {
    return makeResult(
      'investmentRatio',
      'Peso de Inversiones sobre Activos',
      0,
      '0%',
      0,
      'red',
      'Bajo — Sin activos registrados',
      'No tienes activos registrados. Sin base de activos, no hay inversiones posibles aún.',
    )
  }

  const ratio = (investments / assets) * 100
  let score: number, status: IndicatorStatus, label: string, desc: string

  if (ratio < 10) {
    score = 15; status = 'red'
    label = 'Bajo — Muy poco de tu patrimonio está trabajando para ti'
    desc = 'Menos del 10% de tus activos está invertido. Tu dinero pierde valor con la inflación.'
  } else if (ratio < 30) {
    score = 50; status = 'yellow'
    label = 'Moderado — Hay espacio para poner más activos a producir'
    desc = 'Entre el 10% y el 30% de tus activos genera retorno. Puedes mejorar esta proporción.'
  } else {
    score = 85; status = 'green'
    label = 'Saludable — Buena parte de tus activos generan retorno'
    desc = 'El 30% o más de tus activos está invertido. Tu patrimonio trabaja activamente para ti.'
  }

  return makeResult('investmentRatio', 'Peso de Inversiones sobre Activos', ratio, formatPercent(ratio), score, status, label, desc)
}

function calcFixedCostRatio(data: QuizData): IndicatorResult {
  const income = getTotalMonthlyIncome(data)
  const fixedExp = getTotalFixedExpenses(data)

  if (income === 0) {
    return makeResult(
      'fixedCostRatio',
      'Carga Fija',
      fixedExp > 0 ? 100 : 0,
      fixedExp > 0 ? '100%' : '0%',
      fixedExp > 0 ? 10 : 85,
      fixedExp > 0 ? 'red' : 'green',
      fixedExp > 0 ? 'Crítico — Sin ingreso registrado' : 'Saludable — Sin gastos fijos ni ingresos',
      'No registraste ingresos. No es posible calcular la carga fija.',
    )
  }

  const ratio = (fixedExp / income) * 100
  let score: number, status: IndicatorStatus, label: string, desc: string

  if (ratio > 70) {
    score = 10; status = 'red'
    label = 'Crítico — Tu ingreso está casi totalmente comprometido'
    desc = 'Más del 70% de tu ingreso está comprometido en gastos fijos. No tienes margen para ahorrar ni invertir.'
  } else if (ratio >= 50) {
    score = 45; status = 'yellow'
    label = 'Precaución — Margen limitado para decisiones financieras'
    desc = 'Entre el 50% y el 70% de tu ingreso va a gastos fijos. Tu flexibilidad financiera es limitada.'
  } else {
    score = 85; status = 'green'
    label = 'Saludable — Tienes flexibilidad con tu ingreso'
    desc = 'Menos del 50% de tu ingreso está comprometido. Tienes margen para ahorrar, invertir y cubrir imprevistos.'
  }

  return makeResult('fixedCostRatio', 'Carga Fija', ratio, formatPercent(ratio), score, status, label, desc)
}

// ─── All indicators ──────────────────────────────────────────────────────────

export function calculateAllIndicators(data: QuizData): IndicatorResult[] {
  return [
    calcDebtRatio(data),
    calcDebtServiceRatio(data),
    calcSavingsRate(data),
    calcLiquidity(data),
    calcNetWorthRatio(data),
    calcInvestmentRatio(data),
    calcFixedCostRatio(data),
  ]
}

// ─── Global score ────────────────────────────────────────────────────────────

export function calculateGlobalScore(indicators: IndicatorResult[]): GlobalScore {
  const weightMap: Record<string, number> = INDICATOR_WEIGHTS
  const score = indicators.reduce((total, ind) => {
    return total + ind.score * (weightMap[ind.id] ?? 0)
  }, 0)

  let level: UrgencyLevel, color: string, title: string, description: string

  if (score <= 30) {
    level = 'urgent'; color = '#c1121f'
    title = 'Urgente'
    description =
      'Tus finanzas necesitan atención inmediata. Hay señales de riesgo que, si no se abordan pronto, pueden agravarse. La buena noticia es que con un plan claro, se puede revertir.'
  } else if (score <= 50) {
    level = 'important'; color = '#e76f51'
    title = 'Importante'
    description =
      'Hay problemas que necesitan atención antes de que escalen. No estás en crisis, pero tampoco puedes dejarlo para después. Un plan estructurado puede hacer una gran diferencia.'
  } else if (score <= 75) {
    level = 'adjust'; color = '#e9c46a'
    title = 'Hay que hacer algunos ajustes'
    description =
      'Vas por buen camino, pero hay oportunidades claras de mejora. Pequeños ajustes en tu estructura financiera pueden acelerar mucho tu progreso.'
  } else {
    level = 'invest'; color = '#2d6a4f'
    title = 'Estás bien, listo para empezar a invertir'
    description =
      'Tu base financiera es sólida. Tienes tus gastos controlados, un colchón de seguridad, y margen para crecer. Es momento de poner tu dinero a trabajar.'
  }

  const debtRatio = indicators.find((i) => i.id === 'debtRatio')
  const debtService = indicators.find((i) => i.id === 'debtServiceRatio')
  const netWorthInd = indicators.find((i) => i.id === 'netWorthRatio')

  const hasDebtAlert =
    debtRatio?.status === 'red' ||
    debtRatio?.status === 'purple' ||
    debtService?.status === 'red' ||
    netWorthInd?.value !== undefined && netWorthInd.value < 0

  let recommendation: GlobalScore['recommendation']
  if (hasDebtAlert) {
    recommendation = 'debt-attack'
  } else if (score <= 75) {
    recommendation = 'financial-order'
  } else {
    recommendation = 'investment-bases'
  }

  return { score, level, color, title, description, recommendation }
}

// ─── Top priorities ──────────────────────────────────────────────────────────

export function getTopPriorities(indicators: IndicatorResult[], n = 3): Priority[] {
  const sorted = [...indicators].sort((a, b) => a.score - b.score)
  const worst = sorted.slice(0, n)

  const allGreen = indicators.every((i) => i.status === 'green')
  if (allGreen) return []

  return worst
    .filter((ind) => ind.status !== 'green')
    .map((ind) => {
      const msgs = PRIORITY_MESSAGES[ind.id] ?? {}
      const action =
        msgs[ind.status] ?? msgs['red'] ?? 'Revisa este indicador con tu asesor financiero.'
      return { indicator: ind, action }
    })
}

// ─── Income stability flag ────────────────────────────────────────────────────

export function getIncomeStabilityFlag(data: QuizData): { show: boolean; message: string } {
  const total = getTotalMonthlyIncome(data)
  if (total === 0) return { show: false, message: '' }
  const variableRatio = (data.income.variable / total) * 100
  if (variableRatio <= 70) return { show: false, message: '' }
  return {
    show: true,
    message:
      'Tu ingreso depende en gran medida de fuentes variables. Esto no es necesariamente malo, pero significa que tu fondo de emergencia debería cubrir al menos 6 meses de gastos, y tu planificación debe contemplar meses de ingreso bajo.',
  }
}

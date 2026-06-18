export interface CustomCategory {
  id: string
  name: string
  value: number
}

export interface QuizData {
  income: {
    fixed: number
    variable: number
  }
  fixedExpenses: {
    housing: number
    utilities: number
    transport: number
    insurance: number
    education: number
    debtPayments: number
    custom: CustomCategory[]
  }
  variableExpenses: {
    food: number
    entertainment: number
    shopping: number
    subscriptions: number
    discretionary: number
    custom: CustomCategory[]
  }
  assets: {
    liquid: number
    investments: number
    realEstate: number
    vehicles: number
    other: number
    custom: CustomCategory[]
  }
  liabilities: {
    creditCards: number
    consumerLoans: number
    mortgage: number
    studentLoans: number
    informalDebt: number
    other: number
    custom: CustomCategory[]
  }
}

export type IndicatorStatus = 'purple' | 'red' | 'yellow' | 'green'

export interface IndicatorResult {
  id: string
  name: string
  value: number
  displayValue: string
  score: number
  status: IndicatorStatus
  label: string
  description: string
}

export type UrgencyLevel = 'urgent' | 'important' | 'adjust' | 'invest'

export interface GlobalScore {
  score: number
  level: UrgencyLevel
  color: string
  title: string
  description: string
  recommendation: 'debt-attack' | 'financial-order' | 'investment-bases'
}

export interface Priority {
  indicator: IndicatorResult
  action: string
}

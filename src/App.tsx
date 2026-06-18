import { useState } from 'react'
import type { QuizData, CustomCategory } from './types/quiz'
import { ProgressBar } from './components/ProgressBar'
import { NumericInput } from './components/NumericInput'
import { CustomCategoryRow } from './components/CustomCategoryRow'
import { ResultsDashboard } from './components/ResultsDashboard'
import {
  getTotalMonthlyIncome,
  getTotalFixedExpenses,
  getTotalVariableExpenses,
  getTotalAssets,
  getTotalLiabilities,
} from './utils/calculations'
import { formatCurrency } from './utils/formatters'

const INITIAL_DATA: QuizData = {
  income: { fixed: 0, variable: 0 },
  fixedExpenses: {
    housing: 0, utilities: 0, transport: 0,
    insurance: 0, education: 0, debtPayments: 0, custom: [],
  },
  variableExpenses: {
    food: 0, entertainment: 0, shopping: 0,
    subscriptions: 0, discretionary: 0, custom: [],
  },
  assets: {
    liquid: 0, investments: 0, realEstate: 0,
    vehicles: 0, other: 0, custom: [],
  },
  liabilities: {
    creditCards: 0, consumerLoans: 0, mortgage: 0,
    studentLoans: 0, informalDebt: 0, other: 0, custom: [],
  },
}

function genId() {
  return Math.random().toString(36).slice(2)
}

export default function App() {
  const [step, setStep] = useState(1)
  const [showResults, setShowResults] = useState(false)
  const [data, setData] = useState<QuizData>(INITIAL_DATA)

  // ─── Helpers ────────────────────────────────────────────────────────────────

  function setIncome(field: keyof QuizData['income'], value: number) {
    setData((d) => ({ ...d, income: { ...d.income, [field]: value } }))
  }

  function setFixedExpense(field: keyof Omit<QuizData['fixedExpenses'], 'custom'>, value: number) {
    setData((d) => ({ ...d, fixedExpenses: { ...d.fixedExpenses, [field]: value } }))
  }

  function setVariableExpense(field: keyof Omit<QuizData['variableExpenses'], 'custom'>, value: number) {
    setData((d) => ({ ...d, variableExpenses: { ...d.variableExpenses, [field]: value } }))
  }

  function setAsset(field: keyof Omit<QuizData['assets'], 'custom'>, value: number) {
    setData((d) => ({ ...d, assets: { ...d.assets, [field]: value } }))
  }

  function setLiability(field: keyof Omit<QuizData['liabilities'], 'custom'>, value: number) {
    setData((d) => ({ ...d, liabilities: { ...d.liabilities, [field]: value } }))
  }

  type CustomSection = 'fixedExpenses' | 'variableExpenses' | 'assets' | 'liabilities'

  function addCustom(section: CustomSection) {
    const newCat: CustomCategory = { id: genId(), name: '', value: 0 }
    setData((d) => ({
      ...d,
      [section]: { ...d[section], custom: [...d[section].custom, newCat] },
    }))
  }

  function updateCustomName(section: CustomSection, id: string, name: string) {
    setData((d) => ({
      ...d,
      [section]: {
        ...d[section],
        custom: d[section].custom.map((c) => (c.id === id ? { ...c, name } : c)),
      },
    }))
  }

  function updateCustomValue(section: CustomSection, id: string, value: number) {
    setData((d) => ({
      ...d,
      [section]: {
        ...d[section],
        custom: d[section].custom.map((c) => (c.id === id ? { ...c, value } : c)),
      },
    }))
  }

  function removeCustom(section: CustomSection, id: string) {
    setData((d) => ({
      ...d,
      [section]: {
        ...d[section],
        custom: d[section].custom.filter((c) => c.id !== id),
      },
    }))
  }

  // ─── Subtotals ──────────────────────────────────────────────────────────────

  const subtotals = {
    1: getTotalMonthlyIncome(data),
    2: getTotalFixedExpenses(data),
    3: getTotalVariableExpenses(data),
    4: getTotalAssets(data),
    5: getTotalLiabilities(data),
  }

  const subtotalLabels: Record<number, string> = {
    1: 'Total ingresos mensuales',
    2: 'Total egresos fijos mensuales',
    3: 'Total egresos variables mensuales',
    4: 'Total activos',
    5: 'Total pasivos',
  }

  // ─── Render ─────────────────────────────────────────────────────────────────

  if (showResults) {
    return (
      <div className="min-h-screen bg-brand-cream py-6 px-4">
        <div className="max-w-2xl mx-auto">
          <Header />
          <ResultsDashboard data={data} onBack={() => setShowResults(false)} />
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-brand-cream py-6 px-4">
      <div className="max-w-xl mx-auto">
        <Header />

        <div className="mb-6">
          <ProgressBar currentStep={step} />
        </div>

        <div className="bg-white rounded-3xl shadow-sm border border-brand-muted/20 p-6 section-enter">
          {step === 1 && <StepIngresos data={data} setIncome={setIncome} />}
          {step === 2 && (
            <StepEgresosFijos
              data={data}
              setFixedExpense={setFixedExpense}
              addCustom={() => addCustom('fixedExpenses')}
              updateCustomName={(id, name) => updateCustomName('fixedExpenses', id, name)}
              updateCustomValue={(id, value) => updateCustomValue('fixedExpenses', id, value)}
              removeCustom={(id) => removeCustom('fixedExpenses', id)}
            />
          )}
          {step === 3 && (
            <StepEgresosVariables
              data={data}
              setVariableExpense={setVariableExpense}
              addCustom={() => addCustom('variableExpenses')}
              updateCustomName={(id, name) => updateCustomName('variableExpenses', id, name)}
              updateCustomValue={(id, value) => updateCustomValue('variableExpenses', id, value)}
              removeCustom={(id) => removeCustom('variableExpenses', id)}
            />
          )}
          {step === 4 && (
            <StepActivos
              data={data}
              setAsset={setAsset}
              addCustom={() => addCustom('assets')}
              updateCustomName={(id, name) => updateCustomName('assets', id, name)}
              updateCustomValue={(id, value) => updateCustomValue('assets', id, value)}
              removeCustom={(id) => removeCustom('assets', id)}
            />
          )}
          {step === 5 && (
            <StepPasivos
              data={data}
              setLiability={setLiability}
              addCustom={() => addCustom('liabilities')}
              updateCustomName={(id, name) => updateCustomName('liabilities', id, name)}
              updateCustomValue={(id, value) => updateCustomValue('liabilities', id, value)}
              removeCustom={(id) => removeCustom('liabilities', id)}
            />
          )}

          {/* Subtotal */}
          <div className="mt-6 pt-4 border-t border-brand-muted/20 flex justify-between items-center">
            <span className="text-sm font-medium text-brand-muted">
              {subtotalLabels[step]}
            </span>
            <span className="text-lg font-bold text-brand-dark font-heading">
              {formatCurrency(subtotals[step as keyof typeof subtotals])}
            </span>
          </div>

          {/* Navigation */}
          <div className="flex gap-3 mt-5">
            {step > 1 && (
              <button
                onClick={() => setStep((s) => s - 1)}
                className="flex-1 py-3 rounded-xl border-2 border-brand-muted/40 text-brand-dark
                  font-bold hover:border-brand-muted transition-colors font-heading"
              >
                ← Anterior
              </button>
            )}
            {step < 5 ? (
              <button
                onClick={() => setStep((s) => s + 1)}
                className="flex-1 py-3 rounded-xl bg-brand-red text-white font-bold
                  hover:bg-brand-red/90 transition-colors font-heading"
              >
                Siguiente →
              </button>
            ) : (
              <button
                onClick={() => setShowResults(true)}
                className="flex-1 py-3 rounded-xl bg-brand-red text-white font-bold
                  hover:bg-brand-red/90 transition-colors font-heading text-base"
              >
                Ver resultados →
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

// ─── Header ──────────────────────────────────────────────────────────────────

function Header() {
  return (
    <div className="text-center mb-6">
      <h1 className="text-2xl font-bold text-brand-red font-heading tracking-tight">
        Playlist Financiera
      </h1>
      <p className="text-brand-muted text-sm mt-0.5">Diagnóstico de salud financiera</p>
    </div>
  )
}

// ─── Section heading ─────────────────────────────────────────────────────────

function SectionHeading({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <div className="mb-5">
      <h2 className="text-xl font-bold text-brand-dark font-heading">{title}</h2>
      <p className="text-sm text-brand-muted mt-0.5">{subtitle}</p>
    </div>
  )
}

// ─── Add category button ─────────────────────────────────────────────────────

function AddCategoryButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="flex items-center gap-2 text-brand-red text-sm font-medium
        hover:text-brand-red/80 transition-colors mt-1"
    >
      <span className="w-6 h-6 rounded-full border-2 border-current flex items-center justify-center font-bold leading-none">+</span>
      Agregar categoría
    </button>
  )
}

// ─── Step 1 — Ingresos ────────────────────────────────────────────────────────

function StepIngresos({
  data,
  setIncome,
}: {
  data: QuizData
  setIncome: (f: keyof QuizData['income'], v: number) => void
}) {
  return (
    <div className="space-y-4">
      <SectionHeading
        title="Ingresos"
        subtitle="¿Cuánto dinero entra a tu bolsillo cada mes?"
      />
      <NumericInput
        id="income-fixed"
        label="Ingreso fijo mensual (salario, pensión, arriendo recibido)"
        value={data.income.fixed}
        onChange={(v) => setIncome('fixed', v)}
        placeholder="3.500.000"
      />
      <NumericInput
        id="income-variable"
        label="Ingreso variable mensual promedio (freelance, comisiones, bonos)"
        value={data.income.variable}
        onChange={(v) => setIncome('variable', v)}
        placeholder="500.000"
      />
      <p className="text-xs text-brand-muted">
        Si no tienes ingresos variables, deja el campo en 0.
      </p>
    </div>
  )
}

// ─── Step 2 — Egresos Fijos ──────────────────────────────────────────────────

function StepEgresosFijos({
  data,
  setFixedExpense,
  addCustom,
  updateCustomName,
  updateCustomValue,
  removeCustom,
}: {
  data: QuizData
  setFixedExpense: (f: keyof Omit<QuizData['fixedExpenses'], 'custom'>, v: number) => void
  addCustom: () => void
  updateCustomName: (id: string, name: string) => void
  updateCustomValue: (id: string, value: number) => void
  removeCustom: (id: string) => void
}) {
  const fe = data.fixedExpenses
  return (
    <div className="space-y-4">
      <SectionHeading
        title="Egresos Fijos"
        subtitle="Gastos mensuales que pagas siempre, sin importar lo que pase."
      />
      <NumericInput id="fe-housing" label="Vivienda (arriendo o cuota hipotecaria)" value={fe.housing} onChange={(v) => setFixedExpense('housing', v)} placeholder="1.200.000" />
      <NumericInput id="fe-utilities" label="Servicios (agua, luz, gas, internet, celular)" value={fe.utilities} onChange={(v) => setFixedExpense('utilities', v)} placeholder="300.000" />
      <NumericInput id="fe-transport" label="Transporte (cuota vehículo, gasolina, transporte público)" value={fe.transport} onChange={(v) => setFixedExpense('transport', v)} placeholder="400.000" />
      <NumericInput id="fe-insurance" label="Seguros y salud (EPS, pólizas, medicina prepagada)" value={fe.insurance} onChange={(v) => setFixedExpense('insurance', v)} placeholder="200.000" />
      <NumericInput id="fe-education" label="Educación (matrículas, cursos, crédito educativo)" value={fe.education} onChange={(v) => setFixedExpense('education', v)} placeholder="150.000" />
      <NumericInput id="fe-debt" label="Cuotas de deuda (tarjetas pago mínimo, créditos de consumo)" value={fe.debtPayments} onChange={(v) => setFixedExpense('debtPayments', v)} placeholder="500.000" />
      {fe.custom.map((cat) => (
        <CustomCategoryRow
          key={cat.id}
          id={cat.id}
          name={cat.name}
          value={cat.value}
          onNameChange={updateCustomName}
          onValueChange={updateCustomValue}
          onRemove={removeCustom}
        />
      ))}
      <AddCategoryButton onClick={addCustom} />
    </div>
  )
}

// ─── Step 3 — Egresos Variables ──────────────────────────────────────────────

function StepEgresosVariables({
  data,
  setVariableExpense,
  addCustom,
  updateCustomName,
  updateCustomValue,
  removeCustom,
}: {
  data: QuizData
  setVariableExpense: (f: keyof Omit<QuizData['variableExpenses'], 'custom'>, v: number) => void
  addCustom: () => void
  updateCustomName: (id: string, name: string) => void
  updateCustomValue: (id: string, value: number) => void
  removeCustom: (id: string) => void
}) {
  const ve = data.variableExpenses
  return (
    <div className="space-y-4">
      <SectionHeading
        title="Egresos Variables"
        subtitle="Gastos que cambian mes a mes. Ingresa un promedio mensual."
      />
      <NumericInput id="ve-food" label="Alimentación y mercado" value={ve.food} onChange={(v) => setVariableExpense('food', v)} placeholder="600.000" />
      <NumericInput id="ve-entertainment" label="Entretenimiento y ocio" value={ve.entertainment} onChange={(v) => setVariableExpense('entertainment', v)} placeholder="200.000" />
      <NumericInput id="ve-shopping" label="Ropa y compras personales" value={ve.shopping} onChange={(v) => setVariableExpense('shopping', v)} placeholder="150.000" />
      <NumericInput id="ve-subs" label="Suscripciones (streaming, apps, gym)" value={ve.subscriptions} onChange={(v) => setVariableExpense('subscriptions', v)} placeholder="100.000" />
      <NumericInput id="ve-disc" label="Otros gastos discrecionales" value={ve.discretionary} onChange={(v) => setVariableExpense('discretionary', v)} placeholder="200.000" />
      {ve.custom.map((cat) => (
        <CustomCategoryRow
          key={cat.id}
          id={cat.id}
          name={cat.name}
          value={cat.value}
          onNameChange={updateCustomName}
          onValueChange={updateCustomValue}
          onRemove={removeCustom}
        />
      ))}
      <AddCategoryButton onClick={addCustom} />
    </div>
  )
}

// ─── Step 4 — Activos ─────────────────────────────────────────────────────────

function StepActivos({
  data,
  setAsset,
  addCustom,
  updateCustomName,
  updateCustomValue,
  removeCustom,
}: {
  data: QuizData
  setAsset: (f: keyof Omit<QuizData['assets'], 'custom'>, v: number) => void
  addCustom: () => void
  updateCustomName: (id: string, name: string) => void
  updateCustomValue: (id: string, value: number) => void
  removeCustom: (id: string) => void
}) {
  const a = data.assets
  return (
    <div className="space-y-4">
      <SectionHeading
        title="Activos"
        subtitle="Todo lo que tienes y tiene valor económico."
      />
      <NumericInput id="a-liquid" label="Ahorro líquido (cuentas de ahorro, CDTs, efectivo disponible)" value={a.liquid} onChange={(v) => setAsset('liquid', v)} placeholder="5.000.000" />
      <NumericInput id="a-invest" label="Inversiones (acciones, fondos, crypto, FICs)" value={a.investments} onChange={(v) => setAsset('investments', v)} placeholder="2.000.000" />
      <NumericInput id="a-real-estate" label="Bienes inmuebles (valor estimado de mercado)" value={a.realEstate} onChange={(v) => setAsset('realEstate', v)} placeholder="150.000.000" />
      <NumericInput id="a-vehicles" label="Vehículos (valor comercial estimado)" value={a.vehicles} onChange={(v) => setAsset('vehicles', v)} placeholder="30.000.000" />
      <NumericInput id="a-other" label="Otros activos (negocio propio, préstamos por cobrar)" value={a.other} onChange={(v) => setAsset('other', v)} placeholder="0" />
      {a.custom.map((cat) => (
        <CustomCategoryRow
          key={cat.id}
          id={cat.id}
          name={cat.name}
          value={cat.value}
          onNameChange={updateCustomName}
          onValueChange={updateCustomValue}
          onRemove={removeCustom}
        />
      ))}
      <AddCategoryButton onClick={addCustom} />
    </div>
  )
}

// ─── Step 5 — Pasivos ─────────────────────────────────────────────────────────

function StepPasivos({
  data,
  setLiability,
  addCustom,
  updateCustomName,
  updateCustomValue,
  removeCustom,
}: {
  data: QuizData
  setLiability: (f: keyof Omit<QuizData['liabilities'], 'custom'>, v: number) => void
  addCustom: () => void
  updateCustomName: (id: string, name: string) => void
  updateCustomValue: (id: string, value: number) => void
  removeCustom: (id: string) => void
}) {
  const l = data.liabilities
  return (
    <div className="space-y-4">
      <SectionHeading
        title="Pasivos"
        subtitle="Todo lo que debes. Ingresa el saldo total pendiente, no la cuota mensual."
      />
      <NumericInput id="l-cc" label="Tarjetas de crédito (saldo total adeudado)" value={l.creditCards} onChange={(v) => setLiability('creditCards', v)} placeholder="8.000.000" />
      <NumericInput id="l-consumer" label="Créditos de consumo / libre inversión" value={l.consumerLoans} onChange={(v) => setLiability('consumerLoans', v)} placeholder="15.000.000" />
      <NumericInput id="l-mortgage" label="Crédito hipotecario (saldo pendiente)" value={l.mortgage} onChange={(v) => setLiability('mortgage', v)} placeholder="80.000.000" />
      <NumericInput id="l-student" label="Crédito educativo" value={l.studentLoans} onChange={(v) => setLiability('studentLoans', v)} placeholder="0" />
      <NumericInput id="l-informal" label="Deudas informales (familiares, amigos)" value={l.informalDebt} onChange={(v) => setLiability('informalDebt', v)} placeholder="0" />
      <NumericInput id="l-other" label="Otros pasivos" value={l.other} onChange={(v) => setLiability('other', v)} placeholder="0" />
      {l.custom.map((cat) => (
        <CustomCategoryRow
          key={cat.id}
          id={cat.id}
          name={cat.name}
          value={cat.value}
          onNameChange={updateCustomName}
          onValueChange={updateCustomValue}
          onRemove={removeCustom}
        />
      ))}
      <AddCategoryButton onClick={addCustom} />
    </div>
  )
}

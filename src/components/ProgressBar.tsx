const STEPS = ['Ingresos', 'Egresos Fijos', 'Egresos Variables', 'Activos', 'Pasivos']

interface ProgressBarProps {
  currentStep: number
}

export function ProgressBar({ currentStep }: ProgressBarProps) {
  return (
    <div className="w-full">
      <div className="flex justify-between items-center mb-2">
        {STEPS.map((step, index) => {
          const stepNum = index + 1
          const isCompleted = stepNum < currentStep
          const isCurrent = stepNum === currentStep

          return (
            <div
              key={step}
              className="flex flex-col items-center gap-1 flex-1"
            >
              <div
                className={`
                  w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-all
                  ${isCompleted ? 'bg-health-green text-white' : ''}
                  ${isCurrent ? 'bg-brand-red text-white shadow-md' : ''}
                  ${!isCompleted && !isCurrent ? 'bg-brand-muted/30 text-brand-muted' : ''}
                `}
              >
                {isCompleted ? '✓' : stepNum}
              </div>
              <span
                className={`text-[10px] font-medium text-center leading-tight hidden sm:block transition-colors
                  ${isCurrent ? 'text-brand-red' : ''}
                  ${isCompleted ? 'text-health-green' : ''}
                  ${!isCompleted && !isCurrent ? 'text-brand-muted' : ''}
                `}
              >
                {step}
              </span>
            </div>
          )
        })}
      </div>
      <div className="w-full h-1.5 bg-brand-muted/20 rounded-full overflow-hidden">
        <div
          className="h-full bg-brand-red rounded-full transition-all duration-500"
          style={{ width: `${((currentStep - 1) / (STEPS.length - 1)) * 100}%` }}
        />
      </div>
      <p className="text-center text-xs text-brand-muted mt-1.5 font-medium">
        Paso {currentStep} de {STEPS.length} — {STEPS[currentStep - 1]}
      </p>
    </div>
  )
}

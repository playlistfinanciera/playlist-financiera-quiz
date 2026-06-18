interface AlertBannerProps {
  type: 'negative-net-worth' | 'income-stability'
  message?: string
}

export function AlertBanner({ type, message }: AlertBannerProps) {
  if (type === 'negative-net-worth') {
    return (
      <div className="flex items-start gap-3 p-4 rounded-xl border-l-4 border-health-purple bg-health-purple/10">
        <span className="text-xl flex-shrink-0">⚠️</span>
        <div>
          <p className="font-bold text-health-purple font-heading text-base">
            Patrimonio Neto Negativo
          </p>
          <p className="text-brand-dark/80 text-sm mt-0.5">
            Tu patrimonio neto es negativo — debes más de lo que tienes.
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="flex items-start gap-3 p-4 rounded-xl border-l-4 border-brand-red bg-brand-red/5">
      <span className="text-xl flex-shrink-0">📊</span>
      <p className="text-brand-dark/80 text-sm leading-relaxed">
        {message}
      </p>
    </div>
  )
}

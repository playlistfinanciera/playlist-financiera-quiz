import { parseFormattedNumber } from '../utils/formatters'

interface CustomCategoryRowProps {
  id: string
  name: string
  value: number
  onNameChange: (id: string, name: string) => void
  onValueChange: (id: string, value: number) => void
  onRemove: (id: string) => void
}

export function CustomCategoryRow({
  id,
  name,
  value,
  onNameChange,
  onValueChange,
  onRemove,
}: CustomCategoryRowProps) {
  function formatDisplay(n: number): string {
    if (n === 0) return ''
    return n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.')
  }

  return (
    <div className="flex gap-2 items-end">
      <div className="flex-1 flex flex-col gap-1">
        <label className="text-xs text-brand-muted font-medium">Categoría</label>
        <input
          type="text"
          value={name}
          placeholder="Nombre de la categoría"
          onChange={(e) => onNameChange(id, e.target.value)}
          className="w-full px-3 py-2.5 rounded-lg border border-brand-muted/60 bg-white text-brand-dark
            focus:outline-none focus:ring-2 focus:ring-brand-red/40 focus:border-brand-red transition-all text-sm"
        />
      </div>
      <div className="w-36 flex flex-col gap-1">
        <label className="text-xs text-brand-muted font-medium">Valor mensual</label>
        <div className="relative">
          <span className="absolute left-2.5 top-1/2 -translate-y-1/2 text-brand-muted text-sm select-none">$</span>
          <input
            type="text"
            inputMode="numeric"
            value={formatDisplay(value)}
            placeholder="0"
            onChange={(e) => {
              const raw = e.target.value.replace(/[^0-9]/g, '')
              onValueChange(id, raw === '' ? 0 : parseInt(raw, 10))
            }}
            onBlur={(e) => {
              const parsed = parseFormattedNumber(e.target.value)
              onValueChange(id, parsed)
            }}
            className="w-full pl-6 pr-3 py-2.5 rounded-lg border border-brand-muted/60 bg-white text-brand-dark
              focus:outline-none focus:ring-2 focus:ring-brand-red/40 focus:border-brand-red transition-all text-sm"
          />
        </div>
      </div>
      <button
        onClick={() => onRemove(id)}
        className="mb-0 h-10 w-10 flex items-center justify-center rounded-lg border border-red-200
          text-health-red hover:bg-red-50 transition-colors flex-shrink-0"
        aria-label="Eliminar categoría"
      >
        ×
      </button>
    </div>
  )
}

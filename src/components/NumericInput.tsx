import { useState } from 'react'
import { parseFormattedNumber } from '../utils/formatters'

interface NumericInputProps {
  value: number
  onChange: (value: number) => void
  placeholder?: string
  label: string
  id: string
}

export function NumericInput({ value, onChange, placeholder = '0', label, id }: NumericInputProps) {
  const [displayValue, setDisplayValue] = useState(value === 0 ? '' : formatDisplay(value))
  const [focused, setFocused] = useState(false)

  function formatDisplay(n: number): string {
    return n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.')
  }

  function handleFocus() {
    setFocused(true)
    setDisplayValue(value === 0 ? '' : value.toString())
  }

  function handleBlur() {
    setFocused(false)
    const parsed = parseFormattedNumber(displayValue)
    onChange(parsed)
    setDisplayValue(parsed === 0 ? '' : formatDisplay(parsed))
  }

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const raw = e.target.value.replace(/[^0-9]/g, '')
    setDisplayValue(raw)
    onChange(raw === '' ? 0 : parseInt(raw, 10))
  }

  const displayVal = focused
    ? displayValue
    : value === 0
    ? ''
    : formatDisplay(value)

  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={id} className="text-sm font-medium text-brand-dark/80">
        {label}
      </label>
      <div className="relative">
        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-muted font-medium select-none">
          $
        </span>
        <input
          id={id}
          type="text"
          inputMode="numeric"
          value={displayVal}
          placeholder={placeholder}
          onFocus={handleFocus}
          onBlur={handleBlur}
          onChange={handleChange}
          className="w-full pl-7 pr-4 py-2.5 rounded-lg border border-brand-muted/60 bg-white
            text-brand-dark font-medium focus:outline-none focus:ring-2 focus:ring-brand-red/40
            focus:border-brand-red transition-all text-base"
        />
      </div>
    </div>
  )
}

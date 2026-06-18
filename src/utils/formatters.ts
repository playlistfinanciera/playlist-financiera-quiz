export function formatCurrency(value: number): string {
  if (isNaN(value) || value === null) return '$0'
  const formatted = Math.round(value)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, '.')
  return `$${formatted}`
}

export function formatPercent(value: number, decimals = 1): string {
  return `${value.toFixed(decimals)}%`
}

export function formatRatio(value: number, decimals = 2): string {
  return `${value.toFixed(decimals)}x`
}

export function formatMonths(value: number, decimals = 1): string {
  return `${value.toFixed(decimals)} meses`
}

export function parseFormattedNumber(value: string): number {
  const clean = value.replace(/\./g, '').replace(/[^0-9]/g, '')
  return clean === '' ? 0 : parseInt(clean, 10)
}

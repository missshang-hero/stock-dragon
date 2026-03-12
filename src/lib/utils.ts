import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatNumber(num: number | string): string {
  const n = typeof num === 'string' ? parseFloat(num) : num
  if (isNaN(n)) return '0'
  return n.toLocaleString('zh-CN', { maximumFractionDigits: 2 })
}

export function formatPercent(num: number | string): string {
  const n = typeof num === 'string' ? parseFloat(num) : num
  if (isNaN(n)) return '0.00%'
  return `${n >= 0 ? '+' : ''}${n.toFixed(2)}%`
}

export function formatCurrency(num: number | string): string {
  const n = typeof num === 'string' ? parseFloat(num) : num
  if (isNaN(n)) return '0'
  if (n >= 100000000) {
    return `${(n / 100000000).toFixed(2)}亿`
  }
  if (n >= 10000) {
    return `${(n / 10000).toFixed(2)}万`
  }
  return n.toLocaleString('zh-CN')
}

export function getPriceColor(price: number | string): string {
  const n = typeof price === 'string' ? parseFloat(price) : price
  if (n > 0) return 'price-up'
  if (n < 0) return 'price-down'
  return ''
}

export function getStockColor(change: number): string {
  if (change > 0) return 'text-success'
  if (change < 0) return 'text-danger'
  return 'text-text-secondary'
}

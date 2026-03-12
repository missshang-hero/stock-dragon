'use client'

import useSWR from 'swr'
import { TrendingUp, TrendingDown, User } from 'lucide-react'
import { formatCurrency, getStockColor } from '@/lib/utils'
import type { Insider } from '@/types'

const fetcher = (url: string) => fetch(url).then((res) => res.json())

export function InsiderList() {
  const { data, isLoading, error } = useSWR<Insider[]>('/api/insider', fetcher, {
    refreshInterval: 60000,
  })

  if (error) {
    return <p className="text-text-secondary text-center py-8">加载失败</p>
  }

  if (isLoading) {
    return (
      <div className="space-y-3">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="animate-pulse h-20 bg-background-secondary rounded-lg"></div>
        ))}
      </div>
    )
  }

  if (!data?.length) return null

  const sortedData = [...data].sort((a, b) => b.netBuy - a.netBuy)

  return (
    <div className="space-y-3">
      {sortedData.map((insider) => (
        <div
          key={insider.name}
          className="p-3 rounded-lg bg-background-secondary"
        >
          {/* Header */}
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
                <User className="w-4 h-4 text-primary" />
              </div>
              <span className="font-medium">{insider.name}</span>
            </div>
            <div
              className={`flex items-center gap-1 ${
                insider.netBuy > 0 ? 'text-success' : 'text-danger'
              }`}
            >
              {insider.netBuy > 0 ? (
                <TrendingUp className="w-4 h-4" />
              ) : (
                <TrendingDown className="w-4 h-4" />
              )}
              <span className="text-sm font-mono">
                {insider.netBuy > 0 ? '+' : ''}
                {formatCurrency(insider.netBuy)}
              </span>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 gap-2 text-xs mb-2">
            <div>
              <span className="text-text-muted">买入 </span>
              <span className="text-success font-mono">
                {formatCurrency(insider.buy)}
              </span>
            </div>
            <div>
              <span className="text-text-muted">卖出 </span>
              <span className="text-danger font-mono">
                {formatCurrency(insider.sell)}
              </span>
            </div>
          </div>

          {/* Stocks */}
          <div className="flex flex-wrap gap-1">
            {insider.stocks.map((stock, i) => (
              <span
                key={i}
                className="text-xs px-2 py-0.5 bg-background rounded text-text-secondary"
              >
                {stock}
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}

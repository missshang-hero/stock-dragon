'use client'

import Link from 'next/link'
import useSWR from 'swr'
import { ChevronRight, Flame, Zap } from 'lucide-react'
import { formatNumber, formatPercent, getStockColor } from '@/lib/utils'
import type { DragonStock } from '@/types'

const fetcher = (url: string) => fetch(url).then((res) => res.json())

export function DragonList() {
  const { data, isLoading, error } = useSWR<{ hotStocks: DragonStock[] }>(
    '/api/dragon',
    fetcher,
    { refreshInterval: 60000 }
  )

  if (error) {
    return <p className="text-text-secondary text-center py-8">加载失败</p>
  }

  if (isLoading) {
    return (
      <div className="space-y-3">
        {[1, 2, 3].map((i) => (
          <div key={i} className="animate-pulse h-16 bg-background-secondary rounded-lg"></div>
        ))}
      </div>
    )
  }

  if (!data?.hotStocks?.length) return null

  const stocks = data.hotStocks.slice(0, 5)

  return (
    <div className="space-y-2">
      {stocks.map((stock, index) => (
        <Link
          key={stock.code}
          href={`/analysis?code=${stock.code}`}
          className="flex items-center gap-3 p-3 rounded-lg bg-background-secondary hover:bg-background-secondary/80 transition-colors group"
        >
          {/* Rank */}
          <span
            className={`w-6 h-6 flex items-center justify-center rounded text-sm font-bold ${
              index === 0
                ? 'bg-primary text-white'
                : index === 1
                ? 'bg-warning text-white'
                : 'bg-border text-text-secondary'
            }`}
          >
            {index + 1}
          </span>

          {/* Stock Info */}
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2">
              <span className="font-medium truncate">{stock.name}</span>
              <span className="text-xs text-text-muted">{stock.code}</span>
            </div>
            <div className="flex items-center gap-2 mt-0.5">
              <span className="text-xs px-1.5 py-0.5 bg-primary/20 text-primary rounded">
                {stock.reason}
              </span>
              <span className="text-xs text-text-muted">
                连续{stock.consecutiveDays}天
              </span>
            </div>
          </div>

          {/* Price & Change */}
          <div className="text-right">
            <p className="font-mono font-medium">
              {stock.price.toFixed(2)}
            </p>
            <p className={`text-sm font-mono ${getStockColor(stock.change)}`}>
              {formatPercent(stock.changePercent)}
            </p>
          </div>

          {/* Heat */}
          <div className="flex items-center gap-1 text-warning">
            <Flame className="w-4 h-4" />
            <span className="text-sm">{stock.heat}</span>
          </div>

          <ChevronRight className="w-4 h-4 text-text-muted group-hover:text-primary transition-colors" />
        </Link>
      ))}

      <Link
        href="/dragon-list"
        className="flex items-center justify-center gap-2 p-3 text-text-secondary hover:text-primary transition-colors"
      >
        <Zap className="w-4 h-4" />
        <span className="text-sm">查看更多龙头股</span>
      </Link>
    </div>
  )
}

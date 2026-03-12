'use client'

import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import useSWR from 'swr'
import { Flame, TrendingUp, ChevronRight, Filter } from 'lucide-react'
import { formatNumber, formatPercent, getStockColor } from '@/lib/utils'
import type { DragonStock } from '@/types'

const fetcher = (url: string) => fetch(url).then((res) => res.json())

export default function DragonListPage() {
  const searchParams = useSearchParams()
  const filter = searchParams.get('filter') || 'all'

  const { data, isLoading } = useSWR<{ hotStocks: DragonStock[] }>(
    '/api/dragon',
    fetcher,
    { refreshInterval: 60000 }
  )

  let stocks = data?.hotStocks || []

  // Filter
  if (filter === 'up') {
    stocks = stocks.filter((s) => s.change > 0)
  } else if (filter === 'down') {
    stocks = stocks.filter((s) => s.change < 0)
  } else if (filter === 'hot') {
    stocks = stocks.filter((s) => s.heat >= 90)
  }

  if (isLoading) {
    return (
      <div className="space-y-3">
        {[1, 2, 3, 4, 5].map((i) => (
          <div key={i} className="h-20 bg-background-card rounded-xl animate-pulse"></div>
        ))}
      </div>
    )
  }

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold gradient-text">龙头股列表</h1>
          <p className="text-text-secondary mt-1">今日市场龙头股一览</p>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-2 mb-4">
        <Link
          href="/dragon-list?filter=all"
          className={`px-3 py-1.5 rounded-lg text-sm transition-colors ${
            filter === 'all'
              ? 'bg-primary text-white'
              : 'bg-background-card text-text-secondary hover:text-text'
          }`}
        >
          全部
        </Link>
        <Link
          href="/dragon-list?filter=up"
          className={`px-3 py-1.5 rounded-lg text-sm transition-colors ${
            filter === 'up'
              ? 'bg-success text-white'
              : 'bg-background-card text-text-secondary hover:text-text'
          }`}
        >
          上涨
        </Link>
        <Link
          href="/dragon-list?filter=down"
          className={`px-3 py-1.5 rounded-lg text-sm transition-colors ${
            filter === 'down'
              ? 'bg-danger text-white'
              : 'bg-background-card text-text-secondary hover:text-text'
          }`}
        >
          下跌
        </Link>
        <Link
          href="/dragon-list?filter=hot"
          className={`px-3 py-1.5 rounded-lg text-sm transition-colors ${
            filter === 'hot'
              ? 'bg-warning text-white'
              : 'bg-background-card text-text-secondary hover:text-text'
          }`}
        >
          <Flame className="w-3 h-3 inline mr-1" />
          热门
        </Link>
      </div>

      {/* List */}
      <div className="space-y-2">
        {stocks.map((stock, index) => (
          <Link
            key={stock.code}
            href={`/analysis?code=${stock.code}`}
            className="flex items-center gap-4 p-4 bg-background-card rounded-xl border border-border hover:border-primary/30 transition-colors card-hover"
          >
            <span
              className={`w-8 h-8 flex items-center justify-center rounded-lg text-sm font-bold ${
                index < 3
                  ? 'bg-primary/20 text-primary'
                  : 'bg-background-secondary text-text-secondary'
              }`}
            >
              {index + 1}
            </span>

            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <span className="font-semibold">{stock.name}</span>
                <span className="text-xs text-text-muted font-mono">
                  {stock.code}
                </span>
              </div>
              <div className="flex items-center gap-2 mt-1">
                <span className="text-xs px-2 py-0.5 bg-primary/20 text-primary rounded">
                  {stock.reason}
                </span>
                {stock.concept.slice(0, 2).map((c) => (
                  <span
                    key={c}
                    className="text-xs px-2 py-0.5 bg-background-secondary text-text-muted rounded"
                  >
                    {c}
                  </span>
                ))}
              </div>
            </div>

            <div className="text-right">
              <p className="font-mono font-semibold">{stock.price.toFixed(2)}</p>
              <p className={`text-sm font-mono ${getStockColor(stock.change)}`}>
                {formatPercent(stock.changePercent)}
              </p>
            </div>

            <div className="hidden sm:flex flex-col items-center gap-1">
              <Flame className="w-4 h-4 text-warning" />
              <span className="text-xs text-warning">{stock.heat}</span>
            </div>

            <ChevronRight className="w-5 h-5 text-text-muted" />
          </Link>
        ))}
      </div>
    </div>
  )
}

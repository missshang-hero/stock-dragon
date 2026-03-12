'use client'

import useSWR from 'swr'
import { TrendingUp, TrendingDown, User, BarChart2, ArrowUpRight } from 'lucide-react'
import { formatCurrency, getStockColor } from '@/lib/utils'
import type { Insider } from '@/types'

const fetcher = (url: string) => fetch(url).then((res) => res.json())

export default function InsiderPage() {
  const { data: insiders, isLoading } = useSWR<Insider[]>('/api/insider', fetcher)

  if (isLoading) {
    return (
      <div className="space-y-4">
        {[1, 2, 3].map((i) => (
          <div key={i} className="h-40 bg-background-card rounded-xl animate-pulse"></div>
        ))}
      </div>
    )
  }

  const sortedByBuy = [...(insiders || [])].sort((a, b) => b.buy - a.buy)
  const sortedByNetBuy = [...(insiders || [])].sort((a, b) => b.netBuy - a.netBuy)

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold gradient-text">游资动向</h1>
        <p className="text-text-secondary mt-1">顶级游资今日操作分析</p>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-background-card rounded-lg p-4 border border-border">
          <div className="flex items-center gap-2 text-text-secondary mb-2">
            <TrendingUp className="w-4 h-4" />
            <span className="text-sm">总买入</span>
          </div>
          <p className="text-xl font-semibold text-success font-mono">
            {formatCurrency(insiders?.reduce((sum, i) => sum + i.buy, 0) || 0)}
          </p>
        </div>
        <div className="bg-background-card rounded-lg p-4 border border-border">
          <div className="flex items-center gap-2 text-text-secondary mb-2">
            <TrendingDown className="w-4 h-4" />
            <span className="text-sm">总卖出</span>
          </div>
          <p className="text-xl font-semibold text-danger font-mono">
            {formatCurrency(insiders?.reduce((sum, i) => sum + i.sell, 0) || 0)}
          </p>
        </div>
        <div className="bg-background-card rounded-lg p-4 border border-border">
          <div className="flex items-center gap-2 text-text-secondary mb-2">
            <BarChart2 className="w-4 h-4" />
            <span className="text-sm">净买入</span>
          </div>
          <p className="text-xl font-semibold font-mono">
            {formatCurrency(insiders?.reduce((sum, i) => sum + i.netBuy, 0) || 0)}
          </p>
        </div>
        <div className="bg-background-card rounded-lg p-4 border border-border">
          <div className="flex items-center gap-2 text-text-secondary mb-2">
            <User className="w-4 h-4" />
            <span className="text-sm">游资数量</span>
          </div>
          <p className="text-xl font-semibold">{insiders?.length || 0}</p>
        </div>
      </div>

      {/* By Net Buy */}
      <div className="bg-background-card rounded-xl p-4 border border-border">
        <h2 className="text-lg font-semibold mb-4">净买入排行</h2>
        <div className="space-y-3">
          {sortedByNetBuy.map((insider, index) => (
            <div
              key={insider.name}
              className="flex items-center gap-4 p-3 bg-background-secondary rounded-lg"
            >
              <span
                className={`w-8 h-8 flex items-center justify-center rounded-full text-sm font-bold ${
                  index === 0
                    ? 'bg-success/20 text-success'
                    : index === 1
                    ? 'bg-warning/20 text-warning'
                    : 'bg-background-card text-text-secondary'
                }`}
              >
                {index + 1}
              </span>

              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <span className="font-semibold">{insider.name}</span>
                  <span
                    className={`text-sm font-mono ${
                      insider.netBuy > 0 ? 'text-success' : 'text-danger'
                    }`}
                  >
                    {insider.netBuy > 0 ? '+' : ''}
                    {formatCurrency(insider.netBuy)}
                  </span>
                </div>
                <div className="flex flex-wrap gap-1 mt-1">
                  {insider.stocks.map((stock, i) => (
                    <span
                      key={i}
                      className="text-xs px-2 py-0.5 bg-background-card rounded text-text-secondary"
                    >
                      {stock}
                    </span>
                  ))}
                </div>
              </div>

              <ArrowUpRight className="w-5 h-5 text-primary" />
            </div>
          ))}
        </div>
      </div>

      {/* By Total Buy */}
      <div className="bg-background-card rounded-xl p-4 border border-border">
        <h2 className="text-lg font-semibold mb-4">总买入排行</h2>
        <div className="space-y-3">
          {sortedByBuy.map((insider, index) => (
            <div
              key={insider.name}
              className="flex items-center gap-4 p-3 bg-background-secondary rounded-lg"
            >
              <span
                className={`w-8 h-8 flex items-center justify-center rounded-full text-sm font-bold ${
                  index < 3
                    ? 'bg-primary/20 text-primary'
                    : 'bg-background-card text-text-secondary'
                }`}
              >
                {index + 1}
              </span>

              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <span className="font-semibold">{insider.name}</span>
                </div>
                <div className="flex gap-4 mt-1 text-sm">
                  <span className="text-success">买 {formatCurrency(insider.buy)}</span>
                  <span className="text-danger">卖 {formatCurrency(insider.sell)}</span>
                </div>
              </div>

              <div className="text-right">
                <p className="text-sm text-text-muted">买入占比</p>
                <p className="font-semibold">
                  {((insider.buy / (insider.buy + insider.sell)) * 100).toFixed(1)}%
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

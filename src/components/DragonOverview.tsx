'use client'

import useSWR from 'swr'
import { TrendingUp, TrendingDown, Flame, BarChart3 } from 'lucide-react'
import { formatNumber, formatPercent, getStockColor } from '@/lib/utils'
import type { DragonOverviewData } from '@/types'

const fetcher = (url: string) => fetch(url).then((res) => res.json())

export function DragonOverview() {
  const { data, isLoading, error } = useSWR<DragonOverviewData>(
    '/api/dragon',
    fetcher,
    {
      refreshInterval: 60000, // 每分钟刷新
    }
  )

  if (error) {
    return (
      <div className="bg-background-card rounded-xl p-6 border border-border">
        <p className="text-danger">加载数据失败</p>
      </div>
    )
  }

  if (isLoading) {
    return (
      <div className="bg-background-card rounded-xl p-6 border border-border">
        <div className="animate-pulse space-y-4">
          <div className="h-8 bg-background-secondary rounded w-1/3"></div>
          <div className="grid grid-cols-3 gap-4">
            <div className="h-20 bg-background-secondary rounded"></div>
            <div className="h-20 bg-background-secondary rounded"></div>
            <div className="h-20 bg-background-secondary rounded"></div>
          </div>
        </div>
      </div>
    )
  }

  if (!data) return null

  return (
    <div className="bg-background-card rounded-xl p-4 lg:p-6 border border-border">
      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <div className="bg-background-secondary rounded-lg p-4">
          <div className="flex items-center gap-2 text-text-secondary mb-2">
            <BarChart3 className="w-4 h-4" />
            <span className="text-sm">龙头股数量</span>
          </div>
          <p className="text-2xl font-bold">{data.totalCount}</p>
        </div>

        <div className="bg-background-secondary rounded-lg p-4">
          <div className="flex items-center gap-2 text-success mb-2">
            <TrendingUp className="w-4 h-4" />
            <span className="text-sm">上涨</span>
          </div>
          <p className="text-2xl font-bold text-success">{data.upCount}</p>
        </div>

        <div className="bg-background-secondary rounded-lg p-4">
          <div className="flex items-center gap-2 text-danger mb-2">
            <TrendingDown className="w-4 h-4" />
            <span className="text-sm">下跌</span>
          </div>
          <p className="text-2xl font-bold text-danger">{data.downCount}</p>
        </div>

        <div className="bg-background-secondary rounded-lg p-4">
          <div className="flex items-center gap-2 text-warning mb-2">
            <Flame className="w-4 h-4" />
            <span className="text-sm">市场热度</span>
          </div>
          <p className="text-2xl font-bold text-warning">78</p>
        </div>
      </div>

      {/* Concept Heat */}
      <div>
        <h3 className="text-sm font-medium text-text-secondary mb-3">概念热度</h3>
        <div className="flex flex-wrap gap-2">
          {data.conceptHeat.map((item) => (
            <div
              key={item.name}
              className="flex items-center gap-2 bg-background-secondary px-3 py-1.5 rounded-full"
            >
              <span className="text-sm">{item.name}</span>
              <span
                className={`text-xs px-1.5 py-0.5 rounded ${
                  item.heat >= 80
                    ? 'bg-primary/20 text-primary'
                    : 'bg-warning/20 text-warning'
                }`}
              >
                {item.heat}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

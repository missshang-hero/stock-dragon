import { Suspense } from 'react'
import { DragonOverview } from '@/components/DragonOverview'
import { DragonList } from '@/components/DragonList'
import { InsiderList } from '@/components/InsiderList'
import { QuickAnalysis } from '@/components/QuickAnalysis'

export default function Home() {
  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold gradient-text">
            股票龙头战法系统
          </h1>
          <p className="text-text-secondary text-sm mt-1">
            游资动向 · 龙虎榜数据 · 智能分析
          </p>
        </div>
      </div>

      {/* Quick Analysis */}
      <Suspense fallback={<div className="h-32 bg-background-card rounded-xl animate-pulse" />}>
        <QuickAnalysis />
      </Suspense>

      {/* Dragon Overview */}
      <Suspense fallback={<div className="h-48 bg-background-card rounded-xl animate-pulse" />}>
        <DragonOverview />
      </Suspense>

      {/* Main Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {/* Today's Dragon List */}
        <div className="bg-background-card rounded-xl p-4 border border-border">
          <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-primary hot-pulse"></span>
            今日龙头股
          </h2>
          <DragonList />
        </div>

        {/* Insider Movement */}
        <div className="bg-background-card rounded-xl p-4 border border-border">
          <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-warning"></span>
            游资动向
          </h2>
          <InsiderList />
        </div>
      </div>
    </div>
  )
}

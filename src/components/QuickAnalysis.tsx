'use client'

import { useState } from 'react'
import { Search, TrendingUp, Lightbulb, AlertTriangle } from 'lucide-react'
import { useRouter } from 'next/navigation'

export function QuickAnalysis() {
  const [searchCode, setSearchCode] = useState('')
  const router = useRouter()

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (searchCode.trim()) {
      router.push(`/analysis?code=${searchCode.trim()}`)
    }
  }

  const tips = [
    {
      icon: TrendingUp,
      text: '新能源板块今日资金净流入超20亿',
      color: 'text-success',
    },
    {
      icon: Lightbulb,
      text: '陈小群买入平安银行，关注跟风机会',
      color: 'text-warning',
    },
    {
      icon: AlertTriangle,
      text: '指数处于高位，注意控制仓位',
      color: 'text-danger',
    },
  ]

  const [activeTip] = useState(tips[Math.floor(Math.random() * tips.length)])

  return (
    <div className="bg-background-card rounded-xl p-4 border border-border">
      {/* Search */}
      <form onSubmit={handleSearch} className="mb-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-text-muted" />
          <input
            type="text"
            value={searchCode}
            onChange={(e) => setSearchCode(e.target.value)}
            placeholder="输入股票代码查询 (如: 000001)"
            className="w-full pl-10 pr-4 py-3 bg-background-secondary border border-border rounded-lg text-text placeholder-text-muted focus:outline-none focus:border-primary transition-colors"
          />
        </div>
      </form>

      {/* Quick Tip */}
      <div className="flex items-start gap-3 p-3 bg-background-secondary rounded-lg">
        <activeTip.icon className={`w-5 h-5 mt-0.5 ${activeTip.color}`} />
        <div>
          <p className="text-sm text-text-secondary">{activeTip.text}</p>
        </div>
      </div>
    </div>
  )
}

'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Search, TrendingUp, TrendingDown } from 'lucide-react'
import { formatNumber, formatPercent, getStockColor } from '@/lib/utils'

// 模拟搜索结果
const mockSearchResults = [
  { code: '000001', name: '平安银行', price: 12.56, change: 0.89, changePercent: 7.62 },
  { code: '000002', name: '万科A', price: 8.23, change: -0.15, changePercent: -1.79 },
  { code: '600000', name: '浦发银行', price: 7.89, change: 0.12, changePercent: 1.55 },
  { code: '600519', name: '贵州茅台', price: 1689.32, change: -23.45, changePercent: -1.37 },
  { code: '300750', name: '宁德时代', price: 198.45, change: 12.34, changePercent: 6.63 },
  { code: '002594', name: '比亚迪', price: 256.78, change: 8.92, changePercent: 3.60 },
  { code: '601318', name: '中国平安', price: 48.23, change: 1.23, changePercent: 2.62 },
  { code: '000858', name: '五粮液', price: 156.78, change: 2.34, changePercent: 1.52 },
]

export default function SearchPage() {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState<typeof mockSearchResults>([])
  const [searched, setSearched] = useState(false)

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (!query.trim()) return

    setSearched(true)
    // 简单搜索过滤
    const filtered = mockSearchResults.filter(
      (s) =>
        s.code.includes(query) ||
        s.name.includes(query) ||
        s.name.toLowerCase().includes(query.toLowerCase())
    )
    setResults(filtered.length > 0 ? filtered : mockSearchResults.slice(0, 4))
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold gradient-text">股票搜索</h1>
        <p className="text-text-secondary mt-1">搜索股票代码或名称</p>
      </div>

      {/* Search Form */}
      <form onSubmit={handleSearch}>
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-text-muted" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="输入股票代码或名称..."
            className="w-full pl-12 pr-4 py-4 bg-background-card border border-border rounded-xl text-lg focus:outline-none focus:border-primary transition-colors"
            autoFocus
          />
        </div>
      </form>

      {/* Results */}
      {searched && (
        <div className="space-y-2">
          <h2 className="text-lg font-semibold mb-4">
            搜索结果 ({results.length})
          </h2>
          {results.length === 0 ? (
            <p className="text-center text-text-secondary py-8">
              未找到相关股票
            </p>
          ) : (
            results.map((stock) => (
              <Link
                key={stock.code}
                href={`/analysis?code=${stock.code}`}
                className="flex items-center gap-4 p-4 bg-background-card rounded-xl border border-border hover:border-primary/30 transition-colors card-hover"
              >
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold">{stock.name}</span>
                    <span className="text-sm text-text-muted font-mono">
                      {stock.code}
                    </span>
                  </div>
                </div>

                <div className="text-right">
                  <p className="font-mono font-semibold">
                    {stock.price.toFixed(2)}
                  </p>
                  <p className={`text-sm font-mono ${getStockColor(stock.change)}`}>
                    {stock.change > 0 ? '+' : ''}
                    {stock.change.toFixed(2)} ({formatPercent(stock.changePercent)})
                  </p>
                </div>

                {stock.change > 0 ? (
                  <TrendingUp className="w-5 h-5 text-success" />
                ) : (
                  <TrendingDown className="w-5 h-5 text-danger" />
                )}
              </Link>
            ))
          )}
        </div>
      )}

      {/* Hot Stocks */}
      {!searched && (
        <div>
          <h2 className="text-lg font-semibold mb-4">热门股票</h2>
          <div className="space-y-2">
            {mockSearchResults.slice(0, 5).map((stock) => (
              <Link
                key={stock.code}
                href={`/analysis?code=${stock.code}`}
                className="flex items-center gap-4 p-4 bg-background-card rounded-xl border border-border hover:border-primary/30 transition-colors card-hover"
              >
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold">{stock.name}</span>
                    <span className="text-sm text-text-muted font-mono">
                      {stock.code}
                    </span>
                  </div>
                </div>

                <div className="text-right">
                  <p className="font-mono font-semibold">
                    {stock.price.toFixed(2)}
                  </p>
                  <p className={`text-sm font-mono ${getStockColor(stock.change)}`}>
                    {formatPercent(stock.changePercent)}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

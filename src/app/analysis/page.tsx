'use client'

import { useSearchParams } from 'next/navigation'
import useSWR from 'swr'
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts'
import { TrendingUp, TrendingDown, DollarSign, BarChart2, Activity, AlertCircle } from 'lucide-react'
import { formatNumber, formatPercent, formatCurrency, getStockColor } from '@/lib/utils'
import type { Stock } from '@/types'

const fetcher = (url: string) => fetch(url).then((res) => res.json())

// 模拟K线数据
const generateKLineData = (stock: Stock) => {
  const data = []
  let price = stock.open
  for (let i = 0; i < 30; i++) {
    const change = (Math.random() - 0.5) * price * 0.05
    price += change
    data.push({
      date: `${i + 1}日`,
      price: parseFloat(price.toFixed(2)),
      volume: Math.floor(Math.random() * 10000000),
    })
  }
  return data
}

export default function AnalysisPage() {
  const searchParams = useSearchParams()
  const code = searchParams.get('code') || '000001'

  const { data: stock, isLoading, error } = useSWR<Stock>(
    `/api/stock/${code}`,
    fetcher
  )

  if (isLoading) {
    return (
      <div className="animate-pulse space-y-4">
        <div className="h-8 bg-background-card rounded w-1/3"></div>
        <div className="h-64 bg-background-card rounded-xl"></div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="h-24 bg-background-card rounded-lg"></div>
          ))}
        </div>
      </div>
    )
  }

  if (error || !stock) {
    return (
      <div className="flex flex-col items-center justify-center h-64 text-text-secondary">
        <AlertCircle className="w-12 h-12 mb-4" />
        <p>无法加载股票数据</p>
      </div>
    )
  }

  const chartData = generateKLineData(stock)
  const isUp = stock.change > 0

  // 投资建议
  const getAdvice = () => {
    if (stock.changePercent > 7) {
      return {
        type: 'danger',
        title: '风险提示',
        content: '涨幅过大，注意短期回调风险，建议观望',
      }
    }
    if (stock.changePercent > 3) {
      return {
        type: 'warning',
        title: '谨慎操作',
        content: '涨幅较高，建议等待回调后再考虑介入',
      }
    }
    if (stock.changePercent > 0 && stock.changePercent <= 3) {
      return {
        type: 'success',
        title: '建议关注',
        content: '涨幅适中，可适当关注回调机会',
      }
    }
    if (stock.changePercent < -5) {
      return {
        type: 'success',
        title: '低吸机会',
        content: '跌幅较大，可考虑分批低吸',
      }
    }
    return {
      type: 'normal',
      title: '建议观望',
      content: '波动适中，建议等待更好时机',
    }
  }

  const advice = getAdvice()

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-bold">{stock.name}</h1>
            <span className="text-text-secondary font-mono">{stock.code}</span>
          </div>
          <p className="text-text-secondary mt-1">
            {isUp ? '上证A股' : '深证A股'}
          </p>
        </div>
        <div className="flex items-center gap-4">
          <div className="text-right">
            <p className="text-3xl font-bold font-mono">{stock.price.toFixed(2)}</p>
            <p className={`text-lg font-mono ${getStockColor(stock.change)}`}>
              {stock.change > 0 ? '+' : ''}
              {stock.change.toFixed(2)} ({formatPercent(stock.changePercent)})
            </p>
          </div>
          <div
            className={`w-12 h-12 rounded-lg flex items-center justify-center ${
              isUp ? 'bg-success/20' : 'bg-danger/20'
            }`}
          >
            {isUp ? (
              <TrendingUp className="w-6 h-6 text-success" />
            ) : (
              <TrendingDown className="w-6 h-6 text-danger" />
            )}
          </div>
        </div>
      </div>

      {/* Chart */}
      <div className="bg-background-card rounded-xl p-4 border border-border">
        <h2 className="text-lg font-semibold mb-4">30日走势图</h2>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#2a2a4a" />
              <XAxis
                dataKey="date"
                stroke="#8b8b8b"
                tick={{ fontSize: 10 }}
                interval={4}
              />
              <YAxis
                stroke="#8b8b8b"
                tick={{ fontSize: 10 }}
                domain={['auto', 'auto']}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#1a1a2e',
                  border: '1px solid #2a2a4a',
                  borderRadius: '8px',
                }}
                labelStyle={{ color: '#eaeaea' }}
              />
              <Line
                type="monotone"
                dataKey="price"
                stroke={isUp ? '#00d26a' : '#ff4757'}
                strokeWidth={2}
                dot={false}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-background-card rounded-lg p-4 border border-border">
          <div className="flex items-center gap-2 text-text-secondary mb-2">
            <BarChart2 className="w-4 h-4" />
            <span className="text-sm">成交量</span>
          </div>
          <p className="text-xl font-semibold font-mono">
            {formatCurrency(stock.volume)}
          </p>
        </div>
        <div className="bg-background-card rounded-lg p-4 border border-border">
          <div className="flex items-center gap-2 text-text-secondary mb-2">
            <DollarSign className="w-4 h-4" />
            <span className="text-sm">成交额</span>
          </div>
          <p className="text-xl font-semibold font-mono">
            {formatCurrency(stock.amount)}
          </p>
        </div>
        <div className="bg-background-card rounded-lg p-4 border border-border">
          <div className="flex items-center gap-2 text-text-secondary mb-2">
            <Activity className="w-4 h-4" />
            <span className="text-sm">振幅</span>
          </div>
          <p className="text-xl font-semibold font-mono">
            {stock.amplitude.toFixed(2)}%
          </p>
        </div>
        <div className="bg-background-card rounded-lg p-4 border border-border">
          <div className="flex items-center gap-2 text-text-secondary mb-2">
            <TrendingUp className="w-4 h-4" />
            <span className="text-sm">换手率</span>
          </div>
          <p className="text-xl font-semibold font-mono">
            {stock.turnover.toFixed(2)}%
          </p>
        </div>
      </div>

      {/* Price Range */}
      <div className="bg-background-card rounded-xl p-4 border border-border">
        <h2 className="text-lg font-semibold mb-4">价格区间</h2>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <p className="text-text-secondary text-sm mb-1">最高</p>
            <p className="text-xl font-semibold text-danger">
              {stock.high.toFixed(2)}
            </p>
          </div>
          <div>
            <p className="text-text-secondary text-sm mb-1">最低</p>
            <p className="text-xl font-semibold text-success">
              {stock.low.toFixed(2)}
            </p>
          </div>
          <div>
            <p className="text-text-secondary text-sm mb-1">开盘</p>
            <p className="text-xl font-semibold">{stock.open.toFixed(2)}</p>
          </div>
          <div>
            <p className="text-text-secondary text-sm mb-1">昨收</p>
            <p className="text-xl font-semibold">{stock.close.toFixed(2)}</p>
          </div>
        </div>
      </div>

      {/* AI Analysis */}
      <div
        className={`rounded-xl p-4 border ${
          advice.type === 'danger'
            ? 'bg-danger/10 border-danger/30'
            : advice.type === 'warning'
            ? 'bg-warning/10 border-warning/30'
            : advice.type === 'success'
            ? 'bg-success/10 border-success/30'
            : 'bg-background-card border-border'
        }`}
      >
        <h2 className="text-lg font-semibold mb-3">{advice.title}</h2>
        <p className="text-text-secondary">{advice.content}</p>
      </div>
    </div>
  )
}

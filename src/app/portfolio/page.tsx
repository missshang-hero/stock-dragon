'use client'

import { useState, useEffect } from 'react'
import useSWR from 'swr'
import { TrendingUp, TrendingDown, PieChart, Wallet, Activity, Plus, ArrowUpRight, ArrowDownRight } from 'lucide-react'
import { formatCurrency, formatPercent, getStockColor } from '@/lib/utils'
import { usePortfolioStore } from '@/store/portfolio'

const fetcher = (url: string) => fetch(url).then((res) => res.json())

interface RealtimeStock {
  code: string
  name: string
  price: number
  change: number
  changePercent: number
}

export default function PortfolioPage() {
  const { portfolios, updatePrices } = usePortfolioStore()
  const [selectedPortfolio, setSelectedPortfolio] = useState(portfolios[0]?.id || '')
  
  // 获取实时行情
  const { data: realtimeData } = useSWR<{ stocks: RealtimeStock[] }>(
    '/api/stocks/realtime',
    fetcher,
    { refreshInterval: 10000 } // 10秒刷新
  )

  // 更新持仓价格
  useEffect(() => {
    if (realtimeData?.stocks) {
      const prices: Record<string, number> = {}
      realtimeData.stocks.forEach((stock) => {
        prices[stock.code] = stock.price
      })
      updatePrices(prices)
    }
  }, [realtimeData, updatePrices])

  const portfolio = portfolios.find((p) => p.id === selectedPortfolio)
  if (!portfolio) return null

  // 计算收益率
  const totalReturn = portfolio.totalValue - portfolio.initialCapital
  const totalReturnPercent = (totalReturn / portfolio.initialCapital) * 100

  // 计算今日涨跌
  const todayReturn = portfolio.positions.reduce((sum, pos) => {
    const stock = realtimeData?.stocks.find((s) => s.code === pos.code)
    if (stock) {
      return sum + (stock.change * pos.shares)
    }
    return sum
  }, 0)

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold gradient-text">投资组合</h1>
          <p className="text-text-secondary mt-1">量化交易模拟系统</p>
        </div>
        <div className="text-sm text-text-muted">
          数据更新: {realtimeData?.stocks ? new Date().toLocaleTimeString() : '--'}
        </div>
      </div>

      {/* Portfolio Selector */}
      <div className="flex gap-2 overflow-x-auto pb-2">
        {portfolios.map((p) => (
          <button
            key={p.id}
            onClick={() => setSelectedPortfolio(p.id)}
            className={`px-4 py-2 rounded-lg whitespace-nowrap transition-colors ${
              selectedPortfolio === p.id
                ? 'bg-primary text-white'
                : 'bg-background-card text-text-secondary hover:text-text'
            }`}
          >
            {p.name}
          </button>
        ))}
      </div>

      {/* Portfolio Summary */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-background-card rounded-xl p-4 border border-border">
          <div className="flex items-center gap-2 text-text-secondary mb-2">
            <Wallet className="w-4 h-4" />
            <span className="text-sm">初始资金</span>
          </div>
          <p className="text-xl font-semibold font-mono">{formatCurrency(portfolio.initialCapital)}</p>
        </div>

        <div className="bg-background-card rounded-xl p-4 border border-border">
          <div className="flex items-center gap-2 text-text-secondary mb-2">
            <PieChart className="w-4 h-4" />
            <span className="text-sm">总市值</span>
          </div>
          <p className="text-xl font-semibold font-mono">{formatCurrency(portfolio.totalValue)}</p>
        </div>

        <div className="bg-background-card rounded-xl p-4 border border-border">
          <div className="flex items-center gap-2 text-text-secondary mb-2">
            <Activity className="w-4 h-4" />
            <span className="text-sm">可用资金</span>
          </div>
          <p className="text-xl font-semibold font-mono">{formatCurrency(portfolio.currentCapital)}</p>
        </div>

        <div className="bg-background-card rounded-xl p-4 border border-border">
          <div className="flex items-center gap-2 text-text-secondary mb-2">
            {totalReturn >= 0 ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
            <span className="text-sm">总收益</span>
          </div>
          <p className={`text-xl font-semibold font-mono ${getStockColor(totalReturn)}`}>
            {totalReturn >= 0 ? '+' : ''}{formatCurrency(totalReturn)} ({formatPercent(totalReturnPercent)})
          </p>
        </div>
      </div>

      {/* Today's Return */}
      <div className={`rounded-xl p-4 border ${todayReturn >= 0 ? 'bg-success/10 border-success/30' : 'bg-danger/10 border-danger/30'}`}>
        <div className="flex items-center justify-between">
          <span className="text-text-secondary">今日涨跌</span>
          <span className={`text-lg font-semibold font-mono ${getStockColor(todayReturn)}`}>
            {todayReturn >= 0 ? '+' : ''}{formatCurrency(todayReturn)}
          </span>
        </div>
      </div>

      {/* Positions */}
      <div className="bg-background-card rounded-xl p-4 border border-border">
        <h2 className="text-lg font-semibold mb-4">持仓明细</h2>
        
        {portfolio.positions.length === 0 ? (
          <div className="text-center py-8 text-text-secondary">
            <p>暂无持仓</p>
            <p className="text-sm mt-1">点击下方按钮买入股票</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="text-left text-text-secondary text-sm border-b border-border">
                  <th className="pb-3 font-medium">股票</th>
                  <th className="pb-3 font-medium text-right">持仓</th>
                  <th className="pb-3 font-medium text-right">成本</th>
                  <th className="pb-3 font-medium text-right">现价</th>
                  <th className="pb-3 font-medium text-right">市值</th>
                  <th className="pb-3 font-medium text-right">盈亏</th>
                  <th className="pb-3 font-medium text-right">仓位</th>
                </tr>
              </thead>
              <tbody>
                {portfolio.positions.map((position) => {
                  const stock = realtimeData?.stocks.find((s) => s.code === position.code)
                  return (
                    <tr key={position.code} className="border-b border-border/50">
                      <td className="py-3">
                        <div className="flex items-center gap-2">
                          <span className="font-medium">{position.name}</span>
                          <span className="text-xs text-text-muted">{position.code}</span>
                        </div>
                        {stock && (
                          <div className={`text-xs ${getStockColor(stock.change)}`}>
                            {stock.change >= 0 ? '+' : ''}{stock.change.toFixed(2)} ({formatPercent(stock.changePercent)})
                          </div>
                        )}
                      </td>
                      <td className="py-3 text-right font-mono">{position.shares}</td>
                      <td className="py-3 text-right font-mono">{position.avgCost.toFixed(2)}</td>
                      <td className="py-3 text-right font-mono">
                        {stock ? stock.price.toFixed(2) : position.currentPrice.toFixed(2)}
                      </td>
                      <td className="py-3 text-right font-mono">{formatCurrency(position.marketValue)}</td>
                      <td className="py-3 text-right">
                        <span className={getStockColor(position.profitLoss)}>
                          {position.profitLoss >= 0 ? '+' : ''}{formatCurrency(position.profitLoss)}
                          <br />
                          <span className="text-xs">({formatPercent(position.profitPercent)})</span>
                        </span>
                      </td>
                      <td className="py-3 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <div className="w-16 h-2 bg-background-secondary rounded-full overflow-hidden">
                            <div
                              className={`h-full ${position.weight > 30 ? 'bg-warning' : 'bg-primary'}`}
                              style={{ width: `${position.weight}%` }}
                            />
                          </div>
                          <span className="text-sm font-mono">{position.weight.toFixed(1)}%</span>
                        </div>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Trading Panel */}
      <TradingPanel portfolio={portfolio} realtimeData={realtimeData?.stocks || []} />

      {/* Trade History */}
      <div className="bg-background-card rounded-xl p-4 border border-border">
        <h2 className="text-lg font-semibold mb-4">交易记录</h2>
        
        {portfolio.trades.length === 0 ? (
          <div className="text-center py-8 text-text-secondary">
            <p>暂无交易记录</p>
          </div>
        ) : (
          <div className="space-y-2 max-h-64 overflow-y-auto">
            {portfolio.trades.slice(0, 10).map((trade) => (
              <div key={trade.id} className="flex items-center justify-between p-3 bg-background-secondary rounded-lg">
                <div className="flex items-center gap-3">
                  {trade.type === 'buy' ? (
                    <ArrowUpRight className="w-5 h-5 text-success" />
                  ) : (
                    <ArrowDownRight className="w-5 h-5 text-danger" />
                  )}
                  <div>
                    <span className="font-medium">{trade.name}</span>
                    <span className="text-xs text-text-muted ml-2">{trade.code}</span>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-mono">{trade.shares}股 @{trade.price.toFixed(2)}</p>
                  <p className="text-xs text-text-muted">{new Date(trade.date).toLocaleString()}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

// 交易面板组件
function TradingPanel({ portfolio, realtimeData }: { portfolio: any; realtimeData: RealtimeStock[] }) {
  const { buyStock, sellStock } = usePortfolioStore()
  const [selectedStock, setSelectedStock] = useState('')
  const [shares, setShares] = useState('')
  const [tradeType, setTradeType] = useState<'buy' | 'sell'>('buy')
  const [reason, setReason] = useState('')

  const stock = realtimeData.find((s) => s.code === selectedStock)
  const stockOptions = [
    ...portfolio.positions.map((p: any) => ({ code: p.code, name: p.name })),
    ...realtimeData.filter((s) => !portfolio.positions.find((p: any) => p.code === s.code)).map((s) => ({ code: s.code, name: s.name }))
  ]

  const handleTrade = () => {
    if (!selectedStock || !shares || !stock) return
    
    const numShares = parseInt(shares)
    if (isNaN(numShares) || numShares <= 0) return

    if (tradeType === 'buy') {
      const cost = stock.price * numShares
      if (cost > portfolio.currentCapital) {
        alert('可用资金不足！')
        return
      }
      buyStock(portfolio.id, stock.code, stock.name, stock.price, numShares, reason || '手动买入')
    } else {
      const position = portfolio.positions.find((p: any) => p.code === selectedStock)
      if (!position || numShares > position.shares) {
        alert('持仓不足！')
        return
      }
      sellStock(portfolio.id, stock.code, stock.name, stock.price, numShares, reason || '手动卖出')
    }

    setSelectedStock('')
    setShares('')
    setReason('')
  }

  const estimatedAmount = stock ? (stock.price * (parseInt(shares) || 0)) : 0

  return (
    <div className="bg-background-card rounded-xl p-4 border border-border">
      <h2 className="text-lg font-semibold mb-4">快速交易</h2>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* 交易类型 */}
        <div>
          <label className="block text-sm text-text-secondary mb-2">交易类型</label>
          <div className="flex gap-2">
            <button
              onClick={() => setTradeType('buy')}
              className={`flex-1 py-2 rounded-lg font-medium transition-colors ${
                tradeType === 'buy' ? 'bg-success text-white' : 'bg-background-secondary text-text-secondary'
              }`}
            >
              买入
            </button>
            <button
              onClick={() => setTradeType('sell')}
              className={`flex-1 py-2 rounded-lg font-medium transition-colors ${
                tradeType === 'sell' ? 'bg-danger text-white' : 'bg-background-secondary text-text-secondary'
              }`}
            >
              卖出
            </button>
          </div>
        </div>

        {/* 股票选择 */}
        <div>
          <label className="block text-sm text-text-secondary mb-2">选择股票</label>
          <select
            value={selectedStock}
            onChange={(e) => setSelectedStock(e.target.value)}
            className="w-full px-3 py-2 bg-background-secondary border border-border rounded-lg text-text"
          >
            <option value="">选择股票</option>
            {stockOptions.map((s) => (
              <option key={s.code} value={s.code}>
                {s.name} ({s.code})
              </option>
            ))}
          </select>
        </div>

        {/* 数量 */}
        <div>
          <label className="block text-sm text-text-secondary mb-2">数量(股)</label>
          <input
            type="number"
            value={shares}
            onChange={(e) => setShares(e.target.value)}
            placeholder="输入数量"
            className="w-full px-3 py-2 bg-background-secondary border border-border rounded-lg text-text"
          />
        </div>
      </div>

      {/* 交易理由 */}
      <div className="mt-4">
        <label className="block text-sm text-text-secondary mb-2">交易理由</label>
        <input
          type="text"
          value={reason}
          onChange={(e) => setReason(e.target.value)}
          placeholder="可选：买入/卖出理由"
          className="w-full px-3 py-2 bg-background-secondary border border-border rounded-lg text-text"
        />
      </div>

      {/* 估算 */}
      {stock && shares && (
        <div className="mt-4 p-3 bg-background-secondary rounded-lg">
          <div className="flex justify-between text-sm">
            <span className="text-text-secondary">当前价格</span>
            <span className="font-mono">{stock.price.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-sm mt-1">
            <span className="text-text-secondary">预估金额</span>
            <span className="font-mono">{formatCurrency(estimatedAmount)}</span>
          </div>
        </div>
      )}

      {/* 提交按钮 */}
      <button
        onClick={handleTrade}
        disabled={!selectedStock || !shares || !stock}
        className={`w-full mt-4 py-3 rounded-lg font-medium transition-colors ${
          tradeType === 'buy'
            ? 'bg-success hover:bg-success/80'
            : 'bg-danger hover:bg-danger/80'
        } disabled:opacity-50 disabled:cursor-not-allowed`}
      >
        {tradeType === 'buy' ? '确认买入' : '确认卖出'}
      </button>
    </div>
  )
}

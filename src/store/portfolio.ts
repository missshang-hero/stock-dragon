import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { Portfolio, Position, Trade } from '@/types'

interface PortfolioStore {
  portfolios: Portfolio[]
  addPortfolio: (portfolio: Omit<Portfolio, 'id' | 'createdAt' | 'updatedAt'>) => void
  updatePortfolio: (id: string, updates: Partial<Portfolio>) => void
  deletePortfolio: (id: string) => void
  buyStock: (portfolioId: string, code: string, name: string, price: number, shares: number, reason: string) => void
  sellStock: (portfolioId: string, code: string, name: string, price: number, shares: number, reason: string) => void
  updatePrices: (prices: Record<string, number>) => void
  getPortfolio: (id: string) => Portfolio | undefined
}

// 初始化默认投资组合
const defaultPortfolios: Portfolio[] = [
  {
    id: 'short-term-dragon',
    name: '短线龙头',
    type: 'short',
    description: '聚焦市场龙头股，快进快出，严格止损',
    initialCapital: 1000000,
    currentCapital: 1000000,
    totalValue: 1000000,
    positions: [],
    trades: [],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'long-term-value',
    name: '中长线赛道价值投资',
    type: 'long',
    description: '聚焦优质赛道龙头，长期持有价值投资',
    initialCapital: 1000000,
    currentCapital: 1000000,
    totalValue: 1000000,
    positions: [],
    trades: [],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
]

export const usePortfolioStore = create<PortfolioStore>()(
  persist(
    (set, get) => ({
      portfolios: defaultPortfolios,

      addPortfolio: (portfolio) => {
        const newPortfolio: Portfolio = {
          ...portfolio,
          id: `portfolio-${Date.now()}`,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        }
        set((state) => ({
          portfolios: [...state.portfolios, newPortfolio],
        }))
      },

      updatePortfolio: (id, updates) => {
        set((state) => ({
          portfolios: state.portfolios.map((p) =>
            p.id === id ? { ...p, ...updates, updatedAt: new Date().toISOString() } : p
          ),
        }))
      },

      deletePortfolio: (id) => {
        set((state) => ({
          portfolios: state.portfolios.filter((p) => p.id !== id),
        }))
      },

      buyStock: (portfolioId, code, name, price, shares, reason) => {
        const amount = price * shares
        const trade: Trade = {
          id: `trade-${Date.now()}`,
          code,
          name,
          type: 'buy',
          price,
          shares,
          amount,
          date: new Date().toISOString(),
          reason,
        }

        set((state) => {
          const portfolios = state.portfolios.map((portfolio) => {
            if (portfolio.id !== portfolioId) return portfolio

            // 检查是否已持仓
            const existingPosition = portfolio.positions.find((p) => p.code === code)
            let newPositions: Position[]

            if (existingPosition) {
              // 增持
              const totalShares = existingPosition.shares + shares
              const totalCost = existingPosition.avgCost * existingPosition.shares + amount
              const newAvgCost = totalCost / totalShares
              const marketValue = totalShares * price
              const profitLoss = marketValue - totalCost
              const profitPercent = (profitLoss / totalCost) * 100

              newPositions = portfolio.positions.map((p) =>
                p.code === code
                  ? { ...p, shares: totalShares, avgCost: newAvgCost, currentPrice: price, marketValue, profitLoss, profitPercent }
                  : p
              )
            } else {
              // 新建仓位
              const newPosition: Position = {
                code,
                name,
                shares,
                avgCost: price,
                currentPrice: price,
                marketValue: amount,
                profitLoss: 0,
                profitPercent: 0,
                weight: 0,
              }
              newPositions = [...portfolio.positions, newPosition]
            }

            // 计算总市值和权重
            const totalValue = newPositions.reduce((sum, p) => sum + p.marketValue, 0)
            newPositions = newPositions.map((p) => ({
              ...p,
              weight: (p.marketValue / totalValue) * 100,
            }))

            const currentCapital = portfolio.currentCapital - amount
            const totalValueWithCapital = currentCapital + totalValue

            return {
              ...portfolio,
              currentCapital,
              totalValue: totalValueWithCapital,
              positions: newPositions,
              trades: [trade, ...portfolio.trades],
              updatedAt: new Date().toISOString(),
            }
          })
          return { portfolios }
        })
      },

      sellStock: (portfolioId, code, name, price, shares, reason) => {
        const amount = price * shares
        const trade: Trade = {
          id: `trade-${Date.now()}`,
          code,
          name,
          type: 'sell',
          price,
          shares,
          amount,
          date: new Date().toISOString(),
          reason,
        }

        set((state) => {
          const portfolios = state.portfolios.map((portfolio) => {
            if (portfolio.id !== portfolioId) return portfolio

            const existingPosition = portfolio.positions.find((p) => p.code === code)
            if (!existingPosition) return portfolio

            let newPositions: Position[]
            const remainingShares = existingPosition.shares - shares

            if (remainingShares <= 0) {
              // 全部卖出
              newPositions = portfolio.positions.filter((p) => p.code !== code)
            } else {
              // 部分卖出
              const totalCost = existingPosition.avgCost * existingPosition.shares
              const soldCost = existingPosition.avgCost * shares
              const newAvgCost = (totalCost - soldCost) / remainingShares
              const marketValue = remainingShares * price
              const profitLoss = marketValue - (totalCost - soldCost)
              const profitPercent = (profitLoss / (totalCost - soldCost)) * 100

              newPositions = portfolio.positions.map((p) =>
                p.code === code
                  ? { ...p, shares: remainingShares, avgCost: newAvgCost, currentPrice: price, marketValue, profitLoss, profitPercent }
                  : p
              )
            }

            // 计算总市值和权重
            const totalValue = newPositions.reduce((sum, p) => sum + p.marketValue, 0)
            newPositions = newPositions.map((p) => ({
              ...p,
              weight: totalValue > 0 ? (p.marketValue / totalValue) * 100 : 0,
            }))

            const currentCapital = portfolio.currentCapital + amount
            const totalValueWithCapital = currentCapital + totalValue

            return {
              ...portfolio,
              currentCapital,
              totalValue: totalValueWithCapital,
              positions: newPositions,
              trades: [trade, ...portfolio.trades],
              updatedAt: new Date().toISOString(),
            }
          })
          return { portfolios }
        })
      },

      updatePrices: (prices) => {
        set((state) => ({
          portfolios: state.portfolios.map((portfolio) => {
            const newPositions = portfolio.positions.map((position) => {
              const currentPrice = prices[position.code] || position.currentPrice
              const marketValue = position.shares * currentPrice
              const totalCost = position.avgCost * position.shares
              const profitLoss = marketValue - totalCost
              const profitPercent = totalCost > 0 ? (profitLoss / totalCost) * 100 : 0

              return { ...position, currentPrice, marketValue, profitLoss, profitPercent }
            })

            const totalValue = newPositions.reduce((sum, p) => sum + p.marketValue, 0)
            const totalValueWithCapital = portfolio.currentCapital + totalValue
            const updatedPositions = newPositions.map((p) => ({
              ...p,
              weight: totalValue > 0 ? (p.marketValue / totalValue) * 100 : 0,
            }))

            return {
              ...portfolio,
              totalValue: totalValueWithCapital,
              positions: updatedPositions,
            }
          }),
        }))
      },

      getPortfolio: (id) => {
        return get().portfolios.find((p) => p.id === id)
      },
    }),
    {
      name: 'stock-portfolio-storage',
    }
  )
)

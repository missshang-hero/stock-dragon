export interface Stock {
  code: string
  name: string
  price: number
  change: number
  changePercent: number
  volume: number
  amount: number
  amplitude: number
  high: number
  low: number
  open: number
  close: number
  turnover: number
}

export interface DragonStock extends Stock {
  reason: string
  consecutiveDays: number
  heat: number
  concept: string[]
}

export interface Insider {
  name: string
  buy: number
  sell: number
  netBuy: number
  stocks: string[]
}

export interface DragonOverviewData {
  totalCount: number
  upCount: number
  downCount: number
  hotStocks: DragonStock[]
  conceptHeat: { name: string; heat: number }[]
}

export interface KnowledgeArticle {
  id: string
  title: string
  author: string
  tags: string[]
  summary: string
  content: string
  readTime: number
}

export interface InsiderMovement {
  id: string
  name: string
  action: 'buy' | 'sell'
  stocks: { code: string; name: string; amount: number }[]
  date: string
}

// 投资组合
export interface Portfolio {
  id: string
  name: string
  type: 'short' | 'long'  // 短线/中长线
  description: string
  initialCapital: number  // 初始资金
  currentCapital: number  // 当前可用资金
  totalValue: number  // 总市值
  positions: Position[]  // 持仓
  trades: Trade[]  // 交易记录
  createdAt: string
  updatedAt: string
}

export interface Position {
  code: string
  name: string
  shares: number  // 持股数量
  avgCost: number  // 平均成本
  currentPrice: number  // 当前价格
  marketValue: number  // 市值
  profitLoss: number  // 浮动盈亏
  profitPercent: number  // 盈亏比例
  weight: number  // 仓位占比
}

export interface Trade {
  id: string
  code: string
  name: string
  type: 'buy' | 'sell'
  price: number
  shares: number
  amount: number
  date: string
  reason: string
}

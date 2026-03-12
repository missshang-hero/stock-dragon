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

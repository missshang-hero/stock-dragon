import { NextResponse } from 'next/server'
import type { Insider } from '@/types'

// 模拟游资数据
const mockInsiders: Insider[] = [
  {
    name: '陈小群',
    buy: 125600000,
    sell: 23400000,
    netBuy: 102200000,
    stocks: ['平安银行', '宁德时代', '比亚迪'],
  },
  {
    name: '余哥',
    buy: 89700000,
    sell: 45600000,
    netBuy: 44100000,
    stocks: ['贵州茅台', '中国平安', '招商银行'],
  },
  {
    name: '方新侠',
    buy: 67800000,
    sell: 12300000,
    netBuy: 55500000,
    stocks: ['宁德时代', '比亚迪', '长城汽车'],
  },
  {
    name: '作手新一',
    buy: 56700000,
    sell: 34500000,
    netBuy: 22200000,
    stocks: ['三一重工', '中联重科', '徐工机械'],
  },
  {
    name: '炒新族',
    buy: 34500000,
    sell: 56700000,
    netBuy: -22200000,
    stocks: ['新股1', '新股2', '新股3'],
  },
]

export async function GET() {
  await new Promise((resolve) => setTimeout(resolve, 200))
  return NextResponse.json(mockInsiders)
}

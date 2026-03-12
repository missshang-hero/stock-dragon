import { NextResponse } from 'next/server'
import type { Stock } from '@/types'

// 模拟股票数据
const mockStocks: Record<string, Stock> = {
  '000001': {
    code: '000001',
    name: '平安银行',
    price: 12.56,
    change: 0.89,
    changePercent: 7.62,
    volume: 125678900,
    amount: 1567890000,
    amplitude: 8.12,
    high: 12.89,
    low: 11.65,
    open: 11.68,
    close: 12.56,
    turnover: 3.45,
  },
  '600519': {
    code: '600519',
    name: '贵州茅台',
    price: 1689.32,
    change: -23.45,
    changePercent: -1.37,
    volume: 2345678,
    amount: 3987654000,
    amplitude: 2.15,
    high: 1720.0,
    low: 1680.0,
    open: 1712.77,
    close: 1689.32,
    turnover: 0.85,
  },
  '300750': {
    code: '300750',
    name: '宁德时代',
    price: 198.45,
    change: 12.34,
    changePercent: 6.63,
    volume: 56789340,
    amount: 11234560000,
    amplitude: 9.12,
    high: 205.67,
    low: 186.23,
    open: 186.11,
    close: 198.45,
    turnover: 4.23,
  },
}

export async function GET(
  request: Request,
  { params }: { params: { code: string } }
) {
  const { code } = params
  const stock = mockStocks[code]

  if (!stock) {
    // 返回默认模拟数据
    const defaultStock: Stock = {
      code,
      name: '未知股票',
      price: 10.0 + Math.random() * 100,
      change: (Math.random() - 0.5) * 10,
      changePercent: (Math.random() - 0.5) * 10,
      volume: Math.floor(Math.random() * 100000000),
      amount: Math.floor(Math.random() * 1000000000),
      amplitude: Math.random() * 10,
      high: 10 + Math.random() * 100,
      low: 10 + Math.random() * 100,
      open: 10 + Math.random() * 100,
      close: 10 + Math.random() * 100,
      turnover: Math.random() * 5,
    }
    return NextResponse.json(defaultStock)
  }

  return NextResponse.json(stock)
}

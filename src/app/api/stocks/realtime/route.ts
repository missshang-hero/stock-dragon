import { NextResponse } from 'next/server'

// 东方财富实时行情接口
const EAST_MONEY_API = 'https://push2.eastmoney.com/api/qt/stock/get'

// 股票列表
const STOCKS = [
  { code: '000001', name: '平安银行' },
  { code: '600519', name: '贵州茅台' },
  { code: '300750', name: '宁德时代' },
  { code: '002594', name: '比亚迪' },
  { code: '601318', name: '中国平安' },
  { code: '600036', name: '招商银行' },
  { code: '000858', name: '五粮液' },
  { code: '601888', name: '中国中免' },
  { code: '300059', name: '东方财富' },
  { code: '002475', name: '立讯精密' },
  { code: '600900', name: '长江电力' },
  { code: '601012', name: '隆基绿能' },
  { code: '002230', name: '科大讯飞' },
  { code: '688981', name: '中芯国际' },
  { code: '300498', name: '温氏股份' },
]

export async function GET() {
  try {
    const stockCodes = STOCKS.map(s => `${s.code.substring(0, 6)}.1`).join(',')
    
    const url = `${EAST_MONEY_API}?secids=${stockCodes}&fields=f43,f44,f45,f46,f47,f48,f50,f51,f52,f55,f57,f58,f59,f60,f116,f117,f162,f167,f168,f169,f170,f171,f173,f177&ut=fedcabc9e833b2f7d2a9c8c8c8c8c8c`
    
    const response = await fetch(url, {
      headers: {
        'Referer': 'https://quote.eastmoney.com/',
        'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
      }
    })

    if (!response.ok) {
      throw new Error('Failed to fetch data')
    }

    const data = await response.json()
    
    if (!data.data || !data.data.diff) {
      return NextResponse.json({ stocks: [] })
    }

    const stocks = data.data.diff.map((item: any, index: number) => {
      const stockInfo = STOCKS[index] || { code: '', name: '未知' }
      return {
        code: stockInfo.code,
        name: stockInfo.name,
        price: item.f43 / 1000,  // 最新价
        change: item.f170 / 1000,  // 涨跌额
        changePercent: item.f170 / 1000 / (item.f43 / 1000 - item.f170 / 1000) * 100,  // 涨跌幅
        volume: item.f45,  // 成交量
        amount: item.f46,  // 成交额
        amplitude: item.f167 / 1000,  // 振幅
        high: item.f44 / 1000,  // 最高
        low: item.f45 / 1000,  // 最低
        open: item.f171 / 1000,  // 开盘
        close: (item.f43 / 1000) - (item.f170 / 1000),  // 昨收
        turnover: item.f168 / 100,  // 换手率
        marketCap: item.f116 / 100000000,  // 总市值(亿)
        pe: item.f162 / 100,  // 市盈率
      }
    })

    return NextResponse.json({
      stocks,
      updateTime: new Date().toISOString()
    })
  } catch (error) {
    console.error('Error fetching stock data:', error)
    return NextResponse.json({ stocks: [], error: 'Failed to fetch data' }, { status: 500 })
  }
}

'use client'

import Link from 'next/link'
import { Dragon, ChevronRight, BookOpen, Users, TrendingUp, Target } from 'lucide-react'

const dragonMasters = [
  {
    id: 'chenxiaoqun',
    name: '陈小群',
    title: '首板战法创始人',
    avatar: 'CQ',
    color: 'bg-primary',
    tags: ['首板', '打板', '龙头'],
    description: '擅长首板介入，精通情绪周期，专注于龙头股的识别与操作。',
    strategies: ['首板战法', '龙头战法', '情绪周期判断'],
  },
  {
    id: 'yuge',
    name: '余哥',
    title: '低吸战法大师',
    avatar: 'YG',
    color: 'bg-success',
    tags: ['低吸', '波段', '中线'],
    description: '注重确定性，强调宁可错过不要做错，擅长在关键支撑位低吸。',
    strategies: ['低吸战法', '半路板战法', '仓位管理'],
  },
  {
    id: 'fangxinxia',
    name: '方新侠',
    title: '趋势为王',
    avatar: 'FX',
    color: 'bg-warning',
    tags: ['趋势', '波段', '中线'],
    description: '趋势交易的践行者，顺势而为，在上升趋势中持股不动。',
    strategies: ['趋势为王', '均线战法', '突破买入'],
  },
  {
    id: 'zuoshouxinyi',
    name: '作手新一',
    title: '新能源猎手',
    avatar: 'ZX',
    color: 'bg-blue-500',
    tags: ['新能源', '趋势', '成长股'],
    description: '专注于新能源板块，擅长挖掘行业龙头，长期跟踪优质成长股。',
    strategies: ['行业轮动', '成长股投资', '产业趋势'],
  },
]

export default function DragonsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold gradient-text">龙头战法</h1>
        <p className="text-text-secondary mt-1">学习顶级游资的战法体系</p>
      </div>

      {/* Intro */}
      <div className="bg-background-card rounded-xl p-6 border border-border">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center">
            <Dragon className="w-6 h-6 text-primary" />
          </div>
          <div>
            <h2 className="text-lg font-semibold mb-2">什么是龙头战法？</h2>
            <p className="text-text-secondary text-sm leading-relaxed">
              龙头战法是短线交易的核心流派，通过识别市场中最具影响力的领涨股票，
              在其启动初期介入，获取超额收益。龙头股通常具备以下特征：率先涨停、
              带动板块、换手充分、人气极高。掌握龙头战法需要深入理解情绪周期、
              资金流向和盘口语言。
            </p>
          </div>
        </div>
      </div>

      {/* Master List */}
      <div>
        <h2 className="text-lg font-semibold mb-4">顶级游资</h2>
        <div className="grid gap-4">
          {dragonMasters.map((master) => (
            <div
              key={master.id}
              className="bg-background-card rounded-xl p-4 border border-border hover:border-primary/30 transition-colors card-hover"
            >
              <div className="flex items-start gap-4">
                <div
                  className={`w-14 h-14 rounded-xl ${master.color} flex items-center justify-center text-white font-bold text-lg`}
                >
                  {master.avatar}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-semibold">{master.name}</h3>
                    <span className="text-sm text-text-muted">{master.title}</span>
                  </div>
                  <p className="text-sm text-text-secondary mb-3">
                    {master.description}
                  </p>
                  <div className="flex flex-wrap gap-2 mb-3">
                    {master.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-0.5 bg-background-secondary text-text-secondary text-xs rounded"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {master.strategies.map((strategy) => (
                      <span
                        key={strategy}
                        className="px-3 py-1 bg-primary/10 text-primary text-xs rounded-full"
                      >
                        {strategy}
                      </span>
                    ))}
                  </div>
                </div>
                <ChevronRight className="w-5 h-5 text-text-muted" />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Core Concepts */}
      <div className="bg-background-card rounded-xl p-6 border border-border">
        <h2 className="text-lg font-semibold mb-4">核心战法要点</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="text-center p-4 bg-background-secondary rounded-lg">
            <Target className="w-8 h-8 text-primary mx-auto mb-2" />
            <h3 className="font-medium mb-1">选股逻辑</h3>
            <p className="text-xs text-text-secondary">龙头股识别</p>
          </div>
          <div className="text-center p-4 bg-background-secondary rounded-lg">
            <TrendingUp className="w-8 h-8 text-success mx-auto mb-2" />
            <h3 className="font-medium mb-1">买入时机</h3>
            <p className="text-xs text-text-secondary">首板/二板/分歧转一致</p>
          </div>
          <div className="text-center p-4 bg-background-secondary rounded-lg">
            <Users className="w-8 h-8 text-warning mx-auto mb-2" />
            <h3 className="font-medium mb-1">情绪判断</h3>
            <p className="text-xs text-text-secondary">冰点/回暖/高潮/退潮</p>
          </div>
          <div className="text-center p-4 bg-background-secondary rounded-lg">
            <BookOpen className="w-8 h-8 text-blue-500 mx-auto mb-2" />
            <h3 className="font-medium mb-1">纪律执行</h3>
            <p className="text-xs text-text-secondary">止损/止盈/仓位管理</p>
          </div>
        </div>
      </div>

      {/* CTA */}
      <Link
        href="/knowledge"
        className="flex items-center justify-center gap-2 p-4 bg-primary rounded-xl text-white font-medium hover:bg-primary-hover transition-colors"
      >
        <BookOpen className="w-5 h-5" />
        <span>开始学习战法</span>
      </Link>
    </div>
  )
}

'use client'

import { useState } from 'react'
import useSWR from 'swr'
import { BookOpen, Clock, User, Tag, ChevronRight } from 'lucide-react'
import type { KnowledgeArticle } from '@/types'

const fetcher = (url: string) => fetch(url).then((res) => res.json())

export default function KnowledgePage() {
  const { data: articles, isLoading } = useSWR<KnowledgeArticle[]>(
    '/api/knowledge',
    fetcher
  )
  const [selectedArticle, setSelectedArticle] = useState<KnowledgeArticle | null>(
    null
  )

  if (isLoading) {
    return (
      <div className="space-y-4">
        {[1, 2, 3].map((i) => (
          <div
            key={i}
            className="h-32 bg-background-card rounded-xl animate-pulse"
          ></div>
        ))}
      </div>
    )
  }

  if (selectedArticle) {
    return (
      <div className="animate-fade-in">
        <button
          onClick={() => setSelectedArticle(null)}
          className="mb-4 text-text-secondary hover:text-primary transition-colors"
        >
          ← 返回列表
        </button>

        <article className="bg-background-card rounded-xl p-6 border border-border">
          <h1 className="text-2xl font-bold mb-4">{selectedArticle.title}</h1>

          <div className="flex flex-wrap gap-4 text-sm text-text-secondary mb-6">
            <div className="flex items-center gap-1">
              <User className="w-4 h-4" />
              <span>{selectedArticle.author}</span>
            </div>
            <div className="flex items-center gap-1">
              <Clock className="w-4 h-4" />
              <span>{selectedArticle.readTime} 分钟阅读</span>
            </div>
          </div>

          <div className="flex flex-wrap gap-2 mb-6">
            {selectedArticle.tags.map((tag) => (
              <span
                key={tag}
                className="px-2 py-1 bg-primary/20 text-primary text-xs rounded"
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="prose prose-invert max-w-none">
            {selectedArticle.content.split('\n').map((line, i) => {
              if (line.startsWith('## ')) {
                return (
                  <h2 key={i} className="text-xl font-bold mt-6 mb-3">
                    {line.replace('## ', '')}
                  </h2>
                )
              }
              if (line.startsWith('### ')) {
                return (
                  <h3 key={i} className="text-lg font-semibold mt-4 mb-2">
                    {line.replace('### ', '')}
                  </h3>
                )
              }
              if (line.startsWith('- ')) {
                return (
                  <li key={i} className="ml-4 text-text-secondary">
                    {line.replace('- ', '')}
                  </li>
                )
              }
              if (line.trim()) {
                return (
                  <p key={i} className="text-text-secondary mb-2">
                    {line}
                  </p>
                )
              }
              return null
            })}
          </div>
        </article>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      <div className="mb-6">
        <h1 className="text-2xl font-bold gradient-text">游资知识库</h1>
        <p className="text-text-secondary mt-1">
          整合陈小群、余哥、方新侠等顶级游资的战法体系
        </p>
      </div>

      <div className="grid gap-4">
        {articles?.map((article) => (
          <button
            key={article.id}
            onClick={() => setSelectedArticle(article)}
            className="text-left p-4 bg-background-card rounded-xl border border-border hover:border-primary/50 transition-colors card-hover"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1">
                <h2 className="font-semibold mb-2 flex items-center gap-2">
                  <BookOpen className="w-4 h-4 text-primary" />
                  {article.title}
                </h2>
                <p className="text-sm text-text-secondary mb-3">
                  {article.summary}
                </p>
                <div className="flex flex-wrap items-center gap-3 text-xs text-text-muted">
                  <span className="flex items-center gap-1">
                    <User className="w-3 h-3" />
                    {article.author}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {article.readTime} 分钟
                  </span>
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-text-muted" />
            </div>

            <div className="flex flex-wrap gap-2 mt-3">
              {article.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-2 py-0.5 bg-background-secondary text-text-secondary text-xs rounded"
                >
                  {tag}
                </span>
              ))}
            </div>
          </button>
        ))}
      </div>
    </div>
  )
}

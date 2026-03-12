'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'
import {
  Home,
  Dragon,
  List,
  Users,
  Search,
  TrendingUp,
  BookOpen,
} from 'lucide-react'

const navItems = [
  { href: '/', label: '首页', icon: Home },
  { href: '/dragons', label: '龙头战法', icon: Dragon },
  { href: '/dragon-list', label: '龙头股', icon: List },
  { href: '/insider', label: '游资动向', icon: Users },
  { href: '/analysis', label: '个股分析', icon: TrendingUp },
  { href: '/knowledge', label: '知识库', icon: BookOpen },
  { href: '/search', label: '搜索', icon: Search },
]

export function Navbar() {
  const pathname = usePathname()

  return (
    <nav className="lg:hidden fixed bottom-0 left-0 right-0 bg-background-secondary border-t border-border mobile-nav z-50">
      <div className="flex justify-around items-center h-16">
        {navItems.slice(0, 5).map((item) => {
          const isActive = pathname === item.href
          const Icon = item.icon
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                'flex flex-col items-center justify-center flex-1 py-2 transition-colors',
                isActive ? 'text-primary' : 'text-text-secondary hover:text-text'
              )}
            >
              <Icon className="w-5 h-5" />
              <span className="text-xs mt-1">{item.label}</span>
            </Link>
          )
        })}
      </div>
    </nav>
  )
}

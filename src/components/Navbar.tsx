import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'
import {
  Home,
  Dragon,
  List,
  Users,
  Search,
  Settings,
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

export function Sidebar() {
  const pathname = usePathname()

  return (
    <aside className="fixed left-0 top-0 h-screen w-64 bg-background-secondary border-r border-border overflow-y-auto">
      {/* Logo */}
      <div className="p-6 border-b border-border">
        <Link href="/" className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center">
            <Dragon className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="font-bold text-lg">龙头战法</h1>
            <p className="text-xs text-text-secondary">Stock Dragon</p>
          </div>
        </Link>
      </div>

      {/* Navigation */}
      <nav className="p-4 space-y-1">
        {navItems.map((item) => {
          const isActive = pathname === item.href
          const Icon = item.icon
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                'flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200',
                isActive
                  ? 'bg-primary/10 text-primary'
                  : 'text-text-secondary hover:bg-background-card hover:text-text'
              )}
            >
              <Icon className="w-5 h-5" />
              <span className="font-medium">{item.label}</span>
              {isActive && (
                <span className="ml-auto w-1.5 h-1.5 rounded-full bg-primary"></span>
              )}
            </Link>
          )
        })}
      </nav>

      {/* Bottom Section */}
      <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-border">
        <Link
          href="/settings"
          className="flex items-center gap-3 px-4 py-3 rounded-lg text-text-secondary hover:bg-background-card hover:text-text transition-colors"
        >
          <Settings className="w-5 h-5" />
          <span className="font-medium">设置</span>
        </Link>
      </div>
    </aside>
  )
}

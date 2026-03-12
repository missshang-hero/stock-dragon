import type { Metadata } from 'next'
import './globals.css'
import { Navbar } from '@/components/Navbar'
import { Sidebar } from '@/components/Sidebar'

export const metadata: Metadata = {
  title: '股票龙头战法系统',
  description: '整合游资知识体系、龙虎榜数据分析、股票投资价值分析',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="zh-CN">
      <body className="min-h-screen bg-background">
        <div className="flex min-h-screen">
          {/* Desktop Sidebar */}
          <div className="hidden lg:block">
            <Sidebar />
          </div>
          
          {/* Main Content */}
          <div className="flex-1 flex flex-col min-h-screen lg:ml-64">
            <Navbar />
            <main className="flex-1 p-4 lg:p-6 pb-20 lg:pb-6">
              {children}
            </main>
          </div>
        </div>
        
        {/* Mobile Bottom Nav */}
        <div className="lg:hidden fixed bottom-0 left-0 right-0 z-50">
          <Navbar />
        </div>
      </body>
    </html>
  )
}

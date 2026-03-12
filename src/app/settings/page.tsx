'use client'

import { useState } from 'react'
import { Settings, Moon, Sun, Bell, RefreshCw } from 'lucide-react'

export default function SettingsPage() {
  const [darkMode, setDarkMode] = useState(true)
  const [notifications, setNotifications] = useState(true)
  const [autoRefresh, setAutoRefresh] = useState(true)
  const [refreshInterval, setRefreshInterval] = useState('60')

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold gradient-text">设置</h1>
        <p className="text-text-secondary mt-1">自定义您的使用体验</p>
      </div>

      <div className="space-y-4">
        {/* Display Settings */}
        <div className="bg-background-card rounded-xl p-4 border border-border">
          <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <Settings className="w-5 h-5 text-primary" />
            显示设置
          </h2>

          <div className="space-y-4">
            {/* Dark Mode */}
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">深色模式</p>
                <p className="text-sm text-text-secondary">使用深色主题</p>
              </div>
              <button
                onClick={() => setDarkMode(!darkMode)}
                className={`w-12 h-6 rounded-full transition-colors ${
                  darkMode ? 'bg-primary' : 'bg-border'
                }`}
              >
                <div
                  className={`w-5 h-5 rounded-full bg-white transition-transform ${
                    darkMode ? 'translate-x-6' : 'translate-x-0.5'
                  }`}
                />
              </button>
            </div>
          </div>
        </div>

        {/* Data Settings */}
        <div className="bg-background-card rounded-xl p-4 border border-border">
          <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <RefreshCw className="w-5 h-5 text-primary" />
            数据设置
          </h2>

          <div className="space-y-4">
            {/* Auto Refresh */}
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">自动刷新</p>
                <p className="text-sm text-text-secondary">自动更新市场数据</p>
              </div>
              <button
                onClick={() => setAutoRefresh(!autoRefresh)}
                className={`w-12 h-6 rounded-full transition-colors ${
                  autoRefresh ? 'bg-primary' : 'bg-border'
                }`}
              >
                <div
                  className={`w-5 h-5 rounded-full bg-white transition-transform ${
                    autoRefresh ? 'translate-x-6' : 'translate-x-0.5'
                  }`}
                />
              </button>
            </div>

            {/* Refresh Interval */}
            {autoRefresh && (
              <div>
                <p className="font-medium mb-2">刷新间隔</p>
                <select
                  value={refreshInterval}
                  onChange={(e) => setRefreshInterval(e.target.value)}
                  className="w-full px-4 py-2 bg-background-secondary border border-border rounded-lg text-text focus:outline-none focus:border-primary"
                >
                  <option value="30">30秒</option>
                  <option value="60">1分钟</option>
                  <option value="300">5分钟</option>
                </select>
              </div>
            )}
          </div>
        </div>

        {/* Notification Settings */}
        <div className="bg-background-card rounded-xl p-4 border border-border">
          <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <Bell className="w-5 h-5 text-primary" />
            通知设置
          </h2>

          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium">推送通知</p>
              <p className="text-sm text-text-secondary">接收龙虎榜提醒</p>
            </div>
            <button
              onClick={() => setNotifications(!notifications)}
              className={`w-12 h-6 rounded-full transition-colors ${
                notifications ? 'bg-primary' : 'bg-border'
              }`}
            >
              <div
                className={`w-5 h-5 rounded-full bg-white transition-transform ${
                  notifications ? 'translate-x-6' : 'translate-x-0.5'
                }`}
              />
            </button>
          </div>
        </div>

        {/* About */}
        <div className="bg-background-card rounded-xl p-4 border border-border">
          <h2 className="text-lg font-semibold mb-4">关于</h2>
          <div className="space-y-2 text-sm text-text-secondary">
            <p>版本: 1.0.0</p>
            <p>数据来源: 东方财富网</p>
            <p className="mt-4 text-text-muted">
              本系统仅供学习参考，不构成投资建议。股市有风险，投资需谨慎。
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

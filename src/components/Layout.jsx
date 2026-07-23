import { Outlet, Link, useLocation } from 'react-router-dom'
import { useState } from 'react'

const navItems = [
  { path: '/', label: '首页' },
  { path: '/assessment', label: '健康评估' },
  { path: '/route', label: '康养路线' },
  { path: '/herbal', label: '药膳推荐' },
  { path: '/resources', label: '东北资源' },
]

export default function Layout() {
  const location = useLocation()
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <div className="min-h-screen bg-paper flex flex-col">
      {/* 顶栏 */}
      <header className="sticky top-0 z-50 bg-gradient-to-r from-pine to-pine-2 text-white shadow-lg">
        <div className="max-w-6xl mx-auto px-4 md:px-6 flex items-center gap-3 h-16">
          {/* Logo */}
          <svg viewBox="0 0 64 64" className="w-10 h-10 flex-none" aria-hidden="true">
            <circle cx="32" cy="32" r="30" fill="#fff" opacity=".12" />
            <path d="M10 42 L24 20 L33 34 L40 24 L54 42 Z" fill="#8fd0b4" />
            <path d="M10 42 Q22 36 32 42 T54 42 L54 48 Q32 40 10 48 Z" fill="#4fa88a" />
            <circle cx="45" cy="20" r="6" fill="#f4b76a" />
          </svg>
          <div className="flex-1">
            <h1 className="text-xl font-bold tracking-wider">愈见山水</h1>
            <p className="text-xs opacity-80 tracking-wide hidden md:block">东北特色智慧康养规划平台</p>
          </div>

          {/* 桌面导航 */}
          <nav className="hidden md:flex items-center gap-1">
            {navItems.map(item => (
              <Link
                key={item.path}
                to={item.path}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  location.pathname === item.path
                    ? 'bg-white/20 text-white'
                    : 'text-white/80 hover:bg-white/10 hover:text-white'
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* 移动端菜单按钮 */}
          <button
            className="md:hidden p-2 rounded-lg hover:bg-white/10"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={menuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
            </svg>
          </button>
        </div>

        {/* 移动端导航 */}
        {menuOpen && (
          <nav className="md:hidden bg-pine-2 px-4 py-3 space-y-1">
            {navItems.map(item => (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setMenuOpen(false)}
                className={`block px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  location.pathname === item.path
                    ? 'bg-white/20 text-white'
                    : 'text-white/80 hover:bg-white/10'
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        )}
      </header>

      {/* 页面内容 */}
      <main className="flex-1">
        <Outlet />
      </main>

      {/* 页脚 */}
      <footer className="bg-pine text-mist text-center py-6 text-sm leading-relaxed">
        <p>愈见山水 · 东北特色智慧康养规划平台 &nbsp;|&nbsp; 演示原型 Demo</p>
        <p className="opacity-70 mt-1">本平台提供非医疗性质的康养规划参考，不替代专业医疗诊断</p>
      </footer>
    </div>
  )
}

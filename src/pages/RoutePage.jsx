import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { wudalianchiRoute } from '@/data/planData'

export default function RoutePage() {
  const [activeDay, setActiveDay] = useState(1)

  return (
    <div className="animate-fade">
      {/* Hero */}
      <section className="bg-gradient-to-br from-spring to-mist text-center py-16 px-4">
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-3">DAY</h1>
          <p className="text-xl text-white/90 mb-6">AI定制康养路线 · 五大连池矿泉疗养</p>
          <a href="#days" className="inline-block bg-white text-pine font-bold px-8 py-3 rounded-full hover:shadow-lg transition-all">开启旅程</a>
        </motion.div>
      </section>

      {/* 数据卡片 */}
      <section className="flex gap-5 justify-center -mt-10 relative z-10 px-4 flex-wrap">
        {[
          { title: '★★★★★', sub: '康养指数' },
          { title: '4天3晚', sub: '轻松疗养' },
          { title: '3480元', sub: '双人预算' },
        ].map(c => (
          <div key={c.sub} className="bg-white px-6 py-4 rounded-2xl shadow-lg text-center min-w-[140px]">
            <h3 className="text-xl font-bold text-pine">{c.title}</h3>
            <p className="text-sm text-ink-soft mt-1">{c.sub}</p>
          </div>
        ))}
      </section>

      {/* 每日路线 */}
      <section id="days" className="max-w-4xl mx-auto px-4 py-12">
        {/* Tab 切换 */}
        <div className="text-center mb-8">
          <div className="inline-flex gap-2 flex-wrap justify-center">
            {wudalianchiRoute.map((r, i) => (
              <button
                key={i}
                onClick={() => setActiveDay(i + 1)}
                className={`px-6 py-3 rounded-full font-medium transition-all cursor-pointer ${
                  activeDay === i + 1 ? 'bg-pine text-white shadow-md' : 'bg-mist text-pine hover:bg-line'
                }`}
              >
                {r.day}
              </button>
            ))}
          </div>
        </div>

        {/* 路线内容 */}
        <motion.div
          key={activeDay}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3 }}
          className="bg-white rounded-2xl shadow-md p-8"
        >
          <h2 className="text-2xl font-bold text-pine mb-6">
            {wudalianchiRoute[activeDay - 1].day} {wudalianchiRoute[activeDay - 1].title}
          </h2>
          <ul className="space-y-4">
            {wudalianchiRoute[activeDay - 1].items.map((item, i) => (
              <li key={i} className="flex items-center gap-3 text-lg text-ink-soft">
                <span className="w-8 h-8 bg-mist rounded-full flex items-center justify-center text-pine font-bold text-sm flex-none">{i + 1}</span>
                {item}
              </li>
            ))}
          </ul>
        </motion.div>

        {/* 导航按钮 */}
        <div className="flex justify-center gap-4 mt-8">
          {activeDay > 1 && (
            <button onClick={() => setActiveDay(activeDay - 1)} className="px-6 py-2.5 rounded-full border-2 border-pine text-pine font-medium hover:bg-mist transition-all cursor-pointer">
              ← 前一天
            </button>
          )}
          {activeDay < wudalianchiRoute.length && (
            <button onClick={() => setActiveDay(activeDay + 1)} className="px-6 py-2.5 rounded-full bg-pine text-white font-medium hover:bg-pine-2 transition-all cursor-pointer">
              后一天 →
            </button>
          )}
        </div>

        <div className="text-center mt-10">
          <Link to="/herbal" className="inline-flex items-center gap-2 bg-sun text-white font-bold px-10 py-3 rounded-full shadow-lg shadow-sun/30 hover:-translate-y-0.5 transition-all">
            查看配套药膳推荐 →
          </Link>
        </div>
      </section>
    </div>
  )
}

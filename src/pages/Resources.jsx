import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { resources } from '@/data/planData'

export default function Resources() {
  return (
    <div className="animate-fade max-w-6xl mx-auto px-4 py-10">
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="text-center mb-10">
        <h2 className="text-3xl font-bold text-pine mb-2">东北特色康养资源</h2>
        <p className="text-ink-soft">平台资源库整合东北四省区森林、温泉、冰雪、药材四类康养资源</p>
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {resources.map((r, i) => (
          <motion.div key={r.name} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: i * 0.08 }} className="bg-white border border-line rounded-2xl overflow-hidden hover:shadow-lg transition-shadow">
            <div className="h-24 flex items-center justify-center text-4xl" style={{ background: r.color }}>{r.icon}</div>
            <div className="p-5">
              <h5 className="text-lg font-bold text-pine mb-2">{r.name}</h5>
              <p className="text-sm text-ink-soft">{r.desc}</p>
              <p className="text-sm text-spring font-semibold mt-3">📍 {r.loc}</p>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="text-center mt-10">
        <Link to="/" className="inline-flex items-center gap-2 bg-white text-pine border-2 border-pine font-medium px-8 py-2.5 rounded-full hover:bg-mist transition-all">← 返回首页重新体验</Link>
      </div>
    </div>
  )
}

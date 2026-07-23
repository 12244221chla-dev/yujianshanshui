import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Heart, Map, Soup, Shield } from 'lucide-react'

const features = [
  { icon: Heart, title: 'AI 健康评估', desc: '填写身体状况与偏好，生成个人健康画像与体质分型。' },
  { icon: Map, title: '专属康养方案', desc: '结合东北资源，一键生成含路线、药膳、提示的康养计划。' },
  { icon: Soup, title: '道地药膳推荐', desc: '依据体质推荐人参、五味子等东北道地药膳食养搭配。' },
  { icon: Shield, title: '健康风险提示', desc: '针对慢病与银发人群，提供非医疗性质的贴心安全提示。' },
]

const tags = ['🌲 森林康养', '♨️ 温泉疗养', '❄️ 冰雪疗愈', '🍲 道地药膳', '🏞️ 避暑旅居']

export default function Home() {
  return (
    <div className="animate-fade">
      <section className="text-center px-4 py-12 md:py-16">
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <p className="text-sun font-bold tracking-widest text-sm md:text-base">为 50–60 岁活力退休人群打造</p>
          <h2 className="text-3xl md:text-5xl font-bold leading-tight mt-4 mb-4 text-pine">
            在东北山水间<br /><span className="text-sun">遇见</span>属于你的康养之道
          </h2>
          <p className="text-lg md:text-xl text-ink-soft max-w-2xl mx-auto mb-6">
            告诉我们你的身体状况与出游偏好，AI 结合东北森林、温泉、冰雪与道地药膳资源，为你生成一份专属康养旅居方案。
          </p>
        </motion.div>

        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.2 }} className="max-w-2xl mx-auto mb-8">
          <svg viewBox="0 0 520 220" className="w-full" aria-hidden="true">
            <defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#eaf2ee" /><stop offset="1" stopColor="#f7f9f6" /></linearGradient></defs>
            <rect width="520" height="220" fill="url(#sky)" rx="18" />
            <circle cx="410" cy="60" r="26" fill="#f4b76a" />
            <path d="M0 150 L90 70 L150 120 L210 60 L290 130 L360 80 L440 140 L520 95 L520 220 L0 220 Z" fill="#8fd0b4" />
            <path d="M0 175 Q80 150 160 172 T320 172 T520 165 L520 220 L0 220 Z" fill="#4fa88a" />
            <path d="M0 195 Q100 178 200 194 T400 192 T520 188 L520 220 L0 220 Z" fill="#2e7d63" />
          </svg>
        </motion.div>

        <div className="flex flex-wrap gap-3 justify-center mb-8">
          {tags.map(tag => (<span key={tag} className="bg-mist text-pine px-5 py-2 rounded-full text-sm font-semibold">{tag}</span>))}
        </div>

        <Link to="/assessment" className="inline-flex items-center gap-2 bg-sun text-white text-xl font-bold px-12 py-4 rounded-full shadow-lg shadow-sun/30 hover:shadow-xl hover:shadow-sun/40 hover:-translate-y-0.5 transition-all">
          开始我的康养评估 →
        </Link>
      </section>

      <section className="max-w-6xl mx-auto px-4 md:px-6 py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {features.map((f, i) => (
          <motion.div key={f.title} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: i * 0.1 }} className="bg-white border border-line rounded-2xl p-6 hover:shadow-lg transition-shadow">
            <div className="w-12 h-12 bg-mist rounded-xl flex items-center justify-center mb-4"><f.icon className="w-6 h-6 text-pine" /></div>
            <h4 className="text-lg font-bold text-pine mb-2">{f.title}</h4>
            <p className="text-sm text-ink-soft">{f.desc}</p>
          </motion.div>
        ))}
      </section>
    </div>
  )
}

import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { MapPin, Navigation, Soup, Shield } from 'lucide-react'
import { useAssessment } from '@/context/AssessmentContext'
import { destMap, getRoute, getMeals, getRisks, getTizhi } from '@/data/planData'

export default function PlanResult() {
  const { answers } = useAssessment()
  const [loading, setLoading] = useState(true)
  const [step, setStep] = useState(0)

  const steps = ['正在分析您的健康画像…', '正在匹配东北康养资源…', '正在生成个性化路线与药膳…', '方案生成完成！']

  useEffect(() => {
    const timers = []
    steps.forEach((_, i) => {
      timers.push(setTimeout(() => {
        setStep(i)
        if (i === steps.length - 1) setTimeout(() => setLoading(false), 500)
      }, i * 850))
    })
    return () => timers.forEach(clearTimeout)
  }, [])

  const a = answers
  const troubles = a.trouble?.length ? a.trouble : ['疲劳乏力']
  const dest = destMap[a.season] || destMap['夏季避暑']
  const route = getRoute(a.days, dest)
  const meals = getMeals(troubles)
  const risks = getRisks(troubles, a.season)
  const tizhi = getTizhi(troubles)

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-24">
        <div className="w-16 h-16 border-5 border-mist border-t-pine rounded-full animate-spin-slow mb-6" />
        <p className="text-lg text-ink-soft">{steps[step]}</p>
      </div>
    )
  }

  return (
    <div className="animate-fade max-w-4xl mx-auto px-4 py-8">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-gradient-to-r from-pine to-spring text-white rounded-2xl p-8 mb-6">
        <p className="text-sm opacity-90 tracking-wide">为 {a.age} · {a.budget}预算 定制</p>
        <h3 className="text-2xl md:text-3xl font-bold mt-1 mb-3">{dest.name} 专属康养方案</h3>
        <div className="flex flex-wrap gap-2">
          <span className="bg-white/20 px-4 py-1.5 rounded-full text-sm">体质分型：{tizhi}</span>
          <span className="bg-white/20 px-4 py-1.5 rounded-full text-sm">康养方式：{a.season}</span>
          <span className="bg-white/20 px-4 py-1.5 rounded-full text-sm">时长：{a.days}</span>
          {troubles.map(t => <span key={t} className="bg-white/20 px-4 py-1.5 rounded-full text-sm">{t}</span>)}
        </div>
      </motion.div>

      <motion.section initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="bg-white border border-line rounded-2xl p-6 mb-5">
        <div className="flex items-center gap-3 mb-4"><div className="w-9 h-9 bg-mist rounded-lg flex items-center justify-center"><MapPin className="w-5 h-5 text-pine" /></div><h4 className="text-xl font-bold text-pine">目的地推荐</h4></div>
        <p className="text-base text-ink-soft">{dest.name}——{dest.desc}。综合您的体质与偏好，此地康养资源与您的需求高度契合。</p>
      </motion.section>

      <motion.section initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="bg-white border border-line rounded-2xl p-6 mb-5">
        <div className="flex items-center gap-3 mb-4"><div className="w-9 h-9 bg-mist rounded-lg flex items-center justify-center"><Navigation className="w-5 h-5 text-pine" /></div><h4 className="text-xl font-bold text-pine">康养行程路线</h4></div>
        <div className="space-y-0">
          {route.map((r, i) => (
            <div key={i} className="flex gap-4 py-3 border-b border-dashed border-line last:border-0">
              <div className="flex-none w-16 font-bold text-sun">{r.day}</div>
              <div><h5 className="text-base font-semibold mb-1">{r.title}</h5><p className="text-sm text-ink-soft">{r.desc}</p></div>
            </div>
          ))}
        </div>
      </motion.section>

      <motion.section initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="bg-white border border-line rounded-2xl p-6 mb-5">
        <div className="flex items-center gap-3 mb-4"><div className="w-9 h-9 bg-mist rounded-lg flex items-center justify-center"><Soup className="w-5 h-5 text-pine" /></div><h4 className="text-xl font-bold text-pine">道地药膳推荐</h4></div>
        <div className="space-y-3">
          {meals.map(m => (
            <div key={m.name} className="flex gap-4 items-start"><span className="flex-none w-28 font-bold text-pine">{m.name}</span><span className="text-sm text-ink-soft">{m.desc}</span></div>
          ))}
        </div>
      </motion.section>

      <motion.section initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="bg-white border border-line rounded-2xl p-6 mb-8">
        <div className="flex items-center gap-3 mb-4"><div className="w-9 h-9 bg-mist rounded-lg flex items-center justify-center"><Shield className="w-5 h-5 text-pine" /></div><h4 className="text-xl font-bold text-pine">健康风险提示</h4></div>
        <div className="space-y-3">
          {risks.map((r, i) => <div key={i} className="bg-sun-soft/10 border-l-4 border-sun p-3 rounded-lg text-sm text-ink-soft">{r}</div>)}
        </div>
      </motion.section>

      <div className="text-center space-y-4">
        <Link to="/route" className="inline-flex items-center gap-2 bg-sun text-white text-lg font-bold px-10 py-3 rounded-full shadow-lg shadow-sun/30 hover:-translate-y-0.5 transition-all">查看详细康养路线 →</Link>
        <div><Link to="/assessment" className="inline-flex items-center gap-2 bg-white text-pine border-2 border-pine text-base font-medium px-8 py-2.5 rounded-full hover:bg-mist transition-all">← 调整偏好重新生成</Link></div>
      </div>
    </div>
  )
}

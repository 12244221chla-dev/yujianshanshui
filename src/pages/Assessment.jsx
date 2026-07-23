import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useAssessment } from '@/context/AssessmentContext'

const fields = [
  {
    key: 'age', label: '① 您的年龄段', multi: false,
    options: [{ v: '50-55岁', t: '50–55 岁' }, { v: '56-60岁', t: '56–60 岁' }, { v: '60岁以上', t: '60 岁以上' }],
  },
  {
    key: 'trouble', label: '② 目前最主要的健康困扰（可多选）', multi: true,
    options: [{ v: '睡眠不好', t: '睡眠不好' }, { v: '血压偏高', t: '血压偏高' }, { v: '疲劳乏力', t: '疲劳乏力' }, { v: '关节不适', t: '关节不适' }, { v: '情绪压力', t: '情绪压力' }, { v: '身体尚好', t: '暂无明显困扰' }],
  },
  {
    key: 'season', label: '③ 您更想要的康养方式', multi: false,
    options: [{ v: '夏季避暑', t: '夏季避暑旅居' }, { v: '冬季冰雪', t: '冬季冰雪疗愈' }, { v: '温泉放松', t: '温泉放松' }, { v: '森林静养', t: '森林静养' }],
  },
  {
    key: 'days', label: '④ 计划出游时长', multi: false,
    options: [{ v: '周末短途', t: '周末短途' }, { v: '5-7天', t: '5–7 天' }, { v: '半月以上', t: '半月以上长居' }],
  },
  {
    key: 'budget', label: '⑤ 预算范围（每人）', multi: false,
    options: [{ v: '3千以内', t: '3 千以内' }, { v: '3千-8千', t: '3 千–8 千' }, { v: '8千以上', t: '8 千以上' }],
  },
]

export default function Assessment() {
  const navigate = useNavigate()
  const { answers, setAnswers } = useAssessment()

  const toggle = (key, value, multi) => {
    if (multi) {
      const current = answers[key] || []
      setAnswers({ ...answers, [key]: current.includes(value) ? current.filter(v => v !== value) : [...current, value] })
    } else {
      setAnswers({ ...answers, [key]: value })
    }
  }

  return (
    <div className="animate-fade max-w-3xl mx-auto px-4 py-10">
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="text-center mb-8">
        <h2 className="text-3xl font-bold text-pine mb-2">健康评估</h2>
        <p className="text-ink-soft">只需选择几项，约 1 分钟即可完成</p>
      </motion.div>

      <div className="space-y-6">
        {fields.map((field, fi) => (
          <motion.div key={field.key} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.4, delay: fi * 0.1 }}>
            <label className="block text-lg font-bold mb-3 text-ink">{field.label}</label>
            <div className="flex flex-wrap gap-3">
              {field.options.map(opt => {
                const selected = field.multi ? (answers[field.key] || []).includes(opt.v) : answers[field.key] === opt.v
                return (
                  <button
                    key={opt.v}
                    onClick={() => toggle(field.key, opt.v, field.multi)}
                    className={`px-6 py-3 rounded-xl text-base font-medium border-2 transition-all cursor-pointer ${
                      selected ? 'border-pine bg-mist text-pine font-bold' : 'border-line bg-white text-ink-soft hover:border-spring'
                    }`}
                  >
                    {opt.t}
                  </button>
                )
              })}
            </div>
          </motion.div>
        ))}
      </div>

      <div className="mt-6 p-4 bg-sun-soft/20 border border-sun-soft rounded-xl text-sm text-ink-soft">
        温馨提示：本评估仅供康养参考，不替代专业医疗诊断。如有明确疾病症状，请及时前往正规医疗机构就诊。
      </div>

      <div className="text-center mt-8">
        <button
          onClick={() => navigate('/plan')}
          className="inline-flex items-center gap-2 bg-sun text-white text-xl font-bold px-12 py-4 rounded-full shadow-lg shadow-sun/30 hover:shadow-xl hover:shadow-sun/40 hover:-translate-y-0.5 transition-all cursor-pointer"
        >
          生成我的专属方案 →
        </button>
        <p className="text-sm text-ink-soft mt-4">未选择的项目将使用默认偏好</p>
      </div>
    </div>
  )
}

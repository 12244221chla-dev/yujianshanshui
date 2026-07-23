import { useState, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Filter, AlertTriangle, Heart, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Checkbox } from '@/components/ui/checkbox'
import { herbalData, categoryTags } from '@/data/herbalData'

export default function HerbalDietPage() {
  const navigate = useNavigate()
  const [openFilter, setOpenFilter] = useState(false)
  const [selectedHerbal, setSelectedHerbal] = useState(null)
  const [selectedKeywords, setSelectedKeywords] = useState([])

  const filteredData = useMemo(() => {
    if (selectedKeywords.length === 0) return herbalData
    return herbalData.filter(item => selectedKeywords.every(kw => item.tags.includes(kw)))
  }, [selectedKeywords])

  const toggleKeyword = (kw) => {
    setSelectedKeywords(prev => prev.includes(kw) ? prev.filter(k => k !== kw) : [...prev, kw])
  }
  const clearAll = () => setSelectedKeywords([])

  return (
    <div className="animate-fade min-h-screen bg-white px-4 md:px-8 lg:px-16 py-12">
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="text-center mb-10">
        <h1 className="text-4xl md:text-5xl font-bold text-pine mb-4">药膳养生推荐</h1>
        <p className="text-xl md:text-2xl text-ink-soft">传统智慧，科学养生，让健康与美味同行</p>
      </motion.div>

      <div className="flex justify-center mb-6">
        <Dialog open={openFilter} onOpenChange={setOpenFilter}>
          <DialogTrigger asChild>
            <Button size="lg" className="gap-3"><Filter className="h-5 w-5" />打开筛选</Button>
          </DialogTrigger>
          <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
            <DialogHeader><DialogTitle>药膳筛选</DialogTitle></DialogHeader>
            <div className="space-y-8 py-4">
              {Object.entries(categoryTags).map(([category, keywords]) => (
                <div key={category} className="space-y-4">
                  <h3 className="text-xl font-semibold text-pine-2 border-b-2 border-line pb-2">{category}</h3>
                  <div className="flex flex-wrap gap-3">
                    {keywords.map(kw => (
                      <label key={kw} className={`flex items-center gap-3 cursor-pointer rounded-lg px-5 py-3 transition-all ${selectedKeywords.includes(kw) ? 'bg-pine text-white' : 'bg-mist text-pine hover:bg-line'}`}>
                        <Checkbox checked={selectedKeywords.includes(kw)} onCheckedChange={() => toggleKeyword(kw)} className="h-6 w-6" />
                        <span className="text-lg font-medium">{kw}</span>
                      </label>
                    ))}
                  </div>
                </div>
              ))}
            </div>
            <div className="flex flex-wrap justify-center gap-4 pt-6 border-t-2 border-line">
              <Button onClick={() => setOpenFilter(false)} size="lg">确认筛选</Button>
              <Button variant="secondary" size="lg" onClick={clearAll}>一键清空全部条件</Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <AnimatePresence>
        {selectedKeywords.length > 0 && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="mb-8">
            <div className="flex flex-wrap items-center justify-center gap-3">
              <span className="text-base text-pine-2 font-medium">已选标签：</span>
              {selectedKeywords.map(kw => (
                <span key={kw} className="flex items-center gap-2 px-4 py-2 bg-pine text-white rounded-full text-base font-medium">
                  {kw}
                  <button onClick={() => setSelectedKeywords(prev => prev.filter(k => k !== kw))} className="ml-1 p-1 hover:bg-white/20 rounded-full"><X className="h-4 w-4" /></button>
                </span>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {filteredData.length > 0 ? (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredData.map((item, index) => (
              <motion.div key={item.id} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: index * 0.05 }}>
                <Card className="h-full p-6 relative overflow-hidden cursor-pointer" onClick={() => navigate(`/detail/${item.id}`)}>
                  <Dialog open={!!selectedHerbal && selectedHerbal.id === item.id} onOpenChange={(open) => !open && setSelectedHerbal(null)}>
                    <DialogTrigger asChild>
                      <Button variant="outline" size="sm" className="absolute right-4 top-4 border-sun text-sun hover:bg-sun hover:text-white" onClick={(e) => { e.stopPropagation(); setSelectedHerbal(item) }}>
                        <AlertTriangle className="h-4 w-4 mr-2" />风险提示
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-lg" onClick={(e) => e.stopPropagation()}>
                      <DialogHeader><DialogTitle className="flex items-center gap-2"><AlertTriangle className="h-5 w-5 text-sun" />{item.name} - 食用禁忌</DialogTitle></DialogHeader>
                      <div className="space-y-4 text-base text-gray-700">
                        <div className="p-4 bg-sun-soft/10 rounded-lg"><p className="font-semibold text-sun mb-2">高血压患者：</p><p>{item.contraindications.hypertension}</p></div>
                        <div className="p-4 bg-sun-soft/10 rounded-lg"><p className="font-semibold text-sun mb-2">糖尿病患者：</p><p>{item.contraindications.diabetes}</p></div>
                        <div className="p-4 bg-sun-soft/10 rounded-lg"><p className="font-semibold text-sun mb-2">孕期妇女：</p><p>{item.contraindications.pregnancy}</p></div>
                        <div className="p-4 bg-mist rounded-lg"><p className="font-semibold text-pine mb-2">其他注意事项：</p><p>{item.contraindications.others}</p></div>
                      </div>
                    </DialogContent>
                  </Dialog>
                  <CardContent className="pt-8">
                    <h3 className="text-2xl font-bold text-pine mb-4 flex items-center gap-2"><Heart className="h-6 w-6 text-sun" />{item.name}</h3>
                    <div className="space-y-4">
                      <div><p className="text-base font-semibold text-pine-2 mb-1">食材组成</p><p className="text-lg text-gray-700">{item.ingredients}</p></div>
                      <div><p className="text-base font-semibold text-pine-2 mb-1">适用人群</p><p className="text-lg text-gray-700">{item.suitableFor}</p></div>
                      <div className="flex flex-wrap gap-2 pt-2">
                        {item.tags.map(tag => <span key={tag} className="px-3 py-1 bg-mist text-pine-2 rounded-full text-sm font-medium">{tag}</span>)}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        ) : (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col items-center justify-center py-20">
            <div className="w-20 h-20 bg-mist rounded-full flex items-center justify-center mx-auto mb-6"><Filter className="h-10 w-10 text-line" /></div>
            <p className="text-2xl text-gray-600 font-medium">暂时没有符合条件的药膳，请重新选择筛选标签。</p>
          </motion.div>
        )}
      </AnimatePresence>

      {selectedKeywords.length === 0 && <p className="text-center text-xl text-ink-soft font-medium mt-8">更多养生药膳，正在陆续补充。</p>}

      <div className="text-center mt-16 pt-8 border-t-2 border-line">
        <p className="text-lg text-ink-soft">温馨提示：药膳不能替代药物治疗，请根据自身情况合理食用</p>
        <p className="text-base text-line mt-2">如有不适，请及时咨询专业医师</p>
      </div>
    </div>
  )
}

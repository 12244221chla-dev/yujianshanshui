// 康养方案数据 — 来自 demo 的方案生成逻辑

export const destMap = {
  '夏季避暑': { name: '长白山 · 二道白河', desc: '夏季均温22℃，负氧离子极高，避暑旅居首选' },
  '冬季冰雪': { name: '吉林 · 北大湖雪场', desc: '粉雪天堂，配套温泉，动静结合疗愈' },
  '温泉放松': { name: '五大连池 · 火山矿泉', desc: '世界三大冷泉之一，矿泉水疗调理' },
  '森林静养': { name: '伊春 · 小兴安岭林区', desc: '红松故乡，森林浴与慢步静养' },
}

export function getRoute(days, dest) {
  if (days === '周末短途') {
    return [
      { day: '第1天', title: `抵达 ${dest.name}`, desc: '轻松入住，傍晚森林步道慢走30分钟，适应环境' },
      { day: '第2天', title: '核心康养体验', desc: '上午森林氧吧深呼吸+舒缓操，下午温泉泡浴20分钟，晚间早休' },
    ]
  }
  if (days === '半月以上') {
    return [
      { day: '1–3天', title: `抵达 ${dest.name} · 适应期`, desc: '熟悉环境，建立作息，每日林间慢步与药膳调理' },
      { day: '4–8天', title: '深度康养期', desc: '森林疗养+温泉交替，加入太极/八段锦，监测睡眠与血压变化' },
      { day: '9–15天', title: '巩固提升期', desc: '结合体验反馈调整强度，周边资源联游，形成长期康养习惯' },
    ]
  }
  return [
    { day: '第1天', title: `抵达 ${dest.name}`, desc: '入住休整，傍晚森林步道慢走，适应气候' },
    { day: '第2–3天', title: '森林 + 温泉调理', desc: '清晨森林氧吧，午后温泉疗养，配合道地药膳' },
    { day: '第4–5天', title: '静养与轻活动', desc: '八段锦/太极，湖畔慢行，记录睡眠与身体感受' },
    { day: '第6–7天', title: '巩固与返程', desc: '总结体验，带走个性化居家养生建议' },
  ]
}

export function getMeals(troubles) {
  const meals = []
  if (troubles.includes('睡眠不好')) meals.push({ name: '五味子安神茶', desc: '长白山北五味子，宁心安神，助改善睡眠' })
  if (troubles.includes('血压偏高')) meals.push({ name: '山楂决明饮', desc: '清淡去脂，配合低盐饮食，适度调理' })
  if (troubles.includes('疲劳乏力')) meals.push({ name: '人参乌鸡汤', desc: '长白山人参补气，缓解疲劳（适量、辨体质）' })
  if (troubles.includes('情绪压力')) meals.push({ name: '刺五加养心汤', desc: '东北刺五加，益气舒缓，调节情绪' })
  if (troubles.includes('关节不适')) meals.push({ name: '杜仲桑寄生汤', desc: '温和调理，配合温泉更佳' })
  if (!meals.length) {
    meals.push({ name: '林蛙油润养羹', desc: '长白山林蛙油，温和滋补，四季皆宜' })
    meals.push({ name: '椴树蜜润喉饮', desc: '东北椴树蜜，清润养身' })
  }
  return meals
}

export function getRisks(troubles, season) {
  const risks = []
  if (troubles.includes('血压偏高')) risks.push('血压偏高：温泉单次浸泡建议不超过15分钟，水温不宜过高，泡后及时补水。')
  if (season === '冬季冰雪') risks.push('冰雪活动：运动前充分热身，注意保暖防滑，量力而行，避免剧烈项目。')
  if (season === '夏季避暑' || season === '森林静养') risks.push('林区出行：备好防蚊与保暖衣物，山区昼夜温差大，慢步为主。')
  risks.push('本方案为非医疗性质康养参考。如有慢性病或身体不适，请遵医嘱并及时就医。')
  return risks
}

export function getTizhi(troubles) {
  if (troubles.includes('血压偏高')) return '痰湿 / 阳亢倾向体质'
  if (troubles.includes('睡眠不好')) return '心脾两虚 / 阴虚倾向体质'
  if (troubles.includes('情绪压力')) return '气郁倾向体质'
  return '气虚偏颇体质'
}

export const resources = [
  { icon: '🌲', name: '长白山森林康养', desc: '森林覆盖率超95%，负氧离子极高，森林浴与静养胜地', loc: '吉林 · 白山', color: '#2e7d63' },
  { icon: '🌲', name: '伊春小兴安岭', desc: '红松故乡，国家森林康养名城', loc: '黑龙江 · 伊春', color: '#2e7d63' },
  { icon: '♨️', name: '长白山聚龙温泉', desc: '火山自溢温泉，富含矿物质', loc: '吉林 · 长白山', color: '#4fa88a' },
  { icon: '♨️', name: '五大连池冷矿泉', desc: '世界三大冷泉之一，矿泉水疗', loc: '黑龙江 · 黑河', color: '#4fa88a' },
  { icon: '❄️', name: '北大湖滑雪场', desc: '粉雪天堂，冰雪疗愈+温泉配套', loc: '吉林 · 吉林市', color: '#5a9bd4' },
  { icon: '❄️', name: '亚布力滑雪场', desc: '老牌国际雪场，雪期长达170天', loc: '黑龙江 · 尚志', color: '#5a9bd4' },
  { icon: '🌿', name: '抚松人参之乡', desc: '长白山道地人参核心产区', loc: '吉林 · 抚松', color: '#e8963f' },
  { icon: '🌿', name: '临江五味子之乡', desc: '北五味子道地产区，药膳之源', loc: '吉林 · 临江', color: '#e8963f' },
]

// 五大连池 4 天路线（来自 health_route）
export const wudalianchiRoute = [
  {
    day: 'Day 1',
    title: '抵达初饮冷矿泉',
    items: ['专车接送', '天然冷矿泉饮疗', '矿泉泥膜手浴足浴'],
  },
  {
    day: 'Day 2',
    title: '火山地磁疗养',
    items: ['黑龙山', '药泉山磁疗', '低温矿泉浴'],
  },
  {
    day: 'Day 3',
    title: '湿地森林康养',
    items: ['木栈道', '八段锦', '火山泥疗'],
  },
  {
    day: 'Day 4',
    title: '特产采购返程',
    items: ['矿泉护肤', '豆腐宴', '返程'],
  },
]

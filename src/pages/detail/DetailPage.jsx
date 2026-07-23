import React, { useState, useEffect } from 'react';
// 【关键】引入路由钩子，用来识别网址里的数字（id）
import { useParams } from 'react-router-dom';

export default function DetailPage() {
  const [isLoaded, setIsLoaded] = useState(false);
  // 【关键】拿到网址里的 id（比如 /detail/1 里的 1）
  const { id } = useParams();

useEffect(() => {
  window.scrollTo(0, 0); // 这一行是关键！让页面瞬间回到顶部
  setIsLoaded(true);
}, [id]); // 加上 id 依赖，切换不同详情页时也生效

  // ==================== 第一页：当归生姜羊肉汤 ====================
  // 如果网址里的 id 是 '1'，就只显示这一大段代码
  if (id === '1') {
    return (
      <div style={{ padding: '30px', fontFamily: 'SimSun, sans-serif', backgroundColor: '#fdfdfd', minHeight: '100vh', maxWidth: '900px', margin: '0 auto' }}>
        {/* 1. 顶部大图 */}
        <div style={{ width: '100%', height: '675px', borderRadius: '12px', overflow: 'hidden', boxShadow: '0 4px 15px rgba(0,0,0,0.1)', marginBottom: '30px' }}>
          <img src="/1.jpg" alt="当归生姜羊肉汤" style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'opacity 0.8s ease-out, transform 0.8s ease-out', opacity: isLoaded ? 1 : 0, transform: isLoaded ? 'scale(1)' : 'scale(1.05)' }} />
        </div>

        {/* 内容容器 */}
        <div style={{ transition: 'opacity 0.8s ease-out 0.2s, transform 0.8s ease-out 0.2s', opacity: isLoaded ? 1 : 0, transform: isLoaded ? 'translateY(0)' : 'translateY(20px)' }}>
          {/* 2. 标题部分 */}
          <h1 style={{ textAlign: 'center', color: '#333', borderBottom: '2px solid #e0c89f', paddingBottom: '15px', marginBottom: '8px', fontSize: '28px' }}>❤️ 当归生姜羊肉汤</h1>
          <p style={{ textAlign: 'center', color: '#999', fontSize: '14px', marginBottom: '30px' }}>源自《金匮要略》· 冬日温补第一方</p>

          {/* 3. 用料卡片 */}
          <div style={{ backgroundColor: '#fff8f0', padding: '20px 24px', borderRadius: '8px', marginBottom: '24px', border: '1px solid #ffe4cc' }}>
            <h3 style={{ color: '#8B4513', marginBottom: '12px' }}>🥘 所需食材</h3>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, lineHeight: '2' }}>
              <li>🐑 <strong>羊肉</strong> — 500g（带皮羊排或羊腿肉最佳）</li>
              <li>🌿 <strong>当归</strong> — 15g（约3-4片，不宜过多否则味苦）</li>
              <li>🫚 <strong>生姜</strong> — 30g（拍松切片，去腥关键）</li>
              <li>🔴 <strong>红枣</strong> — 10颗（去核，增甜护胃）</li>
              <li>🍷 <strong>黄酒/料酒</strong> — 1汤匙（可选）</li>
              <li>🧂 <strong>食盐</strong> — 出锅前适量</li>
            </ul>
          </div>

          {/* 新增：适用人群 */}
          <div style={{ backgroundColor: '#fff8f0', padding: '20px 24px', borderRadius: '8px', marginBottom: '24px', border: '1px solid #ffe4cc' }}>
            <h3 style={{ color: '#8B4513', marginBottom: '12px' }}>👥 适用人群</h3>
            <p style={{ margin: 0, color: '#555', lineHeight: '1.8' }}>虚寒体质、气血不足、手脚冰凉、产后虚弱、冬季畏冷人群</p>
          </div>

          {/* 4. 做法 — 详细步骤 */}
          <div style={{ backgroundColor: '#fafafa', padding: '24px', borderRadius: '8px', marginBottom: '24px' }}>
            <h3 style={{ color: '#8B4513', borderLeft: '4px solid #D2691E', paddingLeft: '10px', marginBottom: '20px' }}>🍳 详细做法（约2小时）</h3>
            <div style={{ display: 'flex', gap: '12px', marginBottom: '18px' }}>
              <div style={{ width: '28px', height: '28px', borderRadius: '50%', backgroundColor: '#D2691E', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', flexShrink: 0, marginTop: '2px' }}>1</div>
              <div><strong>羊肉处理</strong><p style={{ margin: '4px 0 0', color: '#555', lineHeight: '1.7' }}>羊肉切成 3-4cm 方块，冷水下锅，加姜片和少许料酒，大火煮沸撇去浮沫，捞出温水冲洗干净。<span style={{ color: '#C0392B' }}>（这步决定汤清不清，别省）</span></p></div>
            </div>
            <div style={{ display: 'flex', gap: '12px', marginBottom: '18px' }}>
              <div style={{ width: '28px', height: '28px', borderRadius: '50%', backgroundColor: '#D2691E', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', flexShrink: 0, marginTop: '2px' }}>2</div>
              <div><strong>备料入锅</strong><p style={{ margin: '4px 0 0', color: '#555', lineHeight: '1.7' }}>砂锅底部铺姜片，放入羊肉、当归、去核红枣，倒入足量开水（没过食材约 3cm），大火煮沸。</p></div>
            </div>
            <div style={{ display: 'flex', gap: '12px', marginBottom: '18px' }}>
              <div style={{ width: '28px', height: '28px', borderRadius: '50%', backgroundColor: '#D2691E', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', flexShrink: 0, marginTop: '2px' }}>3</div>
              <div><strong>小火慢炖</strong><p style={{ margin: '4px 0 0', color: '#555', lineHeight: '1.7' }}>沸腾后转最小火，加盖留缝，慢炖 <strong>1.5 ~ 2 小时</strong>。期间不要频繁开盖，羊肉软烂、汤色奶白即可。</p></div>
            </div>
            <div style={{ display: 'flex', gap: '12px' }}>
              <div style={{ width: '28px', height: '28px', borderRadius: '50%', backgroundColor: '#D2691E', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', flexShrink: 0, marginTop: '2px' }}>4</div>
              <div><strong>调味出锅</strong><p style={{ margin: '4px 0 0', color: '#555', lineHeight: '1.7' }}>关火前 5 分钟加盐调味（<span style={{ color: '#C0392B' }}>早加盐肉会柴</span>），可按喜好撒枸杞或葱花，趁热喝汤吃肉。</p></div>
            </div>
          </div>

          {/* 5. 滋补效果 + 小贴士 */}
          <div style={{ display: 'flex', gap: '24px', marginBottom: '24px' }}>
            <div style={{ flex: 1, backgroundColor: '#fff8f0', padding: '20px', borderRadius: '8px', border: '1px solid #ffe4cc' }}>
              <h3 style={{ color: '#D2691E', marginBottom: '10px' }}>✨ 滋补功效</h3>
              <p style={{ lineHeight: '1.8', color: '#664422', margin: 0 }}>本方出自张仲景《金匮要略》，为"温补第一方"。当归活血养血，生姜温中散寒，羊肉补气暖肾，三者合用，对<strong>血虚宫寒、手脚冰凉、产后虚弱、冬季畏冷</strong>尤为适宜。秋冬每周 1-2 次，连汤带肉，温润过冬。</p>
            </div>
            <div style={{ flex: 1, backgroundColor: '#f0f8ff', padding: '20px', borderRadius: '8px', border: '1px solid #dceeff' }}>
              <h3 style={{ color: '#2E86AB', marginBottom: '10px' }}>💡 烹饪小贴士</h3>
              <ul style={{ margin: 0, padding: '0 0 0 18px', color: '#555', lineHeight: '1.9' }}>
                <li>羊肉选<strong>带皮羊排</strong>，汤更浓更香</li>
                <li>当归别超过 20g，否则汤发苦</li>
                <li>怕膻可加一小撮<strong>白胡椒粉</strong></li>
                <li>砂锅 &gt; 铸铁锅 &gt; 不锈钢锅（不推荐高压锅，香味散）</li>
              </ul>
            </div>
          </div>

          {/* 6. 风险提示 */}
          <div style={{ backgroundColor: '#fff0f0', padding: '20px', borderRadius: '8px', marginBottom: '30px', border: '1px solid #ffcccc' }}>
            <h3 style={{ color: '#C0392B', marginBottom: '10px' }}>⚠️ 风险提示</h3>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, color: '#555' }}>
              <li style={{ padding: '6px 0', borderBottom: '1px dashed #ffdddd' }}><strong>高血压：</strong>羊肉温补，血压不稳者少量</li>
              <li style={{ padding: '6px 0', borderBottom: '1px dashed #ffdddd' }}><strong>糖尿病：</strong>红枣含糖，需计入当日碳水</li>
              <li style={{ padding: '6px 0', borderBottom: '1px dashed #ffdddd' }}><strong>孕期：</strong>当归有活血作用，须医师指导</li>
              <li style={{ padding: '6px 0' }}><strong>阴虚火旺 / 感冒发热：</strong>暂停食用，以免"火上浇油"</li>
            </ul>
          </div>

          {/* 7. 返回按钮 */}
          <div style={{ textAlign: 'center' }}>
            <button onClick={() => window.history.back()} style={{ backgroundColor: '#42b983', color: 'white', border: 'none', padding: '12px 30px', borderRadius: '20px', fontSize: '16px', cursor: 'pointer', transition: 'background 0.3s' }}
              onMouseOver={e => e.target.style.backgroundColor = '#359e6b'} onMouseOut={e => e.target.style.backgroundColor = '#42b983'}>
              ← 返回列表
            </button>
          </div>
        </div>
      </div>
    );
  }

  // ==================== 第二页：黄芪党参乌鸡汤 ====================
if (id === '2') {
    return (
      <div style={{ padding: '30px', fontFamily: 'SimSun, sans-serif', backgroundColor: '#fdfdfd', minHeight: '100vh', maxWidth: '900px', margin: '0 auto' }}>
        {/* 1. 顶部大图 */}
        <div style={{ width: '100%', height: '675px', borderRadius: '12px', overflow: 'hidden', boxShadow: '0 4px 15px rgba(0,0,0,0.1)', marginBottom: '30px' }}>
          <img src="/2.jpg" alt="黄芪党参乌鸡汤" style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'opacity 0.8s ease-out, transform 0.8s ease-out', opacity: isLoaded ? 1 : 0, transform: isLoaded ? 'scale(1)' : 'scale(1.05)' }} />
        </div>

        {/* 内容容器 */}
        <div style={{
          transition: 'opacity 0.8s ease-out 0.2s, transform 0.8s ease-out 0.2s',
          opacity: isLoaded ? 1 : 0,
          transform: isLoaded ? 'translateY(0)' : 'translateY(20px)'
        }}>
          {/* 2. 标题部分 */}
          <h1 style={{ textAlign: 'center', color: '#333', borderBottom: '2px solid #e0c89f', paddingBottom: '15px', marginBottom: '8px', fontSize: '28px' }}>🐔 黄芪党参乌鸡汤</h1>
          <p style={{ textAlign: 'center', color: '#999', fontSize: '14px', marginBottom: '30px' }}>益气固表 · 增强免疫力 · 经典药膳</p>

          {/* 3. 用料卡片 */}
          <div style={{ backgroundColor: '#fff8f0', padding: '20px 24px', borderRadius: '8px', marginBottom: '24px', border: '1px solid #ffe4cc' }}>
            <h3 style={{ color: '#8B4513', marginBottom: '12px' }}>🥘 所需食材</h3>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, lineHeight: '2' }}>
              <li>🐔 <strong>乌鸡</strong> — 1只（约800g，滋阴补血）</li>
              <li>🌿 <strong>黄芪</strong> — 30g（补气固表，提升免疫力）</li>
              <li>🌿 <strong>党参</strong> — 20g（补中益气，健脾益肺）</li>
              <li>🔴 <strong>红枣</strong> — 6颗（去核，养血安神）</li>
              <li>🍐 <strong>枸杞</strong> — 15g（出锅前15分钟放入）</li>
              <li>🧅 <strong>生姜</strong> — 3片（去腥驱寒）</li>
            </ul>
          </div>

          {/* 4. 适用人群卡片（现在在食材下面，和1/3页顺序完全一致） */}
          <div style={{ backgroundColor: '#fff8f0', padding: '20px 24px', borderRadius: '8px', marginBottom: '24px', border: '1px solid #ffe4cc' }}>
            <h3 style={{ color: '#8B4513', marginBottom: '12px' }}>👥 适用人群</h3>
            <p style={{ lineHeight: '1.8', color: '#664422', margin: 0 }}>本方特别适合<strong>气虚体质、免疫力低下、容易感冒、术后体虚</strong>的人群。</p>
            <div style={{ marginTop: '15px' }}>
              <span style={{ display: 'inline-block', backgroundColor: '#fce4ec', color: '#ad1457', padding: '4px 12px', borderRadius: '15px', marginRight: '10px', marginBottom: '10px', fontSize: '14px' }}>补气养血</span>
              <span style={{ display: 'inline-block', backgroundColor: '#efebe9', color: '#5d4037', padding: '4px 12px', borderRadius: '15px', fontSize: '14px' }}>术后调养</span>
            </div>
          </div>

          {/* 5. 做法 — 详细步骤 */}
          <div style={{ backgroundColor: '#fafafa', padding: '24px', borderRadius: '8px', marginBottom: '24px' }}>
            <h3 style={{ color: '#8B4513', borderLeft: '4px solid #D2691E', paddingLeft: '10px', marginBottom: '20px' }}>🍳 详细做法（约2小时）</h3>
            <div style={{ display: 'flex', gap: '12px', marginBottom: '18px' }}>
              <div style={{ width: '28px', height: '28px', borderRadius: '50%', backgroundColor: '#D2691E', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', flexShrink: 0, marginTop: '2px' }}>1</div>
              <div><strong>乌鸡处理</strong><p style={{ margin: '4px 0 0', color: '#555', lineHeight: '1.7' }}>乌鸡洗净切块，冷水下锅，加姜片焯水去血沫，捞出洗净备用。</p></div>
            </div>
            <div style={{ display: 'flex', gap: '12px', marginBottom: '18px' }}>
              <div style={{ width: '28px', height: '28px', borderRadius: '50%', backgroundColor: '#D2691E', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', flexShrink: 0, marginTop: '2px' }}>2</div>
              <div><strong>药材浸泡</strong><p style={{ margin: '4px 0 0', color: '#555', lineHeight: '1.7' }}>黄芪、党参洗净，用清水浸泡 20 分钟，激发药性。</p></div>
            </div>
            <div style={{ display: 'flex', gap: '12px', marginBottom: '18px' }}>
              <div style={{ width: '28px', height: '28px', borderRadius: '50%', backgroundColor: '#D2691E', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', flexShrink: 0, marginTop: '2px' }}>3</div>
              <div><strong>文火慢炖</strong><p style={{ margin: '4px 0 0', color: '#555', lineHeight: '1.7' }}>将乌鸡、药材、红枣、姜片放入砂锅，加足量清水，大火烧开后转小火慢炖 1.5 小时。</p></div>
            </div>
            <div style={{ display: 'flex', gap: '12px' }}>
              <div style={{ width: '28px', height: '28px', borderRadius: '50%', backgroundColor: '#D2691E', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', flexShrink: 0, marginTop: '2px' }}>4</div>
              <div><strong>加入枸杞</strong><p style={{ margin: '4px 0 0', color: '#555', lineHeight: '1.7' }}>最后 15 分钟加入洗净的枸杞，出锅前加盐调味即可。</p></div>
            </div>
          </div>

          {/* 6. 滋补效果 + 烹饪小贴士 */}
          <div style={{ display: 'flex', gap: '24px', marginBottom: '24px' }}>
            <div style={{ flex: 1, backgroundColor: '#fff8f0', padding: '20px', borderRadius: '8px', border: '1px solid #ffe4cc' }}>
              <h3 style={{ color: '#D2691E', marginBottom: '10px' }}>✨ 滋补功效</h3>
              <p style={{ lineHeight: '1.8', color: '#664422', margin: 0 }}>黄芪补中益气，党参健脾益肺，乌鸡滋阴补血。三者搭配，能有效改善<strong>气短乏力、面色萎黄、易感冒、盗汗</strong>等症状。长期饮用可使精力充沛，面色红润。</p>
            </div>
            <div style={{ flex: 1, backgroundColor: '#f0f8ff', padding: '20px', borderRadius: '8px', border: '1px solid #dceeff' }}>
              <h3 style={{ color: '#2E86AB', marginBottom: '10px' }}>💡 烹饪小贴士</h3>
              <ul style={{ margin: 0, padding: '0 0 0 18px', color: '#555', lineHeight: '1.9' }}>
                <li>乌鸡买的时候让店家处理好，自己洗比较麻烦</li>
                <li>黄芪和党参不要洗太多次，以免药效流失</li>
                <li>炖汤用的水一定要一次加足，中途加水影响口感</li>
                <li>感冒发热期间暂停食用</li>
              </ul>
            </div>
          </div>

          {/* 7. 风险提示 */}
          <div style={{ backgroundColor: '#fff0f0', padding: '20px', borderRadius: '8px', marginBottom: '30px', border: '1px solid #ffcccc' }}>
            <h3 style={{ color: '#C0392B', marginBottom: '10px' }}>⚠️ 风险提示</h3>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, color: '#555' }}>
              <li style={{ padding: '6px 0', borderBottom: '1px dashed #ffdddd' }}><strong>高血压患者：</strong>适量食用，不宜过咸</li>
              <li style={{ padding: '6px 0', borderBottom: '1px dashed #ffdddd' }}><strong>糖尿病患者：</strong>可适量食用，注意控制红枣数量</li>
              <li style={{ padding: '6px 0', borderBottom: '1px dashed #ffdddd' }}><strong>孕期妇女：</strong>可适量食用，建议咨询医师</li>
              <li style={{ padding: '6px 0' }}><strong>实证热盛者：</strong>如有上火症状，不宜食用</li>
            </ul>
          </div>

          {/* 8. 返回按钮 */}
          <div style={{ textAlign: 'center' }}>
            <button onClick={() => window.history.back()} style={{ backgroundColor: '#42b983', color: 'white', border: 'none', padding: '12px 30px', borderRadius: '20px', fontSize: '16px', cursor: 'pointer', transition: 'background 0.3s' }}
              onMouseOver={e => e.target.style.backgroundColor = '#359e6b'} onMouseOut={e => e.target.style.backgroundColor = '#42b983'}>
              ← 返回列表
            </button>
          </div>
        </div>
      </div>
    );
  }
// ==================== 第三页：山药薏米芡实粥 ====================
  if (id === '3') {
    return (
      <div style={{
        padding: '30px',
        fontFamily: 'SimSun, sans-serif',
        backgroundColor: '#fdfdfd',
        minHeight: '100vh',
        maxWidth: '900px',
        margin: '0 auto',
      }}>
        {/* 1. 顶部大图 */}
        <div style={{
          width: '100%',
          height: '675px',
          borderRadius: '12px',
          overflow: 'hidden',
          boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
          marginBottom: '30px'
        }}>
          <img
            src="/3.jpg"
            alt="山药薏米芡实粥"
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              transition: 'opacity 0.8s ease-out, transform 0.8s ease-out',
              opacity: isLoaded ? 1 : 0,
              transform: isLoaded ? 'scale(1)' : 'scale(1.05)',
            }}
          />
        </div>

        {/* 内容容器 */}
        <div style={{
          transition: 'opacity 0.8s ease-out 0.2s, transform 0.8s ease-out 0.2s',
          opacity: isLoaded ? 1 : 0,
          transform: isLoaded ? 'translateY(0)' : 'translateY(20px)',
        }}>
          {/* 2. 标题部分 */}
          <h1 style={{
            textAlign: 'center',
            color: '#333',
            borderBottom: '2px solid #e0c89f',
            paddingBottom: '15px',
            marginBottom: '8px',
            fontSize: '28px'
          }}>
            🍚 山药薏米芡实粥
          </h1>
          <p style={{ textAlign: 'center', color: '#999', fontSize: '14px', marginBottom: '30px' }}>
            健脾祛湿经典方 · 老少皆宜的养生粥
          </p>

          {/* 3. 用料卡片 */}
          <div style={{
            backgroundColor: '#fff8f0',
            padding: '20px 24px',
            borderRadius: '8px',
            marginBottom: '24px',
            border: '1px solid #ffe4cc'
          }}>
            <h3 style={{ color: '#8B4513', marginBottom: '12px' }}>🥘 所需食材</h3>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, lineHeight: '2' }}>
              <li>🍠 <strong>山药</strong> — 50g（新鲜铁棍山药为佳）</li>
              <li>🌾 <strong>薏米</strong> — 50g（建议提前炒熟去寒性）</li>
              <li>🥥 <strong>芡实</strong> — 50g（又称鸡头米，补脾固肾）</li>
              <li>🍚 <strong>大米</strong> — 100g（作为基底）</li>
              <li>💧 <strong>清水</strong> — 适量</li>
            </ul>
          </div>

          {/* 4. 适用人群（这里已经补好了闭合标签） */}
          <div style={{
            backgroundColor: '#fff8f0',
            padding: '20px 24px',
            borderRadius: '8px',
            marginBottom: '24px',
            border: '1px solid #ffe4cc'
          }}>
            <h3 style={{ color: '#8B4513', marginBottom: '12px' }}>👥 适用人群</h3>
            <p style={{ margin: 0, color: '#555', lineHeight: '1.8' }}>
              脾胃虚弱、湿气重者、消化不良、容易疲劳、大便黏腻人群
            </p>
          </div>

          {/* 5. 做法 — 详细步骤 */}
          <div style={{
            backgroundColor: '#fafafa',
            padding: '24px',
            borderRadius: '8px',
            marginBottom: '24px'
          }}>
            <h3 style={{ color: '#8B4513', borderLeft: '4px solid #D2691E', paddingLeft: '10px', marginBottom: '20px' }}>
              🍳 详细做法（约1小时）
            </h3>

            {/* 步骤1 */}
            <div style={{ display: 'flex', gap: '12px', marginBottom: '18px' }}>
              <div style={{ width: '28px', height: '28px', borderRadius: '50%', backgroundColor: '#D2691E', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', flexShrink: 0, marginTop: '2px' }}>1</div>
              <div>
                <strong>食材预处理</strong>
                <p style={{ margin: '4px 0 0', color: '#555', lineHeight: '1.7' }}>
                  薏米提前浸泡 2 小时（或隔夜），芡实浸泡 1 小时，山药去皮切滚刀块。
                </p>
              </div>
            </div>

            {/* 步骤2 */}
            <div style={{ display: 'flex', gap: '12px', marginBottom: '18px' }}>
              <div style={{ width: '28px', height: '28px', borderRadius: '50%', backgroundColor: '#D2691E', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', flexShrink: 0, marginTop: '2px' }}>2</div>
              <div>
                <strong>煮粥底</strong>
                <p style={{ margin: '4px 0 0', color: '#555', lineHeight: '1.7' }}>
                  锅中加入大米、泡好的薏米和芡实，倒入足量清水，大火煮沸。
                </p>
              </div>
            </div>

            {/* 步骤3 */}
            <div style={{ display: 'flex', gap: '12px', marginBottom: '18px' }}>
              <div style={{ width: '28px', height: '28px', borderRadius: '50%', backgroundColor: '#D2691E', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', flexShrink: 0, marginTop: '2px' }}>3</div>
              <div>
                <strong>小火慢熬</strong>
                <p style={{ margin: '4px 0 0', color: '#555', lineHeight: '1.7' }}>
                  转小火熬煮 40 分钟，期间不时搅拌防粘底。
                </p>
              </div>
            </div>

            {/* 步骤4 */}
            <div style={{ display: 'flex', gap: '12px' }}>
              <div style={{ width: '28px', height: '28px', borderRadius: '50%', backgroundColor: '#D2691E', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', flexShrink: 0, marginTop: '2px' }}>4</div>
              <div>
                <strong>加入山药</strong>
                <p style={{ margin: '4px 0 0', color: '#555', lineHeight: '1.7' }}>
                  最后 15 分钟放入山药块，煮至软烂粘稠，出锅前加少许盐调味。
                </p>
              </div>
            </div>
          </div>

          {/* 6. 滋补效果 + 小贴士 两列 */}
          <div style={{ display: 'flex', gap: '24px', marginBottom: '24px' }}>
            <div style={{ flex: 1, backgroundColor: '#fff8f0', padding: '20px', borderRadius: '8px', border: '1px solid #ffe4cc' }}>
              <h3 style={{ color: '#D2691E', marginBottom: '10px' }}>✨ 滋补功效</h3>
              <p style={{ lineHeight: '1.8', color: '#664422', margin: 0 }}>
                山药补脾养胃，薏米利水渗湿，芡实固肾涩精。三者与大米同煮，能有效改善<strong>脾虚湿盛导致的食欲不振、大便不成形、身体沉重乏力</strong>等问题。口感软糯，极易消化。
              </p>
            </div>
            <div style={{ flex: 1, backgroundColor: '#f0f8ff', padding: '20px', borderRadius: '8px', border: '1px solid #dceeff' }}>
              <h3 style={{ color: '#2E86AB', marginBottom: '10px' }}>💡 烹饪小贴士</h3>
              <ul style={{ margin: 0, padding: '0 0 0 18px', color: '#555', lineHeight: '1.9' }}>
                <li>薏米性微寒，<strong>孕妇</strong>或体质虚寒者建议先将薏米干锅炒至微黄再用</li>
                <li>芡实质地较硬，一定要提前浸泡，否则煮不烂</li>
                <li>喜欢甜口的可以加红枣或冰糖，做成甜粥</li>
                <li>用电饭煲“煮粥模式”更省心，水量要比平时煮饭多一些</li>
              </ul>
            </div>
          </div>

          {/* 7. 风险提示 */}
          <div style={{ backgroundColor: '#fff0f0', padding: '20px', borderRadius: '8px', marginBottom: '30px', border: '1px solid #ffcccc' }}>
            <h3 style={{ color: '#C0392B', marginBottom: '10px' }}>⚠️ 风险提示</h3>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, color: '#555' }}>
              <li style={{ padding: '6px 0', borderBottom: '1px dashed #ffdddd' }}><strong>便秘者：</strong>芡实收敛固涩，便秘人群不宜过量食用</li>
              <li style={{ padding: '6px 0', borderBottom: '1px dashed #ffdddd' }}><strong>糖尿病患者：</strong>大米升糖较快，需严格控制食用量</li>
              <li style={{ padding: '6px 0', borderBottom: '1px dashed #ffdddd' }}><strong>孕妇：</strong>薏米存在争议，建议咨询医生后再食用</li>
              <li style={{ padding: '6px 0' }}><strong>过敏体质：</strong>对谷物或山药过敏者禁食</li>
            </ul>
          </div>

          {/* 8. 返回按钮 */}
          <div style={{ textAlign: 'center' }}>
            <button
              onClick={() => window.history.back()}
              style={{
                backgroundColor: '#42b983',
                color: 'white',
                border: 'none',
                padding: '12px 30px',
                borderRadius: '20px',
                fontSize: '16px',
                cursor: 'pointer',
                transition: 'background 0.3s'
              }}
              onMouseOver={e => e.target.style.backgroundColor = '#359e6b'}
              onMouseOut={e => e.target.style.backgroundColor = '#42b983'}
            >
              ← 返回列表
            </button>
          </div>
        </div>
      </div>
    );
  }
// ==================== 第四页：绿豆百合汤 ====================
  if (id === '4') {
    return (
      <div style={{ padding: '30px', fontFamily: 'SimSun, sans-serif', backgroundColor: '#fdfdfd', minHeight: '100vh', maxWidth: '900px', margin: '0 auto' }}>
        {/* 1. 顶部大图 */}
        <div style={{ width: '100%', height: '675px', borderRadius: '12px', overflow: 'hidden', boxShadow: '0 4px 15px rgba(0,0,0,0.1)', marginBottom: '30px' }}>
          <img src="/4.jpg" alt="绿豆百合汤" style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'opacity 0.8s ease-out, transform 0.8s ease-out', opacity: isLoaded ? 1 : 0, transform: isLoaded ? 'scale(1)' : 'scale(1.05)' }} />
        </div>

        {/* 内容容器 */}
        <div style={{
          transition: 'opacity 0.8s ease-out 0.2s, transform: 0.8s ease-out 0.2s',
          opacity: isLoaded ? 1 : 0,
          transform: isLoaded ? 'translateY(0)' : 'translateY(20px)'
        }}>
          {/* 2. 标题部分 */}
          <h1 style={{ textAlign: 'center', color: '#333', borderBottom: '2px solid #e0c89f', paddingBottom: '15px', marginBottom: '8px', fontSize: '28px' }}>🥣 绿豆百合汤</h1>
          <p style={{ textAlign: 'center', color: '#999', fontSize: '14px', marginBottom: '30px' }}>夏季解暑 · 清热去火 · 经典甜品</p>

          {/* 3. 用料卡片 */}
          <div style={{ backgroundColor: '#fff8f0', padding: '20px 24px', borderRadius: '8px', marginBottom: '24px', border: '1px solid #ffe4cc' }}>
            <h3 style={{ color: '#8B4513', marginBottom: '12px' }}>🥘 所需食材</h3>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, lineHeight: '2' }}>
              <li>🌱 <strong>绿豆</strong> — 50g（清热解毒，消暑利水）</li>
              <li>🌼 <strong>干百合</strong> — 20g（润肺止咳，宁心安神）</li>
              <li>🍬 <strong>冰糖</strong> — 30g（清甜调味，可根据口味增减）</li>
              <li>💧 <strong>清水</strong> — 1000ml（没过食材约3倍）</li>
            </ul>
          </div>

          {/* 4. 适用人群 */}
          <div style={{ backgroundColor: '#fff8f0', padding: '20px 24px', borderRadius: '8px', marginBottom: '24px', border: '1px solid #ffe4cc' }}>
            <h3 style={{ color: '#8B4513', marginBottom: '12px' }}>👥 适用人群</h3>
            <p style={{ lineHeight: '1.8', color: '#664422', margin: 0 }}>本方特别适合<strong>夏季怕热、易上火、口干舌燥、咽喉肿痛、小便短赤</strong>的人群。</p>
            <div style={{ marginTop: '15px' }}>
              <span style={{ display: 'inline-block', backgroundColor: '#fce4ec', color: '#ad1457', padding: '4px 12px', borderRadius: '15px', marginRight: '10px', marginBottom: '10px', fontSize: '14px' }}>清热解暑</span>
              <span style={{ display: 'inline-block', backgroundColor: '#efebe9', color: '#5d4037', padding: '4px 12px', borderRadius: '15px', fontSize: '14px' }}>润肺安神</span>
            </div>
          </div>

          {/* 5. 做法 — 详细步骤 */}
          <div style={{ backgroundColor: '#fafafa', padding: '24px', borderRadius: '8px', marginBottom: '24px' }}>
            <h3 style={{ color: '#8B4513', borderLeft: '4px solid #D2691E', paddingLeft: '10px', marginBottom: '20px' }}>🍳 详细做法（约1小时）</h3>
            {/* 步骤1 */}
            <div style={{ display: 'flex', gap: '12px', marginBottom: '18px' }}>
              <div style={{ width: '28px', height: '28px', borderRadius: '50%', backgroundColor: '#D2691E', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', flexShrink: 0, marginTop: '2px' }}>1</div>
              <div>
                <strong>浸泡食材</strong>
                <p style={{ margin: '4px 0 0', color: '#555', lineHeight: '1.7' }}>绿豆洗净，用清水浸泡30分钟（更易煮烂开花）；干百合用温水泡发20分钟，洗净沥干。</p>
              </div>
            </div>
            {/* 步骤2 */}
            <div style={{ display: 'flex', gap: '12px', marginBottom: '18px' }}>
              <div style={{ width: '28px', height: '28px', borderRadius: '50%', backgroundColor: '#D2691E', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', flexShrink: 0, marginTop: '2px' }}>2</div>
              <div>
                <strong>熬煮绿豆</strong>
                <p style={{ margin: '4px 0 0', color: '#555', lineHeight: '1.7' }}>锅中加清水，放入绿豆，大火煮沸后转最小火，加盖慢煮40分钟，至绿豆开花酥烂。</p>
              </div>
            </div>
            {/* 步骤3 */}
            <div style={{ display: 'flex', gap: '12px' }}>
              <div style={{ width: '28px', height: '28px', borderRadius: '50%', backgroundColor: '#D2691E', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', flexShrink: 0, marginTop: '2px' }}>3</div>
              <div>
                <strong>加入百合调味</strong>
                <p style={{ margin: '4px 0 0', color: '#555', lineHeight: '1.7' }}>放入泡好的百合和冰糖，继续煮10分钟即可关火。可热饮，也可冷藏后口感更佳。</p>
              </div>
            </div>
          </div>

          {/* 6. 滋补效果 + 烹饪小贴士 */}
          <div style={{ display: 'flex', gap: '24px', marginBottom: '24px' }}>
            <div style={{ flex: 1, backgroundColor: '#fff8f0', padding: '20px', borderRadius: '8px', border: '1px solid #ffe4cc' }}>
              <h3 style={{ color: '#D2691E', marginBottom: '10px' }}>✨ 滋补功效</h3>
              <p style={{ lineHeight: '1.8', color: '#664422', margin: 0 }}>绿豆味甘性寒，能清热解毒、消暑利水；百合养阴润肺、宁心安神。二者搭配，可有效缓解<strong>夏季暑热烦渴、肺热咳嗽、心烦失眠</strong>等问题，是老少皆宜的清凉食疗方。</p>
            </div>
            <div style={{ flex: 1, backgroundColor: '#f0f8ff', padding: '20px', borderRadius: '8px', border: '1px solid #dceeff' }}>
              <h3 style={{ color: '#2E86AB', marginBottom: '10px' }}>💡 烹饪小贴士</h3>
              <ul style={{ margin: 0, padding: '0 0 0 18px', color: '#555', lineHeight: '1.9' }}>
                <li>绿豆皮富含花青素，建议连皮食用，营养更全面</li>
                <li>煮绿豆时不要加碱，会破坏维生素B族</li>
                <li>体质虚寒者可将绿豆减半，或加2片生姜中和寒性</li>
                <li>冷藏后饮用风味更佳，但脾胃弱的人建议热饮</li>
              </ul>
            </div>
          </div>

          {/* 7. 风险提示 */}
          <div style={{ backgroundColor: '#fff0f0', padding: '20px', borderRadius: '8px', marginBottom: '30px', border: '1px solid #ffcccc' }}>
            <h3 style={{ color: '#C0392B', marginBottom: '10px' }}>⚠️ 风险提示</h3>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, color: '#555' }}>
              <li style={{ padding: '6px 0', borderBottom: '1px dashed #ffdddd' }}><strong>糖尿病患者：</strong>冰糖会升高血糖，建议少放或不放糖</li>
              <li style={{ padding: '6px 0', borderBottom: '1px dashed #ffdddd' }}><strong>脾胃虚寒者：</strong>绿豆性寒，容易腹泻、胃痛的人群不宜过量饮用</li>
              <li style={{ padding: '6px 0', borderBottom: '1px dashed #ffdddd' }}><strong>经期女性：</strong>生理期尽量避免饮用冰镇绿豆汤，以免加重痛经</li>
              <li style={{ padding: '6px 0' }}><strong>服药期间：</strong>绿豆可能降低部分中药药效，建议服药前后2小时再饮用</li>
            </ul>
          </div>

          {/* 8. 返回按钮 */}
          <div style={{ textAlign: 'center' }}>
            <button onClick={() => window.history.back()} style={{ backgroundColor: '#42b983', color: 'white', border: 'none', padding: '12px 30px', borderRadius: '20px', fontSize: '16px', cursor: 'pointer', transition: 'background 0.3s' }}
              onMouseOver={e => e.target.style.backgroundColor = '#359e6b'} onMouseOut={e => e.target.style.backgroundColor = '#42b983'}>
              ← 返回列表
            </button>
          </div>
        </div>
      </div>
    );
  }

else if (id === '4') {
  return (
    <div style={{ maxWidth: '900px', margin: '0 auto', padding: '20px', fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif' }}>
      {/* 头部图片区域 */}
      <div style={{ textAlign: 'center', marginBottom: '30px' }}>
        <img src="/5.jpg" alt="枸杞红枣茶" style={{ width: '100%', maxWidth: '500px', height: 'auto', borderRadius: '12px', boxShadow: '0 4px 12px rgba(0,0,0,0.08)' }} />
      </div>

      {/* 主体卡片 */}
      <div style={{ backgroundColor: '#fff', padding: '40px', borderRadius: '12px', boxShadow: '0 2px 8px rgba(0,0,0,0.05)' }}>

        {/* 1. 标题（已闭合） */}
        <h1 style={{ textAlign: 'center', color: '#333', marginBottom: '10px', fontSize: '32px', fontWeight: 600 }}>枸杞红枣茶</h1>
        <p style={{ textAlign: 'center', color: '#666', marginBottom: '40px', fontSize: '16px' }}>补气养血 · 温润滋补 · 经典养生茶</p>

        {/* 2. 食材与人群（p标签已全部闭合） */}
        <div style={{ display: 'flex', gap: '40px', marginBottom: '40px' }}>
          <div style={{ flex: 1 }}>
            <h3 style={{ color: '#D2691E', marginBottom: '12px', fontSize: '18px', borderLeft: '4px solid #D2691E', paddingLeft: '10px' }}>食材组成</h3>
            <p style={{ color: '#555', lineHeight: '1.8', fontSize: '15px' }}>枸杞15克、红枣8颗、桂圆5颗</p>
          </div>
          <div style={{ flex: 1 }}>
            <h3 style={{ color: '#D2691E', marginBottom: '12px', fontSize: '18px', borderLeft: '4px solid #D2691E', paddingLeft: '10px' }}>适用人群</h3>
            <p style={{ color: '#555', lineHeight: '1.8', fontSize: '15px' }}>气血不足、视力疲劳者</p>
          </div>
        </div>

        {/* 3. 标签 */}
        <div style={{ display: 'flex', gap: '12px', marginBottom: '40px', justifyContent: 'center' }}>
          <span style={{ backgroundColor: '#f0e6d2', color: '#8B4513', padding: '6px 16px', borderRadius: '20px', fontSize: '14px', fontWeight: 500 }}>补气养血</span>
          <span style={{ backgroundColor: '#e6f7ff', color: '#005080', padding: '6px 16px', borderRadius: '20px', fontSize: '14px', fontWeight: 500 }}>秋冬进补</span>
        </div>

        {/* 4. 详细做法 */}
        <div style={{ marginBottom: '40px' }}>
          <h2 style={{ color: '#333', marginBottom: '20px', fontSize: '24px', textAlign: 'center' }}>制作步骤</h2>

          {/* 步骤1 */}
          <div style={{ display: 'flex', gap: '16px', marginBottom: '20px', alignItems: 'flex-start' }}>
            <div style={{ width: '32px', height: '32px', borderRadius: '50%', backgroundColor: '#D2691E', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', flexShrink: 0, marginTop: '2px' }}>1</div>
            <div>
              <strong style={{ color: '#333', fontSize: '16px' }}>准备与清洗</strong>
              <p style={{ margin: '4px 0 0', color: '#555', lineHeight: '1.7' }}>将红枣去核切片，枸杞和桂圆用清水快速冲洗一遍，沥干备用。</p>
            </div>
          </div>

          {/* 步骤2 */}
          <div style={{ display: 'flex', gap: '16px', marginBottom: '20px', alignItems: 'flex-start' }}>
            <div style={{ width: '32px', height: '32px', borderRadius: '50%', backgroundColor: '#D2691E', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', flexShrink: 0, marginTop: '2px' }}>2</div>
            <div>
              <strong style={{ color: '#333', fontSize: '16px' }}>冷水下锅</strong>
              <p style={{ margin: '4px 0 0', color: '#555', lineHeight: '1.7' }}>将处理好的红枣和桂圆放入锅中，加入约600ml清水，大火煮开。</p>
            </div>
          </div>

          {/* 步骤3 */}
          <div style={{ display: 'flex', gap: '16px', marginBottom: '20px', alignItems: 'flex-start' }}>
            <div style={{ width: '32px', height: '32px', borderRadius: '50%', backgroundColor: '#D2691E', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', flexShrink: 0, marginTop: '2px' }}>3</div>
            <div>
              <strong style={{ color: '#333', fontSize: '16px' }}>小火慢煮</strong>
              <p style={{ margin: '4px 0 0', color: '#555', lineHeight: '1.7' }}>转小火继续煮10-15分钟，让食材的营养充分释放到水中。</p>
            </div>
          </div>

          {/* 步骤4 */}
          <div style={{ display: 'flex', gap: '16px', marginBottom: '20px', alignItems: 'flex-start' }}>
            <div style={{ width: '32px', height: '32px', borderRadius: '50%', backgroundColor: '#D2691E', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', flexShrink: 0, marginTop: '2px' }}>4</div>
            <div>
              <strong style={{ color: '#333', fontSize: '16px' }}>加入枸杞出锅</strong>
              <p style={{ margin: '4px 0 0', color: '#555', lineHeight: '1.7' }}>关火前2分钟放入洗净的枸杞，利用余温焖泡即可。</p>
            </div>
          </div>
        </div>

        {/* 5. 滋补效果 + 烹饪小贴士 */}
        <div style={{ display: 'flex', gap: '24px', marginBottom: '24px' }}>
          <div style={{ flex: 1, backgroundColor: '#fff8f0', padding: '20px', borderRadius: '8px', border: '1px solid #ffe4cc' }}>
            <h3 style={{ color: '#D2691E', marginBottom: '10px' }}>✨ 滋补功效</h3>
            <p style={{ lineHeight: '1.8', color: '#664422', margin: 0 }}>红枣补中益气，枸杞滋补肝肾，桂圆养血安神。三者搭配，能有效改善<strong>面色萎黄、手脚冰凉、长时间用眼导致的视力模糊</strong>等症状。</p>
          </div>
          <div style={{ flex: 1, backgroundColor: '#f0f8ff', padding: '20px', borderRadius: '8px', border: '1px solid #dceeff' }}>
            <h3 style={{ color: '#2E86AB', marginBottom: '10px' }}>💡 烹饪小贴士</h3>
            <ul style={{ margin: 0, padding: '0 0 0 18px', color: '#555', lineHeight: '1.9' }}>
              <li>红枣最好去核，以免上火。</li>
              <li>枸杞不宜久煮，高温会破坏其营养成分，最后放最佳。</li>
              <li>这款茶偏温补，容易上火（实热体质）的人少喝。</li>
            </ul>
          </div>
        </div>

        {/* 6. 风险提示 */}
        <div style={{ backgroundColor: '#fff0f0', padding: '20px', borderRadius: '8px', marginBottom: '30px', border: '1px solid #ffcccc' }}>
          <h3 style={{ color: '#C0392B', marginBottom: '10px' }}>⚠️ 风险提示</h3>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, color: '#555' }}>
            <li style={{ padding: '6px 0', borderBottom: '1px dashed #ffdddd' }}><strong>糖尿病患者：</strong>红枣和桂圆含糖量高，建议少放或不放糖。</li>
            <li style={{ padding: '6px 0', borderBottom: '1px dashed #ffdddd' }}><strong>感冒发烧者：</strong>体内有实热、发烧时不宜饮用，以免加重病情。</li>
            <li style={{ padding: '6px 0' }}><strong>经期女性：</strong>月经量过大时不宜饮用，以免导致出血量增加。</li>
          </ul>
        </div>

        {/* 7. 返回按钮 */}
        <div style={{ textAlign: 'center' }}>
          <button onClick={() => window.history.back()} style={{ backgroundColor: '#42b983', color: 'white', border: 'none', padding: '12px 30px', borderRadius: '20px', fontSize: '16px', cursor: 'pointer', transition: 'background 0.3s' }}
            onMouseOver={e => e.target.style.backgroundColor = '#359e6b'} onMouseOut={e => e.target.style.backgroundColor = '#42b983'}>
            ← 返回列表
          </button>
        </div>

      </div>
    </div>
  );
}

else if (id === '5') {
  return (
    <div style={{
      padding: '30px',
      fontFamily: 'SimSun, sans-serif',
      backgroundColor: '#fdfdfd',
      minHeight: '100vh',
      maxWidth: '900px',
      margin: '0 auto',
    }}>
      {/* 1. 顶部大图（4:3比例 + 淡入缩放动画，和前几页完全一致） */}
      <div style={{
        width: '100%',
        height: 'auto',
        aspectRatio: '4/3',
        borderRadius: '12px',
        overflow: 'hidden',
        boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
        marginBottom: '30px'
      }}>
        <img
          src="/5.jpg"
          alt="陈皮荷叶茶"
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transition: 'opacity 0.8s ease-out, transform 0.8s ease-out',
            opacity: isLoaded ? 1 : 0,
            transform: isLoaded ? 'scale(1)' : 'scale(1.05)',
          }}
        />
      </div>

      {/* 内容容器（延迟0.2s上滑动画，和前几页完全一致） */}
      <div style={{
        transition: 'opacity 0.8s ease-out 0.2s, transform 0.8s ease-out 0.2s',
        opacity: isLoaded ? 1 : 0,
        transform: isLoaded ? 'translateY(0)' : 'translateY(20px)',
      }}>
        {/* 2. 标题部分（样式和前几页完全一致） */}
        <h1 style={{
          textAlign: 'center',
          color: '#333',
          borderBottom: '2px solid #e0c89f',
          paddingBottom: '15px',
          marginBottom: '8px',
          fontSize: '28px'
        }}>
          🌿 陈皮荷叶茶
        </h1>
        <p style={{ textAlign: 'center', color: '#999', fontSize: '14px', marginBottom: '30px' }}>
          消食化积 · 清热利湿 · 经典代茶饮
        </p>

        {/* 3. 用料卡片（样式和前几页完全一致） */}
        <div style={{
          backgroundColor: '#fff8f0',
          padding: '20px 24px',
          borderRadius: '8px',
          marginBottom: '24px',
          border: '1px solid #ffe4cc'
        }}>
          <h3 style={{ color: '#8B4513', marginBottom: '12px' }}>🥘 所需食材</h3>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, lineHeight: '2' }}>
            <li>🌿 <strong>陈皮</strong> — 10g（三年以上老陈皮为佳，理气健脾）</li>
            <li>🍃 <strong>干荷叶</strong> — 10g（清暑化湿，降脂消肿）</li>
            <li>🔴 <strong>山楂</strong> — 5g（消食化积，增强口感）</li>
            <li>🍯 <strong>蜂蜜/冰糖</strong> — 适量（可选，调和口感）</li>
          </ul>
        </div>

        {/* 4. 适用人群（样式和前几页完全一致，标签样式和第二页统一） */}
        <div style={{
          backgroundColor: '#fff8f0',
          padding: '20px 24px',
          borderRadius: '8px',
          marginBottom: '24px',
          border: '1px solid #ffe4cc'
        }}>
          <h3 style={{ color: '#8B4513', marginBottom: '12px' }}>👥 适用人群</h3>
          <p style={{ lineHeight: '1.8', color: '#664422', margin: 0 }}>
            本方特别适合<strong>痰湿体质、消化不良、血脂偏高、夏季暑湿困重、聚餐后腹胀</strong>的人群。
          </p>
          <div style={{ marginTop: '15px' }}>
            <span style={{ display: 'inline-block', backgroundColor: '#FFE4B5', color: '#8B4513', padding: '6px 12px', borderRadius: '20px', fontSize: '14px', marginRight: '10px', marginBottom: '10px' }}>祛湿化痰</span>
            <span style={{ display: 'inline-block', backgroundColor: '#B0E0E6', color: '#006400', padding: '6px 12px', borderRadius: '20px', fontSize: '14px' }}>消食降脂</span>
          </div>
        </div>

        {/* 5. 做法 — 详细步骤（样式和前几页完全一致） */}
        <div style={{
          backgroundColor: '#fafafa',
          padding: '24px',
          borderRadius: '8px',
          marginBottom: '24px'
        }}>
          <h3 style={{ color: '#8B4513', borderLeft: '4px solid #D2691E', paddingLeft: '10px', marginBottom: '20px' }}>
            🍳 详细做法（约10分钟）
          </h3>

          {/* 步骤1 */}
          <div style={{ display: 'flex', gap: '12px', marginBottom: '18px' }}>
            <div style={{ width: '28px', height: '28px', borderRadius: '50%', backgroundColor: '#D2691E', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', flexShrink: 0, marginTop: '2px' }}>1</div>
            <div>
              <strong>清洗去尘</strong>
              <p style={{ margin: '4px 0 0', color: '#555', lineHeight: '1.7' }}>
                陈皮、荷叶、山楂用清水快速冲洗一遍，去除表面浮尘，沥干备用。
              </p>
            </div>
          </div>

          {/* 步骤2 */}
          <div style={{ display: 'flex', gap: '12px', marginBottom: '18px' }}>
            <div style={{ width: '28px', height: '28px', borderRadius: '50%', backgroundColor: '#D2691E', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', flexShrink: 0, marginTop: '2px' }}>2</div>
            <div>
              <strong>沸水焖泡/煎煮</strong>
              <p style={{ margin: '4px 0 0', color: '#555', lineHeight: '1.7' }}>
                将所有食材放入茶壶，倒入500ml沸水，加盖焖泡10分钟；若用锅煮，加水煮沸后转小火煮5分钟即可。
              </p>
            </div>
          </div>

          {/* 步骤3 */}
          <div style={{ display: 'flex', gap: '12px' }}>
            <div style={{ width: '28px', height: '28px', borderRadius: '50%', backgroundColor: '#D2691E', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', flexShrink: 0, marginTop: '2px' }}>3</div>
            <div>
              <strong>调味饮用</strong>
              <p style={{ margin: '4px 0 0', color: '#555', lineHeight: '1.7' }}>
                待茶汤温度降至60℃以下，可根据口味加少量蜂蜜或冰糖调味，可反复冲泡2-3次。
              </p>
            </div>
          </div>
        </div>

        {/* 6. 滋补效果 + 烹饪小贴士（两列样式和前几页完全一致） */}
        <div style={{ display: 'flex', gap: '24px', marginBottom: '24px' }}>
          <div style={{ flex: 1, backgroundColor: '#fff8f0', padding: '20px', borderRadius: '8px', border: '1px solid #ffe4cc' }}>
            <h3 style={{ color: '#D2691E', marginBottom: '10px' }}>✨ 滋补功效</h3>
            <p style={{ lineHeight: '1.8', color: '#664422', margin: 0 }}>
              陈皮理气健脾，荷叶清暑化湿，山楂消食化积。三者搭配，能有效改善<strong>脘腹胀满、食欲不振、肢体困重、血脂偏高</strong>等问题，尤其适合夏季或聚餐后饮用，清爽解腻。
            </p>
          </div>
          <div style={{ flex: 1, backgroundColor: '#f0f8ff', padding: '20px', borderRadius: '8px', border: '1px solid #dceeff' }}>
            <h3 style={{ color: '#2E86AB', marginBottom: '10px' }}>💡 烹饪小贴士</h3>
            <ul style={{ margin: 0, padding: '0 0 0 18px', color: '#555', lineHeight: '1.9' }}>
              <li>陈皮年份越久效果越好，新会陈皮为最佳选择</li>
              <li>荷叶性凉，脾胃虚寒者可减少荷叶用量，或加2片生姜中和</li>
              <li>蜂蜜需待茶汤降温后加入，避免高温破坏营养</li>
              <li>空腹不宜大量饮用，以免刺激肠胃</li>
            </ul>
          </div>
        </div>

        {/* 7. 风险提示（样式和前几页完全一致） */}
        <div style={{ backgroundColor: '#fff0f0', padding: '20px', borderRadius: '8px', marginBottom: '30px', border: '1px solid #ffcccc' }}>
          <h3 style={{ color: '#C0392B', marginBottom: '10px' }}>⚠️ 风险提示</h3>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, color: '#555' }}>
            <li style={{ padding: '6px 0', borderBottom: '1px dashed #ffdddd' }}><strong>胃酸过多者：</strong>山楂含果酸，会加重胃酸分泌，不宜多喝</li>
            <li style={{ padding: '6px 0', borderBottom: '1px dashed #ffdddd' }}><strong>孕妇：</strong>荷叶有活血作用，孕早期不建议饮用</li>
            <li style={{ padding: '6px 0', borderBottom: '1px dashed #ffdddd' }}><strong>低血压人群：</strong>荷叶有一定降压作用，低血压者慎用</li>
            <li style={{ padding: '6px 0' }}><strong>经期女性：</strong>月经量过大时不宜饮用，以免增加出血量</li>
          </ul>
        </div>

        {/* 8. 返回按钮（样式和前几页完全一致） */}
        <div style={{ textAlign: 'center' }}>
          <button
            onClick={() => window.history.back()}
            style={{
              backgroundColor: '#42b983',
              color: 'white',
              border: 'none',
              padding: '12px 30px',
              borderRadius: '20px',
              fontSize: '16px',
              cursor: 'pointer',
              transition: 'background 0.3s'
            }}
            onMouseOver={e => e.target.style.backgroundColor = '#359e6b'}
            onMouseOut={e => e.target.style.backgroundColor = '#42b983'}
          >
            ← 返回列表
          </button>
        </div>
      </div>
    </div>
  );
}

else if (id === '6') {
  return (
    <div style={{
      padding: '30px',
      fontFamily: 'SimSun, sans-serif',
      backgroundColor: '#fdfdfd',
      minHeight: '100vh',
      maxWidth: '900px',
      margin: '0 auto',
    }}>
      {/* 1. 顶部大图（4:3比例 + 淡入缩放动画，和前几页完全一致） */}
      <div style={{
        width: '100%',
        height: 'auto',
        aspectRatio: '4/3',
        borderRadius: '12px',
        overflow: 'hidden',
        boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
        marginBottom: '30px'
      }}>
        <img
          src="/6.jpg"
          alt="陈皮荷叶茶"
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transition: 'opacity 0.8s ease-out, transform 0.8s ease-out',
            opacity: isLoaded ? 1 : 0,
            transform: isLoaded ? 'scale(1)' : 'scale(1.05)',
          }}
        />
      </div>

      {/* 内容容器（延迟0.2s上滑动画，和前几页完全一致） */}
      <div style={{
        transition: 'opacity 0.8s ease-out 0.2s, transform: 0.8s ease-out 0.2s',
        opacity: isLoaded ? 1 : 0,
        transform: isLoaded ? 'translateY(0)' : 'translateY(20px)',
      }}>
        {/* 2. 标题部分（样式和前几页完全一致） */}
        <h1 style={{
          textAlign: 'center',
          color: '#333',
          borderBottom: '2px solid #e0c89f',
          paddingBottom: '15px',
          marginBottom: '8px',
          fontSize: '28px'
        }}>
          🌿 陈皮荷叶茶
        </h1>
        <p style={{ textAlign: 'center', color: '#999', fontSize: '14px', marginBottom: '30px' }}>
          消食化积 · 清热利湿 · 降脂减肥
        </p>

        {/* 3. 用料卡片（样式和前几页完全一致） */}
        <div style={{
          backgroundColor: '#fff8f0',
          padding: '20px 24px',
          borderRadius: '8px',
          marginBottom: '24px',
          border: '1px solid #ffe4cc'
        }}>
          <h3 style={{ color: '#8B4513', marginBottom: '12px' }}>🥘 所需食材</h3>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, lineHeight: '2' }}>
            <li>🌿 <strong>陈皮</strong> — 10g（三年以上老陈皮为佳，理气健脾）</li>
            <li>🍃 <strong>干荷叶</strong> — 10g（清暑化湿，降脂消肿）</li>
            <li>🔴 <strong>山楂</strong> — 5g（消食化积，增强口感）</li>
            <li>🍯 <strong>蜂蜜/冰糖</strong> — 适量（可选，调和口感）</li>
          </ul>
        </div>

        {/* 4. 适用人群（样式和前几页完全一致，标签和第二页统一） */}
        <div style={{
          backgroundColor: '#fff8f0',
          padding: '20px 24px',
          borderRadius: '8px',
          marginBottom: '24px',
          border: '1px solid #ffe4cc'
        }}>
          <h3 style={{ color: '#8B4513', marginBottom: '12px' }}>👥 适用人群</h3>
          <p style={{ lineHeight: '1.8', color: '#664422', margin: 0 }}>
            本方特别适合<strong>痰湿体质、消化不良、血脂偏高、夏季暑湿困重、聚餐后腹胀</strong>的人群。
          </p>
          <div style={{ marginTop: '15px' }}>
            <span style={{ display: 'inline-block', backgroundColor: '#FFE4B5', color: '#8B4513', padding: '6px 12px', borderRadius: '20px', fontSize: '14px', marginRight: '10px', marginBottom: '10px' }}>祛湿化痰</span>
            <span style={{ display: 'inline-block', backgroundColor: '#B0E0E6', color: '#006400', padding: '6px 12px', borderRadius: '20px', fontSize: '14px' }}>消食降脂</span>
          </div>
        </div>

        {/* 5. 做法 — 详细步骤（样式和前几页完全一致） */}
        <div style={{
          backgroundColor: '#fafafa',
          padding: '24px',
          borderRadius: '8px',
          marginBottom: '24px'
        }}>
          <h3 style={{ color: '#8B4513', borderLeft: '4px solid #D2691E', paddingLeft: '10px', marginBottom: '20px' }}>
            🍳 详细做法（约10分钟）
          </h3>

          {/* 步骤1 */}
          <div style={{ display: 'flex', gap: '12px', marginBottom: '18px' }}>
            <div style={{ width: '28px', height: '28px', borderRadius: '50%', backgroundColor: '#D2691E', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', flexShrink: 0, marginTop: '2px' }}>1</div>
            <div>
              <strong>清洗去尘</strong>
              <p style={{ margin: '4px 0 0', color: '#555', lineHeight: '1.7' }}>
                陈皮、荷叶、山楂用清水快速冲洗一遍，去除表面浮尘，沥干备用。
              </p>
            </div>
          </div>

          {/* 步骤2 */}
          <div style={{ display: 'flex', gap: '12px', marginBottom: '18px' }}>
            <div style={{ width: '28px', height: '28px', borderRadius: '50%', backgroundColor: '#D2691E', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', flexShrink: 0, marginTop: '2px' }}>2</div>
            <div>
              <strong>沸水焖泡/煎煮</strong>
              <p style={{ margin: '4px 0 0', color: '#555', lineHeight: '1.7' }}>
                将所有食材放入茶壶，倒入500ml沸水，加盖焖泡10分钟；若用锅煮，加水煮沸后转小火煮5分钟即可。
              </p>
            </div>
          </div>

          {/* 步骤3 */}
          <div style={{ display: 'flex', gap: '12px' }}>
            <div style={{ width: '28px', height: '28px', borderRadius: '50%', backgroundColor: '#D2691E', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', flexShrink: 0, marginTop: '2px' }}>3</div>
            <div>
              <strong>调味饮用</strong>
              <p style={{ margin: '4px 0 0', color: '#555', lineHeight: '1.7' }}>
                待茶汤温度降至60℃以下，可根据口味加少量蜂蜜或冰糖调味，可反复冲泡2-3次。
              </p>
            </div>
          </div>
        </div>

        {/* 6. 滋补效果 + 烹饪小贴士（两列样式和前几页完全一致） */}
        <div style={{ display: 'flex', gap: '24px', marginBottom: '24px' }}>
          <div style={{ flex: 1, backgroundColor: '#fff8f0', padding: '20px', borderRadius: '8px', border: '1px solid #ffe4cc' }}>
            <h3 style={{ color: '#D2691E', marginBottom: '10px' }}>✨ 滋补功效</h3>
            <p style={{ lineHeight: '1.8', color: '#664422', margin: 0 }}>
              陈皮理气健脾，荷叶清暑化湿，山楂消食化积。三者搭配，能有效改善<strong>脘腹胀满、食欲不振、肢体困重、血脂偏高</strong>等问题，尤其适合夏季或聚餐后饮用，清爽解腻。
            </p>
          </div>
          <div style={{ flex: 1, backgroundColor: '#f0f8ff', padding: '20px', borderRadius: '8px', border: '1px solid #dceeff' }}>
            <h3 style={{ color: '#2E86AB', marginBottom: '10px' }}>💡 烹饪小贴士</h3>
            <ul style={{ margin: 0, padding: '0 0 0 18px', color: '#555', lineHeight: '1.9' }}>
              <li>陈皮年份越久效果越好，新会陈皮为最佳选择</li>
              <li>荷叶性凉，脾胃虚寒者可减少荷叶用量，或加2片生姜中和</li>
              <li>蜂蜜需待茶汤降温后加入，避免高温破坏营养</li>
              <li>空腹不宜大量饮用，以免刺激肠胃</li>
            </ul>
          </div>
        </div>

        {/* 7. 风险提示（样式和前几页完全一致） */}
        <div style={{ backgroundColor: '#fff0f0', padding: '20px', borderRadius: '8px', marginBottom: '30px', border: '1px solid #ffcccc' }}>
          <h3 style={{ color: '#C0392B', marginBottom: '10px' }}>⚠️ 风险提示</h3>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, color: '#555' }}>
            <li style={{ padding: '6px 0', borderBottom: '1px dashed #ffdddd' }}><strong>胃酸过多者：</strong>山楂含果酸，会加重胃酸分泌，不宜多喝</li>
            <li style={{ padding: '6px 0', borderBottom: '1px dashed #ffdddd' }}><strong>孕妇：</strong>荷叶有活血作用，孕早期不建议饮用</li>
            <li style={{ padding: '6px 0', borderBottom: '1px dashed #ffdddd' }}><strong>低血压人群：</strong>荷叶有一定降压作用，低血压者慎用</li>
            <li style={{ padding: '6px 0' }}><strong>经期女性：</strong>月经量过大时不宜饮用，以免增加出血量</li>
          </ul>
        </div>

        {/* 8. 返回按钮（样式和前几页完全一致） */}
        <div style={{ textAlign: 'center' }}>
          <button
            onClick={() => window.history.back()}
            style={{
              backgroundColor: '#42b983',
              color: 'white',
              border: 'none',
              padding: '12px 30px',
              borderRadius: '20px',
              fontSize: '16px',
              cursor: 'pointer',
              transition: 'background 0.3s'
            }}
            onMouseOver={e => e.target.style.backgroundColor = '#359e6b'}
            onMouseOut={e => e.target.style.backgroundColor = '#42b983'}
          >
            ← 返回列表
          </button>
        </div>
      </div>
    </div>
  );
}

else if (id === '7') {
  return (
    <div style={{
      padding: '30px',
      fontFamily: 'SimSun, sans-serif',
      backgroundColor: '#fdfdfd',
      minHeight: '100vh',
      maxWidth: '900px',
      margin: '0 auto',
    }}>
      {/* 1. 顶部大图（4:3比例 + 淡入缩放动画，和前几页完全一致） */}
      <div style={{
        width: '100%',
        height: 'auto',
        aspectRatio: '4/3',
        borderRadius: '12px',
        overflow: 'hidden',
        boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
        marginBottom: '30px'
      }}>
        <img
          src="/7.jpg"
          alt="猪肝菠菜汤"
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transition: 'opacity 0.8s ease-out, transform 0.8s ease-out',
            opacity: isLoaded ? 1 : 0,
            transform: isLoaded ? 'scale(1)' : 'scale(1.05)',
          }}
        />
      </div>

      {/* 内容容器（延迟0.2s上滑动画，和前几页完全一致） */}
      <div style={{
        transition: 'opacity 0.8s ease-out 0.2s, transform: 0.8s ease-out 0.2s',
        opacity: isLoaded ? 1 : 0,
        transform: isLoaded ? 'translateY(0)' : 'translateY(20px)',
      }}>
        {/* 2. 标题部分（样式和前几页完全一致） */}
        <h1 style={{
          textAlign: 'center',
          color: '#333',
          borderBottom: '2px solid #e0c89f',
          paddingBottom: '15px',
          marginBottom: '8px',
          fontSize: '28px'
        }}>
          🩸 猪肝菠菜汤
        </h1>
        <p style={{ textAlign: 'center', color: '#999', fontSize: '14px', marginBottom: '30px' }}>
          补血明目 · 养肝护眼 · 家常养生汤
        </p>

        {/* 3. 用料卡片（样式和前几页完全一致） */}
        <div style={{
          backgroundColor: '#fff8f0',
          padding: '20px 24px',
          borderRadius: '8px',
          marginBottom: '24px',
          border: '1px solid #ffe4cc'
        }}>
          <h3 style={{ color: '#8B4513', marginBottom: '12px' }}>🥘 所需食材</h3>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, lineHeight: '2' }}>
            <li>🐖 <strong>猪肝</strong> — 100g（新鲜猪肝，补血首选）</li>
            <li>🥬 <strong>菠菜</strong> — 200g（富含维生素C，促进铁吸收）</li>
            <li>🧅 <strong>生姜</strong> — 2片（去腥提鲜）</li>
            <li>🫒 <strong>食用油</strong> — 少许（爆香用）</li>
            <li>🧂 <strong>食盐</strong> — 出锅前适量</li>
          </ul>
        </div>

        {/* 4. 适用人群（样式和前几页完全一致，标签和第六页统一） */}
        <div style={{
          backgroundColor: '#fff8f0',
          padding: '20px 24px',
          borderRadius: '8px',
          marginBottom: '24px',
          border: '1px solid #ffe4cc'
        }}>
          <h3 style={{ color: '#8B4513', marginBottom: '12px' }}>👥 适用人群</h3>
          <p style={{ lineHeight: '1.8', color: '#664422', margin: 0 }}>
            本方特别适合<strong>缺铁性贫血、面色苍白、眼干目涩、产后虚弱、熬夜加班</strong>的人群。
          </p>
          <div style={{ marginTop: '15px' }}>
            <span style={{ display: 'inline-block', backgroundColor: '#FFE4B5', color: '#8B4513', padding: '6px 12px', borderRadius: '20px', fontSize: '14px', marginRight: '10px', marginBottom: '10px' }}>补气养血</span>
            <span style={{ display: 'inline-block', backgroundColor: '#B0E0E6', color: '#006400', padding: '6px 12px', borderRadius: '20px', fontSize: '14px' }}>养肝护眼</span>
          </div>
        </div>

        {/* 5. 做法 — 详细步骤（样式和前几页完全一致） */}
        <div style={{
          backgroundColor: '#fafafa',
          padding: '24px',
          borderRadius: '8px',
          marginBottom: '24px'
        }}>
          <h3 style={{ color: '#8B4513', borderLeft: '4px solid #D2691E', paddingLeft: '10px', marginBottom: '20px' }}>
            🍳 详细做法（约15分钟）
          </h3>

          {/* 步骤1 */}
          <div style={{ display: 'flex', gap: '12px', marginBottom: '18px' }}>
            <div style={{ width: '28px', height: '28px', borderRadius: '50%', backgroundColor: '#D2691E', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', flexShrink: 0, marginTop: '2px' }}>1</div>
            <div>
              <strong>处理食材</strong>
              <p style={{ margin: '4px 0 0', color: '#555', lineHeight: '1.7' }}>
                猪肝洗净切薄片，用清水浸泡30分钟去血水；菠菜洗净切段；生姜切丝备用。
              </p>
            </div>
          </div>

          {/* 步骤2 */}
          <div style={{ display: 'flex', gap: '12px', marginBottom: '18px' }}>
            <div style={{ width: '28px', height: '28px', borderRadius: '50%', backgroundColor: '#D2691E', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', flexShrink: 0, marginTop: '2px' }}>2</div>
            <div>
              <strong>汆烫去腥</strong>
              <p style={{ margin: '4px 0 0', color: '#555', lineHeight: '1.7' }}>
                锅中烧开水，放入猪肝片快速汆烫至变色，捞出沥干，有效去除腥味和血沫。
              </p>
            </div>
          </div>

          {/* 步骤3 */}
          <div style={{ display: 'flex', gap: '12px', marginBottom: '18px' }}>
            <div style={{ width: '28px', height: '28px', borderRadius: '50%', backgroundColor: '#D2691E', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', flexShrink: 0, marginTop: '2px' }}>3</div>
            <div>
              <strong>煮制汤底</strong>
              <p style={{ margin: '4px 0 0', color: '#555', lineHeight: '1.7' }}>
                另起锅热少许油，爆香姜丝，加500ml清水烧开，先放入菠菜煮1分钟。
              </p>
            </div>
          </div>

          {/* 步骤4 */}
          <div style={{ display: 'flex', gap: '12px' }}>
            <div style={{ width: '28px', height: '28px', borderRadius: '50%', backgroundColor: '#D2691E', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', flexShrink: 0, marginTop: '2px' }}>4</div>
            <div>
              <strong>调味出锅</strong>
              <p style={{ margin: '4px 0 0', color: '#555', lineHeight: '1.7' }}>
                加入汆好的猪肝片，大火煮1分钟，加盐调味，撒少许白胡椒粉提鲜即可。
              </p>
            </div>
          </div>
        </div>

        {/* 6. 滋补效果 + 烹饪小贴士（两列样式和前几页完全一致） */}
        <div style={{ display: 'flex', gap: '24px', marginBottom: '24px' }}>
          <div style={{ flex: 1, backgroundColor: '#fff8f0', padding: '20px', borderRadius: '8px', border: '1px solid #ffe4cc' }}>
            <h3 style={{ color: '#D2691E', marginBottom: '10px' }}>✨ 滋补功效</h3>
            <p style={{ lineHeight: '1.8', color: '#664422', margin: 0 }}>
              猪肝富含血红素铁，吸收率高达20%以上；菠菜含维生素C和叶酸，能促进铁吸收。两者搭配，能有效改善<strong>缺铁性贫血、眼干目涩、面色萎黄</strong>等问题，是性价比极高的补血食疗方。
            </p>
          </div>
          <div style={{ flex: 1, backgroundColor: '#f0f8ff', padding: '20px', borderRadius: '8px', border: '1px solid #dceeff' }}>
            <h3 style={{ color: '#2E86AB', marginBottom: '10px' }}>💡 烹饪小贴士</h3>
            <ul style={{ margin: 0, padding: '0 0 0 18px', color: '#555', lineHeight: '1.9' }}>
              <li>猪肝一定要彻底煮熟，杀灭可能存在的寄生虫</li>
              <li>菠菜含草酸，肾结石患者可先焯水10秒再煮</li>
              <li>猪肝不宜久煮，否则口感发硬，营养流失</li>
              <li>高胆固醇人群每周食用不超过1次</li>
            </ul>
          </div>
        </div>

        {/* 7. 风险提示（样式和前几页完全一致） */}
        <div style={{ backgroundColor: '#fff0f0', padding: '20px', borderRadius: '8px', marginBottom: '30px', border: '1px solid #ffcccc' }}>
          <h3 style={{ color: '#C0392B', marginBottom: '10px' }}>⚠️ 风险提示</h3>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, color: '#555' }}>
            <li style={{ padding: '6px 0', borderBottom: '1px dashed #ffdddd' }}><strong>高胆固醇者：</strong>猪肝胆固醇含量高，高血脂患者少吃</li>
            <li style={{ padding: '6px 0', borderBottom: '1px dashed #ffdddd' }}><strong>痛风患者：</strong>动物内脏嘌呤高，急性发作期禁食</li>
            <li style={{ padding: '6px 0', borderBottom: '1px dashed #ffdddd' }}><strong>肾结石者：</strong>菠菜含草酸，需先焯水再烹饪</li>
            <li style={{ padding: '6px 0' }}><strong>孕妇：</strong>可适量食用，建议咨询医生后安排</li>
          </ul>
        </div>

        {/* 8. 返回按钮（样式和前几页完全一致） */}
        <div style={{ textAlign: 'center' }}>
          <button
            onClick={() => window.history.back()}
            style={{
              backgroundColor: '#42b983',
              color: 'white',
              border: 'none',
              padding: '12px 30px',
              borderRadius: '20px',
              fontSize: '16px',
              cursor: 'pointer',
              transition: 'background 0.3s'
            }}
            onMouseOver={e => e.target.style.backgroundColor = '#359e6b'}
            onMouseOut={e => e.target.style.backgroundColor = '#42b983'}
          >
            ← 返回列表
          </button>
        </div>
      </div>
    </div>
  );
}

else if (id === '8') {
  return (
    <div style={{
      padding: '30px',
      fontFamily: 'SimSun, sans-serif',
      backgroundColor: '#fdfdfd',
      minHeight: '100vh',
      maxWidth: '900px',
      margin: '0 auto',
    }}>
      {/* 1. 顶部大图（4:3比例 + 淡入缩放动画，和前几页完全一致） */}
      <div style={{
        width: '100%',
        height: 'auto',
        aspectRatio: '4/3',
        borderRadius: '12px',
        overflow: 'hidden',
        boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
        marginBottom: '30px'
      }}>
        <img
          src="/8.jpg"
          alt="菊花枸杞茶"
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transition: 'opacity 0.8s ease-out, transform 0.8s ease-out',
            opacity: isLoaded ? 1 : 0,
            transform: isLoaded ? 'scale(1)' : 'scale(1.05)',
          }}
        />
      </div>

      {/* 内容容器（延迟0.2s上滑动画，和前几页完全一致） */}
      <div style={{
        transition: 'opacity 0.8s ease-out 0.2s, transform 0.8s ease-out 0.2s',
        opacity: isLoaded ? 1 : 0,
        transform: isLoaded ? 'translateY(0)' : 'translateY(20px)',
      }}>
        {/* 2. 标题部分 */}
        <h1 style={{
          textAlign: 'center',
          color: '#333',
          borderBottom: '2px solid #e0c89f',
          paddingBottom: '15px',
          marginBottom: '8px',
          fontSize: '28px'
        }}>
          🌼 菊花枸杞茶
        </h1>
        <p style={{ textAlign: 'center', color: '#999', fontSize: '14px', marginBottom: '30px' }}>
          养肝明目 · 清热解毒 · 滋补肝肾
        </p>

        {/* 3. 用料卡片 */}
        <div style={{
          backgroundColor: '#fff8f0',
          padding: '20px 24px',
          borderRadius: '8px',
          marginBottom: '24px',
          border: '1px solid #ffe4cc'
        }}>
          <h3 style={{ color: '#8B4513', marginBottom: '12px' }}>🥘 所需食材</h3>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, lineHeight: '2' }}>
            <li>🌼 <strong>菊花</strong> — 10g（杭白菊或胎菊，清肝明目）</li>
            <li>🍒 <strong>枸杞</strong> — 15g（宁夏枸杞为佳，滋补肝肾）</li>
            <li>🫘 <strong>决明子</strong> — 5g（炒制过的更佳，润肠通便）</li>
          </ul>
        </div>

        {/* 4. 适用人群 */}
        <div style={{
          backgroundColor: '#fff8f0',
          padding: '20px 24px',
          borderRadius: '8px',
          marginBottom: '24px',
          border: '1px solid #ffe4cc'
        }}>
          <h3 style={{ color: '#8B4513', marginBottom: '12px' }}>👥 适用人群</h3>
          <p style={{ lineHeight: '1.8', color: '#664422', margin: 0 }}>
            本方特别适合<strong>长时间用眼者、肝火旺盛、眼睛干涩红肿、熬夜加班、高血压初期</strong>的人群。
          </p>
          <div style={{ marginTop: '15px' }}>
            <span style={{ display: 'inline-block', backgroundColor: '#FFE4B5', color: '#8B4513', padding: '6px 12px', borderRadius: '20px', fontSize: '14px', marginRight: '10px', marginBottom: '10px' }}>清肝明目</span>
            <span style={{ display: 'inline-block', backgroundColor: '#B0E0E6', color: '#006400', padding: '6px 12px', borderRadius: '20px', fontSize: '14px' }}>降火养肝</span>
          </div>
        </div>

        {/* 5. 做法 — 详细步骤 */}
        <div style={{
          backgroundColor: '#fafafa',
          padding: '24px',
          borderRadius: '8px',
          marginBottom: '24px'
        }}>
          <h3 style={{ color: '#8B4513', borderLeft: '4px solid #D2691E', paddingLeft: '10px', marginBottom: '20px' }}>
            🍳 详细做法（约15分钟）
          </h3>

          {/* 步骤1 */}
          <div style={{ display: 'flex', gap: '12px', marginBottom: '18px' }}>
            <div style={{ width: '28px', height: '28px', borderRadius: '50%', backgroundColor: '#D2691E', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', flexShrink: 0, marginTop: '2px' }}>1</div>
            <div>
              <strong>清洗准备</strong>
              <p style={{ margin: '4px 0 0', color: '#555', lineHeight: '1.7' }}>
                将菊花、决明子用清水快速冲洗一遍，去除浮尘；枸杞先用温水稍微浸泡洗净。
              </p>
            </div>
          </div>

          {/* 步骤2 */}
          <div style={{ display: 'flex', gap: '12px', marginBottom: '18px' }}>
            <div style={{ width: '28px', height: '28px', borderRadius: '50%', backgroundColor: '#D2691E', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', flexShrink: 0, marginTop: '2px' }}>2</div>
            <div>
              <strong>沸水冲泡</strong>
              <p style={{ margin: '4px 0 0', color: '#555', lineHeight: '1.7' }}>
                将菊花和决明子放入茶壶或玻璃杯中，倒入300ml刚烧开的沸水，加盖焖泡5分钟。
              </p>
            </div>
          </div>

          {/* 步骤3 */}
          <div style={{ display: 'flex', gap: '12px' }}>
            <div style={{ width: '28px', height: '28px', borderRadius: '50%', backgroundColor: '#D2691E', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', flexShrink: 0, marginTop: '2px' }}>3</div>
            <div>
              <strong>加入枸杞</strong>
              <p style={{ margin: '4px 0 0', color: '#555', lineHeight: '1.7' }}>
                待水温稍微降至80℃左右（不再烫手），撒入洗净的枸杞，再焖泡3分钟即可饮用。
              </p>
            </div>
          </div>
        </div>

        {/* 6. 滋补效果 + 烹饪小贴士 */}
        <div style={{ display: 'flex', gap: '24px', marginBottom: '24px' }}>
          <div style={{ flex: 1, backgroundColor: '#fff8f0', padding: '20px', borderRadius: '8px', border: '1px solid #ffe4cc' }}>
            <h3 style={{ color: '#D2691E', marginBottom: '10px' }}>✨ 滋补功效</h3>
            <p style={{ lineHeight: '1.8', color: '#664422', margin: 0 }}>
              菊花清热解毒，决明子清肝明目，枸杞滋补肝肾。三者搭配，能有效缓解<strong>眼睛疲劳干涩、视力模糊、肝火旺盛引起的头痛</strong>，是电脑族和手机党的护眼必备良方。
            </p>
          </div>
          <div style={{ flex: 1, backgroundColor: '#f0f8ff', padding: '20px', borderRadius: '8px', border: '1px solid #dceeff' }}>
            <h3 style={{ color: '#2E86AB', marginBottom: '10px' }}>💡 烹饪小贴士</h3>
            <ul style={{ margin: 0, padding: '0 0 0 18px', color: '#555', lineHeight: '1.9' }}>
              <li>决明子质地较硬，建议先用小火微微翻炒一下，激发香气且更易泡出味</li>
              <li>枸杞不宜用沸水久泡，高温会破坏其中的维生素，温水加入最佳</li>
              <li>体质偏寒者（怕冷、易腹泻）可减少菊花用量，或加两片生姜中和</li>
              <li>建议现泡现喝，隔夜茶容易变质，不建议饮用</li>
            </ul>
          </div>
        </div>

        {/* 7. 风险提示 */}
        <div style={{ backgroundColor: '#fff0f0', padding: '20px', borderRadius: '8px', marginBottom: '30px', border: '1px solid #ffcccc' }}>
          <h3 style={{ color: '#C0392B', marginBottom: '10px' }}>⚠️ 风险提示</h3>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, color: '#555' }}>
            <li style={{ padding: '6px 0', borderBottom: '1px dashed #ffdddd' }}><strong>脾胃虚寒者：</strong>菊花和决明子性微寒，经常拉肚子、胃痛的人少喝</li>
            <li style={{ padding: '6px 0', borderBottom: '1px dashed #ffdddd' }}><strong>孕妇：</strong>决明子有滑肠作用，孕期妇女不宜过量饮用</li>
            <li style={{ padding: '6px 0', borderBottom: '1px dashed #ffdddd' }}><strong>经期女性：</strong>体质偏寒的女性在经期应暂停饮用，以免加重痛经</li>
            <li style={{ padding: '6px 0' }}><strong>低血压者：</strong>决明子有一定降压作用，血压偏低者慎用</li>
          </ul>
        </div>

        {/* 8. 返回按钮 */}
        <div style={{ textAlign: 'center' }}>
          <button
            onClick={() => window.history.back()}
            style={{
              backgroundColor: '#42b983',
              color: 'white',
              border: 'none',
              padding: '12px 30px',
              borderRadius: '20px',
              fontSize: '16px',
              cursor: 'pointer',
              transition: 'background 0.3s'
            }}
            onMouseOver={e => e.target.style.backgroundColor = '#359e6b'}
            onMouseOut={e => e.target.style.backgroundColor = '#42b983'}
          >
            ← 返回列表
          </button>
        </div>
      </div>
    </div>
  );
}

else if (id === '9') {
  return (
    <div style={{
      padding: '30px',
      fontFamily: 'SimSun, sans-serif',
      backgroundColor: '#fdfdfd',
      minHeight: '100vh',
      maxWidth: '900px',
      margin: '0 auto',
    }}>
      {/* 1. 顶部大图（4:3比例 + 淡入缩放动画，和前几页完全一致） */}
      <div style={{
        width: '100%',
        height: 'auto',
        aspectRatio: '4/3',
        borderRadius: '12px',
        overflow: 'hidden',
        boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
        marginBottom: '30px'
      }}>
        <img
          src="/9.jpg"
          alt="银耳百合莲子汤"
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transition: 'opacity 0.8s ease-out, transform 0.8s ease-out',
            opacity: isLoaded ? 1 : 0,
            transform: isLoaded ? 'scale(1)' : 'scale(1.05)',
          }}
        />
      </div>

      {/* 内容容器（延迟0.2s上滑动画，和前几页完全一致） */}
      <div style={{
        transition: 'opacity 0.8s ease-out 0.2s, transform: 0.8s ease-out 0.2s',
        opacity: isLoaded ? 1 : 0,
        transform: isLoaded ? 'translateY(0)' : 'translateY(20px)',
      }}>
        {/* 2. 标题部分 */}
        <h1 style={{
          textAlign: 'center',
          color: '#333',
          borderBottom: '2px solid #e0c89f',
          paddingBottom: '15px',
          marginBottom: '8px',
          fontSize: '28px'
        }}>
          🥣 银耳百合莲子汤
        </h1>
        <p style={{ textAlign: 'center', color: '#999', fontSize: '14px', marginBottom: '30px' }}>
          滋阴润肺 · 清热安神 · 美容养颜
        </p>

        {/* 3. 食材卡片（✅ 补了<p>闭合标签） */}
        <div style={{
          backgroundColor: '#fff8f0',
          padding: '20px 24px',
          borderRadius: '8px',
          marginBottom: '24px',
          border: '1px solid #ffe4cc'
        }}>
          <h3 style={{ color: '#8B4513', marginBottom: '12px' }}>🥘 食材组成</h3>
          <p style={{ lineHeight: '1.8', color: '#664422', margin: 0 }}>
            银耳15克、百合20克、莲子20克、冰糖适量
          </p>
        </div>

        {/* 4. 适用人群（✅ 补了<p>闭合标签） */}
        <div style={{
          backgroundColor: '#fff8f0',
          padding: '20px 24px',
          borderRadius: '8px',
          marginBottom: '24px',
          border: '1px solid #ffe4cc'
        }}>
          <h3 style={{ color: '#8B4513', marginBottom: '12px' }}>👥 适用人群</h3>
          <p style={{ lineHeight: '1.8', color: '#664422', margin: 0 }}>
            阴虚火旺、口干咽燥人群
          </p>
          <div style={{ marginTop: '15px' }}>
            <span style={{ display: 'inline-block', backgroundColor: '#F5F5DC', color: '#8B4513', padding: '6px 12px', borderRadius: '20px', fontSize: '14px', marginRight: '10px', marginBottom: '10px' }}>阴虚火旺</span>
            <span style={{ display: 'inline-block', backgroundColor: '#F5F5DC', color: '#8B4513', padding: '6px 12px', borderRadius: '20px', fontSize: '14px', marginRight: '10px', marginBottom: '10px' }}>清肺润燥</span>
            <span style={{ display: 'inline-block', backgroundColor: '#F5F5DC', color: '#8B4513', padding: '6px 12px', borderRadius: '20px', fontSize: '14px' }}>清淡食疗</span>
          </div>
        </div>

        {/* 5. 做法步骤（✅ 所有<p>都补了闭合标签） */}
        <div style={{
          backgroundColor: '#fafafa',
          padding: '24px',
          borderRadius: '8px',
          marginBottom: '24px'
        }}>
          <h3 style={{ color: '#8B4513', borderLeft: '4px solid #D2691E', paddingLeft: '10px', marginBottom: '20px' }}>
            🍳 详细做法（约60分钟）
          </h3>

          {/* 步骤1 */}
          <div style={{ display: 'flex', gap: '12px', marginBottom: '18px' }}>
            <div style={{ width: '28px', height: '28px', borderRadius: '50%', backgroundColor: '#D2691E', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', flexShrink: 0, marginTop: '2px' }}>1</div>
            <div>
              <strong>泡发处理</strong>
              <p style={{ margin: '4px 0 0', color: '#555', lineHeight: '1.7' }}>
                银耳提前1小时泡发，去蒂撕成小朵；莲子去芯（防苦），百合洗净备用。
              </p>
            </div>
          </div>

          {/* 步骤2 */}
          <div style={{ display: 'flex', gap: '12px', marginBottom: '18px' }}>
            <div style={{ width: '28px', height: '28px', borderRadius: '50%', backgroundColor: '#D2691E', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', flexShrink: 0, marginTop: '2px' }}>2</div>
            <div>
              <strong>文火慢炖</strong>
              <p style={{ margin: '4px 0 0', color: '#555', lineHeight: '1.7' }}>
                将银耳和莲子放入砂锅，加水没过食材，大火煮沸后转小火慢炖40分钟。
              </p>
            </div>
          </div>

          {/* 步骤3 */}
          <div style={{ display: 'flex', gap: '12px', marginBottom: '18px' }}>
            <div style={{ width: '28px', height: '28px', borderRadius: '50%', backgroundColor: '#D2691E', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', flexShrink: 0, marginTop: '2px' }}>3</div>
            <div>
              <strong>加入百合</strong>
              <p style={{ margin: '4px 0 0', color: '#555', lineHeight: '1.7' }}>
                出锅前10分钟加入百合继续炖煮，最后根据个人口味加入适量冰糖搅匀即可。
              </p>
            </div>
          </div>
        </div>

        {/* 6. 滋补效果 + 烹饪小贴士 */}
        <div style={{ display: 'flex', gap: '24px', marginBottom: '24px' }}>
          <div style={{ flex: 1, backgroundColor: '#fff8f0', padding: '20px', borderRadius: '8px', border: '1px solid #ffe4cc' }}>
            <h3 style={{ color: '#D2691E', marginBottom: '10px' }}>✨ 滋补功效</h3>
            <p style={{ lineHeight: '1.8', color: '#664422', margin: 0 }}>
              银耳富含天然胶质，能滋阴润肺；百合清心安神；莲子益肾固精。常喝能有效缓解<strong>秋燥干咳、心烦失眠、皮肤干燥</strong>，是女性极佳的润肤甜品。
            </p>
          </div>
          <div style={{ flex: 1, backgroundColor: '#f0f8ff', padding: '20px', borderRadius: '8px', border: '1px solid #dceeff' }}>
            <h3 style={{ color: '#2E86AB', marginBottom: '10px' }}>💡 烹饪小贴士</h3>
            <ul style={{ margin: 0, padding: '0 0 0 18px', color: '#555', lineHeight: '1.9' }}>
              <li>银耳要撕得越小块越好，这样才容易煮出粘稠的胶质</li>
              <li>莲子一定要去芯，否则汤水会发苦影响口感</li>
              <li>百合容易煮烂，切记不要一开始就放进去</li>
              <li>冰糖建议在最后放，过早放糖不利于银耳出胶</li>
            </ul>
          </div>
        </div>

        {/* 7. 风险提示 */}
        <div style={{ backgroundColor: '#fff0f0', padding: '20px', borderRadius: '8px', marginBottom: '30px', border: '1px solid #ffcccc' }}>
          <h3 style={{ color: '#C0392B', marginBottom: '10px' }}>⚠️ 风险提示</h3>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, color: '#555' }}>
            <li style={{ padding: '6px 0', borderBottom: '1px dashed #ffdddd' }}><strong>糖尿病患者：</strong>冰糖会增加血糖负担，建议不放糖或改用木糖醇</li>
            <li style={{ padding: '6px 0', borderBottom: '1px dashed #ffdddd' }}><strong>风寒咳嗽者：</strong>百合偏凉润，感冒初期怕冷、流清涕时不宜食用</li>
            <li style={{ padding: '6px 0', borderBottom: '1px dashed #ffdddd' }}><strong>消化功能弱者：</strong>银耳富含膳食纤维，一次吃太多容易引起腹胀</li>
            <li style={{ padding: '6px 0' }}><strong>肥胖人群：</strong>市售罐头类银耳含糖量极高，建议自己熬制</li>
          </ul>
        </div>

        {/* 8. 返回按钮 */}
        <div style={{ textAlign: 'center' }}>
          <button
            onClick={() => window.history.back()}
            style={{
              backgroundColor: '#42b983',
              color: 'white',
              border: 'none',
              padding: '12px 30px',
              borderRadius: '20px',
              fontSize: '16px',
              cursor: 'pointer',
              transition: 'background 0.3s'
            }}
            onMouseOver={e => e.target.style.backgroundColor = '#359e6b'}
            onMouseOut={e => e.target.style.backgroundColor = '#42b983'}
          >
            ← 返回列表
          </button>
        </div>
      </div>
    </div>
  );
}

else if (id === '10') {
  return (
    <div style={{
      padding: '30px',
      fontFamily: 'SimSun, sans-serif',
      backgroundColor: '#fdfdfd',
      minHeight: '100vh',
      maxWidth: '900px',
      margin: '0 auto',
    }}>
      {/* 1. 顶部大图（4:3比例 + 淡入缩放动画，和前几页完全一致） */}
      <div style={{
        width: '100%',
        height: 'auto',
        aspectRatio: '4/3',
        borderRadius: '12px',
        overflow: 'hidden',
        boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
        marginBottom: '30px'
      }}>
        <img
          src="/10.jpg"
          alt="冬瓜薏米汤"
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transition: 'opacity 0.8s ease-out, transform 0.8s ease-out',
            opacity: isLoaded ? 1 : 0,
            transform: isLoaded ? 'scale(1)' : 'scale(1.05)',
          }}
        />
      </div>

      {/* 内容容器（延迟0.2s上滑动画，和前几页完全一致） */}
      <div style={{
        transition: 'opacity 0.8s ease-out 0.2s, transform: 0.8s ease-out 0.2s',
        opacity: isLoaded ? 1 : 0,
        transform: isLoaded ? 'translateY(0)' : 'translateY(20px)',
      }}>
        {/* 2. 标题部分 */}
        <h1 style={{
          textAlign: 'center',
          color: '#333',
          borderBottom: '2px solid #e0c89f',
          paddingBottom: '15px',
          marginBottom: '8px',
          fontSize: '28px'
        }}>
          🍈 冬瓜薏米汤
        </h1>
        <p style={{ textAlign: 'center', color: '#999', fontSize: '14px', marginBottom: '30px' }}>
          健脾祛湿 · 清热消肿 · 夏季靓汤
        </p>

        {/* 3. 食材卡片（✅ 严格闭合<p>标签） */}
        <div style={{
          backgroundColor: '#fff8f0',
          padding: '20px 24px',
          borderRadius: '8px',
          marginBottom: '24px',
          border: '1px solid #ffe4cc'
        }}>
          <h3 style={{ color: '#8B4513', marginBottom: '12px' }}>🥘 食材组成</h3>
          <p style={{ lineHeight: '1.8', color: '#664422', margin: 0 }}>
            冬瓜200克、薏米30克、茯苓15克、瘦肉100克
          </p>
        </div>

        {/* 4. 适用人群（✅ 严格闭合<p>标签） */}
        <div style={{
          backgroundColor: '#fff8f0',
          padding: '20px 24px',
          borderRadius: '8px',
          marginBottom: '24px',
          border: '1px solid #ffe4cc'
        }}>
          <h3 style={{ color: '#8B4513', marginBottom: '12px' }}>👥 适用人群</h3>
          <p style={{ lineHeight: '1.8', color: '#664422', margin: 0 }}>
            痰湿壅盛、身体沉重人群
          </p>
          <div style={{ marginTop: '15px' }}>
            <span style={{ display: 'inline-block', backgroundColor: '#F5F5DC', color: '#8B4513', padding: '6px 12px', borderRadius: '20px', fontSize: '14px', marginRight: '10px', marginBottom: '10px' }}>痰湿壅盛</span>
            <span style={{ display: 'inline-block', backgroundColor: '#F5F5DC', color: '#8B4513', padding: '6px 12px', borderRadius: '20px', fontSize: '14px', marginRight: '10px', marginBottom: '10px' }}>健脾利水</span>
            <span style={{ display: 'inline-block', backgroundColor: '#F5F5DC', color: '#8B4513', padding: '6px 12px', borderRadius: '20px', fontSize: '14px' }}>祛湿汤水</span>
          </div>
        </div>

        {/* 5. 做法步骤（✅ 所有<p>严格闭合） */}
        <div style={{
          backgroundColor: '#fafafa',
          padding: '24px',
          borderRadius: '8px',
          marginBottom: '24px'
        }}>
          <h3 style={{ color: '#8B4513', borderLeft: '4px solid #D2691E', paddingLeft: '10px', marginBottom: '20px' }}>
            🍳 详细做法（约70分钟）
          </h3>

          {/* 步骤1 */}
          <div style={{ display: 'flex', gap: '12px', marginBottom: '18px' }}>
            <div style={{ width: '28px', height: '28px', borderRadius: '50%', backgroundColor: '#D2691E', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', flexShrink: 0, marginTop: '2px' }}>1</div>
            <div>
              <strong>预处理</strong>
              <p style={{ margin: '4px 0 0', color: '#555', lineHeight: '1.7' }}>
                薏米提前用温水浸泡2小时；冬瓜去皮切块；瘦肉切块焯水去血沫。
              </p>
            </div>
          </div>

          {/* 步骤2 */}
          <div style={{ display: 'flex', gap: '12px', marginBottom: '18px' }}>
            <div style={{ width: '28px', height: '28px', borderRadius: '50%', backgroundColor: '#D2691E', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', flexShrink: 0, marginTop: '2px' }}>2</div>
            <div>
              <strong>慢炖</strong>
              <p style={{ margin: '4px 0 0', color: '#555', lineHeight: '1.7' }}>
                将瘦肉、薏米、茯苓放入砂锅，加足量清水，大火煮沸后转小火煲40分钟。
              </p>
            </div>
          </div>

          {/* 步骤3 */}
          <div style={{ display: 'flex', gap: '12px', marginBottom: '18px' }}>
            <div style={{ width: '28px', height: '28px', borderRadius: '50%', backgroundColor: '#D2691E', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', flexShrink: 0, marginTop: '2px' }}>3</div>
            <div>
              <strong>出锅</strong>
              <p style={{ margin: '4px 0 0', color: '#555', lineHeight: '1.7' }}>
                加入冬瓜块，继续煲煮20分钟，出锅前加盐调味即可。
              </p>
            </div>
          </div>
        </div>

        {/* 6. 滋补效果 + 烹饪小贴士 */}
        <div style={{ display: 'flex', gap: '24px', marginBottom: '24px' }}>
          <div style={{ flex: 1, backgroundColor: '#fff8f0', padding: '20px', borderRadius: '8px', border: '1px solid #ffe4cc' }}>
            <h3 style={{ color: '#D2691E', marginBottom: '10px' }}>✨ 滋补功效</h3>
            <p style={{ lineHeight: '1.8', color: '#664422', margin: 0 }}>
              薏米与茯苓配伍是经典的健脾祛湿黄金搭档。此汤能有效促进体内湿气排出，缓解夏季暑湿困倦、肢体沉重等症状，同时冬瓜热量低，兼具清热瘦身之效。
            </p>
          </div>
          <div style={{ flex: 1, backgroundColor: '#f0f8ff', padding: '20px', borderRadius: '8px', border: '1px solid #dceeff' }}>
            <h3 style={{ color: '#2E86AB', marginBottom: '10px' }}>💡 烹饪小贴士</h3>
            <ul style={{ margin: 0, padding: '0 0 0 18px', color: '#555', lineHeight: '1.9' }}>
              <li>薏米性微寒，体质虚寒者可将薏米干锅炒至微黄后再煲，以减轻寒性</li>
              <li>肉类焯水能有效去除部分嘌呤和油脂，使汤底更清爽健康</li>
              <li>若觉得味道清淡，可加少许虾皮或干贝提鲜，但需控制盐分摄入</li>
              <li>冬瓜易煮烂，不宜过早放入，煲20分钟即可保持口感清甜</li>
            </ul>
          </div>
        </div>

        {/* 7. 风险提示 */}
        <div style={{ backgroundColor: '#fff0f0', padding: '20px', borderRadius: '8px', marginBottom: '30px', border: '1px solid #ffcccc' }}>
          <h3 style={{ color: '#C0392B', marginBottom: '10px' }}>⚠️ 风险提示</h3>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, color: '#555' }}>
            <li style={{ padding: '6px 0', borderBottom: '1px dashed #ffdddd' }}><strong>糖尿病患者：</strong>可食用，但需注意控制瘦肉的油脂含量，建议撇去浮油</li>
            <li style={{ padding: '6px 0', borderBottom: '1px dashed #ffdddd' }}><strong>孕期妇女：</strong>可适量食用，但薏米在民间有争议，建议咨询医生后食用</li>
            <li style={{ padding: '6px 0', borderBottom: '1px dashed #ffdddd' }}><strong>脾胃虚寒者：</strong>不宜过量饮用，以免引起肠胃不适</li>
            <li style={{ padding: '6px 0' }}><strong>肾功能不全者：</strong>冬瓜含钾量较高，需控制食用量</li>
          </ul>
        </div>

        {/* 8. 返回按钮 */}
        <div style={{ textAlign: 'center' }}>
          <button
            onClick={() => window.history.back()}
            style={{
              backgroundColor: '#42b983',
              color: 'white',
              border: 'none',
              padding: '12px 30px',
              borderRadius: '20px',
              fontSize: '16px',
              cursor: 'pointer',
              transition: 'background 0.3s'
            }}
            onMouseOver={e => e.target.style.backgroundColor = '#359e6b'}
            onMouseOut={e => e.target.style.backgroundColor = '#42b983'}
          >
            ← 返回列表
          </button>
        </div>
      </div>
    </div>
  );
}

else if (id === '11') {
  return (
    <div style={{
      padding: '30px',
      fontFamily: 'SimSun, sans-serif',
      backgroundColor: '#fdfdfd',
      minHeight: '100vh',
      maxWidth: '900px',
      margin: '0 auto',
    }}>
      {/* 1. 顶部大图（4:3比例 + 淡入缩放动画，和第9、10页完全一致） */}
      <div style={{
        width: '100%',
        height: 'auto',
        aspectRatio: '4/3',
        borderRadius: '12px',
        overflow: 'hidden',
        boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
        marginBottom: '30px'
      }}>
        <img
          src="/11.jpg"
          alt="小米南瓜粥"
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transition: 'opacity 0.8s ease-out, transform 0.8s ease-out',
            opacity: isLoaded ? 1 : 0,
            transform: isLoaded ? 'scale(1)' : 'scale(1.05)',
          }}
        />
      </div>

      {/* 内容容器（延迟0.2s上滑动画，和第9、10页完全一致） */}
      <div style={{
        transition: 'opacity 0.8s ease-out 0.2s, transform 0.8s ease-out 0.2s',
        opacity: isLoaded ? 1 : 0,
        transform: isLoaded ? 'translateY(0)' : 'translateY(20px)',
      }}>
        {/* 2. 标题部分 */}
        <h1 style={{
          textAlign: 'center',
          color: '#333',
          borderBottom: '2px solid #e0c89f',
          paddingBottom: '15px',
          marginBottom: '8px',
          fontSize: '28px'
        }}>
          🥣 小米南瓜粥
        </h1>
        <p style={{ textAlign: 'center', color: '#999', fontSize: '14px', marginBottom: '30px' }}>
          养胃健脾 · 温和滋补 · 老少皆宜
        </p>

        {/* 3. 食材卡片（✅ 已补<p>闭合标签） */}
        <div style={{
          backgroundColor: '#fff8f0',
          padding: '20px 24px',
          borderRadius: '8px',
          marginBottom: '24px',
          border: '1px solid #ffe4cc'
        }}>
          <h3 style={{ color: '#8B4513', marginBottom: '12px' }}>🥘 食材组成</h3>
          <p style={{ lineHeight: '1.8', color: '#664422', margin: 0 }}>
            小米50克、南瓜100克、红枣5颗
          </p>
        </div>

        {/* 4. 适用人群（✅ 已补<p>闭合标签） */}
        <div style={{
          backgroundColor: '#fff8f0',
          padding: '20px 24px',
          borderRadius: '8px',
          marginBottom: '24px',
          border: '1px solid #ffe4cc'
        }}>
          <h3 style={{ color: '#8B4513', marginBottom: '12px' }}>👥 适用人群</h3>
          <p style={{ lineHeight: '1.8', color: '#664422', margin: 0 }}>
            脾胃虚弱、消化不良人群
          </p>
          <div style={{ marginTop: '15px' }}>
            <span style={{ display: 'inline-block', backgroundColor: '#F5F5DC', color: '#8B4513', padding: '6px 12px', borderRadius: '20px', fontSize: '14px', marginRight: '10px', marginBottom: '10px' }}>杂粮粥膳</span>
            <span style={{ display: 'inline-block', backgroundColor: '#F5F5DC', color: '#8B4513', padding: '6px 12px', borderRadius: '20px', fontSize: '14px', marginRight: '10px', marginBottom: '10px' }}>养胃健脾</span>
            <span style={{ display: 'inline-block', backgroundColor: '#F5F5DC', color: '#8B4513', padding: '6px 12px', borderRadius: '20px', fontSize: '14px' }}>清淡食疗</span>
          </div>
        </div>

        {/* 5. 做法步骤（✅ 所有<p>已补闭合标签） */}
        <div style={{
          backgroundColor: '#fafafa',
          padding: '24px',
          borderRadius: '8px',
          marginBottom: '24px'
        }}>
          <h3 style={{ color: '#8B4513', borderLeft: '4px solid #D2691E', paddingLeft: '10px', marginBottom: '20px' }}>
            🍳 详细做法（约50分钟）
          </h3>

          {/* 步骤1 */}
          <div style={{ display: 'flex', gap: '12px', marginBottom: '18px' }}>
            <div style={{ width: '28px', height: '28px', borderRadius: '50%', backgroundColor: '#D2691E', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', flexShrink: 0, marginTop: '2px' }}>1</div>
            <div>
              <strong>食材准备</strong>
              <p style={{ margin: '4px 0 0', color: '#555', lineHeight: '1.7' }}>
                小米淘洗干净；南瓜去皮去瓤切小块；红枣洗净去核备用。
              </p>
            </div>
          </div>

          {/* 步骤2 */}
          <div style={{ display: 'flex', gap: '12px', marginBottom: '18px' }}>
            <div style={{ width: '28px', height: '28px', borderRadius: '50%', backgroundColor: '#D2691E', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', flexShrink: 0, marginTop: '2px' }}>2</div>
            <div>
              <strong>熬煮小米</strong>
              <p style={{ margin: '4px 0 0', color: '#555', lineHeight: '1.7' }}>
                将小米和红枣放入锅中加足清水，大火煮沸后转小火慢熬30分钟。
              </p>
            </div>
          </div>

          {/* 步骤3 */}
          <div style={{ display: 'flex', gap: '12px', marginBottom: '18px' }}>
            <div style={{ width: '28px', height: '28px', borderRadius: '50%', backgroundColor: '#D2691E', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', flexShrink: 0, marginTop: '2px' }}>3</div>
            <div>
              <strong>加入南瓜</strong>
              <p style={{ margin: '4px 0 0', color: '#555', lineHeight: '1.7' }}>
                放入南瓜块继续煮15-20分钟，至南瓜软烂、粥体粘稠即可出锅。
              </p>
            </div>
          </div>
        </div>

        {/* 6. 滋补效果 + 烹饪小贴士 */}
        <div style={{ display: 'flex', gap: '24px', marginBottom: '24px' }}>
          <div style={{ flex: 1, backgroundColor: '#fff8f0', padding: '20px', borderRadius: '8px', border: '1px solid #ffe4cc' }}>
            <h3 style={{ color: '#D2691E', marginBottom: '10px' }}>✨ 滋补功效</h3>
            <p style={{ lineHeight: '1.8', color: '#664422', margin: 0 }}>
              小米是传统的养胃佳品，南瓜富含果胶，能保护胃黏膜。这款粥温和易消化，非常适合胃肠功能较弱的人群作为早餐或病后调养。红枣的加入还能起到补气血的作用，让人面色红润。
            </p>
          </div>
          <div style={{ flex: 1, backgroundColor: '#f0f8ff', padding: '20px', borderRadius: '8px', border: '1px solid #dceeff' }}>
            <h3 style={{ color: '#2E86AB', marginBottom: '10px' }}>💡 烹饪小贴士</h3>
            <ul style={{ margin: 0, padding: '0 0 0 18px', color: '#555', lineHeight: '1.9' }}>
              <li>小米冷水下锅煮粥，淀粉更容易糊化，熬出的粥会更香浓</li>
              <li>南瓜容易熟且易碎，建议在水开后再放，能保持南瓜完整的形状</li>
              <li>煮粥时用小火，并且可以在锅盖和锅沿之间搭一根筷子留条缝，防止扑锅</li>
              <li>如果想让粥更粘稠，可以在煮好后关火焖10分钟再盛出</li>
            </ul>
          </div>
        </div>

        {/* 7. 风险提示 */}
        <div style={{ backgroundColor: '#fff0f0', padding: '20px', borderRadius: '8px', marginBottom: '30px', border: '1px solid #ffcccc' }}>
          <h3 style={{ color: '#C0392B', marginBottom: '10px' }}>⚠️ 风险提示</h3>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, color: '#555' }}>
            <li style={{ padding: '6px 0', borderBottom: '1px dashed #ffdddd' }}><strong>糖尿病患者：</strong>南瓜和小米都含有一定的碳水化合物，需控制食用量</li>
            <li style={{ padding: '6px 0', borderBottom: '1px dashed #ffdddd' }}><strong>孕期妇女：</strong>可适量食用，红枣有补血安神的作用，有助于缓解孕期焦虑</li>
            <li style={{ padding: '6px 0', borderBottom: '1px dashed #ffdddd' }}><strong>气滞腹胀者：</strong>不宜过量食用，小米和南瓜虽然养胃，但过量容易产生气体引起胀气</li>
            <li style={{ padding: '6px 0' }}><strong>对特定食物过敏者：</strong>对麦麸或南瓜过敏者应避免食用</li>
          </ul>
        </div>

        {/* 8. 返回按钮 */}
        <div style={{ textAlign: 'center' }}>
          <button
            onClick={() => window.history.back()}
            style={{
              backgroundColor: '#42b983',
              color: 'white',
              border: 'none',
              padding: '12px 30px',
              borderRadius: '20px',
              fontSize: '16px',
              cursor: 'pointer',
              transition: 'background 0.3s'
            }}
            onMouseOver={e => e.target.style.backgroundColor = '#359e6b'}
            onMouseOut={e => e.target.style.backgroundColor = '#42b983'}
          >
            ← 返回列表
          </button>
        </div>
      </div>
    </div>
  );
}

else if (id === '12') {
  return (
    <div style={{
      padding: '30px',
      fontFamily: 'SimSun, sans-serif',
      backgroundColor: '#fdfdfd',
      minHeight: '100vh',
      maxWidth: '900px',
      margin: '0 auto',
    }}>
      {/* 1. 顶部大图（4:3比例 + 淡入缩放动画，和前几页完全一致） */}
      <div style={{
        width: '100%',
        height: 'auto',
        aspectRatio: '4/3',
        borderRadius: '12px',
        overflow: 'hidden',
        boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
        marginBottom: '30px'
      }}>
        <img
          src="/12.jpg"
          alt="山药排骨粥"
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transition: 'opacity 0.8s ease-out, transform 0.8s ease-out',
            opacity: isLoaded ? 1 : 0,
            transform: isLoaded ? 'scale(1)' : 'scale(1.05)',
          }}
        />
      </div>

      {/* 内容容器（延迟0.2s上滑动画，和前几页完全一致） */}
      <div style={{
        transition: 'opacity 0.8s ease-out 0.2s, transform 0.8s ease-out 0.2s',
        opacity: isLoaded ? 1 : 0,
        transform: isLoaded ? 'translateY(0)' : 'translateY(20px)',
      }}>
        {/* 2. 标题部分 */}
        <h1 style={{
          textAlign: 'center',
          color: '#333',
          borderBottom: '2px solid #e0c89f',
          paddingBottom: '15px',
          marginBottom: '8px',
          fontSize: '28px'
        }}>
          🥣 山药排骨粥
        </h1>
        <p style={{ textAlign: 'center', color: '#999', fontSize: '14px', marginBottom: '30px' }}>
          补气养血 · 健脾益胃 · 增强体质
        </p>

        {/* 3. 食材卡片（✅ 已补<p>闭合标签，和模板完全一致） */}
        <div style={{
          backgroundColor: '#fff8f0',
          padding: '20px 24px',
          borderRadius: '8px',
          marginBottom: '24px',
          border: '1px solid #ffe4cc'
        }}>
          <h3 style={{ color: '#8B4513', marginBottom: '12px' }}>🥘 食材组成</h3>
          <p style={{ lineHeight: '1.8', color: '#664422', margin: 0 }}>
            山药50克、排骨100克、大米100克、生姜2片
          </p>
        </div>

        {/* 4. 适用人群（✅ 已补<p>闭合标签，和模板完全一致） */}
        <div style={{
          backgroundColor: '#fff8f0',
          padding: '20px 24px',
          borderRadius: '8px',
          marginBottom: '24px',
          border: '1px solid #ffe4cc'
        }}>
          <h3 style={{ color: '#8B4513', marginBottom: '12px' }}>👥 适用人群</h3>
          <p style={{ lineHeight: '1.8', color: '#664422', margin: 0 }}>
            气血不足、脾胃虚弱人群
          </p>
          <div style={{ marginTop: '15px' }}>
            <span style={{ display: 'inline-block', backgroundColor: '#F5F5DC', color: '#8B4513', padding: '6px 12px', borderRadius: '20px', fontSize: '14px', marginRight: '10px', marginBottom: '10px' }}>肉美食补</span>
            <span style={{ display: 'inline-block', backgroundColor: '#F5F5DC', color: '#8B4513', padding: '6px 12px', borderRadius: '20px', fontSize: '14px', marginRight: '10px', marginBottom: '10px' }}>补气养血</span>
            <span style={{ display: 'inline-block', backgroundColor: '#F5F5DC', color: '#8B4513', padding: '6px 12px', borderRadius: '20px', fontSize: '14px' }}>养胃食疗</span>
          </div>
        </div>

        {/* 5. 做法步骤（✅ 所有<p>已补闭合标签，和模板完全一致） */}
        <div style={{
          backgroundColor: '#fafafa',
          padding: '24px',
          borderRadius: '8px',
          marginBottom: '24px'
        }}>
          <h3 style={{ color: '#8B4513', borderLeft: '4px solid #D2691E', paddingLeft: '10px', marginBottom: '20px' }}>
            🍳 详细做法（约90分钟）
          </h3>

          {/* 步骤1 */}
          <div style={{ display: 'flex', gap: '12px', marginBottom: '18px' }}>
            <div style={{ width: '28px', height: '28px', borderRadius: '50%', backgroundColor: '#D2691E', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', flexShrink: 0, marginTop: '2px' }}>1</div>
            <div>
              <strong>食材预处理</strong>
              <p style={{ margin: '4px 0 0', color: '#555', lineHeight: '1.7' }}>
                排骨冷水下锅焯水，捞出洗净；山药去皮切段；大米淘洗干净。
              </p>
            </div>
          </div>

          {/* 步骤2 */}
          <div style={{ display: 'flex', gap: '12px', marginBottom: '18px' }}>
            <div style={{ width: '28px', height: '28px', borderRadius: '50%', backgroundColor: '#D2691E', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', flexShrink: 0, marginTop: '2px' }}>2</div>
            <div>
              <strong>排骨炖煮</strong>
              <p style={{ margin: '4px 0 0', color: '#555', lineHeight: '1.7' }}>
                将排骨、姜片放入砂锅，加足量清水，大火煮沸后转小火炖煮40分钟。
              </p>
            </div>
          </div>

          {/* 步骤3 */}
          <div style={{ display: 'flex', gap: '12px', marginBottom: '18px' }}>
            <div style={{ width: '28px', height: '28px', borderRadius: '50%', backgroundColor: '#D2691E', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', flexShrink: 0, marginTop: '2px' }}>3</div>
            <div>
              <strong>熬煮成粥</strong>
              <p style={{ margin: '4px 0 0', color: '#555', lineHeight: '1.7' }}>
                加入大米和山药，继续小火熬煮30分钟，至粥体浓稠、排骨脱骨即可。
              </p>
            </div>
          </div>
        </div>

        {/* 6. 滋补效果 + 烹饪小贴士 */}
        <div style={{ display: 'flex', gap: '24px', marginBottom: '24px' }}>
          <div style={{ flex: 1, backgroundColor: '#fff8f0', padding: '20px', borderRadius: '8px', border: '1px solid #ffe4cc' }}>
            <h3 style={{ color: '#D2691E', marginBottom: '10px' }}>✨ 滋补功效</h3>
            <p style={{ lineHeight: '1.8', color: '#664422', margin: 0 }}>
              排骨富含优质蛋白和血红素铁，能有效改善贫血；山药含有淀粉酶等物质，有利于脾胃消化吸收。这款粥既能补气血又能健脾胃，非常适合体弱者和产后恢复期食用。
            </p>
          </div>
          <div style={{ flex: 1, backgroundColor: '#f0f8ff', padding: '20px', borderRadius: '8px', border: '1px solid #dceeff' }}>
            <h3 style={{ color: '#2E86AB', marginBottom: '10px' }}>💡 烹饪小贴士</h3>
            <ul style={{ margin: 0, padding: '0 0 0 18px', color: '#555', lineHeight: '1.9' }}>
              <li>处理山药时建议戴手套，防止山药黏液引起皮肤瘙痒</li>
              <li>排骨焯水时加料酒和姜片，能更有效地去除腥味</li>
              <li>熬粥时滴入几滴食用油，可以防止溢锅，也能让粥更香滑</li>
              <li>喜欢软烂口感的，可以将大米提前浸泡半小时再煮</li>
            </ul>
          </div>
        </div>

        {/* 7. 风险提示 */}
        <div style={{ backgroundColor: '#fff0f0', padding: '20px', borderRadius: '8px', marginBottom: '30px', border: '1px solid #ffcccc' }}>
          <h3 style={{ color: '#C0392B', marginBottom: '10px' }}>⚠️ 风险提示</h3>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, color: '#555' }}>
            <li style={{ padding: '6px 0', borderBottom: '1px dashed #ffdddd' }}><strong>高血压患者：</strong>排骨含有一定脂肪，建议适量食用，食用时可撇去浮油</li>
            <li style={{ padding: '6px 0', borderBottom: '1px dashed #ffdddd' }}><strong>糖尿病患者：</strong>可食用，但需控制大米和排骨的总摄入量，避免血糖波动</li>
            <li style={{ padding: '6px 0', borderBottom: '1px dashed #ffdddd' }}><strong>孕期妇女：</strong>可适量食用，山药和排骨能提供丰富的营养，但要注意饮食均衡</li>
            <li style={{ padding: '6px 0' }}><strong>湿热痰滞者：</strong>不宜过量食用，排骨较为滋腻，可能加重体内湿热</li>
          </ul>
        </div>

        {/* 8. 返回按钮 */}
        <div style={{ textAlign: 'center' }}>
          <button
            onClick={() => window.history.back()}
            style={{
              backgroundColor: '#42b983',
              color: 'white',
              border: 'none',
              padding: '12px 30px',
              borderRadius: '20px',
              fontSize: '16px',
              cursor: 'pointer',
              transition: 'background 0.3s'
            }}
            onMouseOver={e => e.target.style.backgroundColor = '#359e6b'}
            onMouseOut={e => e.target.style.backgroundColor = '#42b983'}
          >
            ← 返回列表
          </button>
        </div>
      </div>
    </div>
  );
}

else if (id === '13') {
  return (
    <div style={{
      padding: '30px',
      fontFamily: 'SimSun, sans-serif',
      backgroundColor: '#fdfdfd',
      minHeight: '100vh',
      maxWidth: '900px',
      margin: '0 auto',
    }}>
      {/* 1. 顶部大图（4:3比例 + 淡入缩放动画，和前几页完全一致） */}
      <div style={{
        width: '100%',
        height: 'auto',
        aspectRatio: '4/3',
        borderRadius: '12px',
        overflow: 'hidden',
        boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
        marginBottom: '30px'
      }}>
        <img
          src="/13.jpg"
          alt="益母草红枣茶"
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transition: 'opacity 0.8s ease-out, transform 0.8s ease-out',
            opacity: isLoaded ? 1 : 0,
            transform: isLoaded ? 'scale(1)' : 'scale(1.05)',
          }}
        />
      </div>

      {/* 内容容器（延迟0.2s上滑动画，和前几页完全一致） */}
      <div style={{
        transition: 'opacity 0.8s ease-out 0.2s, transform: 0.8s ease-out 0.2s',
        opacity: isLoaded ? 1 : 0,
        transform: isLoaded ? 'translateY(0)' : 'translateY(20px)',
      }}>
        {/* 2. 标题部分 */}
        <h1 style={{
          textAlign: 'center',
          color: '#333',
          borderBottom: '2px solid #e0c89f',
          paddingBottom: '15px',
          marginBottom: '8px',
          fontSize: '28px'
        }}>
          🍵 益母草红枣茶
        </h1>
        <p style={{ textAlign: 'center', color: '#999', fontSize: '14px', marginBottom: '30px' }}>
          活血调经 · 补气养血 · 女性保健
        </p>

        {/* 3. 食材卡片（✅ 补了<p>闭合标签，和模板完全一致） */}
        <div style={{
          backgroundColor: '#fff8f0',
          padding: '20px 24px',
          borderRadius: '8px',
          marginBottom: '24px',
          border: '1px solid #ffe4cc'
        }}>
          <h3 style={{ color: '#8B4513', marginBottom: '12px' }}>🥘 食材组成</h3>
          <p style={{ lineHeight: '1.8', color: '#664422', margin: 0 }}>
            益母草10克、红枣8颗、红糖适量
          </p>
        </div>

        {/* 4. 适用人群（✅ 补了<p>闭合标签，和模板完全一致） */}
        <div style={{
          backgroundColor: '#fff8f0',
          padding: '20px 24px',
          borderRadius: '8px',
          marginBottom: '24px',
          border: '1px solid #ffe4cc'
        }}>
          <h3 style={{ color: '#8B4513', marginBottom: '12px' }}>👥 适用人群</h3>
          <p style={{ lineHeight: '1.8', color: '#664422', margin: 0 }}>
            经期不适、气血不畅女性
          </p>
          <div style={{ marginTop: '15px' }}>
            <span style={{ display: 'inline-block', backgroundColor: '#F5F5DC', color: '#8B4513', padding: '6px 12px', borderRadius: '20px', fontSize: '14px', marginRight: '10px', marginBottom: '10px' }}>经期进补</span>
            <span style={{ display: 'inline-block', backgroundColor: '#F5F5DC', color: '#8B4513', padding: '6px 12px', borderRadius: '20px', fontSize: '14px' }}>补气养血</span>
          </div>
        </div>

        {/* 5. 做法步骤（✅ 所有<p>都补了闭合标签） */}
        <div style={{
          backgroundColor: '#fafafa',
          padding: '24px',
          borderRadius: '8px',
          marginBottom: '24px'
        }}>
          <h3 style={{ color: '#8B4513', borderLeft: '4px solid #D2691E', paddingLeft: '10px', marginBottom: '20px' }}>
            🍳 详细做法（约30分钟）
          </h3>

          {/* 步骤1 */}
          <div style={{ display: 'flex', gap: '12px', marginBottom: '18px' }}>
            <div style={{ width: '28px', height: '28px', borderRadius: '50%', backgroundColor: '#D2691E', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', flexShrink: 0, marginTop: '2px' }}>1</div>
            <div>
              <strong>准备食材</strong>
              <p style={{ margin: '4px 0 0', color: '#555', lineHeight: '1.7' }}>
                益母草洗净，红枣去核切片，放入养生壶中。
              </p>
            </div>
          </div>

          {/* 步骤2 */}
          <div style={{ display: 'flex', gap: '12px', marginBottom: '18px' }}>
            <div style={{ width: '28px', height: '28px', borderRadius: '50%', backgroundColor: '#D2691E', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', flexShrink: 0, marginTop: '2px' }}>2</div>
            <div>
              <strong>加水煎煮</strong>
              <p style={{ margin: '4px 0 0', color: '#555', lineHeight: '1.7' }}>
                加入适量清水，大火煮沸后转小火煎煮15分钟。
              </p>
            </div>
          </div>

          {/* 步骤3 */}
          <div style={{ display: 'flex', gap: '12px', marginBottom: '18px' }}>
            <div style={{ width: '28px', height: '28px', borderRadius: '50%', backgroundColor: '#D2691E', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', flexShrink: 0, marginTop: '2px' }}>3</div>
            <div>
              <strong>调味饮用</strong>
              <p style={{ margin: '4px 0 0', color: '#555', lineHeight: '1.7' }}>
                关火前加入适量红糖搅拌融化，滤出汤汁温热饮用。
              </p>
            </div>
          </div>
        </div>

        {/* 6. 滋补效果 + 烹饪小贴士 */}
        <div style={{ display: 'flex', gap: '24px', marginBottom: '24px' }}>
          <div style={{ flex: 1, backgroundColor: '#fff8f0', padding: '20px', borderRadius: '8px', border: '1px solid #ffe4cc' }}>
            <h3 style={{ color: '#D2691E', marginBottom: '10px' }}>✨ 滋补功效</h3>
            <p style={{ lineHeight: '1.8', color: '#664422', margin: 0 }}>
              益母草是传统的妇科良药，具有极好的活血调经作用；红枣和红糖能温补气血。三者搭配能有效缓解痛经、量少、经期推后等问题，是女性的“闺蜜茶”。
            </p>
          </div>
          <div style={{ flex: 1, backgroundColor: '#f0f8ff', padding: '20px', borderRadius: '8px', border: '1px solid #dceeff' }}>
            <h3 style={{ color: '#2E86AB', marginBottom: '10px' }}>💡 烹饪小贴士</h3>
            <ul style={{ margin: 0, padding: '0 0 0 18px', color: '#555', lineHeight: '1.9' }}>
              <li>益母草味道微苦，多加几颗红枣可以中和苦味</li>
              <li>一定要在经期结束后饮用，有助于排污血，不要在经量多的时候喝</li>
              <li>红枣记得去核，否则容易上火</li>
              <li>最好使用砂锅或不锈钢锅，避免用铁锅煎煮以免影响药效</li>
            </ul>
          </div>
        </div>

        {/* 7. 风险提示（✅ 修正了颜色值的乱码，之前是'�C0392B'，现在改成正确值） */}
        <div style={{ backgroundColor: '#fff0f0', padding: '20px', borderRadius: '8px', marginBottom: '30px', border: '1px solid #ffcccc' }}>
          <h3 style={{ color: '#C0392B', marginBottom: '10px' }}>⚠️ 风险提示</h3>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, color: '#555' }}>
            <li style={{ padding: '6px 0', borderBottom: '1px dashed #ffdddd' }}><strong>高血压患者：</strong>益母草具有一定的升压作用，高血压患者应适量饮用或咨询医生</li>
            <li style={{ padding: '6px 0', borderBottom: '1px dashed #ffdddd' }}><strong>糖尿病患者：</strong>红糖含糖量极高，糖尿病患者不宜加糖，单喝益母草红枣水即可</li>
            <li style={{ padding: '6px 0', borderBottom: '1px dashed #ffdddd' }}><strong>孕期妇女：</strong>益母草有收缩子宫的作用，孕妇绝对禁止饮用，以免引发流产</li>
            <li style={{ padding: '6px 0' }}><strong>其他：</strong>月经量过多者不宜饮用，以免导致出血量增加</li>
          </ul>
        </div>

        {/* 8. 返回按钮 */}
        <div style={{ textAlign: 'center' }}>
          <button
            onClick={() => window.history.back()}
            style={{
              backgroundColor: '#42b983',
              color: 'white',
              border: 'none',
              padding: '12px 30px',
              borderRadius: '20px',
              fontSize: '16px',
              cursor: 'pointer',
              transition: 'background 0.3s'
            }}
            onMouseOver={e => e.target.style.backgroundColor = '#359e6b'}
            onMouseOut={e => e.target.style.backgroundColor = '#42b983'}
          >
            ← 返回列表
          </button>
        </div>
      </div>
    </div>
  );
}

else if (id === '14') {
  return (
    <div style={{
      padding: '30px',
      fontFamily: 'SimSun, sans-serif',
      backgroundColor: '#fdfdfd',
      minHeight: '100vh',
      maxWidth: '900px',
      margin: '0 auto',
    }}>
      {/* 1. 顶部大图（4:3比例 + 淡入缩放动画，和前几页完全一致） */}
      <div style={{
        width: '100%',
        height: 'auto',
        aspectRatio: '4/3',
        borderRadius: '12px',
        overflow: 'hidden',
        boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
        marginBottom: '30px'
      }}>
        <img
          src="/14.jpg"
          alt="沙参玉竹炖鸡汤"
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transition: 'opacity 0.8s ease-out, transform 0.8s ease-out',
            opacity: isLoaded ? 1 : 0,
            transform: isLoaded ? 'scale(1)' : 'scale(1.05)',
          }}
        />
      </div>

      {/* 内容容器（延迟0.2s上滑动画，和前几页完全一致） */}
      <div style={{
        transition: 'opacity 0.8s ease-out 0.2s, transform: 0.8s ease-out 0.2s',
        opacity: isLoaded ? 1 : 0,
        transform: isLoaded ? 'translateY(0)' : 'translateY(20px)',
      }}>
        {/* 2. 标题部分 */}
        <h1 style={{
          textAlign: 'center',
          color: '#333',
          borderBottom: '2px solid #e0c89f',
          paddingBottom: '15px',
          marginBottom: '8px',
          fontSize: '28px'
        }}>
          🍲 沙参玉竹炖鸡汤
        </h1>
        <p style={{ textAlign: 'center', color: '#999', fontSize: '14px', marginBottom: '30px' }}>
          清肺润燥 · 滋阴降火 · 补气养血
        </p>

        {/* 3. 食材卡片（✅ 已补<p>闭合标签，和13页完全一致） */}
        <div style={{
          backgroundColor: '#fff8f0',
          padding: '20px 24px',
          borderRadius: '8px',
          marginBottom: '24px',
          border: '1px solid #ffe4cc'
        }}>
          <h3 style={{ color: '#8B4513', marginBottom: '12px' }}>🥘 食材组成</h3>
          <p style={{ lineHeight: '1.8', color: '#664422', margin: 0 }}>
            沙参15克、玉竹15克、鸡肉200克、枸杞10克
          </p>
        </div>

        {/* 4. 适用人群（✅ 已补<p>闭合标签，和13页完全一致） */}
        <div style={{
          backgroundColor: '#fff8f0',
          padding: '20px 24px',
          borderRadius: '8px',
          marginBottom: '24px',
          border: '1px solid #ffe4cc'
        }}>
          <h3 style={{ color: '#8B4513', marginBottom: '12px' }}>👥 适用人群</h3>
          <p style={{ lineHeight: '1.8', color: '#664422', margin: 0 }}>
            肺燥咳嗽、口干舌燥人群
          </p>
          <div style={{ marginTop: '15px' }}>
            <span style={{ display: 'inline-block', backgroundColor: '#F5F5DC', color: '#8B4513', padding: '6px 12px', borderRadius: '20px', fontSize: '14px', marginRight: '10px', marginBottom: '10px' }}>清肺润燥</span>
            <span style={{ display: 'inline-block', backgroundColor: '#F5F5DC', color: '#8B4513', padding: '6px 12px', borderRadius: '20px', fontSize: '14px', marginRight: '10px', marginBottom: '10px' }}>阴虚火旺</span>
            <span style={{ display: 'inline-block', backgroundColor: '#F5F5DC', color: '#8B4513', padding: '6px 12px', borderRadius: '20px', fontSize: '14px' }}>补气养血</span>
          </div>
        </div>

        {/* 5. 做法步骤（✅ 所有<p>已补闭合标签，和13页完全一致） */}
        <div style={{
          backgroundColor: '#fafafa',
          padding: '24px',
          borderRadius: '8px',
          marginBottom: '24px'
        }}>
          <h3 style={{ color: '#8B4513', borderLeft: '4px solid #D2691E', paddingLeft: '10px', marginBottom: '20px' }}>
            🍳 详细做法（约90分钟）
          </h3>

          {/* 步骤1 */}
          <div style={{ display: 'flex', gap: '12px', marginBottom: '18px' }}>
            <div style={{ width: '28px', height: '28px', borderRadius: '50%', backgroundColor: '#D2691E', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', flexShrink: 0, marginTop: '2px' }}>1</div>
            <div>
              <strong>处理食材</strong>
              <p style={{ margin: '4px 0 0', color: '#555', lineHeight: '1.7' }}>
                沙参、玉竹洗净浸泡20分钟；鸡肉切块焯水去腥；枸杞洗净备用。
              </p>
            </div>
          </div>

          {/* 步骤2 */}
          <div style={{ display: 'flex', gap: '12px', marginBottom: '18px' }}>
            <div style={{ width: '28px', height: '28px', borderRadius: '50%', backgroundColor: '#D2691E', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', flexShrink: 0, marginTop: '2px' }}>2</div>
            <div>
              <strong>慢火炖煮</strong>
              <p style={{ margin: '4px 0 0', color: '#555', lineHeight: '1.7' }}>
                将所有材料（枸杞除外）放入砂锅，加足量清水，大火烧开后转小火慢炖1.5小时。
              </p>
            </div>
          </div>

          {/* 步骤3 */}
          <div style={{ display: 'flex', gap: '12px', marginBottom: '18px' }}>
            <div style={{ width: '28px', height: '28px', borderRadius: '50%', backgroundColor: '#D2691E', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', flexShrink: 0, marginTop: '2px' }}>3</div>
            <div>
              <strong>最后调味</strong>
              <p style={{ margin: '4px 0 0', color: '#555', lineHeight: '1.7' }}>
                出锅前5分钟放入枸杞，出锅前加少许盐调味即可。
              </p>
            </div>
          </div>
        </div>

        {/* 6. 滋补效果 + 烹饪小贴士（✅ 滋补功效的<p>已补闭合标签） */}
        <div style={{ display: 'flex', gap: '24px', marginBottom: '24px' }}>
          <div style={{ flex: 1, backgroundColor: '#fff8f0', padding: '20px', borderRadius: '8px', border: '1px solid #ffe4cc' }}>
            <h3 style={{ color: '#D2691E', marginBottom: '10px' }}>✨ 滋补功效</h3>
            <p style={{ lineHeight: '1.8', color: '#664422', margin: 0 }}>
              沙参和玉竹是经典的清补食材，能养阴润燥、生津止渴；搭配鸡肉温中益气，能有效缓解秋燥引起的干咳少痰、咽干舌燥，同时改善气阴两虚。
            </p>
          </div>
          <div style={{ flex: 1, backgroundColor: '#f0f8ff', padding: '20px', borderRadius: '8px', border: '1px solid #dceeff' }}>
            <h3 style={{ color: '#2E86AB', marginBottom: '10px' }}>💡 烹饪小贴士</h3>
            <ul style={{ margin: 0, padding: '0 0 0 18px', color: '#555', lineHeight: '1.9' }}>
              <li>沙参和玉竹最好选择北沙参和湘玉竹，药效更佳且口感较甜</li>
              <li>鸡肉选用老母鸡或乌鸡均可，炖出来的汤更浓郁</li>
              <li>这款汤偏于清润，不需要加过多的调料，以免掩盖药材的清香</li>
              <li>感冒发热期间不宜饮用，以免闭门留寇</li>
            </ul>
          </div>
        </div>

        {/* 7. 风险提示 */}
        <div id="risk-panel" style={{ backgroundColor: '#fff0f0', padding: '20px', borderRadius: '8px', marginBottom: '30px', border: '1px solid #ffcccc' }}>
          <h3 style={{ color: '#C0392B', marginBottom: '10px' }}>⚠️ 风险提示</h3>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, color: '#555' }}>
            <li style={{ padding: '6px 0', borderBottom: '1px dashed #ffdddd' }}><strong>高血压患者：</strong>可食用</li>
            <li style={{ padding: '6px 0', borderBottom: '1px dashed #ffdddd' }}><strong>糖尿病患者：</strong>可食用</li>
            <li style={{ padding: '6px 0', borderBottom: '1px dashed #ffdddd' }}><strong>孕期妇女：</strong>可食用</li>
            <li style={{ padding: '6px 0' }}><strong>其他注意事项：</strong>痰湿咳嗽者不宜食用</li>
          </ul>
        </div>

        {/* 8. 返回按钮 */}
        <div style={{ textAlign: 'center' }}>
          <button
            onClick={() => window.history.back()}
            style={{
              backgroundColor: '#42b983',
              color: 'white',
              border: 'none',
              padding: '12px 30px',
              borderRadius: '20px',
              fontSize: '16px',
              cursor: 'pointer',
              transition: 'background 0.3s'
            }}
            onMouseOver={e => e.target.style.backgroundColor = '#359e6b'}
            onMouseOut={e => e.target.style.backgroundColor = '#42b983'}
          >
            ← 返回列表
          </button>
        </div>

      </div>
    </div>
  );
}

else if (id === '15') {
  return (
    <div style={{
      padding: '30px',
      fontFamily: 'SimSun, sans-serif',
      backgroundColor: '#fdfdfd',
      minHeight: '100vh',
      maxWidth: '900px',
      margin: '0 auto',
    }}>
      {/* 1. 顶部大图（4:3比例 + 淡入缩放动画，和前几页完全一致） */}
      <div style={{
        width: '100%',
        height: 'auto',
        aspectRatio: '4/3',
        borderRadius: '12px',
        overflow: 'hidden',
        boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
        marginBottom: '30px'
      }}>
        <img
          src="/15.jpg"
          alt="红豆茯苓粥"
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transition: 'opacity 0.8s ease-out, transform 0.8s ease-out',
            opacity: isLoaded ? 1 : 0,
            transform: isLoaded ? 'scale(1)' : 'scale(1.05)',
          }}
        />
      </div>

      {/* 内容容器（延迟0.2s上滑动画，和前几页完全一致） */}
      <div style={{
        transition: 'opacity 0.8s ease-out 0.2s, transform 0.8s ease-out 0.2s',
        opacity: isLoaded ? 1 : 0,
        transform: isLoaded ? 'translateY(0)' : 'translateY(20px)',
      }}>
        {/* 2. 标题部分 */}
        <h1 style={{
          textAlign: 'center',
          color: '#333',
          borderBottom: '2px solid #e0c89f',
          paddingBottom: '15px',
          marginBottom: '8px',
          fontSize: '28px'
        }}>
          🥣 红豆茯苓粥
        </h1>
        <p style={{ textAlign: 'center', color: '#999', fontSize: '14px', marginBottom: '30px' }}>
          健脾利水 · 养胃健脾 · 杂粮粥膳
        </p>

        {/* 3. 食材卡片（✅ 已补<p>闭合标签，和13/14页完全一致） */}
        <div style={{
          backgroundColor: '#fff8f0',
          padding: '20px 24px',
          borderRadius: '8px',
          marginBottom: '24px',
          border: '1px solid #ffe4cc'
        }}>
          <h3 style={{ color: '#8B4513', marginBottom: '12px' }}>🥘 食材组成</h3>
          <p style={{ lineHeight: '1.8', color: '#664422', margin: 0 }}>
            红豆50克、茯苓20克、大米100克
          </p>
        </div>

        {/* 4. 适用人群（✅ 已补<p>闭合标签，和13/14页完全一致） */}
        <div style={{
          backgroundColor: '#fff8f0',
          padding: '20px 24px',
          borderRadius: '8px',
          marginBottom: '24px',
          border: '1px solid #ffe4cc'
        }}>
          <h3 style={{ color: '#8B4513', marginBottom: '12px' }}>👥 适用人群</h3>
          <p style={{ lineHeight: '1.8', color: '#664422', margin: 0 }}>
            脾虚湿盛、小便不利人群
          </p>
          <div style={{ marginTop: '15px' }}>
            <span style={{ display: 'inline-block', backgroundColor: '#F5F5DC', color: '#8B4513', padding: '6px 12px', borderRadius: '20px', fontSize: '14px', marginRight: '10px', marginBottom: '10px' }}>健脾利水</span>
            <span style={{ display: 'inline-block', backgroundColor: '#F5F5DC', color: '#8B4513', padding: '6px 12px', borderRadius: '20px', fontSize: '14px', marginRight: '10px', marginBottom: '10px' }}>养胃健脾</span>
            <span style={{ display: 'inline-block', backgroundColor: '#F5F5DC', color: '#8B4513', padding: '6px 12px', borderRadius: '20px', fontSize: '14px' }}>杂粮粥膳</span>
          </div>
        </div>

        {/* 5. 做法步骤（✅ 所有<p>已补闭合标签，和13/14页完全一致） */}
        <div style={{
          backgroundColor: '#fafafa',
          padding: '24px',
          borderRadius: '8px',
          marginBottom: '24px'
        }}>
          <h3 style={{ color: '#8B4513', borderLeft: '4px solid #D2691E', paddingLeft: '10px', marginBottom: '20px' }}>
            🍳 详细做法（约60分钟）
          </h3>

          {/* 步骤1 */}
          <div style={{ display: 'flex', gap: '12px', marginBottom: '18px' }}>
            <div style={{ width: '28px', height: '28px', borderRadius: '50%', backgroundColor: '#D2691E', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', flexShrink: 0, marginTop: '2px' }}>1</div>
            <div>
              <strong>准备食材</strong>
              <p style={{ margin: '4px 0 0', color: '#555', lineHeight: '1.7' }}>
                红豆提前浸泡2小时，茯苓洗净捣碎，大米淘洗干净。
              </p>
            </div>
          </div>

          {/* 步骤2 */}
          <div style={{ display: 'flex', gap: '12px', marginBottom: '18px' }}>
            <div style={{ width: '28px', height: '28px', borderRadius: '50%', backgroundColor: '#D2691E', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', flexShrink: 0, marginTop: '2px' }}>2</div>
            <div>
              <strong>熬煮成粥</strong>
              <p style={{ margin: '4px 0 0', color: '#555', lineHeight: '1.7' }}>
                将红豆、茯苓、大米一同放入锅中，加入足量清水，大火烧开后转小火慢熬。
              </p>
            </div>
          </div>

          {/* 步骤3 */}
          <div style={{ display: 'flex', gap: '12px', marginBottom: '18px' }}>
            <div style={{ width: '28px', height: '28px', borderRadius: '50%', backgroundColor: '#D2691E', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', flexShrink: 0, marginTop: '2px' }}>3</div>
            <div>
              <strong>出锅享用</strong>
              <p style={{ margin: '4px 0 0', color: '#555', lineHeight: '1.7' }}>
                熬至红豆软烂、粥体粘稠即可，可根据个人口味加入少许盐或糖调味。
              </p>
            </div>
          </div>
        </div>

        {/* 6. 滋补效果 + 烹饪小贴士（✅ 滋补功效的<p>已补闭合标签） */}
        <div style={{ display: 'flex', gap: '24px', marginBottom: '24px' }}>
          <div style={{ flex: 1, backgroundColor: '#fff8f0', padding: '20px', borderRadius: '8px', border: '1px solid #ffe4cc' }}>
            <h3 style={{ color: '#D2691E', marginBottom: '10px' }}>✨ 滋补功效</h3>
            <p style={{ lineHeight: '1.8', color: '#664422', margin: 0 }}>
              红豆利水消肿、健脾止泻；茯苓渗湿健脾、宁心安神。二者搭配大米煮粥，不仅能改善脾虚湿盛引起的水肿、食欲不振，还能温和养胃，非常适合湿气重的人群作为日常主食。
            </p>
          </div>
          <div style={{ flex: 1, backgroundColor: '#f0f8ff', padding: '20px', borderRadius: '8px', border: '1px solid #dceeff' }}>
            <h3 style={{ color: '#2E86AB', marginBottom: '10px' }}>💡 烹饪小贴士</h3>
            <ul style={{ margin: 0, padding: '0 0 0 18px', color: '#555', lineHeight: '1.9' }}>
              <li>红豆比较难煮烂，一定要提前浸泡，这样不仅易熟还能减少寒性</li>
              <li>茯苓质地较硬，建议稍微捣碎或者购买茯苓粉，更容易煮出药效</li>
              <li>熬粥时水要一次加足，中途不要加冷水，以免破坏口感</li>
              <li>体质虚寒者可多加两片生姜同煮，以中和寒性</li>
            </ul>
          </div>
        </div>

        {/* 7. 风险提示（和13/14页格式完全一致） */}
        <div style={{ backgroundColor: '#fff0f0', padding: '20px', borderRadius: '8px', marginBottom: '30px', border: '1px solid #ffcccc' }}>
          <h3 style={{ color: '#C0392B', marginBottom: '10px' }}>⚠️ 风险提示</h3>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, color: '#555' }}>
            <li style={{ padding: '6px 0', borderBottom: '1px dashed #ffdddd' }}><strong>高血压患者：</strong>可正常食用，红豆富含钾有助于钠的排出</li>
            <li style={{ padding: '6px 0', borderBottom: '1px dashed #ffdddd' }}><strong>糖尿病患者：</strong>可适量食用，但需减少大米比例或替换为糙米，避免血糖波动</li>
            <li style={{ padding: '6px 0', borderBottom: '1px dashed #ffdddd' }}><strong>孕期妇女：</strong>可适量食用，茯苓有安胎作用，但需控制糖分摄入</li>
            <li style={{ padding: '6px 0' }}><strong>其他注意事项：</strong>阴虚火旺者不宜过量，以免利水过度伤阴</li>
          </ul>
        </div>

        {/* 8. 返回按钮（和13/14页格式完全一致） */}
        <div style={{ textAlign: 'center' }}>
          <button
            onClick={() => window.history.back()}
            style={{
              backgroundColor: '#42b983',
              color: 'white',
              border: 'none',
              padding: '12px 30px',
              borderRadius: '20px',
              fontSize: '16px',
              cursor: 'pointer',
              transition: 'background 0.3s'
            }}
            onMouseOver={e => e.target.style.backgroundColor = '#359e6b'}
            onMouseOut={e => e.target.style.backgroundColor = '#42b983'}
          >
            ← 返回列表
          </button>
        </div>
      </div>
    </div>
  );
}

else if (id === '16') {
  return (
    <div style={{
      padding: '30px',
      fontFamily: 'SimSun, sans-serif',
      backgroundColor: '#fdfdfd',
      minHeight: '100vh',
      maxWidth: '900px',
      margin: '0 auto',
    }}>
      {/* 1. 顶部大图（4:3比例 + 淡入缩放动画，和前几页完全一致） */}
      <div style={{
        width: '100%',
        height: 'auto',
        aspectRatio: '4/3',
        borderRadius: '12px',
        overflow: 'hidden',
        boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
        marginBottom: '30px'
      }}>
        <img
          src="/16.jpg"
          alt="四物炖鸡汤"
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transition: 'opacity 0.8s ease-out, transform 0.8s ease-out',
            opacity: isLoaded ? 1 : 0,
            transform: isLoaded ? 'scale(1)' : 'scale(1.05)',
          }}
        />
      </div>

      {/* 内容容器（延迟0.2s上滑动画，和前几页完全一致） */}
      <div style={{
        transition: 'opacity 0.8s ease-out 0.2s, transform 0.8s ease-out 0.2s',
        opacity: isLoaded ? 1 : 0,
        transform: isLoaded ? 'translateY(0)' : 'translateY(20px)',
      }}>
        {/* 2. 标题部分 */}
        <h1 style={{
          textAlign: 'center',
          color: '#333',
          borderBottom: '2px solid #e0c89f',
          paddingBottom: '15px',
          marginBottom: '8px',
          fontSize: '28px'
        }}>
          🍲 四物炖鸡汤
        </h1>
        <p style={{ textAlign: 'center', color: '#999', fontSize: '14px', marginBottom: '30px' }}>
          补气养血 · 温经散寒 · 经典药膳
        </p>

        {/* 3. 食材卡片（和15页结构完全一致，标签已闭合） */}
        <div style={{
          backgroundColor: '#fff8f0',
          padding: '20px 24px',
          borderRadius: '8px',
          marginBottom: '24px',
          border: '1px solid #ffe4cc'
        }}>
          <h3 style={{ color: '#8B4513', marginBottom: '12px' }}>🥘 食材组成</h3>
          <p style={{ lineHeight: '1.8', color: '#664422', margin: 0 }}>
            当归10克、川芎6克、白芍10克、熟地10克、鸡肉200克
          </p>
        </div>

        {/* 4. 适用人群（和15页结构完全一致，标签已闭合） */}
        <div style={{
          backgroundColor: '#fff8f0',
          padding: '20px 24px',
          borderRadius: '8px',
          marginBottom: '24px',
          border: '1px solid #ffe4cc'
        }}>
          <h3 style={{ color: '#8B4513', marginBottom: '12px' }}>👥 适用人群</h3>
          <p style={{ lineHeight: '1.8', color: '#664422', margin: 0 }}>
            经期后气血亏虚、面色苍白人群
          </p>
          <div style={{ marginTop: '15px' }}>
            <span style={{ display: 'inline-block', backgroundColor: '#F5F5DC', color: '#8B4513', padding: '6px 12px', borderRadius: '20px', fontSize: '14px', marginRight: '10px', marginBottom: '10px' }}>经期进补</span>
            <span style={{ display: 'inline-block', backgroundColor: '#F5F5DC', color: '#8B4513', padding: '6px 12px', borderRadius: '20px', fontSize: '14px', marginRight: '10px', marginBottom: '10px' }}>补气养血</span>
            <span style={{ display: 'inline-block', backgroundColor: '#F5F5DC', color: '#8B4513', padding: '6px 12px', borderRadius: '20px', fontSize: '14px' }}>药膳食疗</span>
          </div>
        </div>

        {/* 5. 做法步骤（和15页结构完全一致，所有<p>已闭合） */}
        <div style={{
          backgroundColor: '#fafafa',
          padding: '24px',
          borderRadius: '8px',
          marginBottom: '24px'
        }}>
          <h3 style={{ color: '#8B4513', borderLeft: '4px solid #D2691E', paddingLeft: '10px', marginBottom: '20px' }}>
            🍳 详细做法（约90分钟）
          </h3>

          {/* 步骤1 */}
          <div style={{ display: 'flex', gap: '12px', marginBottom: '18px' }}>
            <div style={{ width: '28px', height: '28px', borderRadius: '50%', backgroundColor: '#D2691E', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', flexShrink: 0, marginTop: '2px' }}>1</div>
            <div>
              <strong>药材预处理</strong>
              <p style={{ margin: '4px 0 0', color: '#555', lineHeight: '1.7' }}>
                四物药材洗净，用清水浸泡30分钟；鸡肉切块焯水去腥备用。
              </p>
            </div>
          </div>

          {/* 步骤2 */}
          <div style={{ display: 'flex', gap: '12px', marginBottom: '18px' }}>
            <div style={{ width: '28px', height: '28px', borderRadius: '50%', backgroundColor: '#D2691E', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', flexShrink: 0, marginTop: '2px' }}>2</div>
            <div>
              <strong>慢火炖煮</strong>
              <p style={{ margin: '4px 0 0', color: '#555', lineHeight: '1.7' }}>
                将药材和鸡肉放入砂锅，加足量清水，大火烧开后转小火慢炖1.5小时。
              </p>
            </div>
          </div>

          {/* 步骤3 */}
          <div style={{ display: 'flex', gap: '12px', marginBottom: '18px' }}>
            <div style={{ width: '28px', height: '28px', borderRadius: '50%', backgroundColor: '#D2691E', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', flexShrink: 0, marginTop: '2px' }}>3</div>
            <div>
              <strong>调味出锅</strong>
              <p style={{ margin: '4px 0 0', color: '#555', lineHeight: '1.7' }}>
                出锅前加入少许盐调味即可，撇去浮油口感更佳。
              </p>
            </div>
          </div>
        </div>

        {/* 6. 滋补效果 + 烹饪小贴士（和15页结构完全一致，<p>已闭合） */}
        <div style={{ display: 'flex', gap: '24px', marginBottom: '24px' }}>
          <div style={{ flex: 1, backgroundColor: '#fff8f0', padding: '20px', borderRadius: '8px', border: '1px solid #ffe4cc' }}>
            <h3 style={{ color: '#D2691E', marginBottom: '10px' }}>✨ 滋补功效</h3>
            <p style={{ lineHeight: '1.8', color: '#664422', margin: 0 }}>
              四物汤是中医经典补血方剂，配合鸡肉温中益气，能有效改善女性经期后气血亏虚、面色苍白等问题，具有很好的补气养血、温经散寒作用。
            </p>
          </div>
          <div style={{ flex: 1, backgroundColor: '#f0f8ff', padding: '20px', borderRadius: '8px', border: '1px solid #dceeff' }}>
            <h3 style={{ color: '#2E86AB', marginBottom: '10px' }}>💡 烹饪小贴士</h3>
            <ul style={{ margin: 0, padding: '0 0 0 18px', color: '#555', lineHeight: '1.9' }}>
              <li>四物药材需用清水稍微冲洗，去除浮尘</li>
              <li>药材最好先用冷水浸泡30分钟，让药效充分析出</li>
              <li>鸡肉焯水后再炖，可以去除血沫和腥味</li>
              <li>建议在经期结束后连续服用3天，补血效果最佳</li>
            </ul>
          </div>
        </div>

        {/* 7. 风险提示（和15页格式完全一致） */}
        <div style={{ backgroundColor: '#fff0f0', padding: '20px', borderRadius: '8px', marginBottom: '30px', border: '1px solid #ffcccc' }}>
          <h3 style={{ color: '#C0392B', marginBottom: '10px' }}>⚠️ 风险提示</h3>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, color: '#555' }}>
            <li style={{ padding: '6px 0', borderBottom: '1px dashed #ffdddd' }}><strong>高血压患者：</strong>建议适量食用，注意监测血压</li>
            <li style={{ padding: '6px 0', borderBottom: '1px dashed #ffdddd' }}><strong>糖尿病患者：</strong>可食用，但建议撇去浮油，控制总热量</li>
            <li style={{ padding: '6px 0', borderBottom: '1px dashed #ffdddd' }}><strong>孕期妇女：</strong>属于特殊人群，食用前务必咨询专业医生意见</li>
            <li style={{ padding: '6px 0' }}><strong>其他注意事项：</strong>脾胃虚寒、容易腹泻者不宜过量食用，以免滋腻碍胃</li>
          </ul>
        </div>

        {/* 8. 返回按钮（和15页格式完全一致） */}
        <div style={{ textAlign: 'center' }}>
          <button
            onClick={() => window.history.back()}
            style={{
              backgroundColor: '#42b983',
              color: 'white',
              border: 'none',
              padding: '12px 30px',
              borderRadius: '20px',
              fontSize: '16px',
              cursor: 'pointer',
              transition: 'background 0.3s'
            }}
            onMouseOver={e => e.target.style.backgroundColor = '#359e6b'}
            onMouseOut={e => e.target.style.backgroundColor = '#42b983'}
          >
            ← 返回列表
          </button>
        </div>
      </div>
    </div>
  );
}

else if (id === '17') {
  return (
    <div style={{
      padding: '30px',
      fontFamily: 'SimSun, sans-serif',
      backgroundColor: '#fdfdfd',
      minHeight: '100vh',
      maxWidth: '900px',
      margin: '0 auto',
    }}>
      {/* 1. 顶部大图（4:3比例 + 淡入缩放动画，和前几页完全一致） */}
      <div style={{
        width: '100%',
        height: 'auto',
        aspectRatio: '4/3',
        borderRadius: '12px',
        overflow: 'hidden',
        boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
        marginBottom: '30px'
      }}>
        <img
          src="/17.jpg"
          alt="百合莲子粥"
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transition: 'opacity 0.8s ease-out, transform 0.8s ease-out',
            opacity: isLoaded ? 1 : 0,
            transform: isLoaded ? 'scale(1)' : 'scale(1.05)',
          }}
        />
      </div>

      {/* 内容容器（延迟0.2s上滑动画，和前几页完全一致） */}
      <div style={{
        transition: 'opacity 0.8s ease-out 0.2s, transform 0.8s ease-out 0.2s',
        opacity: isLoaded ? 1 : 0,
        transform: isLoaded ? 'translateY(0)' : 'translateY(20px)',
      }}>
        {/* 2. 标题部分 */}
        <h1 style={{
          textAlign: 'center',
          color: '#333',
          borderBottom: '2px solid #e0c89f',
          paddingBottom: '15px',
          marginBottom: '8px',
          fontSize: '28px'
        }}>
          🥣 百合莲子粥
        </h1>
        <p style={{ textAlign: 'center', color: '#999', fontSize: '14px', marginBottom: '30px' }}>
          滋阴润燥 · 养心安神 · 杂粮粥膳
        </p>

        {/* 3. 食材卡片（✅ 已补<p>闭合标签，和15/16页完全一致） */}
        <div style={{
          backgroundColor: '#fff8f0',
          padding: '20px 24px',
          borderRadius: '8px',
          marginBottom: '24px',
          border: '1px solid #ffe4cc'
        }}>
          <h3 style={{ color: '#8B4513', marginBottom: '12px' }}>🥘 食材组成</h3>
          <p style={{ lineHeight: '1.8', color: '#664422', margin: 0 }}>
            百合20克、莲子20克、大米100克、冰糖适量
          </p>
        </div>

        {/* 4. 适用人群（✅ 已补<p>闭合标签，和15/16页完全一致） */}
        <div style={{
          backgroundColor: '#fff8f0',
          padding: '20px 24px',
          borderRadius: '8px',
          marginBottom: '24px',
          border: '1px solid #ffe4cc'
        }}>
          <h3 style={{ color: '#8B4513', marginBottom: '12px' }}>👥 适用人群</h3>
          <p style={{ lineHeight: '1.8', color: '#664422', margin: 0 }}>
            阴虚火旺、失眠多梦人群
          </p>
          <div style={{ marginTop: '15px' }}>
            <span style={{ display: 'inline-block', backgroundColor: '#F5F5DC', color: '#8B4513', padding: '6px 12px', borderRadius: '20px', fontSize: '14px', marginRight: '10px', marginBottom: '10px' }}>阴虚火旺</span>
            <span style={{ display: 'inline-block', backgroundColor: '#F5F5DC', color: '#8B4513', padding: '6px 12px', borderRadius: '20px', fontSize: '14px', marginRight: '10px', marginBottom: '10px' }}>杂粮粥膳</span>
            <span style={{ display: 'inline-block', backgroundColor: '#F5F5DC', color: '#8B4513', padding: '6px 12px', borderRadius: '20px', fontSize: '14px' }}>清淡食疗</span>
          </div>
        </div>

        {/* 5. 做法步骤（✅ 所有<p>已补闭合标签，和15/16页完全一致） */}
        <div style={{
          backgroundColor: '#fafafa',
          padding: '24px',
          borderRadius: '8px',
          marginBottom: '24px'
        }}>
          <h3 style={{ color: '#8B4513', borderLeft: '4px solid #D2691E', paddingLeft: '10px', marginBottom: '20px' }}>
            🍳 详细做法（约70分钟）
          </h3>

          {/* 步骤1 */}
          <div style={{ display: 'flex', gap: '12px', marginBottom: '18px' }}>
            <div style={{ width: '28px', height: '28px', borderRadius: '50%', backgroundColor: '#D2691E', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', flexShrink: 0, marginTop: '2px' }}>1</div>
            <div>
              <strong>浸泡食材</strong>
              <p style={{ margin: '4px 0 0', color: '#555', lineHeight: '1.7' }}>
                莲子提前用温水浸泡2小时去除莲心（不去芯则偏寒），百合洗净，大米淘洗干净。
              </p>
            </div>
          </div>

          {/* 步骤2 */}
          <div style={{ display: 'flex', gap: '12px', marginBottom: '18px' }}>
            <div style={{ width: '28px', height: '28px', borderRadius: '50%', backgroundColor: '#D2691E', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', flexShrink: 0, marginTop: '2px' }}>2</div>
            <div>
              <strong>熬煮成粥</strong>
              <p style={{ margin: '4px 0 0', color: '#555', lineHeight: '1.7' }}>
                将大米、泡好的莲子放入锅中，加入足量清水，大火煮沸后转小火慢熬40分钟。
              </p>
            </div>
          </div>

          {/* 步骤3 */}
          <div style={{ display: 'flex', gap: '12px', marginBottom: '18px' }}>
            <div style={{ width: '28px', height: '28px', borderRadius: '50%', backgroundColor: '#D2691E', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', flexShrink: 0, marginTop: '2px' }}>3</div>
            <div>
              <strong>加入百合</strong>
              <p style={{ margin: '4px 0 0', color: '#555', lineHeight: '1.7' }}>
                最后10分钟加入百合继续熬煮，出锅前加适量冰糖调味即可。
              </p>
            </div>
          </div>
        </div>

        {/* 6. 滋补效果 + 烹饪小贴士（✅ 滋补功效的<p>已补闭合标签） */}
        <div style={{ display: 'flex', gap: '24px', marginBottom: '24px' }}>
          <div style={{ flex: 1, backgroundColor: '#fff8f0', padding: '20px', borderRadius: '8px', border: '1px solid #ffe4cc' }}>
            <h3 style={{ color: '#D2691E', marginBottom: '10px' }}>✨ 滋补功效</h3>
            <p style={{ lineHeight: '1.8', color: '#664422', margin: 0 }}>
              百合具有养阴润肺、清心安神的功效；莲子能补脾止泻、养心安神。二者搭配大米熬粥，口感清甜软糯，不仅能改善阴虚火旺引起的心烦失眠，还能养胃生津，非常适合秋冬季节或睡眠质量差的人群食用。
            </p>
          </div>
          <div style={{ flex: 1, backgroundColor: '#f0f8ff', padding: '20px', borderRadius: '8px', border: '1px solid #dceeff' }}>
            <h3 style={{ color: '#2E86AB', marginBottom: '10px' }}>💡 烹饪小贴士</h3>
            <ul style={{ margin: 0, padding: '0 0 0 18px', color: '#555', lineHeight: '1.9' }}>
              <li>莲子一定要提前浸泡，否则很难煮烂</li>
              <li>百合不宜久煮，最后10分钟放入能保持口感和营养</li>
              <li>体质偏寒者建议选用去芯莲子，或者加两片生姜同煮</li>
              <li>大米可以替换部分为糯米，粥会更加粘稠顺滑</li>
            </ul>
          </div>
        </div>

        {/* 7. 风险提示（和15/16页格式完全一致） */}
        <div style={{ backgroundColor: '#fff0f0', padding: '20px', borderRadius: '8px', marginBottom: '30px', border: '1px solid #ffcccc' }}>
          <h3 style={{ color: '#C0392B', marginBottom: '10px' }}>⚠️ 风险提示</h3>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, color: '#555' }}>
            <li style={{ padding: '6px 0', borderBottom: '1px dashed #ffdddd' }}><strong>高血压患者：</strong>可正常食用，百合有辅助降压作用</li>
            <li style={{ padding: '6px 0', borderBottom: '1px dashed #ffdddd' }}><strong>糖尿病患者：</strong>不宜加糖，建议使用代糖或不加糖</li>
            <li style={{ padding: '6px 0', borderBottom: '1px dashed #ffdddd' }}><strong>孕期妇女：</strong>可适量食用，但需注意血糖变化</li>
            <li style={{ padding: '6px 0' }}><strong>其他注意事项：</strong>脾胃虚寒、容易腹泻者不宜过量食用</li>
          </ul>
        </div>

        {/* 8. 返回按钮（和15/16页格式完全一致） */}
        <div style={{ textAlign: 'center' }}>
          <button
            onClick={() => window.history.back()}
            style={{
              backgroundColor: '#42b983',
              color: 'white',
              border: 'none',
              padding: '12px 30px',
              borderRadius: '20px',
              fontSize: '16px',
              cursor: 'pointer',
              transition: 'background 0.3s'
            }}
            onMouseOver={e => e.target.style.backgroundColor = '#359e6b'}
            onMouseOut={e => e.target.style.backgroundColor = '#42b983'}
          >
            ← 返回列表
          </button>
        </div>
      </div>
    </div>
  );
}

else if (id === '18') {
  return (
    <div style={{
      padding: '30px',
      fontFamily: 'SimSun, sans-serif',
      backgroundColor: '#fdfdfd',
      minHeight: '100vh',
      maxWidth: '900px',
      margin: '0 auto',
    }}>
      {/* 1. 顶部大图（4:3比例 + 淡入缩放动画，和前几页完全一致） */}
      <div style={{
        width: '100%',
        height: 'auto',
        aspectRatio: '4/3',
        borderRadius: '12px',
        overflow: 'hidden',
        boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
        marginBottom: '30px'
      }}>
        <img
          src="/18.jpg"
          alt="陈皮茯苓粥"
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transition: 'opacity 0.8s ease-out, transform 0.8s ease-out',
            opacity: isLoaded ? 1 : 0,
            transform: isLoaded ? 'scale(1)' : 'scale(1.05)',
          }}
        />
      </div>

      {/* 内容容器（延迟0.2s上滑动画，和前几页完全一致） */}
      <div style={{
        transition: 'opacity 0.8s ease-out 0.2s, transform 0.8s ease-out 0.2s',
        opacity: isLoaded ? 1 : 0,
        transform: isLoaded ? 'translateY(0)' : 'translateY(20px)',
      }}>
        {/* 2. 标题部分 */}
        <h1 style={{
          textAlign: 'center',
          color: '#333',
          borderBottom: '2px solid #e0c89f',
          paddingBottom: '15px',
          marginBottom: '8px',
          fontSize: '28px'
        }}>
          🥣 陈皮茯苓粥
        </h1>
        <p style={{ textAlign: 'center', color: '#999', fontSize: '14px', marginBottom: '30px' }}>
          痰湿壅盛 · 养胃健脾 · 杂粮粥膳
        </p>

        {/* 3. 食材卡片（✅ p标签严格闭合） */}
        <div style={{
          backgroundColor: '#fff8f0',
          padding: '20px 24px',
          borderRadius: '8px',
          marginBottom: '24px',
          border: '1px solid #ffe4cc'
        }}>
          <h3 style={{ color: '#8B4513', marginBottom: '12px' }}>🥘 食材组成</h3>
          <p style={{ lineHeight: '1.8', color: '#664422', margin: 0 }}>
            陈皮10克、茯苓20克、大米100克
          </p>
        </div>

        {/* 4. 适用人群（✅ p标签严格闭合） */}
        <div style={{
          backgroundColor: '#fff8f0',
          padding: '20px 24px',
          borderRadius: '8px',
          marginBottom: '24px',
          border: '1px solid #ffe4cc'
        }}>
          <h3 style={{ color: '#8B4513', marginBottom: '12px' }}>👥 适用人群</h3>
          <p style={{ lineHeight: '1.8', color: '#664422', margin: 0 }}>
            痰湿体质、消化不良人群
          </p>
          <div style={{ marginTop: '15px' }}>
            <span style={{ display: 'inline-block', backgroundColor: '#F5F5DC', color: '#8B4513', padding: '6px 12px', borderRadius: '20px', fontSize: '14px', marginRight: '10px', marginBottom: '10px' }}>痰湿壅盛</span>
            <span style={{ display: 'inline-block', backgroundColor: '#F5F5DC', color: '#8B4513', padding: '6px 12px', borderRadius: '20px', fontSize: '14px', marginRight: '10px', marginBottom: '10px' }}>养胃健脾</span>
            <span style={{ display: 'inline-block', backgroundColor: '#F5F5DC', color: '#8B4513', padding: '6px 12px', borderRadius: '20px', fontSize: '14px' }}>杂粮粥膳</span>
          </div>
        </div>

        {/* 5. 做法步骤（✅ 所有p标签严格闭合） */}
        <div style={{
          backgroundColor: '#fafafa',
          padding: '24px',
          borderRadius: '8px',
          marginBottom: '24px'
        }}>
          <h3 style={{ color: '#8B4513', borderLeft: '4px solid #D2691E', paddingLeft: '10px', marginBottom: '20px' }}>
            🍳 详细做法（约50分钟）
          </h3>

          {/* 步骤1 */}
          <div style={{ display: 'flex', gap: '12px', marginBottom: '18px' }}>
            <div style={{ width: '28px', height: '28px', borderRadius: '50%', backgroundColor: '#D2691E', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', flexShrink: 0, marginTop: '2px' }}>1</div>
            <div>
              <strong>准备食材</strong>
              <p style={{ margin: '4px 0 0', color: '#555', lineHeight: '1.7' }}>
                茯苓洗净捣碎，陈皮用温水泡软刮去白瓤切丝，大米淘洗干净。
              </p>
            </div>
          </div>

          {/* 步骤2 */}
          <div style={{ display: 'flex', gap: '12px', marginBottom: '18px' }}>
            <div style={{ width: '28px', height: '28px', borderRadius: '50%', backgroundColor: '#D2691E', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', flexShrink: 0, marginTop: '2px' }}>2</div>
            <div>
              <strong>熬煮成粥</strong>
              <p style={{ margin: '4px 0 0', color: '#555', lineHeight: '1.7' }}>
                将大米、茯苓放入锅中，加入足量清水，大火煮沸后转小火熬煮30分钟。
              </p>
            </div>
          </div>

          {/* 步骤3 */}
          <div style={{ display: 'flex', gap: '12px', marginBottom: '18px' }}>
            <div style={{ width: '28px', height: '28px', borderRadius: '50%', backgroundColor: '#D2691E', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', flexShrink: 0, marginTop: '2px' }}>3</div>
            <div>
              <strong>加入陈皮</strong>
              <p style={{ margin: '4px 0 0', color: '#555', lineHeight: '1.7' }}>
                加入陈皮丝再煮10分钟，关火焖片刻即可，陈皮清香能增进食欲。
              </p>
            </div>
          </div>
        </div>

        {/* 6. 滋补效果 + 烹饪小贴士（✅ p标签严格闭合） */}
        <div style={{ display: 'flex', gap: '24px', marginBottom: '24px' }}>
          <div style={{ flex: 1, backgroundColor: '#fff8f0', padding: '20px', borderRadius: '8px', border: '1px solid #ffe4cc' }}>
            <h3 style={{ color: '#D2691E', marginBottom: '10px' }}>✨ 滋补功效</h3>
            <p style={{ lineHeight: '1.8', color: '#664422', margin: 0 }}>
              陈皮理气健脾、燥湿化痰；茯苓利水渗湿、健脾宁心。此粥适合痰湿体质（身体困重、舌苔厚腻、大便黏滞）人群，能化解体内湿浊，改善消化不良、食欲不振。
            </p>
          </div>
          <div style={{ flex: 1, backgroundColor: '#f0f8ff', padding: '20px', borderRadius: '8px', border: '1px solid #dceeff' }}>
            <h3 style={{ color: '#2E86AB', marginBottom: '10px' }}>💡 烹饪小贴士</h3>
            <ul style={{ margin: 0, padding: '0 0 0 18px', color: '#555', lineHeight: '1.9' }}>
              <li>陈皮白瓤较苦，不喜欢苦味可刮掉部分白瓤</li>
              <li>茯苓质地硬，建议买时让药店打碎，或打粉更易煮化</li>
              <li>喜咸口可在粥快好时加少许盐调味</li>
              <li>早晨或饭后食用最佳，助肠胃蠕动</li>
            </ul>
          </div>
        </div>

        {/* 7. 风险提示（✅ 颜色值正确，无乱码） */}
        <div style={{ backgroundColor: '#fff0f0', padding: '20px', borderRadius: '8px', marginBottom: '30px', border: '1px solid #ffcccc' }}>
          <h3 style={{ color: '#C0392B', marginBottom: '10px' }}>⚠️ 风险提示</h3>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, color: '#555' }}>
            <li style={{ padding: '6px 0', borderBottom: '1px dashed #ffdddd' }}><strong>高血压患者：</strong>可正常食用，陈皮有辅助降脂作用</li>
            <li style={{ padding: '6px 0', borderBottom: '1px dashed #ffdddd' }}><strong>糖尿病患者：</strong>可食用，注意不要额外加糖</li>
            <li style={{ padding: '6px 0', borderBottom: '1px dashed #ffdddd' }}><strong>孕期妇女：</strong>可适量食用，陈皮性温，燥热体质者慎用</li>
            <li style={{ padding: '6px 0' }}><strong>其他注意事项：</strong>气虚体弱者不宜过量，以免耗气</li>
          </ul>
        </div>

        {/* 8. 返回按钮（和前几页完全一致） */}
        <div style={{ textAlign: 'center' }}>
          <button
            onClick={() => window.history.back()}
            style={{
              backgroundColor: '#42b983',
              color: 'white',
              border: 'none',
              padding: '12px 30px',
              borderRadius: '20px',
              fontSize: '16px',
              cursor: 'pointer',
              transition: 'background 0.3s'
            }}
            onMouseOver={e => e.target.style.backgroundColor = '#359e6b'}
            onMouseOut={e => e.target.style.backgroundColor = '#42b983'}
          >
            ← 返回列表
          </button>
        </div>
      </div>
    </div>
  );
}

else if (id === '19') {
  return (
    <div style={{
      padding: '30px',
      fontFamily: 'SimSun, sans-serif',
      backgroundColor: '#fdfdfd',
      minHeight: '100vh',
      maxWidth: '900px',
      margin: '0 auto',
    }}>
      {/* 1. 顶部大图（4:3比例 + 淡入缩放动画，和前几页完全一致） */}
      <div style={{
        width: '100%',
        height: 'auto',
        aspectRatio: '4/3',
        borderRadius: '12px',
        overflow: 'hidden',
        boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
        marginBottom: '30px'
      }}>
        <img
          src="/19.jpg"
          alt="黄芪桂圆鸡汤"
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transition: 'opacity 0.8s ease-out, transform 0.8s ease-out',
            opacity: isLoaded ? 1 : 0,
            transform: isLoaded ? 'scale(1)' : 'scale(1.05)',
          }}
        />
      </div>

      {/* 内容容器（延迟0.2s上滑动画，和前几页完全一致） */}
      <div style={{
        transition: 'opacity 0.8s ease-out 0.2s, transform 0.8s ease-out 0.2s',
        opacity: isLoaded ? 1 : 0,
        transform: isLoaded ? 'translateY(0)' : 'translateY(20px)',
      }}>
        {/* 2. 标题部分 */}
        <h1 style={{
          textAlign: 'center',
          color: '#333',
          borderBottom: '2px solid #e0c89f',
          paddingBottom: '15px',
          marginBottom: '8px',
          fontSize: '28px'
        }}>
          🍲 黄芪桂圆鸡汤
        </h1>
        <p style={{ textAlign: 'center', color: '#999', fontSize: '14px', marginBottom: '30px' }}>
          术后调养 · 补气养血 · 肉羹食补
        </p>

        {/* 3. 食材卡片（✅ p标签严格闭合） */}
        <div style={{
          backgroundColor: '#fff8f0',
          padding: '20px 24px',
          borderRadius: '8px',
          marginBottom: '24px',
          border: '1px solid #ffe4cc'
        }}>
          <h3 style={{ color: '#8B4513', marginBottom: '12px' }}>🥘 食材组成</h3>
          <p style={{ lineHeight: '1.8', color: '#664422', margin: 0 }}>
            黄芪20克、桂圆10颗、鸡肉200克
          </p>
        </div>

        {/* 4. 适用人群（✅ p标签严格闭合） */}
        <div style={{
          backgroundColor: '#fff8f0',
          padding: '20px 24px',
          borderRadius: '8px',
          marginBottom: '24px',
          border: '1px solid #ffe4cc'
        }}>
          <h3 style={{ color: '#8B4513', marginBottom: '12px' }}>👥 适用人群</h3>
          <p style={{ lineHeight: '1.8', color: '#664422', margin: 0 }}>
            术后体虚、气血不足人群
          </p>
          <div style={{ marginTop: '15px' }}>
            <span style={{ display: 'inline-block', backgroundColor: '#F5F5DC', color: '#8B4513', padding: '6px 12px', borderRadius: '20px', fontSize: '14px', marginRight: '10px', marginBottom: '10px' }}>术后调养</span>
            <span style={{ display: 'inline-block', backgroundColor: '#F5F5DC', color: '#8B4513', padding: '6px 12px', borderRadius: '20px', fontSize: '14px', marginRight: '10px', marginBottom: '10px' }}>补气养血</span>
            <span style={{ display: 'inline-block', backgroundColor: '#F5F5DC', color: '#8B4513', padding: '6px 12px', borderRadius: '20px', fontSize: '14px' }}>肉羹食补</span>
          </div>
        </div>

        {/* 5. 做法步骤（✅ 所有p标签严格闭合） */}
        <div style={{
          backgroundColor: '#fafafa',
          padding: '24px',
          borderRadius: '8px',
          marginBottom: '24px'
        }}>
          <h3 style={{ color: '#8B4513', borderLeft: '4px solid #D2691E', paddingLeft: '10px', marginBottom: '20px' }}>
            🍳 详细做法（约70分钟）
          </h3>

          {/* 步骤1 */}
          <div style={{ display: 'flex', gap: '12px', marginBottom: '18px' }}>
            <div style={{ width: '28px', height: '28px', borderRadius: '50%', backgroundColor: '#D2691E', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', flexShrink: 0, marginTop: '2px' }}>1</div>
            <div>
              <strong>预处理食材</strong>
              <p style={{ margin: '4px 0 0', color: '#555', lineHeight: '1.7' }}>
                鸡肉切块冷水下锅焯水去血沫，捞出洗净；黄芪冲洗干净，桂圆去壳取肉。
              </p>
            </div>
          </div>

          {/* 步骤2 */}
          <div style={{ display: 'flex', gap: '12px', marginBottom: '18px' }}>
            <div style={{ width: '28px', height: '28px', borderRadius: '50%', backgroundColor: '#D2691E', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', flexShrink: 0, marginTop: '2px' }}>2</div>
            <div>
              <strong>入锅炖煮</strong>
              <p style={{ margin: '4px 0 0', color: '#555', lineHeight: '1.7' }}>
                将鸡肉、黄芪放入砂锅，加足量清水，大火烧开后转小火慢炖1小时。
              </p>
            </div>
          </div>

          {/* 步骤3 */}
          <div style={{ display: 'flex', gap: '12px', marginBottom: '18px' }}>
            <div style={{ width: '28px', height: '28px', borderRadius: '50%', backgroundColor: '#D2691E', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', flexShrink: 0, marginTop: '2px' }}>3</div>
            <div>
              <strong>调味出锅</strong>
              <p style={{ margin: '4px 0 0', color: '#555', lineHeight: '1.7' }}>
                加入桂圆肉继续炖10分钟，出锅前加少许盐调味即可，撇去浮油口感更清爽。
              </p>
            </div>
          </div>
        </div>

        {/* 6. 滋补效果 + 烹饪小贴士（✅ p标签严格闭合） */}
        <div style={{ display: 'flex', gap: '24px', marginBottom: '24px' }}>
          <div style={{ flex: 1, backgroundColor: '#fff8f0', padding: '20px', borderRadius: '8px', border: '1px solid #ffe4cc' }}>
            <h3 style={{ color: '#D2691E', marginBottom: '10px' }}>✨ 滋补功效</h3>
            <p style={{ lineHeight: '1.8', color: '#664422', margin: 0 }}>
              黄芪是补气之长，能提升免疫力、固表止汗；桂圆补益心脾、养血安神。搭配鸡肉温中益气，温补而不燥，非常适合术后、产后气血亏虚、乏力盗汗人群，能有效补充元气，加快身体恢复。
            </p>
          </div>
          <div style={{ flex: 1, backgroundColor: '#f0f8ff', padding: '20px', borderRadius: '8px', border: '1px solid #dceeff' }}>
            <h3 style={{ color: '#2E86AB', marginBottom: '10px' }}>💡 烹饪小贴士</h3>
            <ul style={{ margin: 0, padding: '0 0 0 18px', color: '#555', lineHeight: '1.9' }}>
              <li>黄芪用量不宜超过20克，否则汤味会发酸发苦</li>
              <li>桂圆含糖量高，糖尿病患者可去掉桂圆或减少用量</li>
              <li>建议选用散养土鸡，炖出的汤更鲜醇，营养也更丰富</li>
              <li>感冒发热、体内有实热者不宜食用，以免加重症状</li>
            </ul>
          </div>
        </div>

        {/* 7. 风险提示（✅ 颜色值正确，无乱码） */}
        <div style={{ backgroundColor: '#fff0f0', padding: '20px', borderRadius: '8px', marginBottom: '30px', border: '1px solid #ffcccc' }}>
          <h3 style={{ color: '#C0392B', marginBottom: '10px' }}>⚠️ 风险提示</h3>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, color: '#555' }}>
            <li style={{ padding: '6px 0', borderBottom: '1px dashed #ffdddd' }}><strong>高血压患者：</strong>可适量食用，注意撇去浮油，控制盐分摄入</li>
            <li style={{ padding: '6px 0', borderBottom: '1px dashed #ffdddd' }}><strong>糖尿病患者：</strong>可食用，需减少桂圆用量或不加糖，监测血糖变化</li>
            <li style={{ padding: '6px 0', borderBottom: '1px dashed #ffdddd' }}><strong>孕期妇女：</strong>可适量食用，黄芪有安胎作用，但需咨询医生后调整用量</li>
            <li style={{ padding: '6px 0' }}><strong>其他注意事项：</strong>体内有热、上火便秘者不宜食用，以免加重内热</li>
          </ul>
        </div>

        {/* 8. 返回按钮（和前几页完全一致） */}
        <div style={{ textAlign: 'center' }}>
          <button
            onClick={() => window.history.back()}
            style={{
              backgroundColor: '#42b983',
              color: 'white',
              border: 'none',
              padding: '12px 30px',
              borderRadius: '20px',
              fontSize: '16px',
              cursor: 'pointer',
              transition: 'background 0.3s'
            }}
            onMouseOver={e => e.target.style.backgroundColor = '#359e6b'}
            onMouseOut={e => e.target.style.backgroundColor = '#42b983'}
          >
            ← 返回列表
          </button>
        </div>
      </div>
    </div>
  );
}

else if (id === '20') {
  return (
    <div style={{
      padding: '30px',
      fontFamily: 'SimSun, sans-serif',
      backgroundColor: '#fdfdfd',
      minHeight: '100vh',
      maxWidth: '900px',
      margin: '0 auto',
    }}>
      {/* 1. 顶部大图（4:3比例 + 淡入缩放动画，和前几页完全一致） */}
      <div style={{
        width: '100%',
        height: 'auto',
        aspectRatio: '4/3',
        borderRadius: '12px',
        overflow: 'hidden',
        boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
        marginBottom: '30px'
      }}>
        <img
          src="/20.jpg"
          alt="杏仁雪梨汤"
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transition: 'opacity 0.8s ease-out, transform 0.8s ease-out',
            opacity: isLoaded ? 1 : 0,
            transform: isLoaded ? 'scale(1)' : 'scale(1.05)',
          }}
        />
      </div>

      {/* 内容容器（延迟0.2s上滑动画，和前几页完全一致） */}
      <div style={{
        transition: 'opacity 0.8s ease-out 0.2s, transform 0.8s ease-out 0.2s',
        opacity: isLoaded ? 1 : 0,
        transform: isLoaded ? 'translateY(0)' : 'translateY(20px)',
      }}>
        {/* 2. 标题部分 */}
        <h1 style={{
          textAlign: 'center',
          color: '#333',
          borderBottom: '2px solid #e0c89f',
          paddingBottom: '15px',
          marginBottom: '8px',
          fontSize: '28px'
        }}>
          🥣 杏仁雪梨汤
        </h1>
        <p style={{ textAlign: 'center', color: '#999', fontSize: '14px', marginBottom: '30px' }}>
          清肺润燥 · 祛湿清火 · 清淡食疗
        </p>

        {/* 3. 食材卡片（✅ 补了<p>闭合标签，和18/19页完全一致） */}
        <div style={{
          backgroundColor: '#fff8f0',
          padding: '20px 24px',
          borderRadius: '8px',
          marginBottom: '24px',
          border: '1px solid #ffe4cc'
        }}>
          <h3 style={{ color: '#8B4513', marginBottom: '12px' }}>🥘 食材组成</h3>
          <p style={{ lineHeight: '1.8', color: '#664422', margin: 0 }}>
            杏仁15克、雪梨1个、冰糖适量
          </p>
        </div>

        {/* 4. 适用人群（✅ 补了<p>闭合标签，和18/19页完全一致） */}
        <div style={{
          backgroundColor: '#fff8f0',
          padding: '20px 24px',
          borderRadius: '8px',
          marginBottom: '24px',
          border: '1px solid #ffe4cc'
        }}>
          <h3 style={{ color: '#8B4513', marginBottom: '12px' }}>👥 适用人群</h3>
          <p style={{ lineHeight: '1.8', color: '#664422', margin: 0 }}>
            肺热咳嗽、咽喉肿痛人群
          </p>
          <div style={{ marginTop: '15px' }}>
            <span style={{ display: 'inline-block', backgroundColor: '#F5F5DC', color: '#8B4513', padding: '6px 12px', borderRadius: '20px', fontSize: '14px', marginRight: '10px', marginBottom: '10px' }}>清肺润燥</span>
            <span style={{ display: 'inline-block', backgroundColor: '#F5F5DC', color: '#8B4513', padding: '6px 12px', borderRadius: '20px', fontSize: '14px', marginRight: '10px', marginBottom: '10px' }}>祛湿清火</span>
            <span style={{ display: 'inline-block', backgroundColor: '#F5F5DC', color: '#8B4513', padding: '6px 12px', borderRadius: '20px', fontSize: '14px' }}>清淡食疗</span>
          </div>
        </div>

        {/* 5. 做法步骤（✅ 所有<p>都补了闭合标签，和18/19页完全一致） */}
        <div style={{
          backgroundColor: '#fafafa',
          padding: '24px',
          borderRadius: '8px',
          marginBottom: '24px'
        }}>
          <h3 style={{ color: '#8B4513', borderLeft: '4px solid #D2691E', paddingLeft: '10px', marginBottom: '20px' }}>
            🍳 详细做法（约40分钟）
          </h3>

          {/* 步骤1 */}
          <div style={{ display: 'flex', gap: '12px', marginBottom: '18px' }}>
            <div style={{ width: '28px', height: '28px', borderRadius: '50%', backgroundColor: '#D2691E', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', flexShrink: 0, marginTop: '2px' }}>1</div>
            <div>
              <strong>处理食材</strong>
              <p style={{ margin: '4px 0 0', color: '#555', lineHeight: '1.7' }}>
                雪梨洗净去皮去核，切成小块；甜杏仁洗净备用。
              </p>
            </div>
          </div>

          {/* 步骤2 */}
          <div style={{ display: 'flex', gap: '12px', marginBottom: '18px' }}>
            <div style={{ width: '28px', height: '28px', borderRadius: '50%', backgroundColor: '#D2691E', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', flexShrink: 0, marginTop: '2px' }}>2</div>
            <div>
              <strong>炖煮过程</strong>
              <p style={{ margin: '4px 0 0', color: '#555', lineHeight: '1.7' }}>
                将雪梨块和杏仁一同放入炖盅或砂锅中，加入适量清水。
              </p>
            </div>
          </div>

          {/* 步骤3 */}
          <div style={{ display: 'flex', gap: '12px', marginBottom: '18px' }}>
            <div style={{ width: '28px', height: '28px', borderRadius: '50%', backgroundColor: '#D2691E', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', flexShrink: 0, marginTop: '2px' }}>3</div>
            <div>
              <strong>加糖调味</strong>
              <p style={{ margin: '4px 0 0', color: '#555', lineHeight: '1.7' }}>
                大火煮沸后转小火慢炖30分钟，出锅前加入适量冰糖搅匀融化即可。
              </p>
            </div>
          </div>
        </div>

        {/* 6. 滋补效果 + 烹饪小贴士（✅ 滋补功效的<p>补了闭合标签） */}
        <div style={{ display: 'flex', gap: '24px', marginBottom: '24px' }}>
          <div style={{ flex: 1, backgroundColor: '#fff8f0', padding: '20px', borderRadius: '8px', border: '1px solid #ffe4cc' }}>
            <h3 style={{ color: '#D2691E', marginBottom: '10px' }}>✨ 滋补功效</h3>
            <p style={{ lineHeight: '1.8', color: '#664422', margin: 0 }}>
              雪梨性凉，具有生津润燥、清热化痰的功效；杏仁降气止咳平喘。此汤特别适合秋冬季节或长期处于干燥环境中的人群，能有效缓解干咳少痰、咽喉干痒疼痛等症状，滋润肺部。
            </p>
          </div>
          <div style={{ flex: 1, backgroundColor: '#f0f8ff', padding: '20px', borderRadius: '8px', border: '1px solid #dceeff' }}>
            <h3 style={{ color: '#2E86AB', marginBottom: '10px' }}>💡 烹饪小贴士</h3>
            <ul style={{ margin: 0, padding: '0 0 0 18px', color: '#555', lineHeight: '1.9' }}>
              <li>杏仁分为甜杏仁和苦杏仁，煲汤建议选用甜杏仁，口感更好且无毒性</li>
              <li>雪梨性寒，脾胃虚寒者不宜多食，或在汤中加入两片生姜中和寒性</li>
              <li>冰糖用量可根据个人口味调整，咳嗽严重初期可少放糖以免生痰</li>
              <li>建议使用隔水炖的方式，能最大程度保留食材的营养和原汁原味</li>
            </ul>
          </div>
        </div>

        {/* 7. 风险提示（和18/19页格式完全一致） */}
        <div style={{ backgroundColor: '#fff0f0', padding: '20px', borderRadius: '8px', marginBottom: '30px', border: '1px solid #ffcccc' }}>
          <h3 style={{ color: '#C0392B', marginBottom: '10px' }}>⚠️ 风险提示</h3>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, color: '#555' }}>
            <li style={{ padding: '6px 0', borderBottom: '1px dashed #ffdddd' }}><strong>高血压患者：</strong>可食用，雪梨有助于软化血管，但注意控制冰糖用量</li>
            <li style={{ padding: '6px 0', borderBottom: '1px dashed #ffdddd' }}><strong>糖尿病患者：</strong>不宜加糖，雪梨本身含糖量较高，建议咨询医师后食用</li>
            <li style={{ padding: '6px 0', borderBottom: '1px dashed #ffdddd' }}><strong>孕期妇女：</strong>可适量食用，但杏仁具有一定药性，孕早期或有先兆流产史者慎食</li>
            <li style={{ padding: '6px 0' }}><strong>其他注意事项：</strong>脾胃虚寒、容易腹泻者不宜过量饮用，以免加重肠胃负担</li>
          </ul>
        </div>

        {/* 8. 返回按钮（和18/19页格式完全一致） */}
        <div style={{ textAlign: 'center' }}>
          <button
            onClick={() => window.history.back()}
            style={{
              backgroundColor: '#42b983',
              color: 'white',
              border: 'none',
              padding: '12px 30px',
              borderRadius: '20px',
              fontSize: '16px',
              cursor: 'pointer',
              transition: 'background 0.3s'
            }}
            onMouseOver={e => e.target.style.backgroundColor = '#359e6b'}
            onMouseOut={e => e.target.style.backgroundColor = '#42b983'}
          >
            ← 返回列表
          </button>
        </div>
      </div>
    </div>
  );
}

else if (id === '21') {
  return (
    <div style={{
      padding: '30px',
      fontFamily: 'SimSun, sans-serif',
      backgroundColor: '#fdfdfd',
      minHeight: '100vh',
      maxWidth: '900px',
      margin: '0 auto',
    }}>
      {/* 1. 顶部大图（4:3比例 + 淡入缩放动画，和前几页完全一致） */}
      <div style={{
        width: '100%',
        height: 'auto',
        aspectRatio: '4/3',
        borderRadius: '12px',
        overflow: 'hidden',
        boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
        marginBottom: '30px'
      }}>
        <img
          src="/21.jpg"
          alt="生姜红枣茶"
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transition: 'opacity 0.8s ease-out, transform 0.8s ease-out',
            opacity: isLoaded ? 1 : 0,
            transform: isLoaded ? 'scale(1)' : 'scale(1.05)',
          }}
        />
      </div>

      {/* 内容容器（延迟0.2s上滑动画，和前几页完全一致） */}
      <div style={{
        transition: 'opacity 0.8s ease-out 0.2s, transform 0.8s ease-out 0.2s',
        opacity: isLoaded ? 1 : 0,
        transform: isLoaded ? 'translateY(0)' : 'translateY(20px)',
      }}>
        {/* 2. 标题部分 */}
        <h1 style={{
          textAlign: 'center',
          color: '#333',
          borderBottom: '2px solid #e0c89f',
          paddingBottom: '15px',
          marginBottom: '8px',
          fontSize: '28px'
        }}>
          🍵 生姜红枣茶
        </h1>
        <p style={{ textAlign: 'center', color: '#999', fontSize: '14px', marginBottom: '30px' }}>
          驱寒暖身 · 补气养血 · 日常茶饮
        </p>

        {/* 3. 食材卡片（✅ 补了<p>闭合标签，和18/19/20页完全一致） */}
        <div style={{
          backgroundColor: '#fff8f0',
          padding: '20px 24px',
          borderRadius: '8px',
          marginBottom: '24px',
          border: '1px solid #ffe4cc'
        }}>
          <h3 style={{ color: '#8B4513', marginBottom: '12px' }}>🥘 食材组成</h3>
          <p style={{ lineHeight: '1.8', color: '#664422', margin: 0 }}>
            生姜15克、红枣10颗、红糖适量
          </p>
        </div>

        {/* 4. 适用人群（✅ 补了<p>闭合标签，和18/19/20页完全一致） */}
        <div style={{
          backgroundColor: '#fff8f0',
          padding: '20px 24px',
          borderRadius: '8px',
          marginBottom: '24px',
          border: '1px solid #ffe4cc'
        }}>
          <h3 style={{ color: '#8B4513', marginBottom: '12px' }}>👥 适用人群</h3>
          <p style={{ lineHeight: '1.8', color: '#664422', margin: 0 }}>
            虚寒体质、手脚冰凉人群
          </p>
          <div style={{ marginTop: '15px' }}>
            <span style={{ display: 'inline-block', backgroundColor: '#F5F5DC', color: '#8B4513', padding: '6px 12px', borderRadius: '20px', fontSize: '14px', marginRight: '10px', marginBottom: '10px' }}>虚寒体质</span>
            <span style={{ display: 'inline-block', backgroundColor: '#F5F5DC', color: '#8B4513', padding: '6px 12px', borderRadius: '20px', fontSize: '14px', marginRight: '10px', marginBottom: '10px' }}>补气养血</span>
            <span style={{ display: 'inline-block', backgroundColor: '#F5F5DC', color: '#8B4513', padding: '6px 12px', borderRadius: '20px', fontSize: '14px' }}>秋冬进补</span>
          </div>
        </div>

        {/* 5. 做法步骤（✅ 所有<p>都补了闭合标签，和18/19/20页完全一致） */}
        <div style={{
          backgroundColor: '#fafafa',
          padding: '24px',
          borderRadius: '8px',
          marginBottom: '24px'
        }}>
          <h3 style={{ color: '#8B4513', borderLeft: '4px solid #D2691E', paddingLeft: '10px', marginBottom: '20px' }}>
            🍳 详细做法（约20分钟）
          </h3>

          {/* 步骤1 */}
          <div style={{ display: 'flex', gap: '12px', marginBottom: '18px' }}>
            <div style={{ width: '28px', height: '28px', borderRadius: '50%', backgroundColor: '#D2691E', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', flexShrink: 0, marginTop: '2px' }}>1</div>
            <div>
              <strong>准备食材</strong>
              <p style={{ margin: '4px 0 0', color: '#555', lineHeight: '1.7' }}>
                生姜洗净去皮切片，红枣洗净去核对半切开，这样更容易释放甜味。
              </p>
            </div>
          </div>

          {/* 步骤2 */}
          <div style={{ display: 'flex', gap: '12px', marginBottom: '18px' }}>
            <div style={{ width: '28px', height: '28px', borderRadius: '50%', backgroundColor: '#D2691E', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', flexShrink: 0, marginTop: '2px' }}>2</div>
            <div>
              <strong>加水煮制</strong>
              <p style={{ margin: '4px 0 0', color: '#555', lineHeight: '1.7' }}>
                将生姜片和红枣放入锅中，加入约600毫升清水，大火煮沸后转小火煮15分钟。
              </p>
            </div>
          </div>

          {/* 步骤3 */}
          <div style={{ display: 'flex', gap: '12px', marginBottom: '18px' }}>
            <div style={{ width: '28px', height: '28px', borderRadius: '50%', backgroundColor: '#D2691E', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', flexShrink: 0, marginTop: '2px' }}>3</div>
            <div>
              <strong>加入红糖</strong>
              <p style={{ margin: '4px 0 0', color: '#555', lineHeight: '1.7' }}>
                关火前加入适量红糖搅拌均匀，待红糖完全融化即可趁热饮用。
              </p>
            </div>
          </div>
        </div>

        {/* 6. 滋补效果 + 烹饪小贴士（✅ 滋补功效的<p>补了闭合标签） */}
        <div style={{ display: 'flex', gap: '24px', marginBottom: '24px' }}>
          <div style={{ flex: 1, backgroundColor: '#fff8f0', padding: '20px', borderRadius: '8px', border: '1px solid #ffe4cc' }}>
            <h3 style={{ color: '#D2691E', marginBottom: '10px' }}>✨ 滋补功效</h3>
            <p style={{ lineHeight: '1.8', color: '#664422', margin: 0 }}>
              生姜性温，能发汗解表、温中止呕；红枣补中益气、养血安神。这款经典茶饮能迅速驱散体内寒气，改善血液循环，特别适合寒冷天气暖身或女性生理期调理，缓解小腹冷痛。
            </p>
          </div>
          <div style={{ flex: 1, backgroundColor: '#f0f8ff', padding: '20px', borderRadius: '8px', border: '1px solid #dceeff' }}>
            <h3 style={{ color: '#2E86AB', marginBottom: '10px' }}>💡 烹饪小贴士</h3>
            <ul style={{ margin: 0, padding: '0 0 0 18px', color: '#555', lineHeight: '1.9' }}>
              <li>红枣核性热，容易上火的人建议去核后再煮</li>
              <li>晚上尽量避免饮用，生姜有提神作用且可能引起燥热影响睡眠</li>
              <li>体质燥热、容易上火、长痘痘的人群不宜多喝</li>
              <li>趁热饮用效果最佳，不仅能暖胃还能促进排汗</li>
            </ul>
          </div>
        </div>

        {/* 7. 风险提示（和18/19/20页格式完全一致） */}
        <div style={{ backgroundColor: '#fff0f0', padding: '20px', borderRadius: '8px', marginBottom: '30px', border: '1px solid #ffcccc' }}>
          <h3 style={{ color: '#C0392B', marginBottom: '10px' }}>⚠️ 风险提示</h3>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, color: '#555' }}>
            <li style={{ padding: '6px 0', borderBottom: '1px dashed #ffdddd' }}><strong>高血压患者：</strong>可适量饮用，生姜有助于血管扩张，但需控制浓度</li>
            <li style={{ padding: '6px 0', borderBottom: '1px dashed #ffdddd' }}><strong>糖尿病患者：</strong>不宜加糖，红枣本身含糖量较高，建议去枣或少喝</li>
            <li style={{ padding: '6px 0', borderBottom: '1px dashed #ffdddd' }}><strong>孕期妇女：</strong>可适量饮用，生姜有助于缓解孕吐，但如有先兆流产史请遵医嘱</li>
            <li style={{ padding: '6px 0' }}><strong>其他注意事项：</strong>体内有实热（如发烧、咽喉肿痛）者不宜饮用</li>
          </ul>
        </div>

        {/* 8. 返回按钮（和18/19/20页格式完全一致） */}
        <div style={{ textAlign: 'center' }}>
          <button
            onClick={() => window.history.back()}
            style={{
              backgroundColor: '#42b983',
              color: 'white',
              border: 'none',
              padding: '12px 30px',
              borderRadius: '20px',
              fontSize: '16px',
              cursor: 'pointer',
              transition: 'background 0.3s'
            }}
            onMouseOver={e => e.target.style.backgroundColor = '#359e6b'}
            onMouseOut={e => e.target.style.backgroundColor = '#42b983'}
          >
            ← 返回列表
          </button>
        </div>
      </div>
    </div>
  );
}

else if (id === '22') {
  return (
    <div style={{
      padding: '30px',
      fontFamily: 'SimSun, sans-serif',
      backgroundColor: '#fdfdfd',
      minHeight: '100vh',
      maxWidth: '900px',
      margin: '0 auto',
    }}>
      {/* 1. 顶部大图（4:3比例 + 淡入缩放动画，和前几页完全一致） */}
      <div style={{
        width: '100%',
        height: 'auto',
        aspectRatio: '4/3',
        borderRadius: '12px',
        overflow: 'hidden',
        boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
        marginBottom: '30px'
      }}>
        <img
          src="/22.jpg"
          alt="冬瓜海带汤"
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transition: 'opacity 0.8s ease-out, transform 0.8s ease-out',
            opacity: isLoaded ? 1 : 0,
            transform: isLoaded ? 'scale(1)' : 'scale(1.05)',
          }}
        />
      </div>

      {/* 内容容器（延迟0.2s上滑动画，和前几页完全一致） */}
      <div style={{
        transition: 'opacity 0.8s ease-out 0.2s, transform 0.8s ease-out 0.2s',
        opacity: isLoaded ? 1 : 0,
        transform: isLoaded ? 'translateY(0)' : 'translateY(20px)',
      }}>
        {/* 2. 标题部分 */}
        <h1 style={{
          textAlign: 'center',
          color: '#333',
          borderBottom: '2px solid #e0c89f',
          paddingBottom: '15px',
          marginBottom: '8px',
          fontSize: '28px'
        }}>
          🥣 冬瓜海带汤
        </h1>
        <p style={{ textAlign: 'center', color: '#999', fontSize: '14px', marginBottom: '30px' }}>
          痰湿壅盛 · 健脾利水 · 清淡食疗汤
        </p>

        {/* 3. 食材卡片（✅ 补了<p>闭合标签，和前几页完全一致） */}
        <div style={{
          backgroundColor: '#fff8f0',
          padding: '20px 24px',
          borderRadius: '8px',
          marginBottom: '24px',
          border: '1px solid #ffe4cc'
        }}>
          <h3 style={{ color: '#8B4513', marginBottom: '12px' }}>🥘 食材组成</h3>
          <p style={{ lineHeight: '1.8', color: '#664422', margin: 0 }}>
            冬瓜200克、海带50克、瘦肉100克
          </p>
        </div>

        {/* 4. 适用人群（✅ 补了<p>闭合标签，和前几页完全一致） */}
        <div style={{
          backgroundColor: '#fff8f0',
          padding: '20px 24px',
          borderRadius: '8px',
          marginBottom: '24px',
          border: '1px solid #ffe4cc'
        }}>
          <h3 style={{ color: '#8B4513', marginBottom: '12px' }}>👥 适用人群</h3>
          <p style={{ lineHeight: '1.8', color: '#664422', margin: 0 }}>
            痰湿壅盛、水肿人群
          </p>
          <div style={{ marginTop: '15px' }}>
            <span style={{ display: 'inline-block', backgroundColor: '#F5F5DC', color: '#8B4513', padding: '6px 12px', borderRadius: '20px', fontSize: '14px', marginRight: '10px', marginBottom: '10px' }}>痰湿壅盛</span>
            <span style={{ display: 'inline-block', backgroundColor: '#F5F5DC', color: '#8B4513', padding: '6px 12px', borderRadius: '20px', fontSize: '14px', marginRight: '10px', marginBottom: '10px' }}>健脾利水</span>
            <span style={{ display: 'inline-block', backgroundColor: '#F5F5DC', color: '#8B4513', padding: '6px 12px', borderRadius: '20px', fontSize: '14px' }}>清淡食疗</span>
          </div>
        </div>

        {/* 5. 做法步骤（✅ 所有<p>都补了闭合标签，和前几页完全一致） */}
        <div style={{
          backgroundColor: '#fafafa',
          padding: '24px',
          borderRadius: '8px',
          marginBottom: '24px'
        }}>
          <h3 style={{ color: '#8B4513', borderLeft: '4px solid #D2691E', paddingLeft: '10px', marginBottom: '20px' }}>
            🍳 详细做法（约40分钟）
          </h3>

          {/* 步骤1 */}
          <div style={{ display: 'flex', gap: '12px', marginBottom: '18px' }}>
            <div style={{ width: '28px', height: '28px', borderRadius: '50%', backgroundColor: '#D2691E', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', flexShrink: 0, marginTop: '2px' }}>1</div>
            <div>
              <strong>处理食材</strong>
              <p style={{ margin: '4px 0 0', color: '#555', lineHeight: '1.7' }}>
                海带提前浸泡半小时洗净切段，冬瓜去皮切块，瘦肉切片用少许盐和淀粉腌制。
              </p>
            </div>
          </div>

          {/* 步骤2 */}
          <div style={{ display: 'flex', gap: '12px', marginBottom: '18px' }}>
            <div style={{ width: '28px', height: '28px', borderRadius: '50%', backgroundColor: '#D2691E', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', flexShrink: 0, marginTop: '2px' }}>2</div>
            <div>
              <strong>煸炒瘦肉</strong>
              <p style={{ margin: '4px 0 0', color: '#555', lineHeight: '1.7' }}>
                热锅凉油，下入瘦肉片翻炒至变色断生，盛出备用。
              </p>
            </div>
          </div>

          {/* 步骤3 */}
          <div style={{ display: 'flex', gap: '12px', marginBottom: '18px' }}>
            <div style={{ width: '28px', height: '28px', borderRadius: '50%', backgroundColor: '#D2691E', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', flexShrink: 0, marginTop: '2px' }}>3</div>
            <div>
              <strong>炖煮成汤</strong>
              <p style={{ margin: '4px 0 0', color: '#555', lineHeight: '1.7' }}>
                将冬瓜、海带和炒好的肉片一同放入砂锅，加水没过食材，大火烧开后转小火慢炖30分钟，加少许盐调味即可。
              </p>
            </div>
          </div>
        </div>

        {/* 6. 滋补效果 + 烹饪小贴士（✅ 滋补功效的<p>补了闭合标签） */}
        <div style={{ display: 'flex', gap: '24px', marginBottom: '24px' }}>
          <div style={{ flex: 1, backgroundColor: '#fff8f0', padding: '20px', borderRadius: '8px', border: '1px solid #ffe4cc' }}>
            <h3 style={{ color: '#D2691E', marginBottom: '10px' }}>✨ 滋补功效</h3>
            <p style={{ lineHeight: '1.8', color: '#664422', margin: 0 }}>
              冬瓜富含维生素C和钾盐，具有显著的利尿消肿、清热解暑作用；海带富含碘和膳食纤维，能软坚散结、化痰。两者搭配既能排出体内多余水分，又能减少油脂吸收，是减脂瘦身的佳品。
            </p>
          </div>
          <div style={{ flex: 1, backgroundColor: '#f0f8ff', padding: '20px', borderRadius: '8px', border: '1px solid #dceeff' }}>
            <h3 style={{ color: '#2E86AB', marginBottom: '10px' }}>💡 烹饪小贴士</h3>
            <ul style={{ margin: 0, padding: '0 0 0 18px', color: '#555', lineHeight: '1.9' }}>
              <li>冬瓜皮利水消肿效果更佳，如果是为了减肥去水肿，建议连皮一起煮</li>
              <li>海带表面有一层白霜（甘露醇），是有效成分，冲洗时不要用力搓洗掉</li>
              <li>此汤清淡，不需要额外加太多调料，以免掩盖食材本身的鲜味</li>
              <li>做这道汤时尽量少盐，盐分过多容易引起水钠潴留，影响去水肿效果</li>
            </ul>
          </div>
        </div>

        {/* 7. 风险提示（和前几页格式完全一致） */}
        <div style={{ backgroundColor: '#fff0f0', padding: '20px', borderRadius: '8px', marginBottom: '30px', border: '1px solid #ffcccc' }}>
          <h3 style={{ color: '#C0392B', marginBottom: '10px' }}>⚠️ 风险提示</h3>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, color: '#555' }}>
            <li style={{ padding: '6px 0', borderBottom: '1px dashed #ffdddd' }}><strong>高血压患者：</strong>可食用，冬瓜有助于降压，但注意烹饪时低盐饮食</li>
            <li style={{ padding: '6px 0', borderBottom: '1px dashed #ffdddd' }}><strong>糖尿病患者：</strong>可食用，清淡少油为宜</li>
            <li style={{ padding: '6px 0', borderBottom: '1px dashed #ffdddd' }}><strong>孕期妇女：</strong>可适量食用，海带碘含量较高，建议每周不超过2次</li>
            <li style={{ padding: '6px 0' }}><strong>其他注意事项：</strong>脾胃虚寒、容易腹泻者不宜过量食用冬瓜</li>
          </ul>
        </div>

        {/* 8. 返回按钮（和前几页格式完全一致） */}
        <div style={{ textAlign: 'center' }}>
          <button
            onClick={() => window.history.back()}
            style={{
              backgroundColor: '#42b983',
              color: 'white',
              border: 'none',
              padding: '12px 30px',
              borderRadius: '20px',
              fontSize: '16px',
              cursor: 'pointer',
              transition: 'background 0.3s'
            }}
            onMouseOver={e => e.target.style.backgroundColor = '#359e6b'}
            onMouseOut={e => e.target.style.backgroundColor = '#42b983'}
          >
            ← 返回列表
          </button>
        </div>
      </div>
    </div>
  );
}

else if (id === '23') {
  return (
    <div style={{
      padding: '30px',
      fontFamily: 'SimSun, sans-serif',
      backgroundColor: '#fdfdfd',
      minHeight: '100vh',
      maxWidth: '900px',
      margin: '0 auto',
    }}>
      {/* 1. 顶部大图（4:3比例 + 淡入缩放动画，和前几页完全一致） */}
      <div style={{
        width: '100%',
        height: 'auto',
        aspectRatio: '4/3',
        borderRadius: '12px',
        overflow: 'hidden',
        boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
        marginBottom: '30px'
      }}>
        <img
          src="/23.jpg"
          alt="百合粥"
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transition: 'opacity 0.8s ease-out, transform 0.8s ease-out',
            opacity: isLoaded ? 1 : 0,
            transform: isLoaded ? 'scale(1)' : 'scale(1.05)',
          }}
        />
      </div>

      {/* 内容容器（延迟0.2s上滑动画，和前几页完全一致） */}
      <div style={{
        transition: 'opacity 0.8s ease-out 0.2s, transform 0.8s ease-out 0.2s',
        opacity: isLoaded ? 1 : 0,
        transform: isLoaded ? 'translateY(0)' : 'translateY(20px)',
      }}>
        {/* 2. 标题部分 */}
        <h1 style={{
          textAlign: 'center',
          color: '#333',
          borderBottom: '2px solid #e0c89f',
          paddingBottom: '15px',
          marginBottom: '8px',
          fontSize: '28px'
        }}>
          🥣 百合粥
        </h1>
        <p style={{ textAlign: 'center', color: '#999', fontSize: '14px', marginBottom: '30px' }}>
          滋阴润燥 · 清心安神 · 杂粮粥膳
        </p>

        {/* 3. 食材卡片（✅ 补了<p>闭合标签，和18-22页完全一致） */}
        <div style={{
          backgroundColor: '#fff8f0',
          padding: '20px 24px',
          borderRadius: '8px',
          marginBottom: '24px',
          border: '1px solid #ffe4cc'
        }}>
          <h3 style={{ color: '#8B4513', marginBottom: '12px' }}>🥘 食材组成</h3>
          <p style={{ lineHeight: '1.8', color: '#664422', margin: 0 }}>
            百合30克、大米100克、冰糖适量
          </p>
        </div>

        {/* 4. 适用人群（✅ 补了<p>闭合标签，和18-22页完全一致） */}
        <div style={{
          backgroundColor: '#fff8f0',
          padding: '20px 24px',
          borderRadius: '8px',
          marginBottom: '24px',
          border: '1px solid #ffe4cc'
        }}>
          <h3 style={{ color: '#8B4513', marginBottom: '12px' }}>👥 适用人群</h3>
          <p style={{ lineHeight: '1.8', color: '#664422', margin: 0 }}>
            阴虚火旺、心烦失眠人群
          </p>
          <div style={{ marginTop: '15px' }}>
            <span style={{ display: 'inline-block', backgroundColor: '#F5F5DC', color: '#8B4513', padding: '6px 12px', borderRadius: '20px', fontSize: '14px', marginRight: '10px', marginBottom: '10px' }}>阴虚火旺</span>
            <span style={{ display: 'inline-block', backgroundColor: '#F5F5DC', color: '#8B4513', padding: '6px 12px', borderRadius: '20px', fontSize: '14px', marginRight: '10px', marginBottom: '10px' }}>杂粮粥膳</span>
            <span style={{ display: 'inline-block', backgroundColor: '#F5F5DC', color: '#8B4513', padding: '6px 12px', borderRadius: '20px', fontSize: '14px' }}>清淡食疗</span>
          </div>
        </div>

        {/* 5. 做法步骤（✅ 所有<p>都补了闭合标签，和18-22页完全一致） */}
        <div style={{
          backgroundColor: '#fafafa',
          padding: '24px',
          borderRadius: '8px',
          marginBottom: '24px'
        }}>
          <h3 style={{ color: '#8B4513', borderLeft: '4px solid #D2691E', paddingLeft: '10px', marginBottom: '20px' }}>
            🍳 详细做法（约40分钟）
          </h3>

          {/* 步骤1 */}
          <div style={{ display: 'flex', gap: '12px', marginBottom: '18px' }}>
            <div style={{ width: '28px', height: '28px', borderRadius: '50%', backgroundColor: '#D2691E', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', flexShrink: 0, marginTop: '2px' }}>1</div>
            <div>
              <strong>百合洗净浸泡</strong>
              <p style={{ margin: '4px 0 0', color: '#555', lineHeight: '1.7' }}>
                干百合提前用温水浸泡30分钟至变软，淘洗干净备用。
              </p>
            </div>
          </div>

          {/* 步骤2 */}
          <div style={{ display: 'flex', gap: '12px', marginBottom: '18px' }}>
            <div style={{ width: '28px', height: '28px', borderRadius: '50%', backgroundColor: '#D2691E', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', flexShrink: 0, marginTop: '2px' }}>2</div>
            <div>
              <strong>大米淘洗入锅</strong>
              <p style={{ margin: '4px 0 0', color: '#555', lineHeight: '1.7' }}>
                大米淘洗干净，与适量清水一同放入锅中，大火烧开。
              </p>
            </div>
          </div>

          {/* 步骤3 */}
          <div style={{ display: 'flex', gap: '12px', marginBottom: '18px' }}>
            <div style={{ width: '28px', height: '28px', borderRadius: '50%', backgroundColor: '#D2691E', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', flexShrink: 0, marginTop: '2px' }}>3</div>
            <div>
              <strong>熬煮至粘稠</strong>
              <p style={{ margin: '4px 0 0', color: '#555', lineHeight: '1.7' }}>
                转小火慢熬30分钟，期间搅拌防止粘底，最后5分钟加入百合和冰糖同煮。
              </p>
            </div>
          </div>
        </div>

        {/* 6. 滋补效果 + 烹饪小贴士（✅ 滋补功效的<p>补了闭合标签） */}
        <div style={{ display: 'flex', gap: '24px', marginBottom: '24px' }}>
          <div style={{ flex: 1, backgroundColor: '#fff8f0', padding: '20px', borderRadius: '8px', border: '1px solid #ffe4cc' }}>
            <h3 style={{ color: '#D2691E', marginBottom: '10px' }}>✨ 滋补功效</h3>
            <p style={{ lineHeight: '1.8', color: '#664422', margin: 0 }}>
              百合味甘微苦，性微寒，具有养阴润肺、清心安神的功效。搭配大米煮粥，既能养胃生津，又能清虚烦，对于改善睡眠质量、缓解心烦意乱有很好的帮助，是一道极好的秋季润燥佳品。
            </p>
          </div>
          <div style={{ flex: 1, backgroundColor: '#f0f8ff', padding: '20px', borderRadius: '8px', border: '1px solid #dceeff' }}>
            <h3 style={{ color: '#2E86AB', marginBottom: '10px' }}>💡 烹饪小贴士</h3>
            <ul style={{ margin: 0, padding: '0 0 0 18px', color: '#555', lineHeight: '1.9' }}>
              <li>百合有干湿之分，鲜百合口感更脆甜，干百合药效更佳，可根据喜好选择</li>
              <li>大米建议提前浸泡半小时，熬出的粥会更粘稠绵密</li>
              <li>冰糖在关火前10分钟加入即可，过早加入容易化水影响口感</li>
              <li>体质虚寒、经常腹泻的人群不宜多吃百合</li>
            </ul>
          </div>
        </div>

        {/* 7. 风险提示（和18-22页格式完全一致） */}
        <div style={{ backgroundColor: '#fff0f0', padding: '20px', borderRadius: '8px', marginBottom: '30px', border: '1px solid #ffcccc' }}>
          <h3 style={{ color: '#C0392B', marginBottom: '10px' }}>⚠️ 风险提示</h3>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, color: '#555' }}>
            <li style={{ padding: '6px 0', borderBottom: '1px dashed #ffdddd' }}><strong>高血压患者：</strong>可食用，百合有助于清心除烦，对血压平稳有益</li>
            <li style={{ padding: '6px 0', borderBottom: '1px dashed #ffdddd' }}><strong>糖尿病患者：</strong>不宜加糖，百合本身含有淀粉，建议少喝粥汤</li>
            <li style={{ padding: '6px 0', borderBottom: '1px dashed #ffdddd' }}><strong>孕期妇女：</strong>可食用，百合润肺效果佳，但注意适量</li>
            <li style={{ padding: '6px 0' }}><strong>其他注意事项：</strong>脾胃虚寒者不宜过量，以免引起肠胃不适</li>
          </ul>
        </div>

        {/* 8. 返回按钮（和18-22页格式完全一致） */}
        <div style={{ textAlign: 'center' }}>
          <button
            onClick={() => window.history.back()}
            style={{
              backgroundColor: '#42b983',
              color: 'white',
              border: 'none',
              padding: '12px 30px',
              borderRadius: '20px',
              fontSize: '16px',
              cursor: 'pointer',
              transition: 'background 0.3s'
            }}
            onMouseOver={e => e.target.style.backgroundColor = '#359e6b'}
            onMouseOut={e => e.target.style.backgroundColor = '#42b983'}
          >
            ← 返回列表
          </button>
        </div>
      </div>
    </div>
  );
}

else if (id === '24') {
  return (
    <div style={{
      padding: '30px',
      fontFamily: 'SimSun, sans-serif',
      backgroundColor: '#fdfdfd',
      minHeight: '100vh',
      maxWidth: '900px',
      margin: '0 auto',
    }}>
      {/* 1. 顶部大图（4:3比例 + 淡入缩放动画，和前几页完全一致） */}
      <div style={{
        width: '100%',
        height: 'auto',
        aspectRatio: '4/3',
        borderRadius: '12px',
        overflow: 'hidden',
        boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
        marginBottom: '30px'
      }}>
        <img
          src="/24.jpg"
          alt="南瓜排骨汤"
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transition: 'opacity 0.8s ease-out, transform 0.8s ease-out',
            opacity: isLoaded ? 1 : 0,
            transform: isLoaded ? 'scale(1)' : 'scale(1.05)',
          }}
        />
      </div>

      {/* 内容容器（延迟0.2s上滑动画，和前几页完全一致） */}
      <div style={{
        transition: 'opacity 0.8s ease-out 0.2s, transform 0.8s ease-out 0.2s',
        opacity: isLoaded ? 1 : 0,
        transform: isLoaded ? 'translateY(0)' : 'translateY(20px)',
      }}>
        {/* 2. 标题部分 */}
        <h1 style={{
          textAlign: 'center',
          color: '#333',
          borderBottom: '2px solid #e0c89f',
          paddingBottom: '15px',
          marginBottom: '8px',
          fontSize: '28px'
        }}>
          🍲 南瓜排骨汤
        </h1>
        <p style={{ textAlign: 'center', color: '#999', fontSize: '14px', marginBottom: '30px' }}>
          健脾养胃 · 补气养血 · 肉美食补
        </p>

        {/* 3. 食材卡片（✅ p标签严格闭合，和23页完全一致） */}
        <div style={{
          backgroundColor: '#fff8f0',
          padding: '20px 24px',
          borderRadius: '8px',
          marginBottom: '24px',
          border: '1px solid #ffe4cc'
        }}>
          <h3 style={{ color: '#8B4513', marginBottom: '12px' }}>🥘 食材组成</h3>
          <p style={{ lineHeight: '1.8', color: '#664422', margin: 0 }}>
            南瓜300克、排骨200克、生姜2片
          </p>
        </div>

        {/* 4. 适用人群（✅ p标签严格闭合，和23页完全一致） */}
        <div style={{
          backgroundColor: '#fff8f0',
          padding: '20px 24px',
          borderRadius: '8px',
          marginBottom: '24px',
          border: '1px solid #ffe4cc'
        }}>
          <h3 style={{ color: '#8B4513', marginBottom: '12px' }}>👥 适用人群</h3>
          <p style={{ lineHeight: '1.8', color: '#664422', margin: 0 }}>
            脾胃虚弱、气血不足人群
          </p>
          <div style={{ marginTop: '15px' }}>
            <span style={{ display: 'inline-block', backgroundColor: '#F5F5DC', color: '#8B4513', padding: '6px 12px', borderRadius: '20px', fontSize: '14px', marginRight: '10px', marginBottom: '10px' }}>健脾养胃</span>
            <span style={{ display: 'inline-block', backgroundColor: '#F5F5DC', color: '#8B4513', padding: '6px 12px', borderRadius: '20px', fontSize: '14px', marginRight: '10px', marginBottom: '10px' }}>补气养血</span>
            <span style={{ display: 'inline-block', backgroundColor: '#F5F5DC', color: '#8B4513', padding: '6px 12px', borderRadius: '20px', fontSize: '14px' }}>肉美食补</span>
          </div>
        </div>

        {/* 5. 做法步骤（✅ 所有p标签严格闭合，和23页完全一致） */}
        <div style={{
          backgroundColor: '#fafafa',
          padding: '24px',
          borderRadius: '8px',
          marginBottom: '24px'
        }}>
          <h3 style={{ color: '#8B4513', borderLeft: '4px solid #D2691E', paddingLeft: '10px', marginBottom: '20px' }}>
            🍳 详细做法（约70分钟）
          </h3>

          {/* 步骤1 */}
          <div style={{ display: 'flex', gap: '12px', marginBottom: '18px' }}>
            <div style={{ width: '28px', height: '28px', borderRadius: '50%', backgroundColor: '#D2691E', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', flexShrink: 0, marginTop: '2px' }}>1</div>
            <div>
              <strong>排骨焯水</strong>
              <p style={{ margin: '4px 0 0', color: '#555', lineHeight: '1.7' }}>
                排骨冷水下锅，加生姜片煮沸撇去浮沫，捞出洗净备用，有效去除腥味和血水。
              </p>
            </div>
          </div>

          {/* 步骤2 */}
          <div style={{ display: 'flex', gap: '12px', marginBottom: '18px' }}>
            <div style={{ width: '28px', height: '28px', borderRadius: '50%', backgroundColor: '#D2691E', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', flexShrink: 0, marginTop: '2px' }}>2</div>
            <div>
              <strong>炖煮排骨</strong>
              <p style={{ margin: '4px 0 0', color: '#555', lineHeight: '1.7' }}>
                将焯好的排骨放入砂锅，加足量清水，大火烧开后转小火慢炖40分钟，让骨香充分释放。
              </p>
            </div>
          </div>

          {/* 步骤3 */}
          <div style={{ display: 'flex', gap: '12px', marginBottom: '18px' }}>
            <div style={{ width: '28px', height: '28px', borderRadius: '50%', backgroundColor: '#D2691E', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', flexShrink: 0, marginTop: '2px' }}>3</div>
            <div>
              <strong>加入南瓜</strong>
              <p style={{ margin: '4px 0 0', color: '#555', lineHeight: '1.7' }}>
                南瓜去皮去籽切块，放入锅中继续炖煮15-20分钟至南瓜软烂，出锅前加少许盐调味即可。
              </p>
            </div>
          </div>
        </div>

        {/* 6. 滋补效果 + 烹饪小贴士（✅ p标签严格闭合，和23页完全一致） */}
        <div style={{ display: 'flex', gap: '24px', marginBottom: '24px' }}>
          <div style={{ flex: 1, backgroundColor: '#fff8f0', padding: '20px', borderRadius: '8px', border: '1px solid #ffe4cc' }}>
            <h3 style={{ color: '#D2691E', marginBottom: '10px' }}>✨ 滋补功效</h3>
            <p style={{ lineHeight: '1.8', color: '#664422', margin: 0 }}>
              南瓜富含果胶和膳食纤维，能保护胃黏膜、促进消化；排骨提供优质蛋白质、脂肪和钙质。这道汤品温和滋补，能补中益气、强健筋骨，非常适合脾胃虚弱、气血不足人群日常调理，老少皆宜。
            </p>
          </div>
          <div style={{ flex: 1, backgroundColor: '#f0f8ff', padding: '20px', borderRadius: '8px', border: '1px solid #dceeff' }}>
            <h3 style={{ color: '#2E86AB', marginBottom: '10px' }}>💡 烹饪小贴士</h3>
            <ul style={{ margin: 0, padding: '0 0 0 18px', color: '#555', lineHeight: '1.9' }}>
              <li>南瓜易煮烂，建议最后15分钟放入，避免煮成糊状影响口感</li>
              <li>排骨选肋排或腔骨均可，炖出的汤更鲜美，油脂更少</li>
              <li>炖汤时水要一次性加足，中途尽量不添水，如需添加请加热水</li>
              <li>体质燥热、正在上火的人群不宜过量食用，以免加重内热</li>
            </ul>
          </div>
        </div>

        {/* 7. 风险提示（和23页格式完全一致） */}
        <div style={{ backgroundColor: '#fff0f0', padding: '20px', borderRadius: '8px', marginBottom: '30px', border: '1px solid #ffcccc' }}>
          <h3 style={{ color: '#C0392B', marginBottom: '10px' }}>⚠️ 风险提示</h3>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, color: '#555' }}>
            <li style={{ padding: '6px 0', borderBottom: '1px dashed #ffdddd' }}><strong>高血压患者：</strong>可适量食用，建议撇去汤面浮油，控制盐分摄入</li>
            <li style={{ padding: '6px 0', borderBottom: '1px dashed #ffdddd' }}><strong>糖尿病患者：</strong>需控制食用量，南瓜含一定碳水化合物，建议减少当日主食摄入量</li>
            <li style={{ padding: '6px 0', borderBottom: '1px dashed #ffdddd' }}><strong>孕期妇女：</strong>可正常食用，排骨补钙效果好，但需注意监测血糖变化</li>
            <li style={{ padding: '6px 0' }}><strong>其他注意事项：</strong>湿热痰滞、感冒发热期间不宜进补，以免加重病情</li>
          </ul>
        </div>

        {/* 8. 返回按钮（和23页格式完全一致） */}
        <div style={{ textAlign: 'center' }}>
          <button
            onClick={() => window.history.back()}
            style={{
              backgroundColor: '#42b983',
              color: 'white',
              border: 'none',
              padding: '12px 30px',
              borderRadius: '20px',
              fontSize: '16px',
              cursor: 'pointer',
              transition: 'background 0.3s'
            }}
            onMouseOver={e => e.target.style.backgroundColor = '#359e6b'}
            onMouseOut={e => e.target.style.backgroundColor = '#42b983'}
          >
            ← 返回列表
          </button>
        </div>
      </div>
    </div>
  );
}

else if (id === '25') {
  return (
    <div style={{
      padding: '30px',
      fontFamily: 'SimSun, sans-serif',
      backgroundColor: '#fdfdfd',
      minHeight: '100vh',
      maxWidth: '900px',
      margin: '0 auto',
    }}>
      {/* 1. 顶部大图（4:3比例 + 淡入缩放动画，和前几页完全一致） */}
      <div style={{
        width: '100%',
        height: 'auto',
        aspectRatio: '4/3',
        borderRadius: '12px',
        overflow: 'hidden',
        boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
        marginBottom: '30px'
      }}>
        <img
          src="/25.jpg"
          alt="当归黄芪鸡汤"
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transition: 'opacity 0.8s ease-out, transform 0.8s ease-out',
            opacity: isLoaded ? 1 : 0,
            transform: isLoaded ? 'scale(1)' : 'scale(1.05)',
          }}
        />
      </div>

      {/* 内容容器（延迟0.2s上滑动画，和前几页完全一致） */}
      <div style={{
        transition: 'opacity 0.8s ease-out 0.2s, transform 0.8s ease-out 0.2s',
        opacity: isLoaded ? 1 : 0,
        transform: isLoaded ? 'translateY(0)' : 'translateY(20px)',
      }}>
        {/* 2. 标题部分 */}
        <h1 style={{
          textAlign: 'center',
          color: '#333',
          borderBottom: '2px solid #e0c89f',
          paddingBottom: '15px',
          marginBottom: '8px',
          fontSize: '28px'
        }}>
          🥣 当归黄芪鸡汤
        </h1>
        <p style={{ textAlign: 'center', color: '#999', fontSize: '14px', marginBottom: '30px' }}>
          补气养血 · 术后调养 · 秋冬进补
        </p>

        {/* 3. 食材卡片（✅ 补了<p>闭合标签，和23/24页完全一致） */}
        <div style={{
          backgroundColor: '#fff8f0',
          padding: '20px 24px',
          borderRadius: '8px',
          marginBottom: '24px',
          border: '1px solid #ffe4cc'
        }}>
          <h3 style={{ color: '#8B4513', marginBottom: '12px' }}>🥘 食材组成</h3>
          <p style={{ lineHeight: '1.8', color: '#664422', margin: 0 }}>
            当归10克、黄芪20克、鸡肉200克、红枣5颗
          </p>
        </div>

        {/* 4. 适用人群（✅ 补了<p>闭合标签，和23/24页完全一致） */}
        <div style={{
          backgroundColor: '#fff8f0',
          padding: '20px 24px',
          borderRadius: '8px',
          marginBottom: '24px',
          border: '1px solid #ffe4cc'
        }}>
          <h3 style={{ color: '#8B4513', marginBottom: '12px' }}>👥 适用人群</h3>
          <p style={{ lineHeight: '1.8', color: '#664422', margin: 0 }}>
            术后体虚、气血亏虚人群
          </p>
          <div style={{ marginTop: '15px' }}>
            <span style={{ display: 'inline-block', backgroundColor: '#F5F5DC', color: '#8B4513', padding: '6px 12px', borderRadius: '20px', fontSize: '14px', marginRight: '10px', marginBottom: '10px' }}>补气养血</span>
            <span style={{ display: 'inline-block', backgroundColor: '#F5F5DC', color: '#8B4513', padding: '6px 12px', borderRadius: '20px', fontSize: '14px', marginRight: '10px', marginBottom: '10px' }}>术后调养</span>
            <span style={{ display: 'inline-block', backgroundColor: '#F5F5DC', color: '#8B4513', padding: '6px 12px', borderRadius: '20px', fontSize: '14px' }}>秋冬进补</span>
          </div>
        </div>

        {/* 5. 做法步骤（✅ 所有<p>都补了闭合标签，和23/24页完全一致） */}
        <div style={{
          backgroundColor: '#fafafa',
          padding: '24px',
          borderRadius: '8px',
          marginBottom: '24px'
        }}>
          <h3 style={{ color: '#8B4513', borderLeft: '4px solid #D2691E', paddingLeft: '10px', marginBottom: '20px' }}>
            🍳 详细做法（约2小时）
          </h3>

          {/* 步骤1 */}
          <div style={{ display: 'flex', gap: '12px', marginBottom: '18px' }}>
            <div style={{ width: '28px', height: '28px', borderRadius: '50%', backgroundColor: '#D2691E', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', flexShrink: 0, marginTop: '2px' }}>1</div>
            <div>
              <strong>药材清洗浸泡</strong>
              <p style={{ margin: '4px 0 0', color: '#555', lineHeight: '1.7' }}>
                当归、黄芪用清水快速冲洗，红枣去核，提前浸泡20分钟备用。
              </p>
            </div>
          </div>

          {/* 步骤2 */}
          <div style={{ display: 'flex', gap: '12px', marginBottom: '18px' }}>
            <div style={{ width: '28px', height: '28px', borderRadius: '50%', backgroundColor: '#D2691E', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', flexShrink: 0, marginTop: '2px' }}>2</div>
            <div>
              <strong>鸡肉焯水去腥</strong>
              <p style={{ margin: '4px 0 0', color: '#555', lineHeight: '1.7' }}>
                鸡肉切块冷水下锅，加姜片煮沸撇去浮沫，捞出洗净沥干。
              </p>
            </div>
          </div>

          {/* 步骤3 */}
          <div style={{ display: 'flex', gap: '12px', marginBottom: '18px' }}>
            <div style={{ width: '28px', height: '28px', borderRadius: '50%', backgroundColor: '#D2691E', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', flexShrink: 0, marginTop: '2px' }}>3</div>
            <div>
              <strong>文火慢炖</strong>
              <p style={{ margin: '4px 0 0', color: '#555', lineHeight: '1.7' }}>
                将鸡肉、药材放入砂锅，加足量清水，大火烧开转小火慢炖90分钟，出锅前加盐调味。
              </p>
            </div>
          </div>
        </div>

        {/* 6. 滋补效果 + 烹饪小贴士（✅ 滋补功效的<p>补了闭合标签） */}
        <div style={{ display: 'flex', gap: '24px', marginBottom: '24px' }}>
          <div style={{ flex: 1, backgroundColor: '#fff8f0', padding: '20px', borderRadius: '8px', border: '1px solid #ffe4cc' }}>
            <h3 style={{ color: '#D2691E', marginBottom: '10px' }}>✨ 滋补功效</h3>
            <p style={{ lineHeight: '1.8', color: '#664422', margin: 0 }}>
              当归补血活血，黄芪补气固表，两者搭配（即经典古方“当归补血汤”）能气血双补。加上鸡肉温中益气，非常适合气血两虚、面色苍白、术后体弱的人群恢复元气。
            </p>
          </div>
          <div style={{ flex: 1, backgroundColor: '#f0f8ff', padding: '20px', borderRadius: '8px', border: '1px solid #dceeff' }}>
            <h3 style={{ color: '#2E86AB', marginBottom: '10px' }}>💡 烹饪小贴士</h3>
            <ul style={{ margin: 0, padding: '0 0 0 18px', color: '#555', lineHeight: '1.9' }}>
              <li>这道汤性质偏温热，适合秋冬季节或寒性体质者</li>
              <li>感冒发烧、身体有炎症或正值经期的女性不宜饮用</li>
              <li>当归有轻微苦味，可多加两颗红枣调和口感</li>
              <li>炖汤建议用砂锅，受热均匀，能更好地释放药效</li>
            </ul>
          </div>
        </div>

        {/* 7. 风险提示（和23/24页格式完全一致） */}
        <div style={{ backgroundColor: '#fff0f0', padding: '20px', borderRadius: '8px', marginBottom: '30px', border: '1px solid #ffcccc' }}>
          <h3 style={{ color: '#C0392B', marginBottom: '10px' }}>⚠️ 风险提示</h3>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, color: '#555' }}>
            <li style={{ padding: '6px 0', borderBottom: '1px dashed #ffdddd' }}><strong>高血压患者：</strong>适量食用，黄芪具有一定的升压作用，需监测血压</li>
            <li style={{ padding: '6px 0', borderBottom: '1px dashed #ffdddd' }}><strong>糖尿病患者：</strong>可食用，但需注意红枣的含糖量，建议减少红枣用量</li>
            <li style={{ padding: '6px 0', borderBottom: '1px dashed #ffdddd' }}><strong>孕期妇女：</strong>应咨询医生后食用，当归具有活血作用，需遵医嘱</li>
            <li style={{ padding: '6px 0' }}><strong>其他注意事项：</strong>体内有热（如口舌生疮、便秘）者不宜食用，以免助火</li>
          </ul>
        </div>

        {/* 8. 返回按钮（和23/24页格式完全一致） */}
        <div style={{ textAlign: 'center' }}>
          <button
            onClick={() => window.history.back()}
            style={{
              backgroundColor: '#42b983',
              color: 'white',
              border: 'none',
              padding: '12px 30px',
              borderRadius: '20px',
              fontSize: '16px',
              cursor: 'pointer',
              transition: 'background 0.3s'
            }}
            onMouseOver={e => e.target.style.backgroundColor = '#359e6b'}
            onMouseOut={e => e.target.style.backgroundColor = '#42b983'}
          >
            ← 返回列表
          </button>
        </div>
      </div>
    </div>
  );
}

else if (id === '26') {
  return (
    <div style={{
      padding: '30px',
      fontFamily: 'SimSun, sans-serif',
      backgroundColor: '#fdfdfd',
      minHeight: '100vh',
      maxWidth: '900px',
      margin: '0 auto',
    }}>
      {/* 1. 顶部大图（4:3比例 + 淡入缩放动画，和前几页完全一致） */}
      <div style={{
        width: '100%',
        height: 'auto',
        aspectRatio: '4/3',
        borderRadius: '12px',
        overflow: 'hidden',
        boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
        marginBottom: '30px'
      }}>
        <img
          src="/26.jpg"
          alt="金银花茶"
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transition: 'opacity 0.8s ease-out, transform 0.8s ease-out',
            opacity: isLoaded ? 1 : 0,
            transform: isLoaded ? 'scale(1)' : 'scale(1.05)',
          }}
        />
      </div>

      {/* 内容容器（延迟0.2s上滑动画，和前几页完全一致） */}
      <div style={{
        transition: 'opacity 0.8s ease-out 0.2s, transform 0.8s ease-out 0.2s',
        opacity: isLoaded ? 1 : 0,
        transform: isLoaded ? 'translateY(0)' : 'translateY(20px)',
      }}>
        {/* 2. 标题部分 */}
        <h1 style={{
          textAlign: 'center',
          color: '#333',
          borderBottom: '2px solid #e0c89f',
          paddingBottom: '15px',
          marginBottom: '8px',
          fontSize: '28px'
        }}>
          🍵 金银花茶
        </h1>
        <p style={{ textAlign: 'center', color: '#999', fontSize: '14px', marginBottom: '30px' }}>
          清热解毒 · 消暑解渴 · 夏季茶饮
        </p>

        {/* 3. 食材卡片（✅ 补了<p>闭合标签，和23/24/25页完全一致） */}
        <div style={{
          backgroundColor: '#fff8f0',
          padding: '20px 24px',
          borderRadius: '8px',
          marginBottom: '24px',
          border: '1px solid #ffe4cc'
        }}>
          <h3 style={{ color: '#8B4513', marginBottom: '12px' }}>🥘 食材组成</h3>
          <p style={{ lineHeight: '1.8', color: '#664422', margin: 0 }}>
            金银花10克、菊花5克、薄荷5克
          </p>
        </div>

        {/* 4. 适用人群（✅ 补了<p>闭合标签，和23/24/25页完全一致） */}
        <div style={{
          backgroundColor: '#fff8f0',
          padding: '20px 24px',
          borderRadius: '8px',
          marginBottom: '24px',
          border: '1px solid #ffe4cc'
        }}>
          <h3 style={{ color: '#8B4513', marginBottom: '12px' }}>👥 适用人群</h3>
          <p style={{ lineHeight: '1.8', color: '#664422', margin: 0 }}>
            夏季上火、咽喉肿痛人群
          </p>
          <div style={{ marginTop: '15px' }}>
            <span style={{ display: 'inline-block', backgroundColor: '#F5F5DC', color: '#8B4513', padding: '6px 12px', borderRadius: '20px', fontSize: '14px', marginRight: '10px', marginBottom: '10px' }}>祛湿清火</span>
            <span style={{ display: 'inline-block', backgroundColor: '#F5F5DC', color: '#8B4513', padding: '6px 12px', borderRadius: '20px', fontSize: '14px', marginRight: '10px', marginBottom: '10px' }}>初夏消暑</span>
            <span style={{ display: 'inline-block', backgroundColor: '#F5F5DC', color: '#8B4513', padding: '6px 12px', borderRadius: '20px', fontSize: '14px' }}>清淡食疗</span>
          </div>
        </div>

        {/* 5. 做法步骤（✅ 所有<p>都补了闭合标签，和23/24/25页完全一致） */}
        <div style={{
          backgroundColor: '#fafafa',
          padding: '24px',
          borderRadius: '8px',
          marginBottom: '24px'
        }}>
          <h3 style={{ color: '#8B4513', borderLeft: '4px solid #D2691E', paddingLeft: '10px', marginBottom: '20px' }}>
            🍳 详细做法（约10分钟）
          </h3>

          {/* 步骤1 */}
          <div style={{ display: 'flex', gap: '12px', marginBottom: '18px' }}>
            <div style={{ width: '28px', height: '28px', borderRadius: '50%', backgroundColor: '#D2691E', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', flexShrink: 0, marginTop: '2px' }}>1</div>
            <div>
              <strong>准备材料</strong>
              <p style={{ margin: '4px 0 0', color: '#555', lineHeight: '1.7' }}>
                将金银花、菊花用清水快速冲洗一遍，去除浮尘；薄荷叶洗净备用。
              </p>
            </div>
          </div>

          {/* 步骤2 */}
          <div style={{ display: 'flex', gap: '12px', marginBottom: '18px' }}>
            <div style={{ width: '28px', height: '28px', borderRadius: '50%', backgroundColor: '#D2691E', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', flexShrink: 0, marginTop: '2px' }}>2</div>
            <div>
              <strong>冲泡水温</strong>
              <p style={{ margin: '4px 0 0', color: '#555', lineHeight: '1.7' }}>
                将洗净的材料放入茶壶或玻璃杯中，注入85℃左右的热水（切忌用滚烫的开水，以免破坏有效成分）。
              </p>
            </div>
          </div>

          {/* 步骤3 */}
          <div style={{ display: 'flex', gap: '12px', marginBottom: '18px' }}>
            <div style={{ width: '28px', height: '28px', borderRadius: '50%', backgroundColor: '#D2691E', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', flexShrink: 0, marginTop: '2px' }}>3</div>
            <div>
              <strong>静置焖泡</strong>
              <p style={{ margin: '4px 0 0', color: '#555', lineHeight: '1.7' }}>
                盖上杯盖焖泡5分钟左右，待茶汤变成淡黄色即可饮用。可根据个人口味加入少许冰糖或蜂蜜调味。
              </p>
            </div>
          </div>
        </div>

        {/* 6. 滋补效果 + 烹饪小贴士（✅ 滋补功效的<p>补了闭合标签） */}
        <div style={{ display: 'flex', gap: '24px', marginBottom: '24px' }}>
          <div style={{ flex: 1, backgroundColor: '#fff8f0', padding: '20px', borderRadius: '8px', border: '1px solid #ffe4cc' }}>
            <h3 style={{ color: '#D2691E', marginBottom: '10px' }}>✨ 滋补功效</h3>
            <p style={{ lineHeight: '1.8', color: '#664422', margin: 0 }}>
              金银花自古被誉为“清热解毒的良药”，性甘寒气芳香。搭配菊花和薄荷，能有效疏散风热、清解暑热，对于夏季常见的口干舌燥、咽喉肿痛、风热感冒有很好的预防和缓解作用，是极佳的清凉饮品。
            </p>
          </div>
          <div style={{ flex: 1, backgroundColor: '#f0f8ff', padding: '20px', borderRadius: '8px', border: '1px solid #dceeff' }}>
            <h3 style={{ color: '#2E86AB', marginBottom: '10px' }}>💡 烹饪小贴士</h3>
            <ul style={{ margin: 0, padding: '0 0 0 18px', color: '#555', lineHeight: '1.9' }}>
              <li>脾胃虚寒、经常腹泻的人群不宜饮用，以免加重肠胃不适</li>
              <li>隔夜的金银花茶容易变质，建议现泡现喝，最好在两小时内饮完</li>
              <li>薄荷中的挥发油遇高温易挥发，建议在焖泡好关火/倒水后再放入，或者在关火前1分钟放入以保留清凉感</li>
              <li>女性经期不宜饮用，因其性寒，可能引起痛经</li>
            </ul>
          </div>
        </div>

        {/* 7. 风险提示（和23/24/25页格式完全一致） */}
        <div style={{ backgroundColor: '#fff0f0', padding: '20px', borderRadius: '8px', marginBottom: '30px', border: '1px solid #ffcccc' }}>
          <h3 style={{ color: '#C0392B', marginBottom: '10px' }}>⚠️ 风险提示</h3>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, color: '#555' }}>
            <li style={{ padding: '6px 0', borderBottom: '1px dashed #ffdddd' }}><strong>高血压患者：</strong>可饮用，金银花有一定的辅助降压作用</li>
            <li style={{ padding: '6px 0', borderBottom: '1px dashed #ffdddd' }}><strong>糖尿病患者：</strong>可饮用，建议不加糖或使用代糖，不影响血糖</li>
            <li style={{ padding: '6px 0', borderBottom: '1px dashed #ffdddd' }}><strong>孕期妇女：</strong>可适量饮用，但不宜长期大量饮用，体质虚寒的孕妈需慎用</li>
            <li style={{ padding: '6px 0' }}><strong>其他注意事项：</strong>脾胃虚寒、手脚冰凉、容易腹泻者不宜过量饮用</li>
          </ul>
        </div>

        {/* 8. 返回按钮（和23/24/25页格式完全一致） */}
        <div style={{ textAlign: 'center' }}>
          <button
            onClick={() => window.history.back()}
            style={{
              backgroundColor: '#42b983',
              color: 'white',
              border: 'none',
              padding: '12px 30px',
              borderRadius: '20px',
              fontSize: '16px',
              cursor: 'pointer',
              transition: 'background 0.3s'
            }}
            onMouseOver={e => e.target.style.backgroundColor = '#359e6b'}
            onMouseOut={e => e.target.style.backgroundColor = '#42b983'}
          >
            ← 返回列表
          </button>
        </div>
      </div>
    </div>
  );
}

else if (id === '27') {
  return (
    <div style={{
      padding: '30px',
      fontFamily: 'SimSun, sans-serif',
      backgroundColor: '#fdfdfd',
      minHeight: '100vh',
      maxWidth: '900px',
      margin: '0 auto',
    }}>
      {/* 1. 顶部大图（4:3比例 + 淡入缩放动画，和前几页完全一致） */}
      <div style={{
        width: '100%',
        height: 'auto',
        aspectRatio: '4/3',
        borderRadius: '12px',
        overflow: 'hidden',
        boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
        marginBottom: '30px'
      }}>
        <img
          src="/27.jpg"
          alt="红豆薏米汤"
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transition: 'opacity 0.8s ease-out, transform 0.8s ease-out',
            opacity: isLoaded ? 1 : 0,
            transform: isLoaded ? 'scale(1)' : 'scale(1.05)',
          }}
        />
      </div>

      {/* 内容容器（延迟0.2s上滑动画，和前几页完全一致） */}
      <div style={{
        transition: 'opacity 0.8s ease-out 0.2s, transform 0.8s ease-out 0.2s',
        opacity: isLoaded ? 1 : 0,
        transform: isLoaded ? 'translateY(0)' : 'translateY(20px)',
      }}>
        {/* 2. 标题部分 */}
        <h1 style={{
          textAlign: 'center',
          color: '#333',
          borderBottom: '2px solid #e0c89f',
          paddingBottom: '15px',
          marginBottom: '8px',
          fontSize: '28px'
        }}>
          🥣 红豆薏米汤
        </h1>
        <p style={{ textAlign: 'center', color: '#999', fontSize: '14px', marginBottom: '30px' }}>
          健脾利水 · 祛湿消肿 · 养生甜汤
        </p>

        {/* 3. 食材卡片（✅ 补了<p>闭合标签，和23-26页完全一致） */}
        <div style={{
          backgroundColor: '#fff8f0',
          padding: '20px 24px',
          borderRadius: '8px',
          marginBottom: '24px',
          border: '1px solid #ffe4cc'
        }}>
          <h3 style={{ color: '#8B4513', marginBottom: '12px' }}>🥘 食材组成</h3>
          <p style={{ lineHeight: '1.8', color: '#664422', margin: 0 }}>
            红豆50克、薏米50克、冰糖适量
          </p>
        </div>

        {/* 4. 适用人群（✅ 补了<p>闭合标签，和23-26页完全一致） */}
        <div style={{
          backgroundColor: '#fff8f0',
          padding: '20px 24px',
          borderRadius: '8px',
          marginBottom: '24px',
          border: '1px solid #ffe4cc'
        }}>
          <h3 style={{ color: '#8B4513', marginBottom: '12px' }}>👥 适用人群</h3>
          <p style={{ lineHeight: '1.8', color: '#664422', margin: 0 }}>
            痰湿体质、体内湿气重者
          </p>
          <div style={{ marginTop: '15px' }}>
            <span style={{ display: 'inline-block', backgroundColor: '#F5F5DC', color: '#8B4513', padding: '6px 12px', borderRadius: '20px', fontSize: '14px', marginRight: '10px', marginBottom: '10px' }}>痰湿壅盛</span>
            <span style={{ display: 'inline-block', backgroundColor: '#F5F5DC', color: '#8B4513', padding: '6px 12px', borderRadius: '20px', fontSize: '14px', marginRight: '10px', marginBottom: '10px' }}>祛湿汤水</span>
            <span style={{ display: 'inline-block', backgroundColor: '#F5F5DC', color: '#8B4513', padding: '6px 12px', borderRadius: '20px', fontSize: '14px' }}>健脾利水</span>
          </div>
        </div>

        {/* 5. 做法步骤（✅ 所有<p>都补了闭合标签，和23-26页完全一致） */}
        <div style={{
          backgroundColor: '#fafafa',
          padding: '24px',
          borderRadius: '8px',
          marginBottom: '24px'
        }}>
          <h3 style={{ color: '#8B4513', borderLeft: '4px solid #D2691E', paddingLeft: '10px', marginBottom: '20px' }}>
            🍳 详细做法（约1小时）
          </h3>

          {/* 步骤1 */}
          <div style={{ display: 'flex', gap: '12px', marginBottom: '18px' }}>
            <div style={{ width: '28px', height: '28px', borderRadius: '50%', backgroundColor: '#D2691E', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', flexShrink: 0, marginTop: '2px' }}>1</div>
            <div>
              <strong>红豆薏米浸泡</strong>
              <p style={{ margin: '4px 0 0', color: '#555', lineHeight: '1.7' }}>
                红豆和薏米需提前用清水浸泡3-4小时（或冷藏过夜），这样更容易煮烂出沙。
              </p>
            </div>
          </div>

          {/* 步骤2 */}
          <div style={{ display: 'flex', gap: '12px', marginBottom: '18px' }}>
            <div style={{ width: '28px', height: '28px', borderRadius: '50%', backgroundColor: '#D2691E', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', flexShrink: 0, marginTop: '2px' }}>2</div>
            <div>
              <strong>加水炖煮</strong>
              <p style={{ margin: '4px 0 0', color: '#555', lineHeight: '1.7' }}>
                将泡好的红豆薏米洗净，放入锅中，加入足量的清水（水量约为食材的3倍），大火烧开。
              </p>
            </div>
          </div>

          {/* 步骤3 */}
          <div style={{ display: 'flex', gap: '12px', marginBottom: '18px' }}>
            <div style={{ width: '28px', height: '28px', borderRadius: '50%', backgroundColor: '#D2691E', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', flexShrink: 0, marginTop: '2px' }}>3</div>
            <div>
              <strong>熬至粘稠加糖</strong>
              <p style={{ margin: '4px 0 0', color: '#555', lineHeight: '1.7' }}>
                转小火慢熬约40-50分钟，直至红豆开花、汤汁粘稠。关火前加入适量冰糖，搅拌至融化即可。
              </p>
            </div>
          </div>
        </div>

        {/* 6. 滋补效果 + 烹饪小贴士（✅ 滋补功效的<p>补了闭合标签） */}
        <div style={{ display: 'flex', gap: '24px', marginBottom: '24px' }}>
          <div style={{ flex: 1, backgroundColor: '#fff8f0', padding: '20px', borderRadius: '8px', border: '1px solid #ffe4cc' }}>
            <h3 style={{ color: '#D2691E', marginBottom: '10px' }}>✨ 滋补功效</h3>
            <p style={{ lineHeight: '1.8', color: '#664422', margin: 0 }}>
              红豆性平，薏米性凉，两者搭配是经典的祛湿“黄金搭档”。红豆能利水消肿，薏米能健脾渗湿。这款汤非常适合体内湿气重、容易水肿、大便粘腻、舌苔厚腻的人群饮用，有助于排出体内多余水分，恢复身体轻盈。
            </p>
          </div>
          <div style={{ flex: 1, backgroundColor: '#f0f8ff', padding: '20px', borderRadius: '8px', border: '1px solid #dceeff' }}>
            <h3 style={{ color: '#2E86AB', marginBottom: '10px' }}>💡 烹饪小贴士</h3>
            <ul style={{ margin: 0, padding: '0 0 0 18px', color: '#555', lineHeight: '1.9' }}>
              <li>薏米性寒，体质虚寒的女性可以在煮之前将薏米干锅小火炒至微黄，以减轻寒性</li>
              <li>红豆一定要选择细长的“赤小豆”，祛湿效果比圆粒的红豆更好</li>
              <li>这款汤利水作用强，喝完汤水后小便会增多，属于正常现象</li>
              <li>由于有利尿作用，睡前尽量不要饮用，以免影响睡眠</li>
            </ul>
          </div>
        </div>

        {/* 7. 风险提示（和23-26页格式完全一致） */}
        <div style={{ backgroundColor: '#fff0f0', padding: '20px', borderRadius: '8px', marginBottom: '30px', border: '1px solid #ffcccc' }}>
          <h3 style={{ color: '#C0392B', marginBottom: '10px' }}>⚠️ 风险提示</h3>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, color: '#555' }}>
            <li style={{ padding: '6px 0', borderBottom: '1px dashed #ffdddd' }}><strong>高血压患者：</strong>可食用，红豆有助于利水消肿，对血压平稳有益</li>
            <li style={{ padding: '6px 0', borderBottom: '1px dashed #ffdddd' }}><strong>糖尿病患者：</strong>不宜加糖，红豆和薏米均含有淀粉，建议少喝汤水</li>
            <li style={{ padding: '6px 0', borderBottom: '1px dashed #ffdddd' }}><strong>孕期妇女：</strong>可食用，但薏米传统认为有滑利之性，孕早期或有流产风险的孕妇建议咨询医生后慎用</li>
            <li style={{ padding: '6px 0' }}><strong>其他注意事项：</strong>脾胃虚寒、经常腹泻者不宜过量食用，以免引起肠胃不适</li>
          </ul>
        </div>

        {/* 8. 返回按钮（和23-26页格式完全一致） */}
        <div style={{ textAlign: 'center' }}>
          <button
            onClick={() => window.history.back()}
            style={{
              backgroundColor: '#42b983',
              color: 'white',
              border: 'none',
              padding: '12px 30px',
              borderRadius: '20px',
              fontSize: '16px',
              cursor: 'pointer',
              transition: 'background 0.3s'
            }}
            onMouseOver={e => e.target.style.backgroundColor = '#359e6b'}
            onMouseOut={e => e.target.style.backgroundColor = '#42b983'}
          >
            ← 返回列表
          </button>
        </div>
      </div>
    </div>
  );
}

else if (id === '28') {
  return (
    <div style={{
      padding: '30px',
      fontFamily: 'SimSun, sans-serif',
      backgroundColor: '#fdfdfd',
      minHeight: '100vh',
      maxWidth: '900px',
      margin: '0 auto',
    }}>
      {/* 1. 顶部大图（4:3比例 + 淡入缩放动画，和前几页完全一致） */}
      <div style={{
        width: '100%',
        height: 'auto',
        aspectRatio: '4/3',
        borderRadius: '12px',
        overflow: 'hidden',
        boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
        marginBottom: '30px'
      }}>
        <img
          src="/28.jpg"
          alt="莲子百合粥"
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transition: 'opacity 0.8s ease-out, transform 0.8s ease-out',
            opacity: isLoaded ? 1 : 0,
            transform: isLoaded ? 'scale(1)' : 'scale(1.05)',
          }}
        />
      </div>

      {/* 内容容器（延迟0.2s上滑动画，和前几页完全一致） */}
      <div style={{
        transition: 'opacity 0.8s ease-out 0.2s, transform 0.8s ease-out 0.2s',
        opacity: isLoaded ? 1 : 0,
        transform: isLoaded ? 'translateY(0)' : 'translateY(20px)',
      }}>
        {/* 2. 标题部分 */}
        <h1 style={{
          textAlign: 'center',
          color: '#333',
          borderBottom: '2px solid #e0c89f',
          paddingBottom: '15px',
          marginBottom: '8px',
          fontSize: '28px'
        }}>
          🥣 莲子百合粥
        </h1>
        <p style={{ textAlign: 'center', color: '#999', fontSize: '14px', marginBottom: '30px' }}>
          滋阴润燥 · 养心安神 · 杂粮粥膳
        </p>

        {/* 3. 食材卡片（✅ p标签严格闭合） */}
        <div style={{
          backgroundColor: '#fff8f0',
          padding: '20px 24px',
          borderRadius: '8px',
          marginBottom: '24px',
          border: '1px solid #ffe4cc'
        }}>
          <h3 style={{ color: '#8B4513', marginBottom: '12px' }}>🥘 食材组成</h3>
          <p style={{ lineHeight: '1.8', color: '#664422', margin: 0 }}>
            莲子20克、百合20克、大米100克、冰糖适量
          </p>
        </div>

        {/* 4. 适用人群（✅ p标签严格闭合） */}
        <div style={{
          backgroundColor: '#fff8f0',
          padding: '20px 24px',
          borderRadius: '8px',
          marginBottom: '24px',
          border: '1px solid #ffe4cc'
        }}>
          <h3 style={{ color: '#8B4513', marginBottom: '12px' }}>👥 适用人群</h3>
          <p style={{ lineHeight: '1.8', color: '#664422', margin: 0 }}>
            阴虚火旺、心烦失眠、脾胃虚弱人群
          </p>
          <div style={{ marginTop: '15px' }}>
            <span style={{ display: 'inline-block', backgroundColor: '#F5F5DC', color: '#8B4513', padding: '6px 12px', borderRadius: '20px', fontSize: '14px', marginRight: '10px', marginBottom: '10px' }}>阴虚火旺</span>
            <span style={{ display: 'inline-block', backgroundColor: '#F5F5DC', color: '#8B4513', padding: '6px 12px', borderRadius: '20px', fontSize: '14px', marginRight: '10px', marginBottom: '10px' }}>杂粮粥膳</span>
            <span style={{ display: 'inline-block', backgroundColor: '#F5F5DC', color: '#8B4513', padding: '6px 12px', borderRadius: '20px', fontSize: '14px' }}>养胃健脾</span>
          </div>
        </div>

        {/* 5. 做法步骤（✅ 所有p标签严格闭合） */}
        <div style={{
          backgroundColor: '#fafafa',
          padding: '24px',
          borderRadius: '8px',
          marginBottom: '24px'
        }}>
          <h3 style={{ color: '#8B4513', borderLeft: '4px solid #D2691E', paddingLeft: '10px', marginBottom: '20px' }}>
            🍳 详细做法（约60分钟）
          </h3>

          {/* 步骤1 */}
          <div style={{ display: 'flex', gap: '12px', marginBottom: '18px' }}>
            <div style={{ width: '28px', height: '28px', borderRadius: '50%', backgroundColor: '#D2691E', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', flexShrink: 0, marginTop: '2px' }}>1</div>
            <div>
              <strong>浸泡食材</strong>
              <p style={{ margin: '4px 0 0', color: '#555', lineHeight: '1.7' }}>
                莲子去芯提前浸泡2小时，百合洗净，大米淘洗干净备用。
              </p>
            </div>
          </div>

          {/* 步骤2 */}
          <div style={{ display: 'flex', gap: '12px', marginBottom: '18px' }}>
            <div style={{ width: '28px', height: '28px', borderRadius: '50%', backgroundColor: '#D2691E', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', flexShrink: 0, marginTop: '2px' }}>2</div>
            <div>
              <strong>熬煮成粥</strong>
              <p style={{ margin: '4px 0 0', color: '#555', lineHeight: '1.7' }}>
                锅中加足量清水，放入莲子和大米，大火烧开后转小火慢熬40分钟。
              </p>
            </div>
          </div>

          {/* 步骤3 */}
          <div style={{ display: 'flex', gap: '12px', marginBottom: '18px' }}>
            <div style={{ width: '28px', height: '28px', borderRadius: '50%', backgroundColor: '#D2691E', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', flexShrink: 0, marginTop: '2px' }}>3</div>
            <div>
              <strong>加入百合调味</strong>
              <p style={{ margin: '4px 0 0', color: '#555', lineHeight: '1.7' }}>
                放入百合继续煮10分钟，出锅前加适量冰糖调味即可。
              </p>
            </div>
          </div>
        </div>

        {/* 6. 滋补效果 + 烹饪小贴士（✅ p标签严格闭合） */}
        <div style={{ display: 'flex', gap: '24px', marginBottom: '24px' }}>
          <div style={{ flex: 1, backgroundColor: '#fff8f0', padding: '20px', borderRadius: '8px', border: '1px solid #ffe4cc' }}>
            <h3 style={{ color: '#D2691E', marginBottom: '10px' }}>✨ 滋补功效</h3>
            <p style={{ lineHeight: '1.8', color: '#664422', margin: 0 }}>
              莲子能补脾止泻、养心安神；百合可养阴润肺、清心安神。两者搭配大米熬粥，能有效缓解阴虚火旺引起的心烦失眠、口干咽燥，同时改善脾胃虚弱导致的消化不良，是一款温和的四季养生粥品。
            </p>
          </div>
          <div style={{ flex: 1, backgroundColor: '#f0f8ff', padding: '20px', borderRadius: '8px', border: '1px solid #dceeff' }}>
            <h3 style={{ color: '#2E86AB', marginBottom: '10px' }}>💡 烹饪小贴士</h3>
            <ul style={{ margin: 0, padding: '0 0 0 18px', color: '#555', lineHeight: '1.9' }}>
              <li>莲子芯味苦性寒，心火旺盛者可保留，怕苦者可提前去芯</li>
              <li>干百合需提前浸泡，否则不易煮烂，鲜百合可最后5分钟放入</li>
              <li>脾胃虚寒者可将大米换成小米，增强养胃效果</li>
              <li>粥品温度降至40℃左右食用最佳，避免烫伤食道</li>
            </ul>
          </div>
        </div>

        {/* 7. 风险提示（✅ 所有标签严格闭合） */}
        <div style={{ backgroundColor: '#fff0f0', padding: '20px', borderRadius: '8px', marginBottom: '30px', border: '1px solid #ffcccc' }}>
          <h3 style={{ color: '#C0392B', marginBottom: '10px' }}>⚠️ 风险提示</h3>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, color: '#555' }}>
            <li style={{ padding: '6px 0', borderBottom: '1px dashed #ffdddd' }}><strong>高血压患者：</strong>可正常食用，清淡粥品对血压影响较小，无需额外控盐</li>
            <li style={{ padding: '6px 0', borderBottom: '1px dashed #ffdddd' }}><strong>糖尿病患者：</strong>需控制食用量，大米含碳水化合物，建议减少冰糖用量或不加糖</li>
            <li style={{ padding: '6px 0', borderBottom: '1px dashed #ffdddd' }}><strong>孕期妇女：</strong>可适量食用，莲子对孕期心烦气躁有缓解作用，需彻底煮熟煮烂</li>
            <li style={{ padding: '6px 0' }}><strong>其他注意事项：</strong>脾胃虚寒、经常腹泻者不宜过量食用百合，以免加重肠胃不适</li>
          </ul>
        </div>

        {/* 8. 返回按钮（和前几页完全一致） */}
        <div style={{ textAlign: 'center' }}>
          <button
            onClick={() => window.history.back()}
            style={{
              backgroundColor: '#42b983',
              color: 'white',
              border: 'none',
              padding: '12px 30px',
              borderRadius: '20px',
              fontSize: '16px',
              cursor: 'pointer',
              transition: 'background 0.3s'
            }}
            onMouseOver={e => e.target.style.backgroundColor = '#359e6b'}
            onMouseOut={e => e.target.style.backgroundColor = '#42b983'}
          >
            ← 返回列表
          </button>
        </div>
      </div>
    </div>
  );
}

else if (id === '29') {
  return (
    <div style={{
      padding: '30px',
      fontFamily: 'SimSun, sans-serif',
      backgroundColor: '#fdfdfd',
      minHeight: '100vh',
      maxWidth: '900px',
      margin: '0 auto',
    }}>
      {/* 1. 顶部大图（4:3比例 + 淡入缩放动画，和前几页完全一致） */}
      <div style={{
        width: '100%',
        height: 'auto',
        aspectRatio: '4/3',
        borderRadius: '12px',
        overflow: 'hidden',
        boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
        marginBottom: '30px'
      }}>
        <img
          src="/29.jpg"
          alt="枸杞桂圆汤"
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transition: 'opacity 0.8s ease-out, transform 0.8s ease-out',
            opacity: isLoaded ? 1 : 0,
            transform: isLoaded ? 'scale(1)' : 'scale(1.05)',
          }}
        />
      </div>

      {/* 内容容器（延迟0.2s上滑动画，和前几页完全一致） */}
      <div style={{
        transition: 'opacity 0.8s ease-out 0.2s, transform 0.8s ease-out 0.2s',
        opacity: isLoaded ? 1 : 0,
        transform: isLoaded ? 'translateY(0)' : 'translateY(20px)',
      }}>
        {/* 2. 标题部分 */}
        <h1 style={{
          textAlign: 'center',
          color: '#333',
          borderBottom: '2px solid #e0c89f',
          paddingBottom: '15px',
          marginBottom: '8px',
          fontSize: '28px'
        }}>
          🍵 枸杞桂圆汤
        </h1>
        <p style={{ textAlign: 'center', color: '#999', fontSize: '14px', marginBottom: '30px' }}>
          补气养血 · 秋冬进补 · 养生甜汤
        </p>

        {/* 3. 食材卡片（✅ p标签严格闭合） */}
        <div style={{
          backgroundColor: '#fff8f0',
          padding: '20px 24px',
          borderRadius: '8px',
          marginBottom: '24px',
          border: '1px solid #ffe4cc'
        }}>
          <h3 style={{ color: '#8B4513', marginBottom: '12px' }}>🥘 食材组成</h3>
          <p style={{ lineHeight: '1.8', color: '#664422', margin: 0 }}>
            枸杞15克、桂圆10颗、红枣5颗、冰糖适量
          </p>
        </div>

        {/* 4. 适用人群（✅ p标签严格闭合） */}
        <div style={{
          backgroundColor: '#fff8f0',
          padding: '20px 24px',
          borderRadius: '8px',
          marginBottom: '24px',
          border: '1px solid #ffe4cc'
        }}>
          <h3 style={{ color: '#8B4513', marginBottom: '12px' }}>👥 适用人群</h3>
          <p style={{ lineHeight: '1.8', color: '#664422', margin: 0 }}>
            气血不足、秋冬养生、睡眠质量差人群
          </p>
          <div style={{ marginTop: '15px' }}>
            <span style={{ display: 'inline-block', backgroundColor: '#F5F5DC', color: '#8B4513', padding: '6px 12px', borderRadius: '20px', fontSize: '14px', marginRight: '10px', marginBottom: '10px' }}>补气养血</span>
            <span style={{ display: 'inline-block', backgroundColor: '#F5F5DC', color: '#8B4513', padding: '6px 12px', borderRadius: '20px', fontSize: '14px', marginRight: '10px', marginBottom: '10px' }}>秋冬进补</span>
            <span style={{ display: 'inline-block', backgroundColor: '#F5F5DC', color: '#8B4513', padding: '6px 12px', borderRadius: '20px', fontSize: '14px' }}>养生甜汤</span>
          </div>
        </div>

        {/* 5. 做法步骤（✅ 所有p标签严格闭合） */}
        <div style={{
          backgroundColor: '#fafafa',
          padding: '24px',
          borderRadius: '8px',
          marginBottom: '24px'
        }}>
          <h3 style={{ color: '#8B4513', borderLeft: '4px solid #D2691E', paddingLeft: '10px', marginBottom: '20px' }}>
            🍳 详细做法（约30分钟）
          </h3>

          {/* 步骤1 */}
          <div style={{ display: 'flex', gap: '12px', marginBottom: '18px' }}>
            <div style={{ width: '28px', height: '28px', borderRadius: '50%', backgroundColor: '#D2691E', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', flexShrink: 0, marginTop: '2px' }}>1</div>
            <div>
              <strong>准备食材</strong>
              <p style={{ margin: '4px 0 0', color: '#555', lineHeight: '1.7' }}>
                枸杞、桂圆肉洗净，红枣去核切片备用。
              </p>
            </div>
          </div>

          {/* 步骤2 */}
          <div style={{ display: 'flex', gap: '12px', marginBottom: '18px' }}>
            <div style={{ width: '28px', height: '28px', borderRadius: '50%', backgroundColor: '#D2691E', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', flexShrink: 0, marginTop: '2px' }}>2</div>
            <div>
              <strong>加水炖煮</strong>
              <p style={{ margin: '4px 0 0', color: '#555', lineHeight: '1.7' }}>
                将桂圆、红枣放入砂锅，加适量清水，大火烧开后转小火炖煮20分钟。
              </p>
            </div>
          </div>

          {/* 步骤3 */}
          <div style={{ display: 'flex', gap: '12px', marginBottom: '18px' }}>
            <div style={{ width: '28px', height: '28px', borderRadius: '50%', backgroundColor: '#D2691E', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', flexShrink: 0, marginTop: '2px' }}>3</div>
            <div>
              <strong>加入枸杞调味</strong>
              <p style={{ margin: '4px 0 0', color: '#555', lineHeight: '1.7' }}>
                放入枸杞继续煮5分钟，出锅前加适量冰糖调味即可。
              </p>
            </div>
          </div>
        </div>

        {/* 6. 滋补效果 + 烹饪小贴士（✅ p标签严格闭合） */}
        <div style={{ display: 'flex', gap: '24px', marginBottom: '24px' }}>
          <div style={{ flex: 1, backgroundColor: '#fff8f0', padding: '20px', borderRadius: '8px', border: '1px solid #ffe4cc' }}>
            <h3 style={{ color: '#D2691E', marginBottom: '10px' }}>✨ 滋补功效</h3>
            <p style={{ lineHeight: '1.8', color: '#664422', margin: 0 }}>
              枸杞滋补肝肾、益精明目；桂圆补益心脾、养血安神；红枣补中益气、养血安神。三者搭配，能有效改善气血不足引起的面色萎黄、头晕心悸、失眠健忘等问题，特别适合秋冬季节温补气血，增强免疫力。
            </p>
          </div>
          <div style={{ flex: 1, backgroundColor: '#f0f8ff', padding: '20px', borderRadius: '8px', border: '1px solid #dceeff' }}>
            <h3 style={{ color: '#2E86AB', marginBottom: '10px' }}>💡 烹饪小贴士</h3>
            <ul style={{ margin: 0, padding: '0 0 0 18px', color: '#555', lineHeight: '1.9' }}>
              <li>枸杞不宜久煮，最后5分钟放入能保留更多营养成分</li>
              <li>桂圆肉可用干品或鲜品，干桂圆需提前浸泡10分钟</li>
              <li>红枣建议剪开去核，更易煮出甜味和营养</li>
              <li>体质偏热者可减少桂圆用量，或加少量菊花平衡热性</li>
            </ul>
          </div>
        </div>

        {/* 7. 风险提示（✅ 所有标签严格闭合） */}
        <div style={{ backgroundColor: '#fff0f0', padding: '20px', borderRadius: '8px', marginBottom: '30px', border: '1px solid #ffcccc' }}>
          <h3 style={{ color: '#C0392B', marginBottom: '10px' }}>⚠️ 风险提示</h3>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, color: '#555' }}>
            <li style={{ padding: '6px 0', borderBottom: '1px dashed #ffdddd' }}><strong>高血压患者：</strong>可适量食用，注意控制冰糖用量</li>
            <li style={{ padding: '6px 0', borderBottom: '1px dashed #ffdddd' }}><strong>糖尿病患者：</strong>不宜加糖，枸杞和红枣含糖量较高，建议咨询医生后食用</li>
            <li style={{ padding: '6px 0', borderBottom: '1px dashed #ffdddd' }}><strong>孕期妇女：</strong>可适量食用，桂圆有安胎作用，但需控制用量，避免上火</li>
            <li style={{ padding: '6px 0' }}><strong>其他注意事项：</strong>感冒发热、体内有热者不宜食用，以免加重症状</li>
          </ul>
        </div>

        {/* 8. 返回按钮（和前几页完全一致） */}
        <div style={{ textAlign: 'center' }}>
          <button
            onClick={() => window.history.back()}
            style={{
              backgroundColor: '#42b983',
              color: 'white',
              border: 'none',
              padding: '12px 30px',
              borderRadius: '20px',
              fontSize: '16px',
              cursor: 'pointer',
              transition: 'background 0.3s'
            }}
            onMouseOver={e => e.target.style.backgroundColor = '#359e6b'}
            onMouseOut={e => e.target.style.backgroundColor = '#42b983'}
          >
            ← 返回列表
          </button>
        </div>
      </div>
    </div>
  );
}

else if (id === '30') {
  return (
    <div style={{
      padding: '30px',
      fontFamily: 'SimSun, sans-serif',
      backgroundColor: '#fdfdfd',
      minHeight: '100vh',
      maxWidth: '900px',
      margin: '0 auto',
    }}>
      {/* 1. 顶部大图（4:3比例 + 淡入缩放动画，和前几页完全一致） */}
      <div style={{
        width: '100%',
        height: 'auto',
        aspectRatio: '4/3',
        borderRadius: '12px',
        overflow: 'hidden',
        boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
        marginBottom: '30px'
      }}>
        <img
          src="/30.jpg"
          alt="麦冬玉竹枸杞茶"
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transition: 'opacity 0.8s ease-out, transform 0.8s ease-out',
            opacity: isLoaded ? 1 : 0,
            transform: isLoaded ? 'scale(1)' : 'scale(1.05)',
          }}
        />
      </div>

      {/* 内容容器（延迟0.2s上滑动画，和前几页完全一致） */}
      <div style={{
        transition: 'opacity 0.8s ease-out 0.2s, transform 0.8s ease-out 0.2s',
        opacity: isLoaded ? 1 : 0,
        transform: isLoaded ? 'translateY(0)' : 'translateY(20px)',
      }}>
        {/* 2. 标题部分 */}
        <h1 style={{
          textAlign: 'center',
          color: '#333',
          borderBottom: '2px solid #e0c89f',
          paddingBottom: '15px',
          marginBottom: '8px',
          fontSize: '28px'
        }}>
          🍵 麦冬玉竹枸杞茶
        </h1>
        <p style={{ textAlign: 'center', color: '#999', fontSize: '14px', marginBottom: '30px' }}>
          清肺润燥 · 养阴生津 · 春季茶饮
        </p>

        {/* 3. 食材卡片（✅ p标签严格闭合） */}
        <div style={{
          backgroundColor: '#fff8f0',
          padding: '20px 24px',
          borderRadius: '8px',
          marginBottom: '24px',
          border: '1px solid #ffe4cc'
        }}>
          <h3 style={{ color: '#8B4513', marginBottom: '12px' }}>🥘 食材组成</h3>
          <p style={{ lineHeight: '1.8', color: '#664422', margin: 0 }}>
            麦冬10克、玉竹10克、枸杞10克、冰糖适量
          </p>
        </div>

        {/* 4. 适用人群（✅ p标签严格闭合） */}
        <div style={{
          backgroundColor: '#fff8f0',
          padding: '20px 24px',
          borderRadius: '8px',
          marginBottom: '24px',
          border: '1px solid #ffe4cc'
        }}>
          <h3 style={{ color: '#8B4513', marginBottom: '12px' }}>👥 适用人群</h3>
          <p style={{ lineHeight: '1.8', color: '#664422', margin: 0 }}>
            阴虚火旺、春季干燥、用眼过度人群
          </p>
          <div style={{ marginTop: '15px' }}>
            <span style={{ display: 'inline-block', backgroundColor: '#F5F5DC', color: '#8B4513', padding: '6px 12px', borderRadius: '20px', fontSize: '14px', marginRight: '10px', marginBottom: '10px' }}>清肺润燥</span>
            <span style={{ display: 'inline-block', backgroundColor: '#F5F5DC', color: '#8B4513', padding: '6px 12px', borderRadius: '20px', fontSize: '14px', marginRight: '10px', marginBottom: '10px' }}>养阴生津</span>
            <span style={{ display: 'inline-block', backgroundColor: '#F5F5DC', color: '#8B4513', padding: '6px 12px', borderRadius: '20px', fontSize: '14px' }}>春季茶饮</span>
          </div>
        </div>

        {/* 5. 做法步骤（✅ 所有p标签严格闭合） */}
        <div style={{
          backgroundColor: '#fafafa',
          padding: '24px',
          borderRadius: '8px',
          marginBottom: '24px'
        }}>
          <h3 style={{ color: '#8B4513', borderLeft: '4px solid #D2691E', paddingLeft: '10px', marginBottom: '20px' }}>
            🍳 详细做法（约35分钟）
          </h3>

          {/* 步骤1 */}
          <div style={{ display: 'flex', gap: '12px', marginBottom: '18px' }}>
            <div style={{ width: '28px', height: '28px', borderRadius: '50%', backgroundColor: '#D2691E', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', flexShrink: 0, marginTop: '2px' }}>1</div>
            <div>
              <strong>浸泡药材</strong>
              <p style={{ margin: '4px 0 0', color: '#555', lineHeight: '1.7' }}>
                麦冬、玉竹洗净，提前用冷水浸泡30分钟，枸杞洗净备用。
              </p>
            </div>
          </div>

          {/* 步骤2 */}
          <div style={{ display: 'flex', gap: '12px', marginBottom: '18px' }}>
            <div style={{ width: '28px', height: '28px', borderRadius: '50%', backgroundColor: '#D2691E', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', flexShrink: 0, marginTop: '2px' }}>2</div>
            <div>
              <strong>加水煎煮</strong>
              <p style={{ margin: '4px 0 0', color: '#555', lineHeight: '1.7' }}>
                将泡好的麦冬、玉竹放入砂锅，加500ml清水，大火烧开后转小火慢煎20分钟。
              </p>
            </div>
          </div>

          {/* 步骤3 */}
          <div style={{ display: 'flex', gap: '12px', marginBottom: '18px' }}>
            <div style={{ width: '28px', height: '28px', borderRadius: '50%', backgroundColor: '#D2691E', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', flexShrink: 0, marginTop: '2px' }}>3</div>
            <div>
              <strong>加入枸杞调味</strong>
              <p style={{ margin: '4px 0 0', color: '#555', lineHeight: '1.7' }}>
                放入枸杞继续煮5分钟即可，可根据个人口味加少许冰糖调味。
              </p>
            </div>
          </div>
        </div>

        {/* 6. 滋补效果 + 烹饪小贴士（✅ p标签严格闭合） */}
        <div style={{ display: 'flex', gap: '24px', marginBottom: '24px' }}>
          <div style={{ flex: 1, backgroundColor: '#fff8f0', padding: '20px', borderRadius: '8px', border: '1px solid #ffe4cc' }}>
            <h3 style={{ color: '#D2691E', marginBottom: '10px' }}>✨ 滋补功效</h3>
            <p style={{ lineHeight: '1.8', color: '#664422', margin: 0 }}>
              麦冬养阴生津、润肺清心；玉竹养阴润燥、生津止渴；枸杞滋补肝肾、益精明目。三者搭配成茶，能有效缓解春季干燥引起的口干舌燥、咽喉干痒、眼睛干涩等症状，起到清肺润燥、养肝明目的作用，适合长期熬夜、用眼过度的上班族日常饮用。
            </p>
          </div>
          <div style={{ flex: 1, backgroundColor: '#f0f8ff', padding: '20px', borderRadius: '8px', border: '1px solid #dceeff' }}>
            <h3 style={{ color: '#2E86AB', marginBottom: '10px' }}>💡 烹饪小贴士</h3>
            <ul style={{ margin: 0, padding: '0 0 0 18px', color: '#555', lineHeight: '1.9' }}>
              <li>麦冬和玉竹质地偏硬，提前浸泡能让有效成分更易析出，煎煮效果优于直接冲泡</li>
              <li>此茶偏凉性，脾胃虚寒、容易腹泻者不宜过量饮用，可加1-2枚红枣中和寒性</li>
              <li>枸杞不宜久煮，最后5分钟放入能最大程度保留营养</li>
              <li>下午饮用最佳，有助于缓解日间疲劳，睡前饮用可能增加夜尿频率</li>
            </ul>
          </div>
        </div>

        {/* 7. 风险提示（✅ 所有标签严格闭合） */}
        <div style={{ backgroundColor: '#fff0f0', padding: '20px', borderRadius: '8px', marginBottom: '30px', border: '1px solid #ffcccc' }}>
          <h3 style={{ color: '#C0392B', marginBottom: '10px' }}>⚠️ 风险提示</h3>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, color: '#555' }}>
            <li style={{ padding: '6px 0', borderBottom: '1px dashed #ffdddd' }}><strong>高血压患者：</strong>可正常饮用，麦冬和玉竹对血压无明显不良影响</li>
            <li style={{ padding: '6px 0', borderBottom: '1px dashed #ffdddd' }}><strong>糖尿病患者：</strong>不宜加糖，枸杞含糖量较高，建议咨询医生后饮用</li>
            <li style={{ padding: '6px 0', borderBottom: '1px dashed #ffdddd' }}><strong>孕期妇女：</strong>可适量饮用，但因其偏凉，建议饮用前咨询医生</li>
            <li style={{ padding: '6px 0' }}><strong>其他注意事项：</strong>感冒发热、体内有实热者不宜饮用，以免加重症状</li>
          </ul>
        </div>

        {/* 8. 返回按钮（和前几页完全一致） */}
        <div style={{ textAlign: 'center' }}>
          <button
            onClick={() => window.history.back()}
            style={{
              backgroundColor: '#42b983',
              color: 'white',
              border: 'none',
              padding: '12px 30px',
              borderRadius: '20px',
              fontSize: '16px',
              cursor: 'pointer',
              transition: 'background 0.3s'
            }}
            onMouseOver={e => e.target.style.backgroundColor = '#359e6b'}
            onMouseOut={e => e.target.style.backgroundColor = '#42b983'}
          >
            ← 返回列表
          </button>
        </div>
      </div>
    </div>
  );
}

else if (id === '31') {
  return (
    <div style={{
      padding: '30px',
      fontFamily: 'SimSun, sans-serif',
      backgroundColor: '#fdfdfd',
      minHeight: '100vh',
      maxWidth: '900px',
      margin: '0 auto',
    }}>
      {/* 1. 顶部大图（4:3比例 + 淡入缩放动画，和前几页完全一致） */}
      <div style={{
        width: '100%',
        height: 'auto',
        aspectRatio: '4/3',
        borderRadius: '12px',
        overflow: 'hidden',
        boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
        marginBottom: '30px'
      }}>
        <img
          src="/31.jpg"
          alt="山药红枣粥"
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transition: 'opacity 0.8s ease-out, transform 0.8s ease-out',
            opacity: isLoaded ? 1 : 0,
            transform: isLoaded ? 'scale(1)' : 'scale(1.05)',
          }}
        />
      </div>

      {/* 内容容器（延迟0.2s上滑动画，和前几页完全一致） */}
      <div style={{
        transition: 'opacity 0.8s ease-out 0.2s, transform 0.8s ease-out 0.2s',
        opacity: isLoaded ? 1 : 0,
        transform: isLoaded ? 'translateY(0)' : 'translateY(20px)',
      }}>
        {/* 2. 标题部分 */}
        <h1 style={{
          textAlign: 'center',
          color: '#333',
          borderBottom: '2px solid #e0c89f',
          paddingBottom: '15px',
          marginBottom: '8px',
          fontSize: '28px'
        }}>
          🥣 山药红枣粥
        </h1>
        <p style={{ textAlign: 'center', color: '#999', fontSize: '14px', marginBottom: '30px' }}>
          养胃健脾 · 补气养血 · 杂粮粥膳
        </p>

        {/* 3. 食材卡片（✅ p标签严格闭合，修复报错） */}
        <div style={{
          backgroundColor: '#fff8f0',
          padding: '20px 24px',
          borderRadius: '8px',
          marginBottom: '24px',
          border: '1px solid #ffe4cc'
        }}>
          <h3 style={{ color: '#8B4513', marginBottom: '12px' }}>🥘 食材组成</h3>
          <p style={{ lineHeight: '1.8', color: '#664422', margin: 0 }}>
            山药50克、红枣8颗、大米100克
          </p> {/* 补上了闭合标签，解决报错 */}
        </div>

        {/* 4. 适用人群（✅ p标签严格闭合，修复报错） */}
        <div style={{
          backgroundColor: '#fff8f0',
          padding: '20px 24px',
          borderRadius: '8px',
          marginBottom: '24px',
          border: '1px solid #ffe4cc'
        }}>
          <h3 style={{ color: '#8B4513', marginBottom: '12px' }}>👥 适用人群</h3>
          <p style={{ lineHeight: '1.8', color: '#664422', margin: 0 }}>
            脾胃虚弱、气血不足、术后恢复期人群
          </p> {/* 补上了闭合标签 */}
          <div style={{ marginTop: '15px' }}>
            <span style={{ display: 'inline-block', backgroundColor: '#F5F5DC', color: '#8B4513', padding: '6px 12px', borderRadius: '20px', fontSize: '14px', marginRight: '10px', marginBottom: '10px' }}>养胃健脾</span>
            <span style={{ display: 'inline-block', backgroundColor: '#F5F5DC', color: '#8B4513', padding: '6px 12px', borderRadius: '20px', fontSize: '14px', marginRight: '10px', marginBottom: '10px' }}>杂粮粥膳</span>
            <span style={{ display: 'inline-block', backgroundColor: '#F5F5DC', color: '#8B4513', padding: '6px 12px', borderRadius: '20px', fontSize: '14px' }}>补气养血</span>
          </div>
        </div>

        {/* 5. 做法步骤（✅ 所有p标签严格闭合） */}
        <div style={{
          backgroundColor: '#fafafa',
          padding: '24px',
          borderRadius: '8px',
          marginBottom: '24px'
        }}>
          <h3 style={{ color: '#8B4513', borderLeft: '4px solid #D2691E', paddingLeft: '10px', marginBottom: '20px' }}>
            🍳 详细做法（约50分钟）
          </h3>

          {/* 步骤1 */}
          <div style={{ display: 'flex', gap: '12px', marginBottom: '18px' }}>
            <div style={{ width: '28px', height: '28px', borderRadius: '50%', backgroundColor: '#D2691E', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', flexShrink: 0, marginTop: '2px' }}>1</div>
            <div>
              <strong>处理食材</strong>
              <p style={{ margin: '4px 0 0', color: '#555', lineHeight: '1.7' }}>
                山药去皮洗净切块（建议戴手套操作避免发痒），红枣去核洗净，大米淘洗干净备用。
              </p>
            </div>
          </div>

          {/* 步骤2 */}
          <div style={{ display: 'flex', gap: '12px', marginBottom: '18px' }}>
            <div style={{ width: '28px', height: '28px', borderRadius: '50%', backgroundColor: '#D2691E', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', flexShrink: 0, marginTop: '2px' }}>2</div>
            <div>
              <strong>熬煮成粥</strong>
              <p style={{ margin: '4px 0 0', color: '#555', lineHeight: '1.7' }}>
                锅中加入足量清水，放入大米和山药，大火煮沸后转小火慢熬30分钟，期间适当搅拌防止粘底。
              </p>
            </div>
          </div>

          {/* 步骤3 */}
          <div style={{ display: 'flex', gap: '12px', marginBottom: '18px' }}>
            <div style={{ width: '28px', height: '28px', borderRadius: '50%', backgroundColor: '#D2691E', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', flexShrink: 0, marginTop: '2px' }}>3</div>
            <div>
              <strong>加入红枣调味</strong>
              <p style={{ margin: '4px 0 0', color: '#555', lineHeight: '1.7' }}>
                放入红枣继续煮10分钟至粥粘稠，出锅前可根据口味加少许冰糖调味，也可直接食用原味。
              </p>
            </div>
          </div>
        </div>

        {/* 6. 滋补效果 + 烹饪小贴士（✅ p标签严格闭合，修复报错） */}
        <div style={{ display: 'flex', gap: '24px', marginBottom: '24px' }}>
          <div style={{ flex: 1, backgroundColor: '#fff8f0', padding: '20px', borderRadius: '8px', border: '1px solid #ffe4cc' }}>
            <h3 style={{ color: '#D2691E', marginBottom: '10px' }}>✨ 滋补功效</h3>
            <p style={{ lineHeight: '1.8', color: '#664422', margin: 0 }}>
              山药富含淀粉酶和多酚氧化酶，有利于脾胃消化吸收，能改善脾虚食少、久泻不止；红枣补中益气、养血安神。这款粥品性质平和，既能强健脾胃，又能补充气血，适合作为日常养生早餐或病后体虚的调理膳食，尤其适合老人、小孩及术后人群食用。
            </p> {/* 补上了闭合标签 */}
          </div>
          <div style={{ flex: 1, backgroundColor: '#f0f8ff', padding: '20px', borderRadius: '8px', border: '1px solid #dceeff' }}>
            <h3 style={{ color: '#2E86AB', marginBottom: '10px' }}>💡 烹饪小贴士</h3>
            <ul style={{ margin: 0, padding: '0 0 0 18px', color: '#555', lineHeight: '1.9' }}>
              <li>山药去皮时建议戴手套，避免黏液接触皮肤引起瘙痒红肿</li>
              <li>新鲜山药切好后若暂时不用，可泡入淡盐水中防止氧化变黑</li>
              <li>大米可提前浸泡半小时，能缩短熬煮时间，使粥更加浓稠绵软</li>
              <li>糖尿病患者可减少大米用量，增加山药比例，利用山药的膳食纤维平稳血糖</li>
            </ul>
          </div>
        </div>

        {/* 7. 风险提示（✅ 所有标签严格闭合） */}
        <div style={{ backgroundColor: '#fff0f0', padding: '20px', borderRadius: '8px', marginBottom: '30px', border: '1px solid #ffcccc' }}>
          <h3 style={{ color: '#C0392B', marginBottom: '10px' }}>⚠️ 风险提示</h3>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, color: '#555' }}>
            <li style={{ padding: '6px 0', borderBottom: '1px dashed #ffdddd' }}><strong>高血压患者：</strong>可正常食用，山药有助于调节血压，对心血管有益</li>
            <li style={{ padding: '6px 0', borderBottom: '1px dashed #ffdddd' }}><strong>糖尿病患者：</strong>需控制食用量，大米含有碳水化合物，建议减少用量或替换为部分杂粮</li>
            <li style={{ padding: '6px 0', borderBottom: '1px dashed #ffdddd' }}><strong>孕期妇女：</strong>可适量食用，山药有安胎作用，但需确保彻底煮熟</li>
            <li style={{ padding: '6px 0' }}><strong>其他注意事项：</strong>气滞腹胀者不宜过量食用，山药有收涩作用，可能加重胀气</li>
          </ul>
        </div>

        {/* 8. 返回按钮（和前几页完全一致） */}
        <div style={{ textAlign: 'center' }}>
          <button
            onClick={() => window.history.back()}
            style={{
              backgroundColor: '#42b983',
              color: 'white',
              border: 'none',
              padding: '12px 30px',
              borderRadius: '20px',
              fontSize: '16px',
              cursor: 'pointer',
              transition: 'background 0.3s'
            }}
            onMouseOver={e => e.target.style.backgroundColor = '#359e6b'}
            onMouseOut={e => e.target.style.backgroundColor = '#42b983'}
          >
            ← 返回列表
          </button>
        </div>
      </div>
    </div>
  );
}

else if (id === '32') {
  return (
    <div style={{
      padding: '30px',
      fontFamily: 'SimSun, sans-serif',
      backgroundColor: '#fdfdfd',
      minHeight: '100vh',
      maxWidth: '900px',
      margin: '0 auto',
    }}>
      {/* 1. 顶部大图（4:3比例 + 淡入缩放动画，和前几页完全一致） */}
      <div style={{
        width: '100%',
        height: 'auto',
        aspectRatio: '4/3',
        borderRadius: '12px',
        overflow: 'hidden',
        boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
        marginBottom: '30px'
      }}>
        <img
          src="/32.jpg"
          alt="桂圆莲子汤"
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transition: 'opacity 0.8s ease-out, transform 0.8s ease-out',
            opacity: isLoaded ? 1 : 0,
            transform: isLoaded ? 'scale(1)' : 'scale(1.05)',
          }}
        />
      </div>

      {/* 内容容器（延迟0.2s上滑动画，和前几页完全一致） */}
      <div style={{
        transition: 'opacity 0.8s ease-out 0.2s, transform 0.8s ease-out 0.2s',
        opacity: isLoaded ? 1 : 0,
        transform: isLoaded ? 'translateY(0)' : 'translateY(20px)',
      }}>
        {/* 2. 标题部分 */}
        <h1 style={{
          textAlign: 'center',
          color: '#333',
          borderBottom: '2px solid #e0c89f',
          paddingBottom: '15px',
          marginBottom: '8px',
          fontSize: '28px'
        }}>
          🍵 桂圆莲子汤
        </h1>
        <p style={{ textAlign: 'center', color: '#999', fontSize: '14px', marginBottom: '30px' }}>
          经期进补 · 补气养血 · 女性调理
        </p>

        {/* 3. 食材卡片（✅ 补了<p>闭合标签，和29页完全一致） */}
        <div style={{
          backgroundColor: '#fff8f0',
          padding: '20px 24px',
          borderRadius: '8px',
          marginBottom: '24px',
          border: '1px solid #ffe4cc'
        }}>
          <h3 style={{ color: '#8B4513', marginBottom: '12px' }}>🥘 食材组成</h3>
          <p style={{ lineHeight: '1.8', color: '#664422', margin: 0 }}>
            桂圆10颗、莲子20克、冰糖适量
          </p>
        </div>

        {/* 4. 适用人群（✅ 补了<p>闭合标签，和29页完全一致） */}
        <div style={{
          backgroundColor: '#fff8f0',
          padding: '20px 24px',
          borderRadius: '8px',
          marginBottom: '24px',
          border: '1px solid #ffe4cc'
        }}>
          <h3 style={{ color: '#8B4513', marginBottom: '12px' }}>👥 适用人群</h3>
          <p style={{ lineHeight: '1.8', color: '#664422', margin: 0 }}>
            经期不适、气血不足女性
          </p>
          <div style={{ marginTop: '15px' }}>
            <span style={{ display: 'inline-block', backgroundColor: '#F5F5DC', color: '#8B4513', padding: '6px 12px', borderRadius: '20px', fontSize: '14px', marginRight: '10px', marginBottom: '10px' }}>经期进补</span>
            <span style={{ display: 'inline-block', backgroundColor: '#F5F5DC', color: '#8B4513', padding: '6px 12px', borderRadius: '20px', fontSize: '14px', marginRight: '10px', marginBottom: '10px' }}>补气养血</span>
            <span style={{ display: 'inline-block', backgroundColor: '#F5F5DC', color: '#8B4513', padding: '6px 12px', borderRadius: '20px', fontSize: '14px' }}>清淡食疗</span>
          </div>
        </div>

        {/* 5. 做法步骤（✅ 所有<p>都补了闭合标签，和29页完全一致） */}
        <div style={{
          backgroundColor: '#fafafa',
          padding: '24px',
          borderRadius: '8px',
          marginBottom: '24px'
        }}>
          <h3 style={{ color: '#8B4513', borderLeft: '4px solid #D2691E', paddingLeft: '10px', marginBottom: '20px' }}>
            🍳 详细做法（约45分钟）
          </h3>

          {/* 步骤1 */}
          <div style={{ display: 'flex', gap: '12px', marginBottom: '18px' }}>
            <div style={{ width: '28px', height: '28px', borderRadius: '50%', backgroundColor: '#D2691E', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', flexShrink: 0, marginTop: '2px' }}>1</div>
            <div>
              <strong>浸泡去芯</strong>
              <p style={{ margin: '4px 0 0', color: '#555', lineHeight: '1.7' }}>
                莲子提前浸泡2小时，剥去外皮并去除莲芯（怕苦可去芯，留芯则清热）。
              </p>
            </div>
          </div>

          {/* 步骤2 */}
          <div style={{ display: 'flex', gap: '12px', marginBottom: '18px' }}>
            <div style={{ width: '28px', height: '28px', borderRadius: '50%', backgroundColor: '#D2691E', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', flexShrink: 0, marginTop: '2px' }}>2</div>
            <div>
              <strong>慢炖熬煮</strong>
              <p style={{ margin: '4px 0 0', color: '#555', lineHeight: '1.7' }}>
                将处理好的莲子和桂圆肉一同放入炖盅或砂锅，加入足量清水，大火烧开后转小火慢炖40分钟。
              </p>
            </div>
          </div>

          {/* 步骤3 */}
          <div style={{ display: 'flex', gap: '12px', marginBottom: '18px' }}>
            <div style={{ width: '28px', height: '28px', borderRadius: '50%', backgroundColor: '#D2691E', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', flexShrink: 0, marginTop: '2px' }}>3</div>
            <div>
              <strong>收尾调味</strong>
              <p style={{ margin: '4px 0 0', color: '#555', lineHeight: '1.7' }}>
                待莲子变得软糯酥烂时，根据个人口味加入适量冰糖，搅拌至融化即可关火享用。
              </p>
            </div>
          </div>
        </div>

        {/* 6. 滋补效果 + 烹饪小贴士（✅ 滋补功效的<p>补了闭合标签） */}
        <div style={{ display: 'flex', gap: '24px', marginBottom: '24px' }}>
          <div style={{ flex: 1, backgroundColor: '#fff8f0', padding: '20px', borderRadius: '8px', border: '1px solid #ffe4cc' }}>
            <h3 style={{ color: '#D2691E', marginBottom: '10px' }}>✨ 滋补功效</h3>
            <p style={{ lineHeight: '1.8', color: '#664422', margin: 0 }}>
              桂圆能补益心脾、养血安神，改善气血不足引起的面色萎黄；莲子可补脾止泻、养心安神。两者搭配炖汤，非常适合女性在经期后或气血虚弱时食用，有助于补充流失的气血，缓解心烦失眠，提升气色。
            </p>
          </div>
          <div style={{ flex: 1, backgroundColor: '#f0f8ff', padding: '20px', borderRadius: '8px', border: '1px solid #dceeff' }}>
            <h3 style={{ color: '#2E86AB', marginBottom: '10px' }}>💡 烹饪小贴士</h3>
            <ul style={{ margin: 0, padding: '0 0 0 18px', color: '#555', lineHeight: '1.9' }}>
              <li>莲子去芯后口感更佳，适合怕苦的人群；若想清热降火，可保留部分莲芯</li>
              <li>桂圆肉建议选择无核免剥的，炖煮时不易散烂，口感更好</li>
              <li>此汤偏温补，适合秋冬或经期后食用；体内有实火或感冒发热期间不宜食用</li>
              <li>可加入几颗红枣同煮，能进一步增强补气血的效果</li>
            </ul>
          </div>
        </div>

        {/* 7. 风险提示（和29页格式完全一致） */}
        <div style={{ backgroundColor: '#fff0f0', padding: '20px', borderRadius: '8px', marginBottom: '30px', border: '1px solid #ffcccc' }}>
          <h3 style={{ color: '#C0392B', marginBottom: '10px' }}>⚠️ 风险提示</h3>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, color: '#555' }}>
            <li style={{ padding: '6px 0', borderBottom: '1px dashed #ffdddd' }}><strong>高血压患者：</strong>建议适量食用，桂圆含糖量和热量较高，需控制总摄入量</li>
            <li style={{ padding: '6px 0', borderBottom: '1px dashed #ffdddd' }}><strong>糖尿病患者：</strong>不宜加糖，桂圆本身含糖量极高，建议去糖食用或咨询医生</li>
            <li style={{ padding: '6px 0', borderBottom: '1px dashed #ffdddd' }}><strong>孕期妇女：</strong>孕早期或有流产史者需谨慎，桂圆性温易动血，建议在医生指导下食用</li>
            <li style={{ padding: '6px 0' }}><strong>其他注意事项：</strong>体内有热（如喉咙痛、便秘）者不宜多食，以免加重上火症状</li>
          </ul>
        </div>

        {/* 8. 返回按钮（和29页格式完全一致） */}
        <div style={{ textAlign: 'center' }}>
          <button
            onClick={() => window.history.back()}
            style={{
              backgroundColor: '#42b983',
              color: 'white',
              border: 'none',
              padding: '12px 30px',
              borderRadius: '20px',
              fontSize: '16px',
              cursor: 'pointer',
              transition: 'background 0.3s'
            }}
            onMouseOver={e => e.target.style.backgroundColor = '#359e6b'}
            onMouseOut={e => e.target.style.backgroundColor = '#42b983'}
          >
            ← 返回列表
          </button>
        </div>
      </div>
    </div>
  );
}
  // 如果访问的不是1也不是2（比如输错了网址）
  return (
    <div style={{ textAlign: 'center', padding: '50px' }}>
      <h1>404 - 页面不存在</h1>
      <p>请检查网址是否正确</p>
      <button onClick={() => window.history.back()} style={{ marginTop: '20px', padding: '10px 20px', cursor: 'pointer' }}>返回</button>
    </div>
  );
}
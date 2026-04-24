// Scenario 6 — 活动设计 · 直播会场 H5 实时预览
// 左侧群聊：叶楠/沈瑾/林远 派活让 Claude 搭 H5，并就楼层做微调
// 右侧：Claude 实时渲染的 mobile H5 预览（双11 主会场），可点楼层定位到聊天里的对应消息

const { useState: useStateLP } = React;

function Scenario6_LiveActivity() {
  const u_me = { id: 'u_me', initial: '林', color: '#d06a3a' };
  const u_pd = { id: 'u_pd', initial: '叶', color: '#1f7a4c' };
  const u_ux = { id: 'u_ux', initial: '沈', color: '#a86a1a' };

  const [selectedFloor, setSelectedFloor] = useStateLP('floor3');
  const [previewMode, setPreviewMode] = useStateLP('mobile'); // mobile | code

  return (
    <SCN_ScenarioShell
      chatId="squad"
      leftHint="活动设计 · H5 可视化搭建"
      title="双11 主会场 H5"
      sub="叶楠（PM）· 沈瑾（视觉）· 林远 · Claude Code · 下周一上线"
      members={[u_pd, u_ux, u_me, { id: 'agent', role: 'agent' }]}
      rightPanel={
        <LP_RightPanel
          mode={previewMode} setMode={setPreviewMode}
          selected={selectedFloor} setSelected={setSelectedFloor}
        />
      }
    >
      <div style={{ padding: '18px 28px 24px', display: 'flex', flexDirection: 'column', gap: 14 }}>

        <SCN_MessageRow m={u_pd} time="14:30"
          text="@Claude Code 双11 主会场 H5 先搭一个 V1 出来。楼层结构参考 wiki/双11/架构.md，素材从 wiki/双11/素材包 里拉，楼层 3「为你推荐」按昨天那个人群分桶绑进去。"
          mention/>

        <SCN_AgentAckCard threadId="T-222" status="running"
          text="好的。6 层结构：① Banner · ② 整点秒杀 · ③ 满减专区 · ④ 为你推荐（接 T-220 人群包）· ⑤ 直播预热 · ⑥ 品类导航。素材我拉下来，先出一版 mobile，你们在右侧直接看。"/>

        <SCN_ToolCallCard tool="Read" summary="wiki/双11/素材包/ · 扫到 18 张主视觉 · 6 条主文案"
          files={[
            'wiki/双11/素材包/banner-主kv.png (1125×720)',
            'wiki/双11/素材包/seckill-bg.png (1125×480)',
            'wiki/双11/素材包/copy-clean.md',
            'activity/双11/floors.json（从 T-219 继承）',
          ]}
          duration="3s" threadId="T-222"/>

        <SCN_ToolCallCard tool="Write" summary="生成 activity/双11/pages/main.tsx · 428 行"
          files={[
            'activity/双11/pages/main.tsx · +428',
            'activity/双11/pages/main.module.css · +186',
            'activity/双11/config/floors-bind.json · +64',
          ]}
          duration="12s" threadId="T-222"/>

        {/* Claude 把预览"推"到右侧面板 —— inline announce */}
        <div style={{ display: 'flex', gap: 10 }}>
          <Avatar m={{ initial: 'C', role: 'agent' }} size={28} isAgent/>
          <div style={{ flex: 1, border: '1px dashed rgba(208,106,58,0.35)',
            background: 'var(--brand-50)', borderRadius: 10, padding: '12px 14px',
            display: 'flex', alignItems: 'center', gap: 10 }}>
            <Icon d={I.eye} size={14} style={{ color: 'var(--brand-600)' }}/>
            <div style={{ flex: 1, fontSize: 12.5, color: 'var(--brand-700)' }}>
              V1 预览已在右侧就绪 · 点任一楼层可回到这里就该楼层讨论
            </div>
            <button className="steve-btn sm">
              <Icon d={I.arrowRight} size={11}/> 看预览
            </button>
          </div>
        </div>

        <SCN_MessageRow m={u_ux} time="14:36"
          text="Banner 的 kv 我刚换了版，更克制一点。@Claude Code 同步一下，顺手把秒杀那层的倒计时字号再大一档，现在太弱了。"
          mention/>

        <SCN_AgentAckCard threadId="T-222" status="running"
          text="已接到沈瑾的 sync：banner kv 用新版，秒杀倒计时 44px → 56px、加粗。5 秒后右侧刷新。"/>

        {/* Floor-level review thread */}
        <div style={{ display: 'flex', gap: 10 }}>
          <div style={{ width: 28 }}/>
          <div style={{ flex: 1, border: 'var(--border-whisper)', borderRadius: 10,
            background: '#fafafa', padding: '14px 16px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
              <span className="steve-chip">楼层 · 行内评审</span>
              <span style={{ fontSize: 11, color: 'var(--fg-tertiary)' }}>
                3 条评论 · 锚定右侧预览
              </span>
            </div>
            {[
              { floor: 'Banner', by: u_ux, text: '主 kv 想再柔和些，这一版更接近品牌调性', resolved: true },
              { floor: '秒杀', by: u_pd, text: '倒计时要视觉焦点，现在太弱', resolved: true },
              { floor: '为你推荐', by: u_me, text: '绑定人群 A 后，这层是否需要按新/老客再拆？', active: true },
            ].map(c => (
              <button key={c.floor}
                onClick={() => setSelectedFloor(c.floor === '为你推荐' ? 'floor3'
                  : c.floor === '秒杀' ? 'floor1' : 'floor0')}
                style={{ width: '100%', display: 'flex', gap: 10, alignItems: 'flex-start',
                  padding: '9px 10px', border: 0,
                  background: c.active ? 'white' : 'transparent',
                  borderRadius: 6, cursor: 'pointer', textAlign: 'left',
                  marginBottom: 2,
                  boxShadow: c.active ? 'inset 0 0 0 1px rgba(208,106,58,0.2)' : 'none',
                }}>
                <div style={{ width: 28, height: 28, borderRadius: 5,
                  background: 'white', border: '1px solid rgba(0,0,0,0.08)',
                  display: 'grid', placeItems: 'center',
                  fontFamily: 'var(--font-mono)', fontSize: 10, fontWeight: 500,
                  color: 'var(--fg-secondary)', flexShrink: 0 }}>
                  {c.floor === 'Banner' ? '①' : c.floor === '秒杀' ? '②' : '④'}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: 'flex', alignItems: 'baseline', gap: 6, marginBottom: 2 }}>
                    <span style={{ fontSize: 12, fontWeight: 500 }}>{c.floor}</span>
                    <span className="steve-mono" style={{ fontSize: 10 }}>· {c.by.initial}</span>
                    {c.resolved && <span style={{ fontSize: 9.5, color: 'var(--success-500)' }}>✓ 已解决</span>}
                    {c.active && <span style={{ fontSize: 9.5, color: 'var(--brand-600)' }}>· 讨论中</span>}
                  </div>
                  <div style={{ fontSize: 12, color: c.resolved ? 'var(--fg-tertiary)' : 'rgba(0,0,0,0.85)',
                    lineHeight: 1.5 }}>{c.text}</div>
                </div>
              </button>
            ))}
          </div>
        </div>

        <SCN_MessageRow m={u_pd} time="14:42"
          text="推荐层按新/老客拆，这就对了。@Claude Code 把人群 A 再切一刀 new_A（首次购）vs old_A（有复购），其余层先不动。"
          mention/>

        <SCN_AgentAckCard threadId="T-222" status="thinking"
          text="好。切一下人群 A，更新楼层 4 的数据源绑定，其它不变。预计 40 秒，右侧会原地刷新。"/>

        <SCN_ComposerBar value="@Claude Code 再做一件事：在楼层 5（直播预热）里嵌一个主播人脸网格，按今晚 8 点开播顺序排。"/>
      </div>
    </SCN_ScenarioShell>
  );
}

// ─────────────────────────────────────────────────────────────
// 右栏：手机预览 / 代码切换
// ─────────────────────────────────────────────────────────────
function LP_RightPanel({ mode, setMode, selected, setSelected }) {
  return (
    <>
      <div style={{ padding: '14px 20px 12px', borderBottom: 'var(--border-whisper)',
        background: 'white', display: 'flex', alignItems: 'center', gap: 10 }}>
        <Avatar m={{ initial: 'C', role: 'agent' }} size={28} isAgent/>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{ fontSize: 12.5, fontWeight: 600 }}>Claude Code</span>
            <StatusPill status="running" label="正在渲染"/>
          </div>
          <div className="steve-mono" style={{ marginTop: 2 }}>双11 主会场 H5 · V1.3 · 热更新中</div>
        </div>
      </div>

      {/* Segmented: mobile preview / code */}
      <div style={{ padding: '10px 20px', borderBottom: 'var(--border-whisper)',
        display: 'flex', gap: 0, background: 'white' }}>
        {[
          { id: 'mobile', label: '预览' },
          { id: 'code', label: '代码' },
          { id: 'data', label: '数据绑定' },
        ].map(tab => (
          <button key={tab.id} onClick={() => setMode(tab.id)} style={{
            padding: '5px 12px', background: 'transparent', border: 0,
            borderBottom: mode === tab.id ? '2px solid var(--ink-1000)' : '2px solid transparent',
            color: mode === tab.id ? 'var(--ink-1000)' : 'var(--fg-tertiary)',
            fontSize: 12, fontWeight: mode === tab.id ? 600 : 400,
            cursor: 'pointer', fontFamily: 'var(--font-sans)',
          }}>{tab.label}</button>
        ))}
        <div style={{ flex: 1 }}/>
        <button className="steve-btn sm" style={{ fontSize: 10.5 }}>
          <Icon d={I.bolt} size={10}/> 推送到 staging
        </button>
      </div>

      {/* Preview body */}
      <div style={{ flex: 1, minHeight: 0, overflow: 'auto', background: '#f5f5f4',
        padding: 16, display: 'flex', justifyContent: 'center' }} className="steve-scroll">
        {mode === 'mobile' && <MobilePreview selected={selected} setSelected={setSelected}/>}
        {mode === 'code' && <CodeView/>}
        {mode === 'data' && <DataBindingView/>}
      </div>

      {/* Footer — last action */}
      <div style={{ padding: '10px 20px', borderTop: 'var(--border-whisper)',
        background: 'white', fontSize: 11, color: 'var(--fg-tertiary)',
        display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span className="steve-mono">HMR · 刚刚更新 · v1.3</span>
        <div style={{ display: 'flex', gap: 4 }}>
          <button className="steve-btn sm">扫码看手机</button>
          <button className="steve-btn sm ac">交付 PR</button>
        </div>
      </div>
    </>
  );
}

// ─────────────────────────────────────────────────────────────
// 手机预览 —— 真实绘制的 H5 会场
// ─────────────────────────────────────────────────────────────
function MobilePreview({ selected, setSelected }) {
  return (
    <div style={{
      width: 320, minHeight: 680,
      background: '#141413', borderRadius: 38, padding: 8,
      boxShadow: '0 18px 48px rgba(0,0,0,0.14), 0 2px 8px rgba(0,0,0,0.08)',
      alignSelf: 'flex-start',
    }}>
      <div style={{
        background: 'white', borderRadius: 30, overflow: 'hidden',
        position: 'relative', height: 664,
      }}>
        {/* Status bar */}
        <div style={{ height: 30, display: 'flex', justifyContent: 'space-between',
          alignItems: 'center', padding: '0 18px', fontFamily: 'var(--font-mono)',
          fontSize: 11, color: '#141413', position: 'relative', zIndex: 5,
          background: 'linear-gradient(180deg,#ffe4d4 0%,#ffe4d4 80%,transparent 100%)' }}>
          <span style={{ fontWeight: 600 }}>9:41</span>
          <div style={{ width: 88, height: 20, background: '#141413', borderRadius: 12,
            position: 'absolute', left: '50%', top: 6, transform: 'translateX(-50%)' }}/>
          <span style={{ display: 'flex', gap: 3, alignItems: 'center' }}>
            <span style={{ fontSize: 9 }}>5G</span>
            <span style={{ width: 20, height: 9, border: '1px solid #141413', borderRadius: 2,
              position: 'relative' }}>
              <span style={{ position: 'absolute', inset: 1, right: 4, background: '#141413' }}/>
            </span>
          </span>
        </div>

        <div style={{ height: 634, overflowY: 'auto', overflowX: 'hidden',
          background: 'linear-gradient(180deg,#ffe4d4 0%,#fff2e8 180px,#fafaf8 400px)' }}
          className="steve-scroll">

          {/* Floor 0 — Banner */}
          <LP_Floor id="floor0" label="① Banner" selected={selected} setSelected={setSelected}>
            <div style={{ padding: '4px 14px 18px' }}>
              <div style={{
                height: 160, borderRadius: 14, position: 'relative', overflow: 'hidden',
                background: 'linear-gradient(135deg,#c84830 0%,#d06a3a 45%,#e8955c 100%)',
                boxShadow: '0 4px 14px rgba(200,72,48,0.3)',
              }}>
                {/* Ornamental shapes */}
                <svg viewBox="0 0 300 160" style={{ position: 'absolute', inset: 0 }}>
                  <circle cx="260" cy="30" r="50" fill="rgba(255,255,255,0.1)"/>
                  <circle cx="40" cy="120" r="70" fill="rgba(255,255,255,0.08)"/>
                  <path d="M 0 140 Q 150 100 300 140 L 300 160 L 0 160 Z" fill="rgba(255,255,255,0.12)"/>
                </svg>
                <div style={{ position: 'absolute', top: 26, left: 18, right: 18 }}>
                  <div style={{ fontFamily: 'var(--font-serif)', fontSize: 9,
                    color: 'rgba(255,255,255,0.75)', letterSpacing: '0.3em',
                    textTransform: 'uppercase', marginBottom: 6 }}>
                    DOUBLE 11 · 2026
                  </div>
                  <div style={{ color: 'white', fontSize: 26, fontWeight: 700,
                    letterSpacing: '-0.02em', lineHeight: 1.1 }}>
                    一年一度<br/>
                    <span style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic', fontWeight: 400 }}>一起来囤</span>
                  </div>
                  <div style={{ color: 'rgba(255,255,255,0.88)', fontSize: 11,
                    marginTop: 8, fontFamily: 'var(--font-mono)' }}>
                    11.01 – 11.11 · 分会场 ↓
                  </div>
                </div>
              </div>
            </div>
          </LP_Floor>

          {/* Floor 1 — Seckill with countdown */}
          <LP_Floor id="floor1" label="② 整点秒杀" selected={selected} setSelected={setSelected}>
            <div style={{ padding: '4px 14px 18px' }}>
              <div style={{
                borderRadius: 12, padding: '14px 12px',
                background: 'linear-gradient(100deg,#2b1f18 0%,#4a2e1e 100%)',
                color: 'white',
              }}>
                <div style={{ display: 'flex', alignItems: 'center',
                  justifyContent: 'space-between', marginBottom: 10 }}>
                  <div>
                    <div style={{ fontSize: 14, fontWeight: 700 }}>整点秒杀</div>
                    <div style={{ fontSize: 9.5, opacity: 0.72, fontFamily: 'var(--font-mono)' }}>下一场 20:00</div>
                  </div>
                  {/* Countdown — 56px 加粗（按沈瑾要求） */}
                  <div style={{ display: 'flex', gap: 3, alignItems: 'center',
                    fontFamily: 'var(--font-mono)', fontSize: 18, fontWeight: 700 }}>
                    <span style={{ background: '#d06a3a', padding: '4px 7px', borderRadius: 4 }}>04</span>
                    <span>:</span>
                    <span style={{ background: '#d06a3a', padding: '4px 7px', borderRadius: 4 }}>22</span>
                    <span>:</span>
                    <span style={{ background: '#d06a3a', padding: '4px 7px', borderRadius: 4 }}>18</span>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: 8 }}>
                  {[
                    { t: 'iPhone 17 Pro', p: '¥6999', o: '¥8999' },
                    { t: '戴森吹风', p: '¥1899', o: '¥2990' },
                    { t: '茅台飞天', p: '¥1999', o: '¥2499' },
                  ].map(g => (
                    <div key={g.t} style={{ flex: 1, background: 'white', borderRadius: 8,
                      padding: 7, color: '#141413' }}>
                      <div style={{ height: 44, background: '#f5f5f4', borderRadius: 4, marginBottom: 5 }}/>
                      <div style={{ fontSize: 9, lineHeight: 1.2,
                        overflow: 'hidden', textOverflow: 'ellipsis',
                        whiteSpace: 'nowrap' }}>{g.t}</div>
                      <div style={{ fontSize: 11, fontWeight: 700, color: '#d06a3a',
                        marginTop: 2 }}>{g.p}</div>
                      <div style={{ fontSize: 8, color: '#87857f', textDecoration: 'line-through' }}>{g.o}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </LP_Floor>

          {/* Floor 2 — 满减专区 */}
          <LP_Floor id="floor2" label="③ 满减专区" selected={selected} setSelected={setSelected}>
            <div style={{ padding: '4px 14px 18px' }}>
              <div style={{ display: 'flex', gap: 8 }}>
                {[
                  { t: '满 199 减 30', sub: '日用百货' },
                  { t: '满 399 减 80', sub: '服饰鞋包' },
                  { t: '满 899 减 200', sub: '家电数码' },
                ].map(c => (
                  <div key={c.t} style={{ flex: 1, border: '1px dashed #d06a3a',
                    borderRadius: 8, padding: '10px 6px', textAlign: 'center',
                    background: '#fff8f2' }}>
                    <div style={{ fontSize: 10.5, fontWeight: 700, color: '#d06a3a' }}>{c.t}</div>
                    <div style={{ fontSize: 9, color: '#87857f', marginTop: 3 }}>{c.sub}</div>
                    <div style={{ marginTop: 6, fontSize: 9, color: '#d06a3a',
                      fontFamily: 'var(--font-mono)' }}>立即领 →</div>
                  </div>
                ))}
              </div>
            </div>
          </LP_Floor>

          {/* Floor 3 — 为你推荐 · 绑定人群包 */}
          <LP_Floor id="floor3" label="④ 为你推荐" selected={selected} setSelected={setSelected}
            meta="绑定 new_A / old_A 人群分桶">
            <div style={{ padding: '4px 14px 18px' }}>
              <div style={{ display: 'flex', alignItems: 'baseline',
                justifyContent: 'space-between', margin: '0 2px 10px' }}>
                <div>
                  <div style={{ fontSize: 14, fontWeight: 700, color: '#141413' }}>为你推荐</div>
                  <div style={{ fontSize: 9, color: '#87857f',
                    fontFamily: 'var(--font-mono)' }}>
                    人群：<span style={{ background: '#ffe4d4', padding: '1px 5px',
                      borderRadius: 3, color: '#8e3d18' }}>new_A · 首次购</span>
                  </div>
                </div>
                <div style={{ fontSize: 9.5, color: '#d06a3a' }}>换一批 ↻</div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
                {[
                  { t: '无线耳机 · 续航 36h', p: '¥299' },
                  { t: '保温杯 · 500ml', p: '¥89' },
                  { t: '小家电套装 3 件', p: '¥459' },
                  { t: '零食组合 · 10 款', p: '¥69' },
                ].map((g, i) => (
                  <div key={i} style={{ background: 'white', borderRadius: 10,
                    padding: 8, border: '1px solid rgba(0,0,0,0.05)' }}>
                    <div style={{ height: 80, background:
                      ['#fce8db','#e8f2e8','#f0e8db','#fde8e0'][i],
                      borderRadius: 6, marginBottom: 6, position: 'relative' }}>
                      <div style={{ position: 'absolute', top: 4, left: 4,
                        fontSize: 8, background: 'white', padding: '1px 4px',
                        borderRadius: 2, color: '#d06a3a', fontWeight: 600 }}>
                        {i === 0 ? '首单半价' : i === 2 ? '套装立减' : 'new_A'}
                      </div>
                    </div>
                    <div style={{ fontSize: 10, lineHeight: 1.3, color: '#141413' }}>{g.t}</div>
                    <div style={{ fontSize: 12, fontWeight: 700, color: '#d06a3a',
                      marginTop: 3 }}>{g.p}</div>
                  </div>
                ))}
              </div>
            </div>
          </LP_Floor>

          {/* Floor 4 — 直播预热 */}
          <LP_Floor id="floor4" label="⑤ 直播预热" selected={selected} setSelected={setSelected}>
            <div style={{ padding: '4px 14px 18px' }}>
              <div style={{ background: '#141413', borderRadius: 12,
                padding: '12px 12px 10px', color: 'white' }}>
                <div style={{ display: 'flex', alignItems: 'center',
                  justifyContent: 'space-between', marginBottom: 10 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    <span style={{ width: 6, height: 6, borderRadius: '50%',
                      background: '#d06a3a',
                      animation: 'stevePulse 1.6s ease-in-out infinite' }}/>
                    <span style={{ fontSize: 13, fontWeight: 700 }}>今晚开播</span>
                    <span style={{ fontSize: 9, opacity: 0.6,
                      fontFamily: 'var(--font-mono)' }}>20:00 起</span>
                  </div>
                  <span style={{ fontSize: 9, opacity: 0.55 }}>全部 →</span>
                </div>
                <div style={{ display: 'flex', gap: 8 }}>
                  {[
                    { n: '雪梨', t: '20:00', c: '#d06a3a' },
                    { n: '阿倩', t: '20:30', c: '#1f7a4c' },
                    { n: '小北', t: '21:00', c: '#0075de' },
                    { n: '徐老师', t: '21:30', c: '#a86a1a' },
                  ].map(h => (
                    <div key={h.n} style={{ flex: 1, textAlign: 'center' }}>
                      <div style={{ width: 44, height: 44, borderRadius: '50%',
                        margin: '0 auto',
                        background: `linear-gradient(155deg,${h.c},${h.c}cc)`,
                        border: '2px solid #d06a3a',
                        display: 'grid', placeItems: 'center',
                        fontFamily: 'var(--font-serif)', fontSize: 15,
                        color: 'white', fontWeight: 500 }}>{h.n[0]}</div>
                      <div style={{ fontSize: 9, marginTop: 4 }}>{h.n}</div>
                      <div style={{ fontSize: 8, opacity: 0.55,
                        fontFamily: 'var(--font-mono)' }}>{h.t}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </LP_Floor>

          {/* Floor 5 — 品类导航 */}
          <LP_Floor id="floor5" label="⑥ 品类导航" selected={selected} setSelected={setSelected}>
            <div style={{ padding: '4px 14px 20px' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)',
                gap: 10 }}>
                {['服饰', '美妆', '家电', '食品', '母婴', '数码', '运动', '更多'].map((c, i) => (
                  <div key={c} style={{ textAlign: 'center' }}>
                    <div style={{ width: 40, height: 40, borderRadius: '50%',
                      margin: '0 auto', background:
                        ['#fce8db','#e8f2e8','#e8f0fb','#f8e3e0','#fde8e0','#e8f0fb','#e8f2e8','#f5f5f4'][i],
                      display: 'grid', placeItems: 'center',
                      color: '#141413', fontSize: 14 }}>
                      {['👗','💄','🏠','🍜','🍼','📱','🏃','⋯'][i]}
                    </div>
                    <div style={{ fontSize: 9.5, color: '#141413', marginTop: 4 }}>{c}</div>
                  </div>
                ))}
              </div>
            </div>
          </LP_Floor>

        </div>
      </div>
    </div>
  );
}

// Floor wrapper — click to select + highlight
function LP_Floor({ id, label, meta, selected, setSelected, children }) {
  const isSel = selected === id;
  return (
    <div
      onClick={() => setSelected(id)}
      style={{
        position: 'relative', cursor: 'pointer',
        outline: isSel ? '2px solid #d06a3a' : '2px solid transparent',
        outlineOffset: -2,
      }}>
      {isSel && (
        <div style={{ position: 'absolute', top: 6, right: 10, zIndex: 3,
          background: '#d06a3a', color: 'white',
          fontFamily: 'var(--font-mono)', fontSize: 9, padding: '2px 6px',
          borderRadius: 3, letterSpacing: '0.04em' }}>
          {label}{meta ? ` · ${meta}` : ''}
        </div>
      )}
      {children}
    </div>
  );
}

// Code view — show a slice of the generated tsx
function CodeView() {
  const lines = [
    { n: 1,  t: "// activity/双11/pages/main.tsx" },
    { n: 2,  t: "import { Floor, Banner, SecKill, Coupons, Rec } from '@ops/floors'" },
    { n: 3,  t: "import { useSegment } from '@ops/personalize'" },
    { n: 4,  t: "" },
    { n: 5,  t: "export default function MainPage() {" },
    { n: 6,  t: "  const seg = useSegment({" },
    { n: 7,  t: "    source: 'T-220/人群包',", hi: true },
    { n: 8,  t: "    split: ['new_A', 'old_A', 'B', 'C'],", hi: true },
    { n: 9,  t: "  })" },
    { n: 10, t: "" },
    { n: 11, t: "  return (" },
    { n: 12, t: "    <>" },
    { n: 13, t: "      <Banner kv={assets.banner_v2} />" },
    { n: 14, t: "      <SecKill countdownSize={56} bold />", hi: true },
    { n: 15, t: "      <Coupons tiers={[199, 399, 899]} />" },
    { n: 16, t: "      <Rec segment={seg} rows={2} />", hi: true },
    { n: 17, t: "      <LiveHype date='today' slots={4} />" },
    { n: 18, t: "      <CategoryNav />" },
    { n: 19, t: "    </>" },
    { n: 20, t: "  )" },
    { n: 21, t: "}" },
  ];
  return (
    <div style={{ background: '#141413', borderRadius: 10, padding: '14px 0',
      fontFamily: 'var(--font-mono)', fontSize: 11.5, lineHeight: 1.7,
      width: '100%', alignSelf: 'flex-start', color: '#d6d3cd' }}>
      {lines.map(l => (
        <div key={l.n} style={{
          display: 'flex', padding: '0 14px',
          background: l.hi ? 'rgba(208,106,58,0.12)' : 'transparent',
          borderLeft: l.hi ? '2px solid #d06a3a' : '2px solid transparent',
        }}>
          <span style={{ width: 22, color: '#615d59', flexShrink: 0 }}>{l.n}</span>
          <span style={{ whiteSpace: 'pre' }}>{l.t}</span>
        </div>
      ))}
    </div>
  );
}

// Data binding — show how floors connect to data
function DataBindingView() {
  const bindings = [
    { floor: '① Banner', src: 'wiki/双11/素材包/banner-主kv-v2.png', kind: 'asset' },
    { floor: '② 秒杀', src: 'activity/双11/seckill.yaml', kind: 'config' },
    { floor: '③ 满减', src: 'activity/双11/coupons.yaml', kind: 'config' },
    { floor: '④ 为你推荐', src: 'outputs/segments.csv + T-220 人群包', kind: 'data', hi: true },
    { floor: '⑤ 直播预热', src: 'cms/live-hype.json · 4 主播', kind: 'cms' },
    { floor: '⑥ 品类导航', src: 'cms/categories.yaml', kind: 'cms' },
  ];
  return (
    <div style={{ width: '100%', alignSelf: 'flex-start' }}>
      <div className="steve-chip" style={{ marginBottom: 10 }}>
        楼层 → 数据源绑定
      </div>
      {bindings.map(b => (
        <div key={b.floor} style={{
          padding: '10px 12px', marginBottom: 6,
          background: b.hi ? 'var(--brand-50)' : 'white',
          border: '1px solid', borderColor: b.hi ? 'rgba(208,106,58,0.25)' : 'rgba(0,0,0,0.08)',
          borderRadius: 8,
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center',
            marginBottom: 4 }}>
            <span style={{ fontSize: 12, fontWeight: 500 }}>{b.floor}</span>
            <span className="steve-chip" style={{ fontSize: 9, color: b.hi ? 'var(--brand-600)' : undefined }}>
              {b.kind}
            </span>
          </div>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10.5,
            color: 'var(--fg-secondary)', overflow: 'hidden',
            textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
            {b.src}
          </div>
        </div>
      ))}
    </div>
  );
}

Object.assign(window, { Scenario6_LiveActivity });

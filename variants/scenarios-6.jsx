// Scenario 6 — 直播/活动 H5 页面预览
// 运营让 Claude 把双11 主会场搭出来，右侧工作区直接跑一个移动端预览，
// 群里可以点楼层 comment，Claude 当场改。

const { useState: useStateS6 } = React;

function Scenario6_LivePreview() {
  const u_me = { id: 'u_me', initial: '林', color: '#d06a3a', name: '林远' };
  const u_pd = { id: 'u_pd', initial: '叶', color: '#1f7a4c', name: '叶楠' };
  const u_ux = { id: 'u_ux', initial: '沈', color: '#a86a1a', name: '沈瑾' };
  const [floor, setFloor] = useStateS6('f3');

  return (
    <SCN_ScenarioShell
      chatId="squad"
      leftHint="活动 H5 · 可视化搭建"
      title="双11 主会场 H5"
      sub="叶楠 · 沈瑾 · 林远 · Claude Code"
      members={[u_pd, u_ux, u_me, { id: 'agent', role: 'agent' }]}
      rightPanel={<LivePreview floor={floor} setFloor={setFloor}/>}
    >
      <div style={{ padding: '18px 28px 24px', display: 'flex', flexDirection: 'column', gap: 14 }}>

        <SCN_MessageRow m={u_pd} time="14:30"
          text="@Claude Code 把双11 主会场 H5 先搭出来。参考上周楼层结构，素材用 wiki/双11/素材包里的。楼层 3「为你推荐」绑上之前跑出来的人群。"
          mention/>

        <SCN_AgentAckCard threadId="T-222" status="running"
          text="好的。按 6 楼层搭：Banner / 秒杀 / 满减 / 为你推荐 / 直播预热 / 品类导航。右侧工作区直接跑 H5 预览，你们点楼层可以 review。"/>

        <SCN_ToolCallCard tool="Read" summary="wiki/双11/素材包/ · 24 图 + 6 文案"
          files={['素材包/banner-主KV.png', '素材包/秒杀-bg.png', '素材包/copy.md']}
          duration="3s" threadId="T-222"/>

        <SCN_ToolCallCard tool="Write" summary="生成 activity/双11/pages/main.tsx"
          files={['pages/main.tsx · 312 行', 'pages/floors/*.tsx · 6 个楼层']}
          duration="2m 14s" threadId="T-222"/>

        {/* Inline comment on floor */}
        <div style={{ display: 'flex', gap: 10 }}>
          <Avatar m={u_ux} size={28}/>
          <div style={{ flex: 1 }}>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 8, marginBottom: 4 }}>
              <span style={{ fontSize: 12.5, fontWeight: 500 }}>沈瑾</span>
              <span className="steve-chip" style={{ fontSize: 9 }}>评论 · 楼层 3</span>
              <span className="steve-mono" style={{ fontSize: 10.5 }}>14:36</span>
            </div>
            <div style={{ border: '1px solid rgba(0,0,0,0.08)', borderLeft: '2px solid var(--brand-500)',
              borderRadius: 0, padding: '10px 14px', background: '#fafafa' }}>
              <div style={{ fontSize: 11, color: 'var(--fg-tertiary)', marginBottom: 6,
                fontFamily: 'var(--font-mono)' }}>
                › floors/floor3-for-you.tsx · 为你推荐
              </div>
              <div style={{ fontSize: 13, lineHeight: 1.6 }}>
                商品卡间距太紧了，改成 12px。另外夜猫子人群的主色偏暖了，换深紫（#4a2f5e）试试。
              </div>
            </div>
          </div>
        </div>

        <SCN_AgentAckCard threadId="T-222" status="running"
          text="收到。间距已改；夜猫子人群配色换深紫。右侧预览正在热更新。"/>

        <SCN_MessageRow m={u_pd} time="14:38"
          text="楼层 5「直播预热」需要加倒计时，10/31 20:00 开播。另外直播卡片要能点进去看完整直播列表。"/>

        <SCN_AgentAckCard threadId="T-222" status="thinking"
          text="明白。倒计时用 wiki 里的直播时间数据源，不写死。直播列表页复用上周 T-215 的组件。"/>

        <SCN_ComposerBar value="楼层顺序能不能调？秒杀放到满减后面，用户先看到价格锚再看折扣。"/>
      </div>
    </SCN_ScenarioShell>
  );
}

// ─────────────────────────────────────────────────────────────
// 右侧：设备预览 + 楼层大纲
// ─────────────────────────────────────────────────────────────
function LivePreview({ floor, setFloor }) {
  const floors = [
    { id: 'f1', name: 'Banner · 主 KV',      kind: 'banner' },
    { id: 'f2', name: '秒杀倒计时',           kind: 'seckill' },
    { id: 'f3', name: '为你推荐 · 人群分桶',  kind: 'foryou', bound: '人群包 A/B/C' },
    { id: 'f4', name: '满减楼层',             kind: 'coupon' },
    { id: 'f5', name: '直播预热',             kind: 'live' },
    { id: 'f6', name: '品类导航',             kind: 'cat' },
  ];

  return (
    <>
      <div style={{ padding: '14px 20px 12px', borderBottom: 'var(--border-whisper)',
        background: 'white', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <Avatar m={{ initial: 'C', role: 'agent' }} size={28} isAgent/>
          <div>
            <div style={{ fontSize: 12.5, fontWeight: 600 }}>主会场 H5 · 预览</div>
            <div className="steve-mono" style={{ marginTop: 1 }}>localhost:3000 · 热更新</div>
          </div>
        </div>
        <div style={{ display: 'flex', gap: 4 }}>
          <button className="steve-btn sm pr" style={{ padding: '3px 8px', fontSize: 10 }}>移动</button>
          <button className="steve-btn sm" style={{ padding: '3px 8px', fontSize: 10 }}>桌面</button>
        </div>
      </div>

      {/* Phone preview */}
      <div style={{ flex: 1, minHeight: 0, display: 'flex', gap: 12,
        padding: '18px 14px 14px', overflow: 'hidden' }}>
        <div style={{ flex: '0 0 210px', display: 'flex', flexDirection: 'column',
          alignItems: 'center' }}>
          <div style={{ width: 200, height: 560,
            borderRadius: 28, background: '#141413',
            padding: 8, boxShadow: '0 8px 24px rgba(0,0,0,0.18), 0 2px 6px rgba(0,0,0,0.08)' }}>
            <div style={{ width: '100%', height: '100%', borderRadius: 22,
              background: 'white', overflow: 'hidden', position: 'relative' }}>
              {/* status bar */}
              <div style={{ height: 22, background: 'white', display: 'flex',
                justifyContent: 'space-between', alignItems: 'center',
                padding: '0 14px', fontSize: 9, fontFamily: 'var(--font-mono)',
                color: '#141413' }}>
                <span>9:41</span>
                <span>●●● 📶 ⚡</span>
              </div>
              {/* H5 content */}
              <div style={{ height: 'calc(100% - 22px)', overflow: 'auto' }}
                className="steve-scroll">
                <PhoneFloor kind="banner" active={floor==='f1'}/>
                <PhoneFloor kind="seckill" active={floor==='f2'}/>
                <PhoneFloor kind="foryou" active={floor==='f3'}/>
                <PhoneFloor kind="coupon" active={floor==='f4'}/>
                <PhoneFloor kind="live" active={floor==='f5'}/>
                <PhoneFloor kind="cat" active={floor==='f6'}/>
              </div>
            </div>
          </div>
          <div className="steve-mono" style={{ marginTop: 10, fontSize: 10 }}>
            iPhone 14 · 390×844
          </div>
        </div>

        {/* Floor outline */}
        <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column',
          background: 'white', border: 'var(--border-whisper)', borderRadius: 8,
          overflow: 'hidden' }}>
          <div style={{ padding: '10px 12px',
            borderBottom: 'var(--border-whisper)',
            display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span className="steve-chip" style={{ fontSize: 9.5 }}>楼层大纲</span>
            <span className="steve-mono" style={{ fontSize: 10 }}>6 层 · 已保存</span>
          </div>
          <div style={{ flex: 1, overflow: 'auto' }} className="steve-scroll">
            {floors.map((f, i) => (
              <button key={f.id} onClick={() => setFloor(f.id)} style={{
                width: '100%', padding: '10px 12px', border: 'none',
                background: floor === f.id ? 'var(--brand-50)' : 'transparent',
                borderLeft: floor === f.id ? '2px solid var(--brand-500)' : '2px solid transparent',
                borderBottom: '1px solid rgba(0,0,0,0.04)',
                textAlign: 'left', cursor: 'pointer', display: 'block' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between',
                  alignItems: 'baseline', marginBottom: 2 }}>
                  <span style={{ fontSize: 11.5, fontWeight: 500,
                    color: floor === f.id ? 'var(--brand-700)' : 'rgba(0,0,0,0.82)' }}>
                    {i+1}. {f.name}
                  </span>
                  {f.bound && (
                    <span style={{ fontSize: 9, color: 'var(--brand-600)',
                      fontFamily: 'var(--font-mono)' }}>●</span>
                  )}
                </div>
                {f.bound && (
                  <div className="steve-mono" style={{ fontSize: 9.5,
                    color: 'var(--fg-tertiary)' }}>
                    绑定 · {f.bound}
                  </div>
                )}
              </button>
            ))}
          </div>
          <div style={{ padding: '10px 12px', borderTop: 'var(--border-whisper)',
            display: 'flex', gap: 6 }}>
            <button className="steve-btn sm" style={{ flex: 1, justifyContent: 'center' }}>
              + 楼层
            </button>
            <button className="steve-btn sm pr" style={{ flex: 1, justifyContent: 'center' }}>
              发布到 UAT
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

// Mini phone floor renderers — crude but recognizable
function PhoneFloor({ kind, active }) {
  const ring = active ? { outline: '2px solid var(--brand-500)', outlineOffset: -2 } : {};
  if (kind === 'banner') {
    return (
      <div style={{ height: 120, position: 'relative', ...ring,
        background: 'linear-gradient(135deg,#b53333,#6e1a1a)',
        padding: 14, color: 'white' }}>
        <div style={{ fontFamily: 'var(--font-serif)', fontSize: 22, fontWeight: 600,
          lineHeight: 1.1, letterSpacing: '-0.02em' }}>双11<br/>主会场</div>
        <div style={{ fontSize: 9, marginTop: 6, opacity: 0.85,
          fontFamily: 'var(--font-mono)' }}>10.31 20:00 开抢</div>
        <div style={{ position: 'absolute', right: 14, bottom: 10,
          display: 'flex', gap: 3 }}>
          {[1,2,3].map(i => (
            <div key={i} style={{ width: 22, height: 28,
              background: 'rgba(255,255,255,0.18)', borderRadius: 3 }}/>
          ))}
        </div>
      </div>
    );
  }
  if (kind === 'seckill') {
    return (
      <div style={{ padding: 10, borderBottom: '1px solid #f0f0ee', ...ring }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
          <span style={{ fontSize: 11, fontWeight: 600, color: '#b53333' }}>⚡ 秒杀</span>
          <span style={{ fontSize: 8, fontFamily: 'var(--font-mono)', color: '#b53333' }}>02:34:18</span>
        </div>
        <div style={{ display: 'flex', gap: 4, overflow: 'hidden' }}>
          {[0,1,2].map(i => (
            <div key={i} style={{ flex: 1, minWidth: 0 }}>
              <div style={{ aspectRatio: '1', background: '#f5f5f4',
                borderRadius: 3, marginBottom: 3 }}/>
              <div style={{ height: 5, width: '80%', background: '#e0e0dd', borderRadius: 1 }}/>
              <div style={{ fontSize: 9, color: '#b53333', fontWeight: 600, marginTop: 2 }}>
                ¥{29+i*10}
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }
  if (kind === 'foryou') {
    return (
      <div style={{ padding: '10px 10px 12px',
        background: active ? '#fbf3ed' : '#faf7f3',
        borderBottom: '1px solid #f0f0ee', ...ring }}>
        <div style={{ display: 'flex', justifyContent: 'space-between',
          alignItems: 'baseline', marginBottom: 6 }}>
          <span style={{ fontSize: 11, fontWeight: 600 }}>为你推荐</span>
          <span style={{ fontSize: 7.5, fontFamily: 'var(--font-mono)',
            color: '#8e3d18', background: '#fbece2', padding: '1px 4px', borderRadius: 3 }}>
            人群 A · 夜猫子
          </span>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 4 }}>
          {[0,1,2,3].map(i => (
            <div key={i} style={{ background: 'white', borderRadius: 3,
              border: '1px solid #f0f0ee', padding: 4 }}>
              <div style={{ aspectRatio: '1.3', background: '#f0ebe6',
                borderRadius: 2 }}/>
              <div style={{ height: 4, width: '70%', background: '#d0cbc5',
                borderRadius: 1, marginTop: 3 }}/>
              <div style={{ fontSize: 8, color: '#b53333', fontWeight: 600,
                marginTop: 2 }}>¥{128+i*40}</div>
            </div>
          ))}
        </div>
      </div>
    );
  }
  if (kind === 'coupon') {
    return (
      <div style={{ padding: 10, borderBottom: '1px solid #f0f0ee', ...ring }}>
        <div style={{ fontSize: 11, fontWeight: 600, marginBottom: 6 }}>满减</div>
        <div style={{ display: 'flex', gap: 4 }}>
          {[[100,20],[300,60],[500,120]].map(([a,b]) => (
            <div key={a} style={{ flex: 1, border: '1px dashed #d06a3a',
              borderRadius: 3, padding: '4px 2px', textAlign: 'center',
              background: '#fffbf7' }}>
              <div style={{ fontSize: 11, color: '#d06a3a', fontWeight: 700,
                fontFamily: 'var(--font-mono)' }}>-¥{b}</div>
              <div style={{ fontSize: 7.5, color: '#8e3d18' }}>满 ¥{a}</div>
            </div>
          ))}
        </div>
      </div>
    );
  }
  if (kind === 'live') {
    return (
      <div style={{ padding: 10, borderBottom: '1px solid #f0f0ee', ...ring }}>
        <div style={{ display: 'flex', justifyContent: 'space-between',
          alignItems: 'baseline', marginBottom: 6 }}>
          <span style={{ fontSize: 11, fontWeight: 600 }}>直播预热</span>
          <span style={{ fontSize: 8, color: '#b53333',
            fontFamily: 'var(--font-mono)' }}>● 3 场今晚开播</span>
        </div>
        <div style={{ position: 'relative', aspectRatio: '16/9',
          background: 'linear-gradient(135deg,#3a1f4e,#6e3a8f)', borderRadius: 4,
          overflow: 'hidden' }}>
          <div style={{ position: 'absolute', top: 4, left: 4, background: '#b53333',
            color: 'white', fontSize: 7, padding: '1px 4px', borderRadius: 2,
            fontFamily: 'var(--font-mono)' }}>LIVE</div>
          <div style={{ position: 'absolute', bottom: 6, left: 6, right: 6,
            color: 'white' }}>
            <div style={{ fontSize: 10, fontWeight: 600 }}>林姐严选 · 零食专场</div>
            <div style={{ fontSize: 7.5, opacity: 0.85,
              fontFamily: 'var(--font-mono)', marginTop: 1 }}>
              倒计时 05:22:17
            </div>
          </div>
        </div>
      </div>
    );
  }
  if (kind === 'cat') {
    return (
      <div style={{ padding: 10, borderBottom: '1px solid #f0f0ee', ...ring }}>
        <div style={{ fontSize: 11, fontWeight: 600, marginBottom: 6 }}>品类</div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 6 }}>
          {['食品','美妆','家电','服饰','母婴','数码','日用','图书','运动','鲜食'].map(c => (
            <div key={c} style={{ textAlign: 'center' }}>
              <div style={{ width: '100%', aspectRatio: '1',
                background: '#f5f5f4', borderRadius: '50%', marginBottom: 2 }}/>
              <div style={{ fontSize: 7.5, color: '#615d59' }}>{c}</div>
            </div>
          ))}
        </div>
      </div>
    );
  }
  return null;
}

Object.assign(window, { Scenario6_LivePreview });

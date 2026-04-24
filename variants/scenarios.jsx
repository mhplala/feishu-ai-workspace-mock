// 五个业务场景的专属 screen
// 每一个都是一张完整的工作台画面，聚焦一个运营场景的完整链路。
// 1) 双11 会场活动配置（T-219 + T-220）
// 2) 高价值用户数据挖掘（T-220 主视角）
// 3) 产品 Demo · 会员订阅（T-218，blocked 状态）
// 4) 运营知识沉淀 · wiki（T-215，done 自动化样本）
// 5) 新客首单券策略 A/B 部署（T-214，策略部署样本）

const { useState: useStateS } = React;

// ─────────────────────────────────────────────────────────────
// 通用骨架：左侧群列表 collapsed，中间主内容，右侧 agent 工作区
// 每个场景传入 title/sub/children 决定主体
// ─────────────────────────────────────────────────────────────
function SCN_ScenarioShell({ chatId, title, sub, members, leftHint, children, rightPanel }) {
  const M = window.MOCK;
  return (
    <div style={{
      width: 1440, height: 900, background: '#ffffff',
      display: 'grid', gridTemplateColumns: '240px 1fr 420px',
      fontFamily: 'var(--font-sans)', color: 'var(--fg-primary)',
      border: 'var(--border-whisper)', overflow: 'hidden',
    }}>
      {/* LEFT — full chat list, unified with variants A/B/C */}
      <aside style={{ background: '#ffffff', borderRight: 'var(--border-whisper)',
        display: 'flex', flexDirection: 'column', minWidth: 0 }}>
        <div style={{ padding: '18px 16px 12px', borderBottom: 'var(--border-whisper)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
            <div style={{ width: 28, height: 28, borderRadius: 6, background: 'var(--ink-1000)',
              color: 'white', display: 'grid', placeItems: 'center',
              fontFamily: 'var(--font-serif)', fontWeight: 500, fontSize: 14,
              letterSpacing: '-0.01em' }}>飞</div>
            <div style={{ minWidth: 0, flex: 1 }}>
              <div style={{ fontFamily: 'var(--font-serif)', fontSize: 13.5, fontWeight: 500,
                letterSpacing: '-0.01em' }}>飞书 <em style={{ color: 'var(--brand-500)', fontStyle: 'italic', fontWeight: 400 }}>AI</em> 工作台</div>
              <div className="steve-chip" style={{ marginTop: 1, fontSize: 9 }}>{leftHint}</div>
            </div>
          </div>
          <div style={{ position: 'relative' }}>
            <div style={{ position: 'absolute', left: 9, top: '50%', transform: 'translateY(-50%)',
              color: 'var(--fg-tertiary)', display: 'flex' }}><Icon d={I.search} size={13}/></div>
            <input placeholder="搜索群聊或派活给 Claude…" style={{
              width: '100%', height: 28, padding: '0 10px 0 28px', fontSize: 11,
              border: '1px solid rgba(0,0,0,.1)', borderRadius: 5, background: '#fff',
              outline: 'none', color: 'var(--fg-primary)',
            }}/>
          </div>
        </div>

        <div className="steve-scroll" style={{ flex: 1, overflow: 'auto' }}>
          {M.chats.map(c => (
            <button key={c.id} style={{
              width: '100%', textAlign: 'left', padding: '9px 16px',
              background: c.id === chatId ? 'rgba(208,106,58,0.06)' : 'transparent',
              borderLeft: c.id === chatId ? '2px solid var(--brand-500)' : '2px solid transparent',
              border: 'none', borderBottom: '1px solid rgba(0,0,0,.04)',
              cursor: 'pointer', display: 'block', color: 'inherit',
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 2 }}>
                <span style={{ fontSize: 12, fontWeight: c.unread ? 600 : 500,
                  color: 'rgba(0,0,0,.92)', overflow: 'hidden', textOverflow: 'ellipsis',
                  whiteSpace: 'nowrap', maxWidth: 150 }}>
                  {c.name}
                </span>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: 9.5, color: 'var(--fg-tertiary)' }}>{c.time}</span>
              </div>
              <div style={{ fontSize: 10.5, color: 'var(--fg-tertiary)',
                overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
                lineHeight: 1.4 }}>{c.preview}</div>
              {c.unread > 0 && (
                <div style={{ marginTop: 2, display: 'inline-block',
                  fontFamily: 'var(--font-mono)', fontSize: 9.5, color: 'var(--brand-600)' }}>
                  · {c.unread} new
                </div>
              )}
            </button>
          ))}
        </div>

        <div style={{ padding: '10px 16px', borderTop: 'var(--border-whisper)',
          display: 'flex', alignItems: 'center', gap: 10 }}>
          <Avatar m={M.currentUser} size={24}/>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: 11.5, fontWeight: 500 }}>林远</div>
            <div className="steve-chip" style={{ fontSize: 9 }}>design · 在线</div>
          </div>
        </div>
      </aside>

      {/* Main */}
      <main style={{ display: 'flex', flexDirection: 'column', minWidth: 0, background: 'white' }}>
        <header style={{ padding: '18px 28px 14px', borderBottom: 'var(--border-whisper)',
          display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: 16 }}>
          <div style={{ minWidth: 0 }}>
            <div className="steve-chip" style={{ marginBottom: 6 }}>{leftHint}</div>
            <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 24, fontWeight: 500,
              letterSpacing: '-0.018em', margin: 0, fontVariationSettings: '"opsz" 144' }}>
              {title}
            </h2>
            <p style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic',
              fontSize: 13, color: 'var(--fg-tertiary)', margin: '4px 0 0' }}>{sub}</p>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            {members && (
              <div style={{ display: 'flex', marginRight: 4 }}>
                {members.map((m, i) => (
                  <div key={m.id} style={{ marginLeft: i === 0 ? 0 : -6 }}>
                    <Avatar m={m} size={24} isAgent={m.role === 'agent'}/>
                  </div>
                ))}
              </div>
            )}
            <button className="steve-btn sm">话题 7</button>
            <button className="steve-btn sm">成员</button>
            <button className="steve-btn sm pr">派活给 Claude</button>
          </div>
        </header>
        <div style={{ flex: 1, overflow: 'auto', minHeight: 0 }} className="steve-scroll">
          {children}
        </div>
      </main>

      {/* Right agent workspace */}
      <aside style={{ borderLeft: 'var(--border-whisper)', background: '#fafafa',
        display: 'flex', flexDirection: 'column', minHeight: 0 }}>
        {rightPanel}
      </aside>
    </div>
  );
}

// Right panel — Claude agent status card (shared)
function SCN_AgentStatusPanel({ status, task, steps, files, terminal, note }) {
  return (
    <>
      <div style={{ padding: '16px 20px 14px', borderBottom: 'var(--border-whisper)',
        display: 'flex', alignItems: 'center', gap: 10, background: 'white' }}>
        <Avatar m={{ initial: 'C', role: 'agent' }} size={32} isAgent/>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{ fontSize: 13, fontWeight: 600 }}>Claude Code</span>
            <StatusPill status={status}/>
          </div>
          <div className="steve-mono" style={{ marginTop: 2 }}>当前任务 · {task}</div>
        </div>
      </div>

      {steps && (
        <div style={{ padding: '16px 20px', borderBottom: 'var(--border-whisper)' }}>
          <div className="steve-chip" style={{ marginBottom: 10 }}>执行步骤</div>
          {steps.map((s, i) => (
            <div key={i} style={{ display: 'flex', gap: 10, padding: '6px 0',
              alignItems: 'flex-start' }}>
              <div style={{ marginTop: 3, flexShrink: 0 }}>
                {s.done ? (
                  <div style={{ width: 14, height: 14, borderRadius: '50%',
                    background: 'var(--success-500)', color: 'white',
                    display: 'grid', placeItems: 'center' }}>
                    <Icon d={I.check} size={9} stroke={2.5}/>
                  </div>
                ) : s.current ? (
                  <div style={{ width: 14, height: 14, borderRadius: '50%',
                    border: '1.5px solid var(--brand-500)',
                    position: 'relative' }}>
                    <div style={{ position: 'absolute', top: 2, left: 2, right: 2, bottom: 2,
                      borderRadius: '50%', background: 'var(--brand-500)',
                      animation: 'stevePulse 1.6s ease-in-out infinite' }}/>
                  </div>
                ) : (
                  <div style={{ width: 14, height: 14, borderRadius: '50%',
                    border: '1.5px solid rgba(0,0,0,0.15)' }}/>
                )}
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 12.5,
                  color: s.done ? 'var(--fg-secondary)' : 'rgba(0,0,0,0.92)',
                  textDecoration: s.done ? 'line-through' : 'none',
                  textDecorationColor: 'rgba(0,0,0,0.2)' }}>{s.label}</div>
                {s.duration && (
                  <div className="steve-mono" style={{ fontSize: 10.5, marginTop: 1 }}>{s.duration}</div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {files && (
        <div style={{ padding: '16px 20px', borderBottom: 'var(--border-whisper)' }}>
          <div className="steve-chip" style={{ marginBottom: 10 }}>产出物</div>
          {files.map((f, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 8,
              padding: '6px 0', fontSize: 12, fontFamily: 'var(--font-mono)' }}>
              <Icon d={I.file} size={13}/>
              <span style={{ flex: 1, minWidth: 0, overflow: 'hidden',
                textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{f.path}</span>
              {f.delta && (
                <span style={{ color: 'var(--success-500)', fontSize: 10 }}>+{f.delta}</span>
              )}
            </div>
          ))}
        </div>
      )}

      {terminal && (
        <div style={{ padding: '16px 20px', borderBottom: 'var(--border-whisper)',
          flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column' }}>
          <div className="steve-chip" style={{ marginBottom: 10 }}>实时终端</div>
          <div style={{ background: '#141413', borderRadius: 8, padding: 12,
            fontFamily: 'var(--font-mono)', fontSize: 11, lineHeight: 1.7,
            flex: 1, overflow: 'auto', minHeight: 180 }} className="steve-scroll">
            {terminal.map((l, i) => {
              const color = l.kind === 'ok' ? '#6bbf8e'
                : l.kind === 'warn' ? '#d9a84e'
                : l.kind === 'err' ? '#e87878'
                : l.kind === 'cmd' ? '#fafaf8'
                : '#87857f';
              return (
                <div key={i} style={{ color, whiteSpace: 'pre-wrap',
                  overflowWrap: 'anywhere' }}>
                  <span style={{ color: '#615d59', marginRight: 8 }}>{l.t}</span>
                  {l.text}
                </div>
              );
            })}
            <div style={{ color: '#fafaf8' }}>
              <span style={{ color: '#615d59', marginRight: 8 }}>—</span>
              <span>$ </span><span className="steve-cursor"/>
            </div>
          </div>
        </div>
      )}

      {note && (
        <div style={{ padding: '14px 20px', background: 'var(--brand-50)',
          borderTop: '1px solid rgba(208,106,58,0.15)',
          fontSize: 12, color: 'var(--brand-700)', lineHeight: 1.55 }}>
          <b style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic' }}>Claude 的提示：</b> {note}
        </div>
      )}
    </>
  );
}

// ═════════════════════════════════════════════════════════════
// 1 · 双11 会场活动配置（多人派活 + 并行任务）
// ═════════════════════════════════════════════════════════════
function Scenario1_Shuang11() {
  const M = window.MOCK;
  const members = M.scenarios.squad.members.slice(0, 5);
  const byId = Object.fromEntries(members.map(m => [m.id, m]));

  return (
    <SCN_ScenarioShell
      chatId="squad"
      leftHint="活动 · 3 天内上线"
      title="双11 会场活动配置"
      sub="5 人 · 含 Claude Code · 下周一 UAT"
      members={members}
      rightPanel={
        <SCN_AgentStatusPanel
          status="running"
          task="T-220 · 人群挖掘 + T-219 · 楼层配置（并行）"
          steps={[
            { label: '跑 RFM 基础 SQL（4.2 亿行）', done: true, duration: '1m 38s' },
            { label: 'K-Means 聚类（轮廓系数 0.62）', done: true, duration: '1m 7s' },
            { label: '写入 wiki/双11/人群包.md', done: true, duration: '22s' },
            { label: '绑定楼层 3 的人群分桶', current: true },
            { label: '算券门槛 ROI ≥ 2.3', },
            { label: '提交 PR · 等叶楠 review', },
          ]}
          files={[
            { path: 'queries/rfm_base.sql', delta: 42 },
            { path: 'wiki/双11/人群包.md', delta: 186 },
            { path: 'activity/双11/floors.json', delta: 86 },
          ]}
          note="人群 A「夜猫子囤货党」规模过大（1820 万），建议拆新老客再定券门槛——我已在 T-219 里预留字段。"
        />
      }
    >
      <div style={{ padding: '18px 28px 24px', display: 'flex', flexDirection: 'column', gap: 14 }}>

        {/* 多人派活条 */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <SCN_MessageRow m={byId.u_pd} time="14:05"
            text="双11 会场下周一要走 UAT，楼层 3「为你推荐」要按人群分桶。数据源能不能挖一下？"/>

          <SCN_MessageRow m={byId.u_me} time="14:06"
            text="@Claude Code 从 user_behavior 表取最近 90 天订单，按 RFM 聚类。目标：拿出 3-5 个高潜人群，每群给画像 + 建议商品类目。结果写 wiki/双11/人群包.md。"
            mention/>

          <SCN_AgentAckCard threadId="T-220" status="thinking"
            text="收到。分四步：RFM 分 → K-Means → 生成画像 → 写入 wiki。过程记在话题串，完成后 @叶楠。"/>

          <SCN_ToolCallCard tool="Bash" summary='hive -e "SELECT … FROM user_behavior" · 4.2 亿行'
            files={['queries/rfm_base.sql · 42 行', 'outputs/rfm_scored.parquet · 4.18 亿 行']}
            duration="1m 38s" threadId="T-220"/>

          <SCN_MessageRow m={byId.u_ux} time="14:10"
            text="人群出来之后，我需要给每个人群配一个主视觉色和 slogan。@Claude Code 顺手想 3 个方向。"
            mention/>

          <SCN_AgentAckCard threadId="T-221" status="queued"
            text="沈瑾的视觉 brief 已进队列（T-221），等人群包跑完我接上。"/>

          <SCN_ThinkingSummaryCard threadId="T-220"
            text="有意思：中客单价人群（R=15d, F=6, M=480）在「小家电+零食」交叉购买上明显高于平均。另有一批「只买低价」的价格敏感用户集中在凌晨下单。"
            ticks={['K-Means k=5，轮廓系数 0.62', '剔除 1.2% 异常样本（退款率 > 40%）', '用购物车共现图校验类目关联']}/>

          <SCN_CodeDiffCard threadId="T-220" status="ready"
            title="3 个高潜人群 + 配套活动建议"
            files={4} additions={186} deletions={0} branch="wiki/双11-人群包"
            reviewer={byId.u_pd}
            preview={[
              { type: 'path', text: 'wiki/双11/人群包.md' },
              { type: '+', text: '## A · 夜猫子囤货党（12.3%，1,820 万人）' },
              { type: '+', text: '  - 画像：凌晨 0-2 点下单，客单 ¥180，偏好零食/日用' },
              { type: '+', text: '  - 建议：22 点预热券 + 凌晨秒杀楼层 + 3 件包邮' },
              { type: '+', text: '## B · 小家电升级族（8.7%，1,290 万人）' },
              { type: '+', text: '  - 画像：近 30d 买过小家电，关联零食/清洁' },
              { type: '+', text: '  - 建议：套装满减 + 以旧换新入口前置' },
            ]}/>

          <SCN_MessageRow m={byId.u_pd} time="14:22"
            text="人群 A 太大了，切一下「新客 vs 老客」。另外帮我把 A 的券门槛算一版：ROI 不低于 2.3。"/>

          <SCN_AgentTyping/>
        </div>

        <SCN_ComposerBar value="@Claude Code 人群 A 按新老客拆，券门槛扫一遍 ROI >= 2.3 的方案，三组就好。"/>
      </div>
    </SCN_ScenarioShell>
  );
}

// ═════════════════════════════════════════════════════════════
// 2 · 高价值用户数据挖掘（Claude 作为数据分析师）
// ═════════════════════════════════════════════════════════════
function Scenario2_Mining() {
  const M = window.MOCK;
  const u_me = { id: 'u_me', initial: '林', color: '#d06a3a' };
  const u_cfo = { id: 'u_cfo', initial: '陈', color: '#0075de' };

  return (
    <SCN_ScenarioShell
      chatId="mining"
      leftHint="数据 · 私聊 + 2 人旁观"
      title="高价值用户数据挖掘"
      sub="林远 · Claude Code · 叶楠/陈哲 旁观"
      members={[u_me, u_cfo, { id: 'agent', role: 'agent' }]}
      rightPanel={
        <SCN_AgentStatusPanel
          status="done"
          task="T-220 · 已完成 · 等 review"
          steps={[
            { label: '扫描订单表（4.2 亿行）', done: true, duration: '1m 38s' },
            { label: 'RFM 分 + 聚类', done: true, duration: '1m 7s' },
            { label: '画像 + 类目偏好校验', done: true, duration: '22s' },
            { label: '写入 wiki 并 @叶楠', done: true, duration: '1s' },
          ]}
          files={[
            { path: 'outputs/segments.csv', delta: 5 },
            { path: 'outputs/rfm_scored.parquet', delta: '41.8M' },
            { path: 'wiki/双11/人群包.md', delta: 186 },
          ]}
          terminal={M.terminal.slice(0, 8)}
          note="聚类 k=5 时轮廓系数最高（0.62）。如果后续做定向投放，建议把「凌晨囤货党」单独切一桶，它和其他簇的购物时间几乎没重叠。"
        />
      }
    >
      <div style={{ padding: '18px 28px 24px', display: 'flex', flexDirection: 'column', gap: 14 }}>

        <SCN_MessageRow m={u_me} time="13:40"
          text="@Claude Code 帮我挖一下：过去 90 天客单价 > ¥300，且最近 30 天有活跃的用户，做 RFM 聚类。我想找 3-5 个可投放人群。"
          mention/>

        <SCN_AgentAckCard threadId="T-220" status="thinking"
          text="已接手。先用过去 90 天的订单数据算 RFM，然后试 k=3~7 找最优聚类。预计 3 分钟内有初步结果。"/>

        <div style={{ display: 'flex', gap: 10 }}>
          <Avatar m={{ initial: 'C', role: 'agent' }} size={28} isAgent/>
          <div style={{ flex: 1, border: 'var(--border-whisper)', borderRadius: 10,
            background: 'white', padding: '14px 16px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center',
              marginBottom: 10 }}>
              <span style={{ fontSize: 12.5, fontWeight: 500 }}>聚类结果 · 可视化</span>
              <StatusPill status="done"/>
            </div>
            {/* RFM scatter-ish visual */}
            <svg viewBox="0 0 520 200" style={{ width: '100%', height: 180 }}>
              <defs>
                <pattern id="grid1" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(0,0,0,0.04)" strokeWidth="1"/>
                </pattern>
              </defs>
              <rect width="520" height="200" fill="url(#grid1)"/>
              {/* axis */}
              <line x1="30" y1="10" x2="30" y2="180" stroke="rgba(0,0,0,0.15)"/>
              <line x1="30" y1="180" x2="510" y2="180" stroke="rgba(0,0,0,0.15)"/>
              <text x="14" y="18" fontFamily="var(--font-mono)" fontSize="9" fill="#87857f">M</text>
              <text x="500" y="195" fontFamily="var(--font-mono)" fontSize="9" fill="#87857f">F →</text>
              {/* cluster A - night shoppers */}
              {[[60,140],[80,125],[95,130],[110,115],[125,122],[140,110],[155,130]].map((p,i)=>(
                <circle key={'a'+i} cx={p[0]} cy={p[1]} r={5} fill="#d06a3a" opacity="0.7"/>
              ))}
              <text x="90" y="160" fontFamily="var(--font-mono)" fontSize="10" fill="#8e3d18">A · 夜猫子 (1.82M)</text>
              {/* cluster B - small appliance */}
              {[[220,80],[240,65],[260,75],[280,55],[300,68],[320,48],[340,60]].map((p,i)=>(
                <circle key={'b'+i} cx={p[0]} cy={p[1]} r={5} fill="#1f7a4c" opacity="0.7"/>
              ))}
              <text x="240" y="105" fontFamily="var(--font-mono)" fontSize="10" fill="#0f5131">B · 小家电升级 (1.29M)</text>
              {/* cluster C - premium */}
              {[[400,35],[420,22],[440,30],[460,15],[475,28]].map((p,i)=>(
                <circle key={'c'+i} cx={p[0]} cy={p[1]} r={6} fill="#0075de" opacity="0.7"/>
              ))}
              <text x="400" y="58" fontFamily="var(--font-mono)" fontSize="10" fill="#003f78">C · 高客单 (0.41M)</text>
            </svg>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10,
              marginTop: 12, fontSize: 11.5 }}>
              {[
                { name: 'A · 夜猫子', r: '15d', f: '6', m: '¥180', pct: '12.3%' },
                { name: 'B · 小家电', r: '22d', f: '4', m: '¥480', pct: '8.7%' },
                { name: 'C · 高客单', r: '8d', f: '9', m: '¥1,240', pct: '2.8%' },
              ].map(seg => (
                <div key={seg.name} style={{ border: '1px solid rgba(0,0,0,0.06)',
                  borderRadius: 6, padding: 10, background: '#fafafa' }}>
                  <div style={{ fontWeight: 500, marginBottom: 4 }}>{seg.name}</div>
                  <div className="steve-mono" style={{ fontSize: 10.5 }}>
                    R {seg.r} · F {seg.f} · M {seg.m}
                  </div>
                  <div className="steve-mono" style={{ fontSize: 10.5,
                    color: 'var(--brand-600)', marginTop: 3 }}>{seg.pct}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <SCN_MessageRow m={u_cfo} time="14:01"
          text="陈哲旁观了这条 · 这人群 C 的转化率历史一直是平均的 3 倍，别忘了给财务组同步一份。"
          ghostWatch/>

        <SCN_AgentAckCard threadId="T-220" status="running"
          text="收到。我把 C 群的 LTV 附表也一起打包，推给陈总的 wiki。"/>

        <SCN_ComposerBar value="把 C 群的 LTV 12 个月曲线也画一下，送给财务那边。"/>
      </div>
    </SCN_ScenarioShell>
  );
}

// ═════════════════════════════════════════════════════════════
// 3 · 产品 Demo · 会员订阅（blocked 状态）
// ═════════════════════════════════════════════════════════════
function Scenario3_Demo() {
  const M = window.MOCK;
  const u_pd = { id: 'u_pd', initial: '叶', color: '#1f7a4c' };
  const u_ux = { id: 'u_ux', initial: '沈', color: '#a86a1a' };
  const u_me = { id: 'u_me', initial: '林', color: '#d06a3a' };

  return (
    <SCN_ScenarioShell
      chatId="demo"
      leftHint="产品 Demo · 被阻塞"
      title="会员订阅 · checkout 页"
      sub="叶楠（产品）· 林远 · 沈瑾 · Claude Code"
      members={[u_pd, u_me, u_ux, { id: 'agent', role: 'agent' }]}
      rightPanel={
        <SCN_AgentStatusPanel
          status="blocked"
          task="T-218 · 等沈瑾确认价格表视觉"
          steps={[
            { label: '拉取线上 SKU 样本（12 条）', done: true, duration: '22s' },
            { label: '起草 checkout.tsx 骨架', done: true, duration: '3m 8s' },
            { label: '等待视觉确认', current: true },
            { label: '接入 mock 支付回调', },
          ]}
          files={[
            { path: 'demo/会员订阅/checkout.tsx', delta: 148 },
            { path: 'demo/会员订阅/plans.json', delta: 12 },
          ]}
          note="我已经按 3 种定价策略（月/季/年）画了 3 个版式。等沈瑾给一个视觉方向我就把剩下两套删掉，继续写支付回调的 mock。"
        />
      }
    >
      <div style={{ padding: '18px 28px 24px', display: 'flex', flexDirection: 'column', gap: 14 }}>

        <SCN_MessageRow m={u_pd} time="昨天 17:20"
          text="@Claude Code 会员订阅 demo 下周要内评，能帮我起草 checkout 页的骨架吗？先看 3 档定价（月/季/年），支付流程 mock 就行。"
          mention/>

        <SCN_AgentAckCard threadId="T-218" status="running"
          text="好，先对一下需求：1) 只要桌面端？2) 支付 mock 要不要带弹窗？3) 年付要展示「省多少」的角标吗？"/>

        <SCN_MessageRow m={u_pd} time="昨天 17:22"
          text="只要桌面；mock 带弹窗就行；年付展示「最划算 · 省 24%」角标。"/>

        <SCN_ToolCallCard tool="Read" summary="dashboard/pricing/ · 3 个参考组件"
          files={['dashboard/PriceCard.tsx', 'dashboard/UpgradeModal.tsx', 'dashboard/tiers.ts']}
          duration="2s" threadId="T-218"/>

        <SCN_ToolCallCard tool="Write" summary="起草 checkout.tsx 骨架（148 行）"
          files={['demo/会员订阅/checkout.tsx · 148 行']}
          duration="3m 8s" threadId="T-218"/>

        {/* Three visual variants inline */}
        <div style={{ display: 'flex', gap: 10 }}>
          <Avatar m={{ initial: 'C', role: 'agent' }} size={28} isAgent/>
          <div style={{ flex: 1, border: 'var(--border-whisper)', borderRadius: 10,
            background: 'white', padding: 14 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10 }}>
              <span style={{ fontSize: 12.5, fontWeight: 500 }}>3 种价格表版式 · 等沈瑾 review</span>
              <StatusPill status="blocked"/>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10 }}>
              {[
                { v: 'A · 横排', h: 'Tiered row' },
                { v: 'B · 三卡', h: 'Card grid' },
                { v: 'C · 推荐', h: 'Featured center' },
              ].map((p, i) => (
                <div key={p.v} style={{ border: '1px solid rgba(0,0,0,0.08)',
                  borderRadius: 8, padding: 12, background: '#fafafa',
                  minHeight: 130 }}>
                  <div style={{ fontSize: 11.5, fontWeight: 500, marginBottom: 8 }}>{p.v}</div>
                  {/* Cheeky mini wireframes */}
                  {i === 0 && (
                    <div style={{ display: 'flex', gap: 4 }}>
                      {[0,1,2].map(k => (
                        <div key={k} style={{ flex: 1, border: '1px solid rgba(0,0,0,0.1)',
                          borderRadius: 4, padding: '8px 4px', background: 'white' }}>
                          <div style={{ height: 4, width: '60%', background: 'rgba(0,0,0,0.1)', borderRadius: 2 }}/>
                          <div style={{ height: 8, width: '80%', background: 'rgba(0,0,0,0.15)',
                            borderRadius: 2, marginTop: 4 }}/>
                        </div>
                      ))}
                    </div>
                  )}
                  {i === 1 && (
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 4 }}>
                      {[0,1,2,3].map(k => (
                        <div key={k} style={{ border: '1px solid rgba(0,0,0,0.1)',
                          borderRadius: 4, height: 30, background: 'white' }}/>
                      ))}
                    </div>
                  )}
                  {i === 2 && (
                    <div style={{ display: 'flex', gap: 4, alignItems: 'flex-end' }}>
                      <div style={{ flex: 1, height: 30, background: 'rgba(0,0,0,0.08)',
                        borderRadius: 4 }}/>
                      <div style={{ flex: 1.2, height: 50, background: 'var(--brand-50)',
                        border: '1px solid var(--brand-300)', borderRadius: 4 }}/>
                      <div style={{ flex: 1, height: 30, background: 'rgba(0,0,0,0.08)',
                        borderRadius: 4 }}/>
                    </div>
                  )}
                  <div className="steve-mono" style={{ fontSize: 10, marginTop: 8,
                    color: 'var(--fg-tertiary)' }}>{p.h}</div>
                </div>
              ))}
            </div>
            <div style={{ marginTop: 12, padding: 10, background: 'var(--warning-50)',
              border: '1px solid rgba(168,106,26,0.2)', borderRadius: 6,
              fontSize: 11.5, color: 'var(--warning-500)' }}>
              ⚠ 阻塞中：需要 @沈瑾 选一个方向，我继续推进
            </div>
          </div>
        </div>

        <SCN_MessageRow m={u_ux} time="今天 09:14"
          text="我选 C 推荐版式。角标用 orange-500，别太抢戏；「省 24%」用 mono。"/>

        <SCN_AgentAckCard threadId="T-218" status="running"
          text="收到，解除阻塞。继续推进 checkout，并把另外两版删掉。"/>

        <SCN_AgentTyping/>
        <SCN_ComposerBar value=""/>
      </div>
    </SCN_ScenarioShell>
  );
}

// ═════════════════════════════════════════════════════════════
// 4 · 运营知识沉淀 · wiki（done，主动产出）
// ═════════════════════════════════════════════════════════════
function Scenario4_Wiki() {
  const u_me = { id: 'u_me', initial: '林', color: '#d06a3a' };
  const u_pd = { id: 'u_pd', initial: '叶', color: '#1f7a4c' };

  return (
    <SCN_ScenarioShell
      chatId="wiki"
      leftHint="知识沉淀 · 主动执行"
      title="本周直播复盘自动整理"
      sub="林远 · Claude Code · 周例会定时触发"
      members={[u_me, u_pd, { id: 'agent', role: 'agent' }]}
      rightPanel={
        <SCN_AgentStatusPanel
          status="done"
          task="T-215 · 已完成 · 已 @叶楠"
          steps={[
            { label: '抓直播后台 3 场数据', done: true, duration: '14s' },
            { label: '对照过往复盘模板', done: true, duration: '4s' },
            { label: '生成复盘 + 推送群', done: true, duration: '1s' },
          ]}
          files={[
            { path: 'wiki/直播/W17-复盘.md', delta: 94 },
          ]}
          note="这一周的 3 场 GMV 总和比上周 +18%。「种草型主播」的 ATV 明显比「清仓型主播」稳定，我把两种运营脚本差异写在复盘附录 B 了。"
        />
      }
    >
      <div style={{ padding: '18px 28px 24px', display: 'flex', flexDirection: 'column', gap: 14 }}>

        <div style={{ background: 'var(--brand-50)', border: '1px solid rgba(208,106,58,0.15)',
          borderRadius: 10, padding: '14px 18px', display: 'flex', gap: 12, alignItems: 'flex-start' }}>
          <Icon d={I.clock} size={18} style={{ color: 'var(--brand-600)', flexShrink: 0, marginTop: 2 }}/>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 12.5, fontWeight: 500, color: 'var(--brand-700)', marginBottom: 2 }}>
              定时触发 · 每周一 09:00
            </div>
            <div style={{ fontSize: 12, color: 'var(--brand-700)', opacity: 0.85 }}>
              Claude 自动拉取上周直播数据并生成复盘，无需派活
            </div>
          </div>
          <button className="steve-btn sm">管理规则</button>
        </div>

        <SCN_AgentAckCard threadId="T-215" status="running" noThread
          text="周一例会前复盘：我已经拉取到上周 3 场直播的后台数据（4-15 / 4-17 / 4-19）。正在对照 wiki/直播/复盘模板.md 生成结构化报告。"/>

        <SCN_ToolCallCard tool="Bash" summary="ops-cli live fetch --from 2025-04-15 --to 2025-04-19"
          files={['outputs/lives_w17.json · 3 场 · 218 条弹幕样本']}
          duration="14s" threadId="T-215"/>

        {/* Wiki preview card */}
        <div style={{ display: 'flex', gap: 10 }}>
          <Avatar m={{ initial: 'C', role: 'agent' }} size={28} isAgent/>
          <div style={{ flex: 1, border: 'var(--border-whisper)', borderRadius: 10,
            background: 'white', padding: 18 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between',
              alignItems: 'center', marginBottom: 12 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <Icon d={I.file} size={14}/>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11.5,
                  color: 'var(--fg-secondary)' }}>wiki/直播/W17-复盘.md</span>
              </div>
              <StatusPill status="done"/>
            </div>
            <div style={{ padding: '12px 2px', borderTop: '1px solid rgba(0,0,0,0.04)' }}>
              <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: 19, fontWeight: 500,
                margin: '0 0 6px', letterSpacing: '-0.012em' }}>
                第 17 周直播复盘
              </h3>
              <p style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic',
                fontSize: 13, color: 'var(--fg-tertiary)', margin: '0 0 14px' }}>
                3 场 · GMV ¥384 万 · 同比 +18% · 值得注意的两件事
              </p>
              {/* Mini chart */}
              <svg viewBox="0 0 400 80" style={{ width: '100%', height: 70, marginBottom: 10 }}>
                {[
                  { x: 40,  w: 40, h: 40, label: '4/15 种草', gmv: '¥142W' },
                  { x: 170, w: 40, h: 54, label: '4/17 种草', gmv: '¥178W' },
                  { x: 300, w: 40, h: 20, label: '4/19 清仓', gmv: '¥64W' },
                ].map(b => (
                  <g key={b.label}>
                    <rect x={b.x} y={70 - b.h} width={b.w} height={b.h} fill="#d06a3a" opacity="0.85"/>
                    <text x={b.x + b.w/2} y={79} fontFamily="var(--font-mono)" fontSize="8"
                      textAnchor="middle" fill="#87857f">{b.label}</text>
                    <text x={b.x + b.w/2} y={70 - b.h - 4} fontFamily="var(--font-mono)" fontSize="9"
                      textAnchor="middle" fill="#141413">{b.gmv}</text>
                  </g>
                ))}
              </svg>
              <div style={{ fontSize: 13, lineHeight: 1.7, color: 'rgba(0,0,0,0.82)' }}>
                <p style={{ margin: '0 0 8px' }}>
                  <b>1 · 种草型主播更稳。</b> ATV 波动 &lt; 8%，清仓型主播 ATV 波动达 34%。
                </p>
                <p style={{ margin: 0 }}>
                  <b>2 · 弹幕集中在 21:30-22:00。</b> 这段需要提前挂券，转化率平均 +12%。
                </p>
              </div>
            </div>
          </div>
        </div>

        <SCN_MessageRow m={u_me} time="09:01"
          text="完美。把附录 B 单独拉个 wiki 出来当 SOP，每个新主播入职发一份。"/>

        <SCN_AgentAckCard threadId="T-215" status="running"
          text="好的，拷到 wiki/主播/新人SOP.md。加入当月定期回顾。"/>

        <SCN_ComposerBar value=""/>
      </div>
    </SCN_ScenarioShell>
  );
}

// ═════════════════════════════════════════════════════════════
// 5 · 新客首单券 A/B 部署（策略部署，带灰度监控）
// ═════════════════════════════════════════════════════════════
function Scenario5_AB() {
  const u_me = { id: 'u_me', initial: '林', color: '#d06a3a' };
  const u_ceo = { id: 'u_ceo', initial: '周', color: '#1f7a4c' };

  return (
    <SCN_ScenarioShell
      chatId="deploy"
      leftHint="策略部署 · 灰度 5%"
      title="新客首单券 A/B 部署"
      sub="周立 · 林远 · Claude Code · 灰度监控中"
      members={[u_me, u_ceo, { id: 'agent', role: 'agent' }]}
      rightPanel={
        <SCN_AgentStatusPanel
          status="running"
          task="T-214 · 灰度 5% · 已运行 36h"
          steps={[
            { label: '拆 3 组门槛方案', done: true, duration: '11s' },
            { label: '生成 ab_test.json', done: true, duration: '6s' },
            { label: '灰度 5% 投放', done: true, duration: '2s' },
            { label: '监控中 · 72h 后结算', current: true },
          ]}
          files={[
            { path: 'activity/新客券/ab_test.json', delta: 46 },
            { path: 'activity/新客券/monitor.yaml', delta: 18 },
          ]}
          terminal={[
            { t: '周一 10:02', kind: 'cmd', text: '$ ops-cli ab deploy --gray 5%' },
            { t: '周一 10:02', kind: 'ok', text: '✓ 3 variants · 5% 流量已切入' },
            { t: '周二 10:10', kind: 'info', text: 'T+24h · A: n=12.4K · B: n=12.1K · C: n=12.2K' },
            { t: '周二 10:11', kind: 'warn', text: '⚠ C 组 ROI 置信区间偏低，建议放量观察' },
            { t: '今天 09:00', kind: 'info', text: 'T+36h · A: 2.8 / B: 2.4 / C: 2.1 ROI' },
          ]}
          note="当前 A 组（¥30-¥200）ROI 2.8 领先。如果 72h 后仍稳定，我会自动起草全量切换方案，你 approve 一下就上。"
        />
      }
    >
      <div style={{ padding: '18px 28px 24px', display: 'flex', flexDirection: 'column', gap: 14 }}>

        <SCN_MessageRow m={u_ceo} time="周一 09:55"
          text="@Claude Code 新客首单券做一个 A/B，3 组门槛：宽松/标准/严格。灰度 5%，72h 后看 ROI。"
          mention/>

        <SCN_AgentAckCard threadId="T-214" status="thinking"
          text="明白。我按历史转化曲线分：A 宽（¥30-¥200）/ B 标（¥50-¥200）/ C 严（¥80-¥200）。监控指标：ROI、核销率、首单 GMV。72h 后自动汇报。"/>

        <SCN_CodeDiffCard threadId="T-214" status="ready"
          title="A/B 配置 · 3 组门槛"
          files={2} additions={46} deletions={0} branch="activity/新客券"
          reviewer={u_me}
          preview={[
            { type: 'path', text: 'activity/新客券/ab_test.json' },
            { type: '+', text: '"variants": [' },
            { type: '+', text: '  { "id": "A", "threshold": 30, "cap": 200, "traffic": 33 },' },
            { type: '+', text: '  { "id": "B", "threshold": 50, "cap": 200, "traffic": 33 },' },
            { type: '+', text: '  { "id": "C", "threshold": 80, "cap": 200, "traffic": 34 }' },
            { type: '+', text: ']' },
          ]}/>

        <SCN_MessageRow m={u_me} time="周一 10:00"
          text="approve。灰度先 5%。"/>

        {/* ROI monitor card */}
        <div style={{ display: 'flex', gap: 10 }}>
          <Avatar m={{ initial: 'C', role: 'agent' }} size={28} isAgent/>
          <div style={{ flex: 1, border: 'var(--border-whisper)', borderRadius: 10,
            background: 'white', padding: 18 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between',
              alignItems: 'center', marginBottom: 14 }}>
              <div>
                <div style={{ fontSize: 13, fontWeight: 500 }}>实时 ROI 监控 · T+36h</div>
                <div className="steve-mono" style={{ marginTop: 2 }}>自动刷新 · 下一次结算 36h 后</div>
              </div>
              <StatusPill status="running" label="监控中"/>
            </div>
            <svg viewBox="0 0 520 180" style={{ width: '100%', height: 170 }}>
              {/* axes */}
              <line x1="40" y1="10" x2="40" y2="150" stroke="rgba(0,0,0,0.15)"/>
              <line x1="40" y1="150" x2="510" y2="150" stroke="rgba(0,0,0,0.15)"/>
              {/* gridlines */}
              {[0.5, 1, 1.5, 2, 2.5, 3].map((v, i) => (
                <g key={v}>
                  <line x1="40" x2="510" y1={150 - v*40} y2={150 - v*40} stroke="rgba(0,0,0,0.04)"/>
                  <text x="32" y={154 - v*40} fontFamily="var(--font-mono)" fontSize="9"
                    textAnchor="end" fill="#87857f">{v}</text>
                </g>
              ))}
              {/* curves: A green, B blue, C warn */}
              <path d="M 60 125 L 150 110 L 240 95 L 330 80 L 420 72 L 500 38"
                stroke="#d06a3a" strokeWidth="2" fill="none"/>
              <path d="M 60 128 L 150 115 L 240 108 L 330 100 L 420 90 L 500 54"
                stroke="#0075de" strokeWidth="2" fill="none"/>
              <path d="M 60 132 L 150 128 L 240 118 L 330 110 L 420 108 L 500 66"
                stroke="#a86a1a" strokeWidth="2" fill="none" strokeDasharray="3 3"/>
              {/* labels */}
              <text x="504" y="42" fontFamily="var(--font-mono)" fontSize="10" fill="#8e3d18">A 2.8</text>
              <text x="504" y="58" fontFamily="var(--font-mono)" fontSize="10" fill="#003f78">B 2.4</text>
              <text x="504" y="70" fontFamily="var(--font-mono)" fontSize="10" fill="#8b5a0f">C 2.1</text>
              <text x="60" y="168" fontFamily="var(--font-mono)" fontSize="9" fill="#87857f">周一 10:00</text>
              <text x="480" y="168" fontFamily="var(--font-mono)" fontSize="9" fill="#87857f" textAnchor="end">今天</text>
              {/* threshold line */}
              <line x1="40" y1={150-2.3*40} x2="510" y2={150-2.3*40}
                stroke="#b53333" strokeWidth="1" strokeDasharray="4 4" opacity="0.5"/>
              <text x="48" y={150-2.3*40-4} fontFamily="var(--font-mono)" fontSize="9" fill="#8b2424">目标线 2.3</text>
            </svg>
            <div style={{ marginTop: 10, fontSize: 12, lineHeight: 1.6,
              color: 'rgba(0,0,0,0.82)' }}>
              A 组已稳定穿越目标线 2.3，B 组逼近，C 组不达标。样本量均超过 12K，置信度 &gt; 95%。
            </div>
          </div>
        </div>

        <SCN_MessageRow m={u_ceo} time="今天 09:30"
          text="A 表现不错。等 72h 结算后，直接全量切 A？"/>

        <SCN_AgentAckCard threadId="T-214" status="thinking"
          text="是。72h 后我会起草全量切换 PR，需要你 approve 一下才部署。预估每日 GMV +¥14 万。"/>

        <SCN_ComposerBar value="C 组直接停了，把那 1.6% 流量并到 A。"/>
      </div>
    </SCN_ScenarioShell>
  );
}

// ─────────────────────────────────────────────────────────────
// 小组件
// ─────────────────────────────────────────────────────────────
function SCN_MessageRow({ m, time, text, mention, ghostWatch }) {
  return (
    <div style={{ display: 'flex', gap: 10, alignItems: 'flex-start',
      opacity: ghostWatch ? 0.68 : 1 }}>
      <Avatar m={m} size={28}/>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 8, marginBottom: 3 }}>
          <span style={{ fontSize: 12.5, fontWeight: 500 }}>{m.name || `u_${m.id}`}</span>
          {ghostWatch && <span className="steve-chip" style={{ fontSize: 9 }}>旁观</span>}
          <span className="steve-mono" style={{ fontSize: 10.5 }}>{time}</span>
        </div>
        <div style={{ fontSize: 13.5, lineHeight: 1.65, color: 'rgba(0,0,0,0.9)' }}>
          <Msg text={text}/>
        </div>
      </div>
    </div>
  );
}

function SCN_AgentAckCard({ threadId, status, text, noThread }) {
  return (
    <div style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
      <Avatar m={{ initial: 'C', role: 'agent' }} size={28} isAgent/>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 8, marginBottom: 3 }}>
          <span style={{ fontSize: 12.5, fontWeight: 500 }}>Claude Code</span>
          <StatusPill status={status}/>
          {!noThread && (
            <span className="steve-mono" style={{ fontSize: 10.5 }}>→ 话题 {threadId}</span>
          )}
        </div>
        <div style={{ fontSize: 13.5, lineHeight: 1.65, color: 'rgba(0,0,0,0.88)' }}>{text}</div>
      </div>
    </div>
  );
}

function SCN_ToolCallCard({ tool, summary, files, duration, threadId }) {
  const [open, setOpen] = useStateS(false);
  return (
    <div style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
      <div style={{ width: 28 }}/>
      <div style={{ flex: 1, border: 'var(--border-whisper)', borderRadius: 8,
        background: '#fafafa', fontFamily: 'var(--font-mono)', fontSize: 11.5 }}>
        <button onClick={() => setOpen(!open)} style={{
          width: '100%', display: 'flex', alignItems: 'center', gap: 8,
          padding: '8px 12px', border: 0, background: 'transparent',
          textAlign: 'left', cursor: 'pointer', color: 'inherit' }}>
          <Icon d={open ? I.chevronDown : I.chevron} size={12}/>
          <span style={{ padding: '1px 6px', background: 'rgba(0,0,0,0.06)',
            borderRadius: 4, fontSize: 10, color: 'var(--fg-secondary)' }}>{tool}</span>
          <span style={{ flex: 1, minWidth: 0, overflow: 'hidden',
            textOverflow: 'ellipsis', whiteSpace: 'nowrap',
            color: 'rgba(0,0,0,0.75)' }}>{summary}</span>
          <span style={{ color: 'var(--fg-tertiary)', fontSize: 10.5 }}>{duration}</span>
        </button>
        {open && files && (
          <div style={{ padding: '2px 12px 10px 36px',
            borderTop: '1px solid rgba(0,0,0,0.04)', fontSize: 10.5,
            color: 'var(--fg-secondary)' }}>
            {files.map((f, i) => (
              <div key={i} style={{ padding: '3px 0' }}>{f}</div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function SCN_ThinkingSummaryCard({ threadId, text, ticks }) {
  return (
    <div style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
      <Avatar m={{ initial: 'C', role: 'agent' }} size={28} isAgent/>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 8, marginBottom: 3 }}>
          <span style={{ fontSize: 12.5, fontWeight: 500 }}>Claude Code</span>
          <span className="steve-chip">思考摘要 · {threadId}</span>
        </div>
        <div style={{ borderLeft: '2px solid var(--brand-300)', paddingLeft: 12 }}>
          <p style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic',
            fontSize: 14, lineHeight: 1.55, color: 'rgba(0,0,0,0.82)',
            margin: '0 0 8px' }}>{text}</p>
          {ticks && (
            <ul style={{ margin: 0, padding: '0 0 0 16px', fontSize: 11.5,
              color: 'var(--fg-secondary)', lineHeight: 1.7 }}>
              {ticks.map((t, i) => <li key={i}>{t}</li>)}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}

function SCN_CodeDiffCard({ threadId, status, title, files, additions, deletions, branch, reviewer, preview }) {
  return (
    <div style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
      <Avatar m={{ initial: 'C', role: 'agent' }} size={28} isAgent/>
      <div style={{ flex: 1, border: 'var(--border-whisper)', borderRadius: 10,
        overflow: 'hidden', background: 'white' }}>
        <div style={{ padding: '12px 16px', display: 'flex',
          justifyContent: 'space-between', alignItems: 'center',
          borderBottom: '1px solid rgba(0,0,0,0.05)' }}>
          <div style={{ minWidth: 0 }}>
            <div style={{ fontSize: 12.5, fontWeight: 500, marginBottom: 2 }}>{title}</div>
            <div style={{ display: 'flex', gap: 10, alignItems: 'center',
              fontFamily: 'var(--font-mono)', fontSize: 10.5, color: 'var(--fg-tertiary)' }}>
              <span><Icon d={I.branch} size={10}/> {branch}</span>
              <span>{files} 文件</span>
              <span style={{ color: 'var(--success-500)' }}>+{additions}</span>
              {deletions > 0 && <span style={{ color: 'var(--danger-500)' }}>-{deletions}</span>}
            </div>
          </div>
          <StatusPill status={status}/>
        </div>
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11.5,
          background: '#fafafa', padding: '10px 16px' }}>
          {preview.map((l, i) => {
            if (l.type === 'path') return (
              <div key={i} style={{ color: 'var(--fg-tertiary)', marginBottom: 4 }}>{l.text}</div>
            );
            return (
              <div key={i} style={{
                color: l.type === '+' ? '#0f5131' : l.type === '-' ? '#8b2424' : 'inherit',
                background: l.type === '+' ? '#e6f2ea' : l.type === '-' ? '#f8e3e0' : 'transparent',
                padding: '0 6px', borderRadius: 2,
              }}>
                <span style={{ marginRight: 8, opacity: 0.6 }}>{l.type}</span>
                {l.text.replace(/^\s{2}/, '  ')}
              </div>
            );
          })}
        </div>
        <div style={{ padding: '10px 16px', display: 'flex',
          justifyContent: 'space-between', alignItems: 'center',
          borderTop: '1px solid rgba(0,0,0,0.05)', background: 'white' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 11.5,
            color: 'var(--fg-secondary)' }}>
            {reviewer && <>
              <Avatar m={reviewer} size={18}/>
              <span>等 {reviewer.initial} review</span>
            </>}
          </div>
          <div style={{ display: 'flex', gap: 6 }}>
            <button className="steve-btn sm">展开全文</button>
            <button className="steve-btn sm ac">Approve</button>
          </div>
        </div>
      </div>
    </div>
  );
}

function SCN_AgentTyping() {
  return (
    <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
      <Avatar m={{ initial: 'C', role: 'agent' }} size={28} isAgent/>
      <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
        <span style={{ fontSize: 12, color: 'var(--fg-tertiary)' }}>Claude 正在回复</span>
        <div className="steve-typing"><span/><span/><span/></div>
      </div>
    </div>
  );
}

function SCN_ComposerBar({ value }) {
  return (
    <div style={{ marginTop: 8, border: '1px solid rgba(0,0,0,0.1)',
      borderRadius: 10, background: 'white', padding: 10 }}>
      <div style={{ display: 'flex', alignItems: 'flex-start', gap: 8 }}>
        <Avatar m={{ initial: '林', color: '#d06a3a' }} size={26}/>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 13, lineHeight: 1.55, color: value ? 'rgba(0,0,0,0.85)' : 'var(--fg-tertiary)',
            minHeight: 38, padding: '4px 0' }}>
            {value || '@Claude Code 输入派活内容…'}
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between',
            alignItems: 'center', marginTop: 6 }}>
            <div style={{ display: 'flex', gap: 4 }}>
              <button className="steve-btn sm" style={{ padding: '3px 7px' }}>
                <Icon d={I.at} size={13}/>
              </button>
              <button className="steve-btn sm" style={{ padding: '3px 7px' }}>
                <Icon d={I.paperclip} size={13}/>
              </button>
              <button className="steve-btn sm" style={{ padding: '3px 7px' }}>话题</button>
            </div>
            <button className="steve-btn sm pr">
              <Icon d={I.send} size={12}/> 发送
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

Object.assign(window, {
  Scenario1_Shuang11, Scenario2_Mining, Scenario3_Demo,
  Scenario4_Wiki, Scenario5_AB,
});

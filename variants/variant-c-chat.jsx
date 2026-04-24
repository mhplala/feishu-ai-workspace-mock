// Variant C — 纯群聊增强
// 保持飞书 IM 的原生形态，只在消息层"富化"：
// @ agent 的消息变成会长大的"消息串"，tool calls 折叠成条，diff inline 展开，
// 终端以抽屉形式浮出。不引入第二面板。

const { useState: useStateC } = React;

function VariantC({ tweaks, scenario }) {
  const M = window.MOCK;
  const sc = M.scenarios[scenario] || M.scenarios.squad;
  const memberById = Object.fromEntries(sc.members.map(m => [m.id, m]));
  const [drawerOpen, setDrawerOpen] = useStateC(false);
  const [activeChat, setActiveChat] = useStateC('squad');

  return (
    <div style={{
      width: 1440, height: 900, background: 'var(--white)',
      display: 'grid', gridTemplateColumns: '72px 280px 1fr',
      fontFamily: 'var(--font-sans)', color: 'var(--fg-primary)',
      borderRadius: 2, overflow: 'hidden', border: 'var(--border-whisper)', position: 'relative',
    }}>
      {/* Rail — tabs */}
      <nav style={{ background: '#141413', padding: '18px 0', display: 'flex',
        flexDirection: 'column', alignItems: 'center', gap: 6 }}>
        <div style={{ width: 36, height: 36, borderRadius: 8, background: 'var(--brand-500)',
          color: 'white', display: 'grid', placeItems: 'center',
          fontFamily: 'var(--font-serif)', fontWeight: 500, fontSize: 16, marginBottom: 12,
          letterSpacing: '-0.02em' }}>飞</div>
        {[
          { k: 'msg', icon: I.inbox, label: '消息', active: true, badge: 3 },
          { k: 'tasks', icon: I.check, label: '任务' },
          { k: 'docs', icon: I.file, label: '文档' },
          { k: 'agent', icon: I.sparkle, label: 'AI' },
          { k: 'people', icon: I.users, label: '联系人' },
        ].map(t => (
          <button key={t.k} style={{
            width: 40, height: 40, border: 0, borderRadius: 8,
            background: t.active ? 'rgba(255,255,255,.1)' : 'transparent',
            color: t.active ? 'white' : 'rgba(255,255,255,.5)',
            cursor: 'pointer', position: 'relative', display: 'grid', placeItems: 'center',
          }}>
            <Icon d={t.icon} size={18}/>
            {t.badge && <span style={{ position: 'absolute', top: 5, right: 5,
              width: 6, height: 6, borderRadius: '50%', background: 'var(--brand-500)' }}/>}
          </button>
        ))}
        <span style={{ flex: 1 }}/>
        <Avatar m={M.currentUser} size={32}/>
      </nav>

      {/* Chat list */}
      <aside style={{ background: '#ffffff', borderRight: 'var(--border-whisper)',
        display: 'grid', gridTemplateRows: 'auto 1fr', minWidth: 0 }}>
        <header style={{ padding: '20px 18px 14px', borderBottom: 'var(--border-whisper)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
            <div style={{ width: 30, height: 30, borderRadius: 6, background: 'var(--ink-1000)',
              color: 'white', display: 'grid', placeItems: 'center',
              fontFamily: 'var(--font-serif)', fontWeight: 500, fontSize: 14,
              letterSpacing: '-0.01em' }}>飞</div>
            <div style={{ minWidth: 0, flex: 1 }}>
              <div style={{ fontFamily: 'var(--font-serif)', fontSize: 14.5, fontWeight: 500,
                letterSpacing: '-0.01em' }}>飞书 <em style={{ color: 'var(--brand-500)', fontStyle: 'italic', fontWeight: 400 }}>AI</em> 工作台</div>
              <div className="steve-chip" style={{ marginTop: 2, fontSize: 9 }}>消息 · 19</div>
            </div>
            <button className="steve-btn sm" style={{ padding: '3px 7px' }}>
              <Icon d={I.plus} size={11}/>
            </button>
          </div>
          <div style={{ position: 'relative' }}>
            <div style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)',
              color: 'var(--fg-tertiary)', display: 'flex' }}><Icon d={I.search} size={14}/></div>
            <input placeholder="搜索群聊或派活给 Claude…" style={{
              width: '100%', height: 30, padding: '0 10px 0 30px', fontSize: 11.5,
              border: '1px solid rgba(0,0,0,.1)', borderRadius: 6, background: '#fff',
              outline: 'none', color: 'var(--fg-primary)',
            }}/>
          </div>
        </header>
        <div className="steve-scroll" style={{ overflow: 'auto' }}>
          {M.chats.map(c => (
            <button key={c.id} onClick={() => setActiveChat(c.id)} style={{
              width: '100%', textAlign: 'left', padding: '12px 18px',
              background: c.id === activeChat ? 'rgba(208,106,58,.06)' : 'transparent',
              border: 0, borderBottom: '1px solid rgba(0,0,0,.04)',
              borderLeft: c.id === activeChat ? '2px solid var(--brand-500)' : '2px solid transparent',
              cursor: 'pointer', color: 'inherit',
            }}>
              <div style={{ display: 'flex', gap: 10 }}>
                <div style={{ width: 32, height: 32, borderRadius: c.isDm ? 6 : 7,
                  background: c.id === 'squad' ? '#c8bfae' : c.id === 'exec' ? '#b8bfc8' : '#d4b89c',
                  color: 'rgba(40,34,28,.78)', display: 'grid', placeItems: 'center',
                  fontFamily: 'var(--font-serif)', fontSize: 12, fontWeight: 500, flexShrink: 0 }}>
                  {c.name.slice(0,1)}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                    <span style={{ fontSize: 12, fontWeight: c.unread ? 600 : 500,
                      overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', maxWidth: 140 }}>
                      {c.name}
                    </span>
                    <span className="steve-mono" style={{ fontSize: 9.5 }}>{c.time}</span>
                  </div>
                  <div style={{ fontSize: 10.5, color: 'var(--fg-tertiary)',
                    overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
                    marginTop: 2 }}>{c.preview}</div>
                </div>
              </div>
            </button>
          ))}
        </div>
      </aside>

      {/* Conversation — full-width, no right panel */}
      <section style={{ display: 'grid', gridTemplateRows: 'auto 1fr auto', minWidth: 0 }}>
        <header style={{ padding: '16px 32px', borderBottom: 'var(--border-whisper)',
          display: 'flex', alignItems: 'center', gap: 16 }}>
          <div>
            <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 20, fontWeight: 500,
              margin: 0, letterSpacing: '-0.01em' }}>{sc.chatTitle}</h2>
            <div style={{ display: 'flex', gap: 6, marginTop: 3, alignItems: 'center' }}>
              <div style={{ display: 'flex' }}>
                {sc.members.slice(0, 5).map((m, i) => (
                  <div key={m.id} style={{ marginLeft: i === 0 ? 0 : -5 }}>
                    <Avatar m={m} size={16} isAgent={m.role === 'agent'}/>
                  </div>
                ))}
              </div>
              <span className="steve-mono" style={{ fontSize: 10.5 }}>{sc.chatSub}</span>
            </div>
          </div>
          <span style={{ flex: 1 }}/>
          <button className="steve-btn sm" onClick={() => setDrawerOpen(d => !d)}>
            <Icon d={I.terminal} size={12}/> 终端视图
          </button>
          <button className="steve-btn sm">
            <Icon d={I.search} size={12}/>
          </button>
          <button className="steve-btn sm">
            <Icon d={I.dot3} size={12}/>
          </button>
        </header>

        <div className="steve-scroll" style={{ overflow: 'auto', padding: '20px 32px',
          background: 'white' }}>
          <DayDivC text="今天 · 4 月 22 日"/>

          {/* Simple user text */}
          <MsgRow sender={memberById.u_pd}>
            下周三要 demo 新的分账流程，现在的 PRD 还是上周版本。谁能把它同步到最新代码？
          </MsgRow>

          {/* Mention-to-agent — wraps itself into an expandable "work thread" */}
          <WorkThread memberById={memberById} tweaks={tweaks}/>

          {/* Another user interjects mid-thread */}
          <MsgRow sender={memberById.u_ux}>
            顺便把 UI 上分账失败的文案也梳理一下，<span className="steve-mention">@Claude Code</span> 看 <span style={{ fontFamily: 'var(--font-mono)', fontSize: 12.5, color: 'var(--brand-600)' }}>packages/ui/fallback-copy.ts</span>
          </MsgRow>

          <MsgRow sender={memberById.agent} agent>
            <div style={{ padding: '10px 14px', background: '#fafafa', border: '1px solid #f0e4d8',
              borderRadius: 10, fontSize: 13.5, lineHeight: 1.55, display: 'inline-block', maxWidth: 520 }}>
              <StatusPill status="queued"/>
              <div style={{ marginTop: 6 }}>沈瑾的任务已加入队列（T-143），会在当前任务之后处理。</div>
            </div>
          </MsgRow>

          <MsgRow sender={memberById.u_pd}>
            看了 diff，retry 策略要改成 <b>指数退避</b>。另外单元测试加一下。
          </MsgRow>

          {/* Live typing */}
          <div style={{ display: 'flex', gap: 12, padding: '8px 0 16px' }}>
            <Avatar m={memberById.agent} size={32} isAgent/>
            <div>
              <div style={{ fontSize: 12, color: 'var(--fg-tertiary)', marginBottom: 4 }}>
                <b style={{ color: 'rgba(0,0,0,.9)', fontWeight: 600 }}>Claude Code</b>
                <span className="steve-mono" style={{ marginLeft: 8, fontSize: 11 }}>
                  正在修改 retry.ts · 已写入 12 行
                </span>
              </div>
              <div style={{ padding: '10px 14px', background: '#fafafa', borderRadius: 10,
                display: 'inline-flex', alignItems: 'center', gap: 10, fontSize: 12.5 }}>
                <div className="steve-typing" style={{ display: 'inline-flex' }}>
                  <span/><span/><span/>
                </div>
                <span style={{ color: 'var(--fg-secondary)' }}>收到叶楠的修改意见，正在重写…</span>
              </div>
            </div>
          </div>
        </div>

        <div style={{ padding: '12px 32px 18px', borderTop: 'var(--border-whisper)',
          background: '#ffffff' }}>
          <div style={{ border: '1px solid rgba(0,0,0,.12)', borderRadius: 10,
            background: 'white', padding: '8px 12px' }}>
            <div style={{ display: 'flex', gap: 4, marginBottom: 6 }}>
              <button className="steve-btn sm" style={{ padding: '3px 8px', fontSize: 11 }}>
                <Icon d={I.at} size={11}/>
              </button>
              <button className="steve-btn sm" style={{ padding: '3px 8px', fontSize: 11 }}>
                <Icon d={I.smile} size={11}/>
              </button>
              <button className="steve-btn sm" style={{ padding: '3px 8px', fontSize: 11 }}>
                <Icon d={I.paperclip} size={11}/>
              </button>
              <button className="steve-btn sm" style={{ padding: '3px 8px', fontSize: 11 }}>
                <Icon d={I.thread} size={11}/>
              </button>
            </div>
            <div style={{ fontSize: 13.5, color: 'var(--fg-muted)', padding: '4px 2px',
              minHeight: 40 }}>回复消息、@人、/ 命令…</div>
          </div>
        </div>

        {/* Terminal drawer — slides up from bottom */}
        {drawerOpen && (
          <div style={{ position: 'absolute', right: 20, bottom: 90, width: 540, height: 360,
            background: '#141413', borderRadius: 10, boxShadow: 'var(--shadow-pop)',
            zIndex: 10, display: 'grid', gridTemplateRows: 'auto 1fr' }}>
            <div style={{ padding: '10px 14px', borderBottom: '1px solid rgba(255,255,255,.08)',
              display: 'flex', alignItems: 'center', gap: 10 }}>
              <Icon d={I.terminal} size={12} style={{ color: 'white' }}/>
              <span style={{ color: 'white', fontSize: 12.5, fontFamily: 'var(--font-mono)' }}>claude-code · t_sync_01</span>
              <StatusPill status="running" label="运行中"/>
              <span style={{ flex: 1 }}/>
              <button onClick={() => setDrawerOpen(false)} style={{
                width: 22, height: 22, borderRadius: 4, background: 'transparent',
                border: 0, color: 'rgba(255,255,255,.6)', cursor: 'pointer',
                display: 'grid', placeItems: 'center' }}>
                <Icon d={I.close} size={12}/>
              </button>
            </div>
            <div className="steve-scroll" style={{ overflow: 'auto', padding: 14,
              fontFamily: 'var(--font-mono)', fontSize: 11.5, lineHeight: 1.65, color: '#e8e8e4' }}>
              {M.terminal.map((l, i) => (
                <div key={i} style={{ display: 'flex', gap: 10 }}>
                  <span style={{ color: '#5a5a55', fontSize: 10 }}>{l.t}</span>
                  <span style={{ color: l.kind === 'cmd' ? '#f5f5f4'
                    : l.kind === 'ok' ? '#7fc894'
                    : l.kind === 'warn' ? '#e8a16c' : '#a39e98', flex: 1 }}>{l.text}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>
    </div>
  );
}

function DayDivC({ text }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 12, margin: '4px 0 16px' }}>
      <div style={{ flex: 1, height: 1, background: 'rgba(0,0,0,.06)' }}/>
      <span className="steve-mono" style={{ fontSize: 10.5 }}>{text}</span>
      <div style={{ flex: 1, height: 1, background: 'rgba(0,0,0,.06)' }}/>
    </div>
  );
}

function MsgRow({ sender, agent, children }) {
  return (
    <div style={{ display: 'flex', gap: 12, padding: '6px 0 12px' }}>
      <Avatar m={sender} size={32} isAgent={agent}/>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 10, marginBottom: 4 }}>
          <b style={{ fontSize: 13, color: 'rgba(0,0,0,.92)', fontWeight: 600 }}>{sender?.name}</b>
          {agent && <span className="steve-mono" style={{ fontSize: 10, color: 'var(--brand-600)' }}>AGENT</span>}
          <span className="steve-mono" style={{ fontSize: 10.5 }}>14:{Math.floor(Math.random()*30)+5}</span>
        </div>
        <div style={{ fontSize: 14, lineHeight: 1.55, color: 'rgba(0,0,0,.92)' }}>{children}</div>
      </div>
    </div>
  );
}

// The centerpiece of Variant C — a mention that unfurls into a "work thread"
// inline in the message stream. It contains: assignment → ack → tool calls →
// thinking → diff card. Other members can still post messages around it.
function WorkThread({ memberById, tweaks }) {
  const [showTools, setShowTools] = useStateC(true);
  return (
    <div style={{ position: 'relative', marginBottom: 4 }}>
      {/* Assignment message */}
      <MsgRow sender={memberById.u_me || { name: '林远', initial: '林', color: '#d06a3a' }}>
        <span className="steve-mention">@Claude Code</span> 读一下 <span style={{ fontFamily: 'var(--font-mono)', fontSize: 12.5, color: 'var(--brand-600)' }}>services/settlement/</span> 里的最新实现，对照 <span style={{ fontFamily: 'var(--font-mono)', fontSize: 12.5, color: 'var(--brand-600)' }}>docs/prd/settlement-v3.md</span>，生成一份 diff 报告。改动放进 review 分支。
      </MsgRow>

      {/* The thread wrapper — visually connects all agent activity */}
      <div style={{ marginLeft: 44, paddingLeft: 16, borderLeft: '2px solid var(--brand-100)',
        paddingBottom: 8, position: 'relative' }}>
        <div style={{ position: 'absolute', left: -6, top: 0, width: 10, height: 10,
          borderRadius: '50%', background: 'var(--brand-500)',
          boxShadow: '0 0 0 3px white, 0 0 0 4px var(--brand-100)' }}/>

        <div style={{ marginBottom: 10, display: 'flex', alignItems: 'center', gap: 10 }}>
          <span className="steve-chip">话题串 t_sync_01</span>
          <span className="steve-mono" style={{ fontSize: 10.5 }}>14:06 开始 · 9 条活动</span>
          <span style={{ flex: 1 }}/>
          <button onClick={() => setShowTools(s => !s)} className="steve-btn sm"
            style={{ padding: '2px 7px', fontSize: 10.5 }}>
            {showTools ? '折叠过程' : '展开过程'}
          </button>
        </div>

        {/* Ack */}
        <MsgRow sender={memberById.agent} agent>
          <div style={{ padding: '10px 14px', background: '#fafafa', border: '1px solid #f0e4d8',
            borderRadius: 10, fontSize: 13.5, lineHeight: 1.55, display: 'inline-block', maxWidth: 520 }}>
            <StatusPill status="thinking"/>
            <div style={{ marginTop: 6 }}>收到。分三步走：读源码 → 对照 PRD → 起草 PR。过程记在这条串里。</div>
          </div>
        </MsgRow>

        {showTools && (
          <>
            <ToolLine tool="Read" text="读取 services/settlement/ 下 14 个文件" t="2.1s"/>
            <ToolLine tool="Grep" text='匹配 "async" 关键字 · 27 处命中' t="0.4s"/>
            <ToolLine tool="Read" text="读取 docs/prd/settlement-v3.md" t="0.6s"/>

            {/* Thinking pull-quote */}
            <div style={{ margin: '8px 0 10px', padding: '10px 14px',
              background: 'rgba(208,106,58,.04)', borderRadius: 8, display: 'flex', gap: 10 }}>
              <Icon d={I.sparkle} size={14} style={{ color: 'var(--brand-500)', flexShrink: 0, marginTop: 2 }}/>
              <div style={{ fontSize: 13, lineHeight: 1.55, color: 'rgba(0,0,0,.85)' }}>
                <span style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic' }}>
                  "PRD 3.2 要求并行分账，但 split.ts 目前是串行。另外没有 retry 策略。"
                </span>
              </div>
            </div>

            <ToolLine tool="Edit" text="split.ts +18 / −6" t="3.2s" changed/>
            <ToolLine tool="Write" text="retry.ts · 34 行新文件" t="1.8s" changed/>
            <ToolLine tool="Write" text="tests/settlement/split.test.ts · 42 行" t="2.4s" changed/>
          </>
        )}

        {/* Diff card — inline in the stream */}
        <MsgRow sender={memberById.agent} agent>
          <div style={{ border: '1px solid rgba(0,0,0,.12)', borderRadius: 10,
            background: 'white', overflow: 'hidden', maxWidth: 580 }}>
            <div style={{ padding: '10px 14px', borderBottom: 'var(--border-whisper)',
              background: '#fafafa', display: 'flex', alignItems: 'center', gap: 10 }}>
              <Icon d={I.diff} size={14} style={{ color: 'var(--brand-500)' }}/>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 13, fontWeight: 600 }}>分账并行化 + 重试</div>
                <div className="steve-mono" style={{ fontSize: 10.5, marginTop: 2 }}>
                  review/settlement-sync · 3 files · <span style={{ color: 'var(--success-500)' }}>+128</span> <span style={{ color: 'var(--danger-500)' }}>−42</span>
                </div>
              </div>
              <StatusPill status="ready"/>
            </div>
            <pre style={{ margin: 0, padding: '8px 14px', fontFamily: 'var(--font-mono)',
              fontSize: 11, lineHeight: 1.55, background: '#fafafa', overflow: 'auto', maxHeight: 140 }}>
              <span style={{ color: 'var(--fg-tertiary)' }}>services/settlement/split.ts</span>{'\n'}
              <span style={{ background: 'rgba(181,51,51,.08)', color: '#8b2424', display: 'block' }}>-   for (const target of targets) {'{'}</span>
              <span style={{ background: 'rgba(181,51,51,.08)', color: '#8b2424', display: 'block' }}>-     await transfer(target);</span>
              <span style={{ background: 'rgba(181,51,51,.08)', color: '#8b2424', display: 'block' }}>-   {'}'}</span>
              <span style={{ background: 'rgba(31,122,76,.08)', color: 'var(--success-700)', display: 'block' }}>+   await Promise.all(targets.map((t) =&gt;</span>
              <span style={{ background: 'rgba(31,122,76,.08)', color: 'var(--success-700)', display: 'block' }}>+     withRetry(() =&gt; transfer(t), {'{'} times: 3 {'}'})));</span>
            </pre>
            <div style={{ padding: 10, display: 'flex', gap: 6, alignItems: 'center',
              borderTop: 'var(--border-whisper)' }}>
              <button className="steve-btn sm pr">Approve</button>
              <button className="steve-btn sm">请求修改</button>
              <span style={{ flex: 1 }}/>
              <span className="steve-mono" style={{ fontSize: 10 }}>指派 @叶楠</span>
            </div>
          </div>
        </MsgRow>
      </div>
    </div>
  );
}

function ToolLine({ tool, text, t, changed }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '4px 10px',
      fontFamily: 'var(--font-mono)', fontSize: 11.5, color: 'var(--fg-secondary)',
      background: '#fafafa', borderRadius: 6, marginBottom: 3, maxWidth: 540 }}>
      <Icon d={I.chevron} size={10} style={{ color: 'var(--fg-tertiary)' }}/>
      <span style={{ color: changed ? 'var(--brand-600)' : 'var(--blue-600)', fontWeight: 600 }}>[{tool}]</span>
      <span style={{ flex: 1 }}>{text}</span>
      <span style={{ color: 'var(--fg-tertiary)' }}>{t}</span>
    </div>
  );
}

window.VariantC = VariantC;

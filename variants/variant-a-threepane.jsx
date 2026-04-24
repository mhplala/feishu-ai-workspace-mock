// Variant A — 三栏工作台
// 左：群列表 · 中：消息流（群聊 + agent 富消息）· 右：Claude Code 工作区

const { useState: useStateA } = React;

function VariantA({ tweaks, scenario }) {
  const M = window.MOCK;
  const [activeChat, setActiveChat] = useStateA('squad');
  const [workspaceTab, setWorkspaceTab] = useStateA('files'); // files | diff | terminal
  const [composer, setComposer] = useStateA('@Claude Code 重试策略改成指数退避，再把 split.test.ts 补齐到覆盖 retry 路径。');
  const [expandedTool, setExpandedTool] = useStateA({ m4: true });

  const sc = M.scenarios[scenario] || M.scenarios.squad;
  const memberById = Object.fromEntries(sc.members.map(m => [m.id, m]));
  const messages = M.squadMessages;

  return (
    <div style={{
      width: 1440, height: 900, background: 'var(--white)',
      display: 'grid', gridTemplateColumns: '260px 1fr 380px',
      fontFamily: 'var(--font-sans)', color: 'var(--fg-primary)',
      borderRadius: 2, overflow: 'hidden', border: 'var(--border-whisper)',
    }}>
      {/* LEFT — Chat list */}
      <aside style={{ background: '#ffffff', borderRight: 'var(--border-whisper)',
        display: 'flex', flexDirection: 'column', minWidth: 0 }}>
        <div style={{ padding: '20px 18px 14px', borderBottom: 'var(--border-whisper)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
            <div style={{ width: 30, height: 30, borderRadius: 6, background: 'var(--ink-1000)',
              color: 'white', display: 'grid', placeItems: 'center',
              fontFamily: 'var(--font-serif)', fontWeight: 500, fontSize: 14,
              letterSpacing: '-0.01em' }}>飞</div>
            <div>
              <div style={{ fontFamily: 'var(--font-serif)', fontSize: 14.5, fontWeight: 500,
                letterSpacing: '-0.01em' }}>飞书 <em style={{ color: 'var(--brand-500)', fontStyle: 'italic', fontWeight: 400 }}>AI</em> 工作台</div>
              <div className="steve-chip" style={{ marginTop: 2, fontSize: 9 }}>林远 · 同步</div>
            </div>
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
        </div>

        <div className="steve-scroll" style={{ flex: 1, overflow: 'auto' }}>
          <div style={{ padding: '12px 18px 6px' }}>
            <span className="steve-chip">置顶 · 含 AI</span>
          </div>
          {M.chats.map(c => (
            <button key={c.id} onClick={() => setActiveChat(c.id)} style={{
              width: '100%', textAlign: 'left', padding: '11px 18px',
              background: c.id === activeChat ? 'rgba(208,106,58,0.06)' : 'transparent',
              borderLeft: c.id === activeChat ? '2px solid var(--brand-500)' : '2px solid transparent',
              border: 'none', borderBottom: '1px solid rgba(0,0,0,.04)',
              cursor: 'pointer', display: 'block', color: 'inherit',
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 3 }}>
                <span style={{ fontSize: 12, fontWeight: c.unread ? 600 : 500,
                  color: 'rgba(0,0,0,.92)', overflow: 'hidden', textOverflow: 'ellipsis',
                  whiteSpace: 'nowrap', maxWidth: 160 }}>
                  {c.name}{c.isDm && <span style={{ marginLeft: 4, color: 'var(--fg-tertiary)', fontWeight: 400 }}>·</span>}
                </span>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--fg-tertiary)' }}>{c.time}</span>
              </div>
              <div style={{ fontSize: 10.5, color: 'var(--fg-tertiary)',
                overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
                lineHeight: 1.4 }}>{c.preview}</div>
              {c.unread > 0 && (
                <div style={{ marginTop: 3, display: 'inline-block',
                  fontFamily: 'var(--font-mono)', fontSize: 9.5, color: 'var(--brand-600)' }}>
                  · {c.unread} new
                </div>
              )}
            </button>
          ))}
        </div>

        <div style={{ padding: '12px 18px', borderTop: 'var(--border-whisper)',
          display: 'flex', alignItems: 'center', gap: 10 }}>
          <Avatar m={M.currentUser} size={26}/>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: 11.5, fontWeight: 500 }}>林远</div>
            <div className="steve-chip" style={{ fontSize: 9 }}>design · 在线</div>
          </div>
          <button style={{ width: 26, height: 26, border: 0, background: 'transparent',
            color: 'var(--fg-tertiary)', cursor: 'pointer', display: 'grid', placeItems: 'center' }}>
            <Icon d={I.gear} size={14}/>
          </button>
        </div>
      </aside>

      {/* CENTER — Conversation */}
      <section style={{ display: 'grid', gridTemplateRows: 'auto 1fr auto', minWidth: 0 }}>
        <header style={{ padding: '16px 28px', borderBottom: 'var(--border-whisper)',
          display: 'flex', alignItems: 'center', gap: 16 }}>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 20, fontWeight: 500,
                letterSpacing: '-0.01em', margin: 0 }}>{sc.chatTitle}</h2>
              <StatusPill status="running" label="Claude 正在工作"/>
            </div>
            <div style={{ display: 'flex', gap: 6, marginTop: 4, alignItems: 'center' }}>
              <div style={{ display: 'flex' }}>
                {sc.members.slice(0, 5).map((m, i) => (
                  <div key={m.id} style={{ marginLeft: i === 0 ? 0 : -6 }}>
                    <Avatar m={m} size={18} isAgent={m.role === 'agent'}/>
                  </div>
                ))}
              </div>
              <span className="steve-mono" style={{ fontSize: 11 }}>{sc.chatSub}</span>
            </div>
          </div>
          <button className="steve-btn sm">
            <Icon d={I.users} size={12}/> 成员
          </button>
          <button className="steve-btn sm pr">
            <Icon d={I.sparkle} size={12}/> 新任务
          </button>
        </header>

        <div className="steve-scroll" style={{ overflow: 'auto', padding: '20px 28px',
          background: 'var(--white)' }}>
          <DayDivider text="今天 · 4 月 22 日"/>

          {messages.map(m => (
            <MessageRow key={m.id} m={m} sender={memberById[m.sender] || M.currentUser}
              expanded={!!expandedTool[m.id]}
              onToggle={() => setExpandedTool(e => ({ ...e, [m.id]: !e[m.id] }))}
              showCliInline={tweaks.cliDensity === 'inline' || tweaks.cliDensity === 'full'}/>
          ))}

          {/* live agent typing */}
          <div style={{ display: 'flex', gap: 12, padding: '8px 0 16px' }}>
            <Avatar m={memberById.agent} size={32} isAgent/>
            <div>
              <div style={{ fontSize: 12, color: 'var(--fg-tertiary)', marginBottom: 4 }}>
                <b style={{ color: 'rgba(0,0,0,.9)', fontWeight: 600 }}>Claude Code</b>
                <span className="steve-mono" style={{ marginLeft: 8, fontSize: 11 }}>正在思考 split.test.ts…</span>
              </div>
              <div className="steve-typing" style={{ padding: '10px 14px', background: '#fafafa',
                borderRadius: 10, display: 'inline-flex', alignItems: 'center' }}>
                <span/><span/><span/>
              </div>
            </div>
          </div>
        </div>

        {/* Composer */}
        <div style={{ padding: '14px 28px 20px', borderTop: 'var(--border-whisper)',
          background: '#ffffff' }}>
          <div style={{ border: '1px solid rgba(0,0,0,.12)', borderRadius: 10,
            background: 'white', padding: '8px 10px' }}>
            <div style={{ display: 'flex', gap: 6, alignItems: 'center', marginBottom: 4 }}>
              <button className="steve-btn sm" style={{ padding: '3px 8px', fontSize: 11 }}>
                <Icon d={I.at} size={11}/> @Claude Code
              </button>
              <button className="steve-btn sm" style={{ padding: '3px 8px', fontSize: 11 }}>/ 命令</button>
              <button className="steve-btn sm" style={{ padding: '3px 8px', fontSize: 11 }}>
                <Icon d={I.paperclip} size={11}/>
              </button>
              <span style={{ flex: 1 }}/>
              <span className="steve-mono" style={{ fontSize: 10 }}>⌘↵ 发送</span>
            </div>
            <textarea value={composer} onChange={e => setComposer(e.target.value)}
              placeholder="回复消息，或直接 @Claude Code 派活…"
              style={{ width: '100%', border: 0, outline: 0, resize: 'none',
                fontSize: 13.5, lineHeight: 1.55, fontFamily: 'var(--font-sans)',
                color: 'rgba(0,0,0,.92)', padding: '6px 4px', minHeight: 54 }}/>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 4 }}>
              <span className="steve-mono" style={{ fontSize: 10.5 }}>
                <Icon d={I.thread} size={11} style={{ verticalAlign: -2, marginRight: 4 }}/>
                回复后会归入话题 t_sync_01
              </span>
              <button className="steve-btn pr sm">发送 <Icon d={I.arrowRight} size={11}/></button>
            </div>
          </div>
        </div>
      </section>

      {/* RIGHT — Claude Code workspace */}
      <aside style={{ background: '#ffffff', borderLeft: 'var(--border-whisper)',
        display: 'grid', gridTemplateRows: 'auto auto 1fr', minHeight: 0 }}>
        <div style={{ padding: '16px 20px', borderBottom: 'var(--border-whisper)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{ width: 28, height: 28, borderRadius: 6, background: 'var(--ink-1000)',
              color: 'white', display: 'grid', placeItems: 'center',
              fontFamily: 'var(--font-mono)', fontWeight: 600, fontSize: 12 }}>C</div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 13, fontWeight: 600 }}>Claude Code · 工作区</div>
              <div className="steve-mono" style={{ fontSize: 10.5 }}>
                <Icon d={I.branch} size={10} style={{ verticalAlign: -1 }}/> review/settlement-sync
              </div>
            </div>
            <StatusPill status="running" label="运行中"/>
          </div>
        </div>

        <nav style={{ display: 'flex', borderBottom: 'var(--border-whisper)', padding: '0 12px' }}>
          {[
            { k: 'files', label: '文件', icon: I.file },
            { k: 'diff', label: 'Diff', icon: I.diff },
            { k: 'terminal', label: '终端', icon: I.terminal },
          ].map(t => (
            <button key={t.k} onClick={() => setWorkspaceTab(t.k)} style={{
              border: 0, background: 'transparent', padding: '10px 14px',
              fontSize: 12.5, fontWeight: workspaceTab === t.k ? 600 : 500,
              color: workspaceTab === t.k ? 'rgba(0,0,0,.92)' : 'var(--fg-tertiary)',
              borderBottom: workspaceTab === t.k ? '2px solid var(--brand-500)' : '2px solid transparent',
              cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6,
              marginBottom: -1,
            }}>
              <Icon d={t.icon} size={12}/>{t.label}
            </button>
          ))}
          <span style={{ flex: 1 }}/>
          <button style={{ padding: '0 8px', color: 'var(--fg-tertiary)',
            background: 'transparent', border: 0, cursor: 'pointer' }}>
            <Icon d={I.eye} size={14}/>
          </button>
        </nav>

        <div className="steve-scroll" style={{ overflow: 'auto', padding: '14px 18px' }}>
          {workspaceTab === 'files' && <FileTree files={M.workspaceFiles}/>}
          {workspaceTab === 'diff' && <DiffView/>}
          {workspaceTab === 'terminal' && <TerminalView lines={M.terminal}/>}
        </div>
      </aside>
    </div>
  );
}

// ─── Helpers ───
const DayDivider = ({ text }) => (
  <div style={{ display: 'flex', alignItems: 'center', gap: 12, margin: '8px 0 20px' }}>
    <div style={{ flex: 1, height: 1, background: 'rgba(0,0,0,.06)' }}/>
    <span className="steve-mono" style={{ fontSize: 10.5 }}>{text}</span>
    <div style={{ flex: 1, height: 1, background: 'rgba(0,0,0,.06)' }}/>
  </div>
);

function MessageRow({ m, sender, expanded, onToggle, showCliInline }) {
  const isAgent = sender?.role === 'agent';
  return (
    <div style={{ display: 'flex', gap: 12, padding: '6px 0 14px',
      opacity: m.type === 'thinking_summary' ? 0.9 : 1 }}>
      <Avatar m={sender} size={32} isAgent={isAgent}/>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 10, marginBottom: 4 }}>
          <b style={{ fontSize: 13, color: 'rgba(0,0,0,.92)', fontWeight: 600 }}>{sender?.name}</b>
          {isAgent && <span className="steve-mono" style={{ fontSize: 10, color: 'var(--brand-600)' }}>AGENT</span>}
          <span className="steve-mono" style={{ fontSize: 10.5 }}>{m.time}</span>
          {m.threadId && (
            <span className="steve-mono" style={{ fontSize: 10, color: 'var(--fg-tertiary)',
              padding: '1px 5px', background: '#f2f2f1', borderRadius: 3 }}>
              ↳ {m.threadId}
            </span>
          )}
        </div>

        {m.type === 'text' && (
          <div style={{ fontSize: 14, lineHeight: 1.55, color: 'rgba(0,0,0,.92)' }}>
            <Msg text={m.text}/>
          </div>
        )}

        {m.type === 'agent_ack' && (
          <div style={{ padding: '10px 14px', background: '#fafafa', border: '1px solid #f0e4d8',
            borderRadius: 10, fontSize: 13.5, lineHeight: 1.55 }}>
            <div style={{ marginBottom: 6 }}><StatusPill status={m.status}/></div>
            {m.text}
          </div>
        )}

        {m.type === 'tool_call' && (
          <div style={{ border: '1px solid rgba(0,0,0,.1)', borderRadius: 10,
            background: '#fafafa', overflow: 'hidden' }}>
            <button onClick={onToggle} style={{
              width: '100%', padding: '9px 12px', background: 'transparent',
              border: 0, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 10,
              fontFamily: 'var(--font-mono)', fontSize: 12, color: 'rgba(0,0,0,.85)',
              textAlign: 'left',
            }}>
              <Icon d={expanded ? I.chevronDown : I.chevron} size={12}/>
              <span style={{ color: 'var(--brand-600)' }}>[{m.tool}]</span>
              <span>{m.summary}</span>
              <span style={{ flex: 1 }}/>
              <span style={{ color: 'var(--fg-tertiary)' }}>{m.duration}</span>
            </button>
            {expanded && m.files && (
              <div style={{ padding: '4px 12px 12px 32px', borderTop: '1px dashed rgba(0,0,0,.08)' }}>
                {m.files.map(f => (
                  <div key={f.path} className="steve-mono" style={{ fontSize: 11.5,
                    display: 'flex', alignItems: 'center', gap: 8, padding: '3px 0',
                    color: 'var(--fg-secondary)' }}>
                    <Icon d={I.file} size={11} style={{ color: 'var(--fg-tertiary)' }}/>
                    {f.path}
                    <span style={{ flex: 1 }}/>
                    <span style={{ color: 'var(--fg-tertiary)' }}>{f.lines} lines</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {m.type === 'thinking_summary' && (
          <div style={{ padding: '10px 14px', borderLeft: '2px solid var(--brand-300)',
            background: 'rgba(208,106,58,0.04)', fontSize: 13, lineHeight: 1.55,
            color: 'var(--fg-secondary)', borderRadius: '0 6px 6px 0' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 6 }}>
              <Icon d={I.sparkle} size={12} style={{ color: 'var(--brand-500)' }}/>
              <b style={{ fontSize: 11, color: 'var(--brand-700)', fontWeight: 600,
                letterSpacing: '0.06em', textTransform: 'uppercase' }}>思考摘要</b>
            </div>
            <div style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic', color: 'rgba(0,0,0,.85)' }}>
              "{m.text}"
            </div>
            {m.ticks && (
              <ul style={{ margin: '8px 0 0', paddingLeft: 18, fontSize: 12 }}>
                {m.ticks.map((t, i) => <li key={i} style={{ marginBottom: 2 }}>{t}</li>)}
              </ul>
            )}
          </div>
        )}

        {m.type === 'code_diff' && (
          <div style={{ border: '1px solid rgba(0,0,0,.12)', borderRadius: 10,
            background: 'white', overflow: 'hidden' }}>
            <div style={{ padding: '12px 14px', borderBottom: 'var(--border-whisper)',
              background: '#fafafa', display: 'flex', alignItems: 'center', gap: 12 }}>
              <Icon d={I.diff} size={16} style={{ color: 'var(--brand-500)' }}/>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 13.5, fontWeight: 600 }}>{m.title}</div>
                <div className="steve-mono" style={{ fontSize: 11, marginTop: 2 }}>
                  <Icon d={I.branch} size={10} style={{ verticalAlign: -1 }}/> {m.branch}
                  <span style={{ margin: '0 8px' }}>·</span>
                  {m.files} 个文件 · <span style={{ color: 'var(--success-500)' }}>+{m.additions}</span> <span style={{ color: 'var(--danger-500)' }}>−{m.deletions}</span>
                </div>
              </div>
              <StatusPill status="ready" label="待 review"/>
            </div>
            {showCliInline !== false && m.snippets && (
              <pre style={{ margin: 0, padding: '10px 14px', fontFamily: 'var(--font-mono)',
                fontSize: 11.5, lineHeight: 1.55, overflow: 'auto', background: '#fafafa' }}>
                <span className="steve-mono" style={{ color: 'var(--fg-tertiary)', fontSize: 10.5 }}>services/settlement/split.ts</span>
                {'\n'}
                {m.snippets[0].hunks.map((h, i) => (
                  <div key={i} style={{
                    background: h.type === '+' ? 'rgba(31,122,76,0.08)' : h.type === '-' ? 'rgba(181,51,51,0.08)' : 'transparent',
                    color: h.type === '+' ? 'var(--success-700)' : h.type === '-' ? '#8b2424' : 'inherit',
                    padding: '0 4px',
                  }}>{h.type} {h.text}</div>
                ))}
              </pre>
            )}
            <div style={{ padding: 12, display: 'flex', gap: 8, alignItems: 'center',
              borderTop: 'var(--border-whisper)' }}>
              <button className="steve-btn sm pr">Approve & merge</button>
              <button className="steve-btn sm">请求修改</button>
              <button className="steve-btn sm">查看完整 diff</button>
              <span style={{ flex: 1 }}/>
              <span className="steve-mono" style={{ fontSize: 10.5 }}>指派给 @叶楠</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function FileTree({ files, depth = 0 }) {
  const [open, setOpen] = useStateA({});
  const renderNode = (n, d = 0) => {
    const isOpen = n.kind === 'dir' && (n.open || open[n.path]);
    const statusColor = {
      read: 'var(--fg-tertiary)',
      modified: 'var(--brand-500)',
      added: 'var(--success-500)',
      queued: 'var(--fg-muted)',
    }[n.status] || 'var(--fg-tertiary)';
    return (
      <div key={n.path}>
        <div onClick={() => n.kind === 'dir' && setOpen(o => ({ ...o, [n.path]: !isOpen }))}
          style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '3px 0',
            paddingLeft: 6 + d * 16, fontSize: 12.5, cursor: n.kind === 'dir' ? 'pointer' : 'default',
            fontFamily: 'var(--font-mono)', color: 'rgba(0,0,0,.85)' }}>
          {n.kind === 'dir'
            ? <Icon d={isOpen ? I.chevronDown : I.chevron} size={10} style={{ color: 'var(--fg-tertiary)' }}/>
            : <span style={{ width: 10, display: 'inline-block' }}/>}
          <Icon d={n.kind === 'dir' ? I.folder : I.file} size={12}
            style={{ color: n.kind === 'dir' ? 'var(--brand-500)' : 'var(--fg-tertiary)' }}/>
          <span>{n.path.split('/').filter(Boolean).pop()}{n.kind === 'dir' ? '/' : ''}</span>
          <span style={{ flex: 1 }}/>
          {n.status && n.status !== 'read' && (
            <span style={{ fontSize: 10, color: statusColor, fontWeight: 600 }}>
              {n.status === 'modified' && `±${n.additions}/${n.deletions}`}
              {n.status === 'added' && `+${n.additions}`}
              {n.status === 'queued' && '队列'}
            </span>
          )}
        </div>
        {isOpen && n.children && n.children.map(c => renderNode(c, d + 1))}
      </div>
    );
  };
  return <div>{files.map(f => renderNode(f, 0))}</div>;
}

function DiffView() {
  return (
    <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11.5, lineHeight: 1.6 }}>
      <div style={{ padding: '6px 10px', background: '#fafafa', borderRadius: 6,
        marginBottom: 10, fontSize: 11, color: 'var(--fg-secondary)' }}>
        services/settlement/split.ts · <span style={{ color: 'var(--success-500)' }}>+18</span> <span style={{ color: 'var(--danger-500)' }}>−6</span>
      </div>
      {[
        { n: 140, t: ' ', text: 'export async function settleTargets(targets: Target[]) {' },
        { n: 141, t: ' ', text: '  const ctx = await loadContext();' },
        { n: 142, t: '-', text: '  for (const target of targets) {' },
        { n: 143, t: '-', text: '    await transfer(target, ctx);' },
        { n: 144, t: '-', text: '  }' },
        { n: 142, t: '+', text: '  await Promise.all(' },
        { n: 143, t: '+', text: '    targets.map((t) =>' },
        { n: 144, t: '+', text: '      withRetry(' },
        { n: 145, t: '+', text: '        () => transfer(t, ctx),' },
        { n: 146, t: '+', text: '        { times: 3, backoff: "exp" }' },
        { n: 147, t: '+', text: '      )' },
        { n: 148, t: '+', text: '    )' },
        { n: 149, t: '+', text: '  );' },
        { n: 150, t: ' ', text: '  await ctx.flush();' },
        { n: 151, t: ' ', text: '}' },
      ].map((ln, i) => (
        <div key={i} style={{
          background: ln.t === '+' ? 'rgba(31,122,76,.08)' : ln.t === '-' ? 'rgba(181,51,51,.08)' : 'transparent',
          color: ln.t === '+' ? 'var(--success-700)' : ln.t === '-' ? '#8b2424' : 'rgba(0,0,0,.85)',
          display: 'flex', gap: 8,
        }}>
          <span style={{ width: 28, textAlign: 'right', color: 'var(--fg-muted)', fontSize: 10 }}>{ln.n}</span>
          <span style={{ width: 10, color: ln.t === '+' ? 'var(--success-500)' : 'var(--danger-500)' }}>{ln.t}</span>
          <span style={{ flex: 1, whiteSpace: 'pre' }}>{ln.text}</span>
        </div>
      ))}
    </div>
  );
}

function TerminalView({ lines }) {
  const kindColor = {
    cmd: 'rgba(0,0,0,.9)', info: 'var(--fg-secondary)',
    ok: 'var(--success-500)', warn: 'var(--warning-500)', err: 'var(--danger-500)',
  };
  return (
    <div style={{ background: '#141413', borderRadius: 8, padding: 12,
      fontFamily: 'var(--font-mono)', fontSize: 11.5, lineHeight: 1.6,
      color: '#e8e8e4', minHeight: '100%' }}>
      {lines.map((l, i) => (
        <div key={i} style={{ display: 'flex', gap: 10, padding: '1px 0' }}>
          <span style={{ color: '#5a5a55', fontSize: 10 }}>{l.t}</span>
          <span style={{ color: l.kind === 'cmd' ? '#f5f5f4'
            : l.kind === 'ok' ? '#7fc894'
            : l.kind === 'warn' ? '#e8a16c'
            : l.kind === 'err' ? '#e68f8f'
            : '#a39e98', flex: 1 }}>{l.text}</span>
        </div>
      ))}
      <div style={{ display: 'flex', gap: 10, marginTop: 6 }}>
        <span style={{ color: '#7fc894' }}>$</span>
        <span className="steve-cursor" style={{ color: '#f5f5f4' }}></span>
      </div>
    </div>
  );
}

window.VariantA = VariantA;

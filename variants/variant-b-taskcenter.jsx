// Variant B — 任务中心
// 把群聊里的每次 @Claude 派活变成可追踪的"任务卡"。
// 群聊是入口，任务卡是主角。左侧任务看板 + 右侧任务详情（步骤流 + 讨论）

const { useState: useStateB } = React;

function VariantB({ tweaks, scenario }) {
  const M = window.MOCK;
  const [activeTask, setActiveTask] = useStateB('T-142');
  const [tab, setTab] = useStateB('steps');
  const sc = M.scenarios[scenario] || M.scenarios.squad;
  const memberById = Object.fromEntries(sc.members.map(m => [m.id, m]));
  const task = M.tasks.find(t => t.id === activeTask) || M.tasks[0];

  const grouped = {
    running: M.tasks.filter(t => t.status === 'running'),
    review: M.tasks.filter(t => t.status === 'review'),
    queued: M.tasks.filter(t => t.status === 'queued'),
    blocked: M.tasks.filter(t => t.status === 'blocked'),
    done: M.tasks.filter(t => t.status === 'done'),
  };

  return (
    <div style={{
      width: 1440, height: 900, background: 'var(--white)',
      display: 'grid', gridTemplateColumns: '360px 1fr 360px',
      fontFamily: 'var(--font-sans)', color: 'var(--fg-primary)',
      borderRadius: 2, overflow: 'hidden', border: 'var(--border-whisper)',
    }}>
      {/* LEFT — Task board */}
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
              <div className="steve-chip" style={{ marginTop: 2, fontSize: 9 }}>任务中心 · #{sc.chatTitle}</div>
            </div>
          </div>
          <div style={{ position: 'relative', marginBottom: 8 }}>
            <div style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)',
              color: 'var(--fg-tertiary)', display: 'flex' }}><Icon d={I.search} size={14}/></div>
            <input placeholder="搜索任务或派活给 Claude…" style={{
              width: '100%', height: 30, padding: '0 10px 0 30px', fontSize: 11.5,
              border: '1px solid rgba(0,0,0,.1)', borderRadius: 6, background: '#fff',
              outline: 'none', color: 'var(--fg-primary)',
            }}/>
          </div>
          <div style={{ display: 'flex', gap: 6 }}>
            <button className="steve-btn sm pr" style={{ flex: 1 }}>
              <Icon d={I.plus} size={11}/> 新任务
            </button>
            <button className="steve-btn sm">筛选</button>
          </div>
        </header>
        <div className="steve-scroll" style={{ overflow: 'auto' }}>
          {[
            { key: 'running', label: '正在执行', status: 'running' },
            { key: 'review', label: '等待 review', status: 'review' },
            { key: 'blocked', label: '被阻塞', status: 'blocked' },
            { key: 'queued', label: '队列中', status: 'queued' },
            { key: 'done', label: '已完成（今天）', status: 'done' },
          ].map(g => (
            <div key={g.key} style={{ padding: '14px 16px 4px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
                <StatusPill status={g.status} label={g.label}/>
                <span className="steve-mono" style={{ fontSize: 10.5 }}>{grouped[g.key].length}</span>
              </div>
              {grouped[g.key].map(t => (
                <TaskCard key={t.id} task={t} active={t.id === activeTask}
                  owner={memberById[t.owner]} onClick={() => setActiveTask(t.id)}/>
              ))}
            </div>
          ))}
        </div>
      </aside>

      {/* CENTER — Task detail */}
      <section style={{ display: 'grid', gridTemplateRows: 'auto auto 1fr', minWidth: 0 }}>
        <header style={{ padding: '24px 32px 16px', borderBottom: 'var(--border-whisper)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 6 }}>
            <span className="steve-chip">{task.id}</span>
            <span className="steve-mono" style={{ fontSize: 11 }}>
              派活于 {task.assigned} · 更新于 {task.updated}
            </span>
            <span style={{ flex: 1 }}/>
            <StatusPill status={task.status}/>
          </div>
          <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: 34, fontWeight: 500,
            letterSpacing: '-0.02em', margin: 0, lineHeight: 1.1 }}>{task.title}</h1>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginTop: 14 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span className="steve-mono" style={{ fontSize: 10.5 }}>派活人</span>
              <Avatar m={memberById[task.owner]} size={22}/>
              <span style={{ fontSize: 13 }}>{memberById[task.owner]?.name}</span>
            </div>
            <span style={{ color: 'var(--fg-muted)' }}>·</span>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span className="steve-mono" style={{ fontSize: 10.5 }}>执行者</span>
              <Avatar m={memberById.agent} size={22} isAgent/>
              <span style={{ fontSize: 13 }}>Claude Code</span>
            </div>
            {task.reviewer && (
              <>
                <span style={{ color: 'var(--fg-muted)' }}>·</span>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <span className="steve-mono" style={{ fontSize: 10.5 }}>Reviewer</span>
                  <Avatar m={memberById[task.reviewer]} size={22}/>
                </div>
              </>
            )}
            <span style={{ flex: 1 }}/>
            <button className="steve-btn sm">
              <Icon d={I.thread} size={11}/> 在群里查看
            </button>
            <button className="steve-btn sm pr">
              <Icon d={I.check} size={11}/> Approve
            </button>
          </div>
        </header>

        <nav style={{ display: 'flex', gap: 4, padding: '0 32px', borderBottom: 'var(--border-whisper)' }}>
          {['steps', 'diff', 'terminal', 'discussion'].map(t => (
            <button key={t} onClick={() => setTab(t)} style={{
              border: 0, background: 'transparent', padding: '12px 14px',
              fontSize: 13, fontWeight: tab === t ? 600 : 500,
              color: tab === t ? 'rgba(0,0,0,.92)' : 'var(--fg-tertiary)',
              borderBottom: tab === t ? '2px solid var(--brand-500)' : '2px solid transparent',
              marginBottom: -1, cursor: 'pointer', fontFamily: 'var(--font-sans)',
            }}>{
              { steps: '步骤流', diff: '代码改动', terminal: '终端', discussion: '讨论（3）' }[t]
            }</button>
          ))}
          <span style={{ flex: 1 }}/>
          <div style={{ padding: '10px 0', display: 'flex', alignItems: 'center', gap: 8 }}>
            <span className="steve-mono" style={{ fontSize: 10.5 }}>进度</span>
            <div style={{ width: 120, height: 4, borderRadius: 2, background: 'rgba(0,0,0,.08)', overflow: 'hidden' }}>
              <div style={{ width: `${task.progress}%`, height: '100%',
                background: task.status === 'blocked' ? 'var(--danger-500)' : 'var(--brand-500)',
                transition: 'width .3s' }}/>
            </div>
            <span className="steve-mono" style={{ fontSize: 11, fontWeight: 600 }}>{task.progress}%</span>
          </div>
        </nav>

        <div className="steve-scroll" style={{ overflow: 'auto', padding: '24px 32px' }}>
          {tab === 'steps' && <StepsFlow task={task}/>}
          {tab === 'diff' && <DiffFull/>}
          {tab === 'terminal' && <MiniTerminal lines={M.terminal}/>}
          {tab === 'discussion' && <DiscussionThread memberById={memberById}/>}
        </div>
      </section>

      {/* RIGHT — Context (chat excerpt + artifacts) */}
      <aside style={{ background: '#ffffff', borderLeft: 'var(--border-whisper)',
        display: 'grid', gridTemplateRows: 'auto 1fr', minHeight: 0, overflow: 'hidden' }}>
        <header style={{ padding: '16px 20px', borderBottom: 'var(--border-whisper)' }}>
          <div className="steve-chip" style={{ marginBottom: 4 }}>上下文 · 群聊片段</div>
          <div style={{ fontSize: 13, fontWeight: 600 }}>#{sc.chatTitle}</div>
        </header>
        <div className="steve-scroll" style={{ overflow: 'auto', padding: '16px 20px' }}>
          <div style={{ fontSize: 12, color: 'var(--fg-tertiary)', marginBottom: 10,
            paddingLeft: 10, borderLeft: '2px solid rgba(0,0,0,.08)' }}>
            <div style={{ marginBottom: 6, display: 'flex', alignItems: 'center', gap: 8 }}>
              <Avatar m={memberById.u_pd} size={20}/>
              <b style={{ fontSize: 12.5, color: 'rgba(0,0,0,.9)' }}>叶楠</b>
              <span className="steve-mono" style={{ fontSize: 10 }}>14:05</span>
            </div>
            下周三要 demo 新的分账流程，现在的 PRD 还是上周版本…
          </div>
          <div style={{ fontSize: 13, color: 'rgba(0,0,0,.9)', marginBottom: 14,
            paddingLeft: 10, borderLeft: '2px solid var(--brand-300)', background: 'rgba(208,106,58,.04)',
            borderRadius: '0 4px 4px 0', padding: '8px 10px' }}>
            <div style={{ marginBottom: 6, display: 'flex', alignItems: 'center', gap: 8 }}>
              <Avatar m={memberById.u_me || M.currentUser} size={20}/>
              <b style={{ fontSize: 12.5 }}>林远</b>
              <span className="steve-mono" style={{ fontSize: 10 }}>14:06</span>
              <span style={{ marginLeft: 'auto', fontSize: 10, color: 'var(--brand-600)', fontWeight: 600 }}>派活消息</span>
            </div>
            <Msg text="@Claude Code 读一下 services/settlement/ 里的最新实现，对照 docs/prd/settlement-v3.md，生成一份 diff 报告。"/>
          </div>

          <div style={{ marginTop: 20 }}>
            <div className="steve-chip" style={{ marginBottom: 10 }}>产出物</div>
            {[
              { icon: I.diff, label: 'PR #234 · settlement-sync', sub: '+128 / −42 · 3 files' },
              { icon: I.file, label: 'review-report.md', sub: '由 Claude 生成 · 14:21' },
              { icon: I.terminal, label: 'run-log.txt', sub: '32 条记录' },
            ].map((a, i) => (
              <div key={i} style={{ display: 'flex', gap: 10, padding: '10px 0',
                borderBottom: 'var(--border-whisper)', cursor: 'pointer', alignItems: 'center' }}>
                <div style={{ width: 32, height: 32, borderRadius: 6, background: '#ffffff',
                  border: '1px solid rgba(0,0,0,0.08)',
                  display: 'grid', placeItems: 'center', color: 'var(--fg-secondary)' }}>
                  <Icon d={a.icon} size={14}/>
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 12.5, fontWeight: 500, color: 'rgba(0,0,0,.9)' }}>{a.label}</div>
                  <div className="steve-mono" style={{ fontSize: 10.5 }}>{a.sub}</div>
                </div>
                <Icon d={I.arrowRight} size={12} style={{ color: 'var(--fg-tertiary)' }}/>
              </div>
            ))}
          </div>

          <div style={{ marginTop: 20 }}>
            <div className="steve-chip" style={{ marginBottom: 10 }}>如果通过</div>
            <div style={{ padding: 12, border: 'var(--border-whisper)', borderRadius: 8, fontSize: 12.5,
              color: 'var(--fg-secondary)', lineHeight: 1.55 }}>
              Claude 将合并到 <span className="steve-mono" style={{ color: 'var(--brand-600)' }}>main</span>，
              通知 @叶楠 和 @沈瑾，并自动开下一个任务 <span className="steve-mono">T-143</span>。
            </div>
          </div>
        </div>
      </aside>
    </div>
  );
}

function TaskCard({ task, active, owner, onClick }) {
  return (
    <button onClick={onClick} style={{
      width: '100%', textAlign: 'left', border: 'none',
      background: active ? 'white' : 'transparent',
      boxShadow: active ? 'var(--shadow-whisper), 0 0 0 1px var(--brand-300)' : 'none',
      borderRadius: 8, padding: '10px 12px', marginBottom: 6, cursor: 'pointer',
      color: 'inherit', transition: 'all .12s',
    }}>
      <div style={{ display: 'flex', alignItems: 'baseline', gap: 8, marginBottom: 4 }}>
        <span className="steve-mono" style={{ fontSize: 10.5, color: 'var(--fg-tertiary)' }}>{task.id}</span>
        <span style={{ flex: 1 }}/>
        <Avatar m={owner} size={16}/>
      </div>
      <div style={{ fontSize: 13, fontWeight: 500, color: 'rgba(0,0,0,.92)', lineHeight: 1.4,
        marginBottom: 6 }}>{task.title}</div>
      {task.status !== 'queued' && task.status !== 'done' && (
        <div style={{ height: 3, borderRadius: 2, background: 'rgba(0,0,0,.06)', overflow: 'hidden', marginBottom: 4 }}>
          <div style={{ width: `${task.progress}%`, height: '100%',
            background: task.status === 'blocked' ? 'var(--danger-500)' : 'var(--brand-500)' }}/>
        </div>
      )}
      {task.blocker && (
        <div style={{ fontSize: 11, color: 'var(--danger-500)', marginTop: 4,
          display: 'flex', alignItems: 'center', gap: 4 }}>
          <Icon d={I.circle} size={9}/> {task.blocker}
        </div>
      )}
    </button>
  );
}

function StepsFlow({ task }) {
  return (
    <div>
      <div style={{ marginBottom: 18 }}>
        <div className="steve-chip" style={{ marginBottom: 6 }}>原始派活</div>
        <div style={{ fontFamily: 'var(--font-serif)', fontSize: 18, fontStyle: 'italic',
          color: 'rgba(0,0,0,.85)', lineHeight: 1.45, letterSpacing: '-0.005em',
          padding: '12px 16px', borderLeft: '3px solid var(--brand-500)',
          background: 'rgba(208,106,58,.03)', borderRadius: '0 8px 8px 0' }}>
          "读一下 <span className="steve-mono" style={{ fontSize: 13, fontStyle: 'normal' }}>services/settlement/</span> 里的最新实现，
          对照 PRD，生成一份 diff 报告。"
        </div>
      </div>

      <div className="steve-chip" style={{ marginBottom: 12 }}>Claude 的执行计划</div>
      <div style={{ position: 'relative' }}>
        <div style={{ position: 'absolute', left: 11, top: 8, bottom: 8, width: 1, background: 'rgba(0,0,0,.1)' }}/>
        {task.steps.map((s, i) => (
          <div key={i} style={{ display: 'flex', gap: 14, paddingBottom: 18, position: 'relative' }}>
            <div style={{ width: 22, height: 22, borderRadius: '50%',
              background: s.done ? 'var(--success-500)' : s.current ? 'white' : '#ffffff',
              boxShadow: !s.done && !s.current ? 'inset 0 0 0 1px rgba(0,0,0,0.1)' : 'none',
              border: s.current ? '2px solid var(--brand-500)' : 'none',
              display: 'grid', placeItems: 'center', flexShrink: 0, zIndex: 1,
              boxShadow: s.current ? '0 0 0 4px rgba(208,106,58,.12)' : 'none' }}>
              {s.done && <Icon d={I.check} size={12} stroke={2.2} style={{ color: 'white' }}/>}
              {s.current && <span style={{ width: 6, height: 6, borderRadius: '50%',
                background: 'var(--brand-500)', animation: 'stevePulse 1.6s ease-in-out infinite' }}/>}
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: 10 }}>
                <b style={{ fontSize: 14, fontWeight: s.current ? 600 : 500,
                  color: s.done ? 'var(--fg-secondary)' : 'rgba(0,0,0,.9)' }}>{s.label}</b>
                {s.duration && <span className="steve-mono" style={{ fontSize: 10.5 }}>{s.duration}</span>}
                {s.current && <StatusPill status="running" label="进行中"/>}
              </div>
              {i === 0 && s.done && (
                <div style={{ marginTop: 6, padding: '8px 12px', background: '#fafafa',
                  borderRadius: 6, fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--fg-secondary)' }}>
                  读取 14 个文件 · 索引 3,842 行
                </div>
              )}
              {i === 2 && s.done && (
                <div style={{ marginTop: 6, padding: '8px 12px', background: '#fafafa',
                  borderRadius: 6, fontSize: 12, color: 'var(--fg-secondary)', lineHeight: 1.5 }}>
                  3 个文件变更 · <span style={{ color: 'var(--success-500)', fontFamily: 'var(--font-mono)' }}>+128</span> <span style={{ color: 'var(--danger-500)', fontFamily: 'var(--font-mono)' }}>−42</span>
                  <br/>
                  <span style={{ fontStyle: 'italic', color: 'var(--fg-tertiary)' }}>"把串行的分账改成并行，retry 用指数退避。"</span>
                </div>
              )}
              {i === 3 && s.current && (
                <div style={{ marginTop: 6, fontSize: 12, color: 'var(--fg-secondary)' }}>
                  等待 <Avatar m={{ id: 'u_pd', name: '叶楠', initial: '叶', color: '#1f7a4c' }} size={14}/> <b>叶楠</b> approve
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function DiffFull() {
  return (
    <div>
      <div style={{ marginBottom: 16, padding: '10px 14px', background: '#fafafa',
        borderRadius: 8, fontFamily: 'var(--font-mono)', fontSize: 12 }}>
        <Icon d={I.branch} size={11} style={{ verticalAlign: -1 }}/> review/settlement-sync
        <span style={{ margin: '0 8px' }}>·</span>
        3 files · <span style={{ color: 'var(--success-500)' }}>+128</span> <span style={{ color: 'var(--danger-500)' }}>−42</span>
      </div>
      <DiffBlock title="services/settlement/split.ts" additions={18} deletions={6}/>
      <DiffBlock title="services/settlement/retry.ts" additions={34} deletions={0} additive/>
      <DiffBlock title="tests/settlement/split.test.ts" additions={42} deletions={0} additive/>
    </div>
  );
}

function DiffBlock({ title, additions, deletions, additive }) {
  return (
    <div style={{ border: 'var(--border-whisper)', borderRadius: 8, marginBottom: 14, overflow: 'hidden' }}>
      <div style={{ padding: '10px 14px', background: '#fafafa', display: 'flex', alignItems: 'center', gap: 10,
        fontFamily: 'var(--font-mono)', fontSize: 12 }}>
        <Icon d={I.file} size={12} style={{ color: 'var(--fg-tertiary)' }}/>
        <b>{title}</b>
        <span style={{ flex: 1 }}/>
        <span style={{ color: 'var(--success-500)' }}>+{additions}</span>
        <span style={{ color: 'var(--danger-500)' }}>−{deletions}</span>
      </div>
      <pre style={{ margin: 0, padding: 12, fontFamily: 'var(--font-mono)', fontSize: 11.5,
        lineHeight: 1.55, background: 'white', overflow: 'auto' }}>
{additive
? <><span style={{ background: 'rgba(31,122,76,.08)', color: 'var(--success-700)', display: 'block' }}>+ export async function withRetry&lt;T&gt;(fn: () =&gt; Promise&lt;T&gt;, opts) {'{'}</span>
<span style={{ background: 'rgba(31,122,76,.08)', color: 'var(--success-700)', display: 'block' }}>+   let delay = 100;</span>
<span style={{ background: 'rgba(31,122,76,.08)', color: 'var(--success-700)', display: 'block' }}>+   for (let i = 0; i &lt; opts.times; i++) {'{'}</span>
<span style={{ background: 'rgba(31,122,76,.08)', color: 'var(--success-700)', display: 'block' }}>+     try {'{'} return await fn(); {'}'} catch (e) {'{'}</span>
<span style={{ background: 'rgba(31,122,76,.08)', color: 'var(--success-700)', display: 'block' }}>+       if (i === opts.times - 1) throw e;</span>
<span style={{ background: 'rgba(31,122,76,.08)', color: 'var(--success-700)', display: 'block' }}>+       await sleep(delay); delay *= 2;</span>
<span style={{ background: 'rgba(31,122,76,.08)', color: 'var(--success-700)', display: 'block' }}>+     {'}'}</span>
<span style={{ background: 'rgba(31,122,76,.08)', color: 'var(--success-700)', display: 'block' }}>+   {'}'}</span>
<span style={{ background: 'rgba(31,122,76,.08)', color: 'var(--success-700)', display: 'block' }}>+ {'}'}</span></>
: <><span style={{ background: 'rgba(181,51,51,.08)', color: '#8b2424', display: 'block' }}>-   for (const target of targets) {'{'}</span>
<span style={{ background: 'rgba(181,51,51,.08)', color: '#8b2424', display: 'block' }}>-     await transfer(target, ctx);</span>
<span style={{ background: 'rgba(181,51,51,.08)', color: '#8b2424', display: 'block' }}>-   {'}'}</span>
<span style={{ background: 'rgba(31,122,76,.08)', color: 'var(--success-700)', display: 'block' }}>+   await Promise.all(targets.map((t) =&gt;</span>
<span style={{ background: 'rgba(31,122,76,.08)', color: 'var(--success-700)', display: 'block' }}>+     withRetry(() =&gt; transfer(t, ctx), {'{'} times: 3 {'}'})));</span></>}
      </pre>
    </div>
  );
}

function MiniTerminal({ lines }) {
  return (
    <div style={{ background: '#141413', borderRadius: 8, padding: 14,
      fontFamily: 'var(--font-mono)', fontSize: 11.5, lineHeight: 1.65, color: '#e8e8e4' }}>
      {lines.map((l, i) => (
        <div key={i} style={{ display: 'flex', gap: 10 }}>
          <span style={{ color: '#5a5a55' }}>{l.t}</span>
          <span style={{ color: l.kind === 'cmd' ? '#f5f5f4'
            : l.kind === 'ok' ? '#7fc894'
            : l.kind === 'warn' ? '#e8a16c' : '#a39e98', flex: 1 }}>{l.text}</span>
        </div>
      ))}
    </div>
  );
}

function DiscussionThread({ memberById }) {
  const items = [
    { sender: 'u_pd', time: '14:22', text: '看了 diff，retry 策略要改成指数退避。另外单元测试加一下。' },
    { sender: 'agent', time: '14:22', text: '收到，我这就改。预计 3 分钟。', agent: true },
    { sender: 'u_ux', time: '14:23', text: '顺便确认一下 UI 文案的变更是独立 PR 吗？我担心耦合。' },
  ];
  return (
    <div>
      {items.map((it, i) => {
        const m = memberById[it.sender] || { name: 'Claude Code', initial: 'C', color: '#141413' };
        return (
          <div key={i} style={{ display: 'flex', gap: 12, marginBottom: 14 }}>
            <Avatar m={m} size={28} isAgent={it.agent}/>
            <div style={{ flex: 1 }}>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: 10, marginBottom: 4 }}>
                <b style={{ fontSize: 13 }}>{m.name}</b>
                <span className="steve-mono" style={{ fontSize: 10.5 }}>{it.time}</span>
              </div>
              <div style={{ fontSize: 13.5, lineHeight: 1.55, color: 'rgba(0,0,0,.9)' }}>{it.text}</div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

window.VariantB = VariantB;

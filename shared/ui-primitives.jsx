// Shared UI primitives for 飞书 AI 工作台 variants

const { useState, useEffect, useRef, useMemo } = React;

// ─── Iconography (Steve: 24px grid, 1.5 stroke, hand-drawn) ───
const Icon = ({ d, size = 16, stroke = 1.5, ...rest }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="none"
       stroke="currentColor" strokeWidth={stroke} strokeLinecap="round"
       strokeLinejoin="round" {...rest}>{d}</svg>
);
const I = {
  search: <path d="M11 4a7 7 0 1 1 0 14 7 7 0 0 1 0-14zM20 20l-4-4" />,
  send: <path d="M3 12 21 4l-4 18-5-7-9-3z" />,
  at: <><circle cx="12" cy="12" r="4"/><path d="M16 12v2a2 2 0 0 0 4 0v-2a8 8 0 1 0-3 6.2"/></>,
  terminal: <><path d="M4 6h16v12H4z"/><path d="m7 10 3 2-3 2M13 14h4"/></>,
  diff: <><path d="M12 4v7M8 8l4-4 4 4"/><path d="M12 13v7"/><path d="M8 17l4 4 4-4"/></>,
  file: <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z M14 2v6h6" />,
  folder: <path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>,
  sparkle: <path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6"/>,
  check: <path d="m5 13 4 4L20 6"/>,
  pause: <><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></>,
  play: <path d="M7 5v14l12-7z"/>,
  chevron: <path d="m9 6 6 6-6 6"/>,
  chevronDown: <path d="m6 9 6 6 6-6"/>,
  close: <path d="M6 6l12 12M18 6 6 18"/>,
  plus: <path d="M12 5v14M5 12h14"/>,
  dot3: <><circle cx="5" cy="12" r="1.5"/><circle cx="12" cy="12" r="1.5"/><circle cx="19" cy="12" r="1.5"/></>,
  thread: <><path d="M4 6h16M4 12h10M4 18h12"/><circle cx="18" cy="14" r="3"/></>,
  inbox: <path d="M3 14h4l2 3h6l2-3h4M3 14l3-9h12l3 9v6a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z"/>,
  users: <><circle cx="9" cy="8" r="3"/><path d="M3 20c0-3 3-5 6-5s6 2 6 5"/><circle cx="17" cy="9" r="2"/><path d="M15 20c0-2.3 1.7-4 4-4"/></>,
  gear: <><circle cx="12" cy="12" r="3"/><path d="M12 3v2M12 19v2M5 5l1.5 1.5M17.5 17.5 19 19M3 12h2M19 12h2M5 19l1.5-1.5M17.5 6.5 19 5"/></>,
  bolt: <path d="M13 2 4 14h6l-1 8 9-12h-6z"/>,
  eye: <><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7-10-7-10-7z"/><circle cx="12" cy="12" r="3"/></>,
  arrowRight: <path d="M5 12h14M13 6l6 6-6 6"/>,
  paperclip: <path d="m21 12-9 9a5 5 0 0 1-7-7l9-9a3.5 3.5 0 1 1 5 5l-9 9a2 2 0 1 1-3-3l8-8"/>,
  smile: <><circle cx="12" cy="12" r="9"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><circle cx="9" cy="10" r=".5" fill="currentColor"/><circle cx="15" cy="10" r=".5" fill="currentColor"/></>,
  branch: <><circle cx="6" cy="5" r="2"/><circle cx="6" cy="19" r="2"/><circle cx="18" cy="12" r="2"/><path d="M6 7v10M6 9c0 3 4 3 6 3h4"/></>,
  clock: <><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></>,
  circle: <circle cx="12" cy="12" r="9"/>,
};

// ─── Avatar ───
// Agent: warm cream square with a delicate hairline sparkle — Claude's mark, quietly drawn.
// Human: muted sand-tone disc, low-contrast serif initial. Soft, library-like, not loud.
const Avatar = ({ m, size = 28, isAgent }) => {
  if (!m) return null;
  if (isAgent || m.role === 'agent') {
    const r = Math.max(4, size * 0.2);
    return (
      <div style={{
        width: size, height: size, borderRadius: r,
        background: '#f4ede3',
        display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
        flexShrink: 0,
        boxShadow: 'inset 0 0 0 0.5px rgba(139, 90, 43, 0.14)',
      }}>
        <svg width={size * 0.52} height={size * 0.52} viewBox="0 0 24 24" fill="none"
             style={{ display: 'block' }}>
          {/* Sparkle mark — four-petal, hairline, warm ink */}
          <path d="M12 2.5 C12 8.5 12 8.5 12 12 C12 15.5 12 15.5 12 21.5"
                stroke="#c45a2c" strokeWidth="1" strokeLinecap="round"/>
          <path d="M2.5 12 C8.5 12 8.5 12 12 12 C15.5 12 15.5 12 21.5 12"
                stroke="#c45a2c" strokeWidth="1" strokeLinecap="round"/>
          <path d="M5.3 5.3 L18.7 18.7 M18.7 5.3 L5.3 18.7"
                stroke="#c45a2c" strokeWidth="0.7" strokeLinecap="round" opacity="0.55"/>
        </svg>
      </div>
    );
  }
  // Human avatar — soft monochrome sand, subtle serif initial
  const palette = {
    '#1f7a4c': '#c8bfae', // 叶 → sage-sand
    '#0075de': '#b8bfc8', // blue → cool-sand
    '#d06a3a': '#d4b89c', // brand → warm-sand
    '#b53333': '#cdb0a6', // red → rose-sand
    '#8b5cf6': '#beb4c8', // purple → lilac-sand
    '#615d59': '#c5c0b8', // neutral
  };
  const tint = palette[m.color] || m.color || '#c5c0b8';
  return (
    <div style={{
      width: size, height: size, borderRadius: '50%',
      background: tint,
      color: 'rgba(40, 34, 28, 0.78)',
      display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
      fontFamily: 'var(--font-serif)',
      fontSize: size * 0.42, fontWeight: 500, flexShrink: 0,
      letterSpacing: '-0.01em',
      fontVariationSettings: '"opsz" 144',
      boxShadow: 'inset 0 0 0 0.5px rgba(0,0,0,0.06)',
    }}>{m.initial}</div>
  );
};

// ─── Status pill ───
const StatusPill = ({ status, label }) => {
  const C = {
    thinking:  { fg: '#8e3d18', dot: '#d06a3a', pulse: true, t: '正在思考' },
    running:   { fg: '#0f5131', dot: '#1f7a4c', pulse: true, t: '正在执行' },
    queued:    { fg: '#615d59', dot: '#87857f', t: '队列中' },
    review:    { fg: '#003f78', dot: '#0075de', t: '等待 review' },
    done:      { fg: '#0f5131', dot: '#1f7a4c', t: '已完成' },
    blocked:   { fg: '#8b2424', dot: '#b53333', t: '被阻塞' },
    ready:     { fg: '#003f78', dot: '#0075de', t: '待确认' },
  };
  const c = C[status] || C.queued;
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6,
                   padding: '3px 9px 3px 8px', borderRadius: 999,
                   background: '#ffffff', border: '1px solid rgba(0,0,0,0.08)',
                   color: c.fg, fontSize: 11, fontWeight: 500,
                   fontFamily: 'var(--font-sans)', letterSpacing: '0.005em' }}>
      <span style={{ width: 5, height: 5, borderRadius: '50%', background: c.dot,
                     animation: c.pulse ? 'stevePulse 1.6s ease-in-out infinite' : 'none' }}/>
      {label || c.t}
    </span>
  );
};

// ─── Keyframes injected once ───
if (typeof document !== 'undefined' && !document.getElementById('steve-kf')) {
  const st = document.createElement('style'); st.id = 'steve-kf';
  st.textContent = `
    @keyframes stevePulse{0%,100%{opacity:.45}50%{opacity:1}}
    @keyframes steveCursor{0%,50%{opacity:1}51%,100%{opacity:0}}
    @keyframes steveShimmer{0%{background-position:-200px 0}100%{background-position:200px 0}}
    .steve-cursor::after{content:'▍';color:var(--brand-500);margin-left:1px;animation:steveCursor 1s step-end infinite}
    .steve-typing span{display:inline-block;width:5px;height:5px;border-radius:50%;background:var(--brand-500);margin:0 2px;animation:steveTyping 1.2s ease-in-out infinite}
    .steve-typing span:nth-child(2){animation-delay:.15s}.steve-typing span:nth-child(3){animation-delay:.3s}
    @keyframes steveTyping{0%,60%,100%{transform:translateY(0);opacity:.3}30%{transform:translateY(-4px);opacity:1}}
    .steve-scroll::-webkit-scrollbar{width:8px;height:8px}
    .steve-scroll::-webkit-scrollbar-track{background:transparent}
    .steve-scroll::-webkit-scrollbar-thumb{background:rgba(0,0,0,.1);border-radius:4px;border:2px solid transparent;background-clip:content-box}
    .steve-scroll::-webkit-scrollbar-thumb:hover{background:rgba(0,0,0,.2);background-clip:content-box}
    .steve-btn{font-family:var(--font-sans);font-size:12px;font-weight:500;padding:6px 12px;border-radius:7px;cursor:pointer;border:1px solid rgba(0,0,0,.1);background:white;color:rgba(0,0,0,.88);transition:all .12s;display:inline-flex;align-items:center;gap:5px;letter-spacing:0.002em}
    .steve-btn:hover{background:#fafafa;border-color:rgba(0,0,0,.18)}
    .steve-btn.pr{background:var(--ink-1000);color:white;border-color:var(--ink-1000)}
    .steve-btn.pr:hover{background:var(--ink-800)}
    .steve-btn.ac{background:var(--brand-500);color:white;border-color:var(--brand-500)}
    .steve-btn.ac:hover{background:var(--brand-600)}
    .steve-btn.sm{padding:4px 9px;font-size:11px;gap:4px}
    .steve-chip{font-family:var(--font-mono);font-size:10px;letter-spacing:.08em;color:var(--fg-tertiary);text-transform:uppercase;font-weight:500}
    .steve-mention{color:var(--brand-700);padding:0 2px;font-weight:500}
    .steve-mono{font-family:var(--font-mono);font-size:11.5px;color:var(--fg-tertiary);letter-spacing:0.01em}
  `;
  document.head.appendChild(st);
}

// ─── Text with @ mention highlighting ───
const Msg = ({ text }) => {
  const parts = text.split(/(@Claude Code|@[\u4e00-\u9fa5]+)/g);
  return <>{parts.map((p, i) =>
    p.startsWith('@')
      ? <span key={i} className="steve-mention">{p}</span>
      : <span key={i}>{p}</span>
  )}</>;
};

Object.assign(window, { Icon, I, Avatar, StatusPill, Msg });

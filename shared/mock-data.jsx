// Mock data for 飞书 AI 工作台 prototype
// Three scenarios (groups) + Claude Code as a group member.

const MOCK = {
  currentUser: { id: 'u_me', name: '林远', initial: '林', color: '#d06a3a' },

  // Scenarios: Solo / Exec / Product squad
  scenarios: {
    solo: {
      id: 'solo',
      name: 'solo',
      chatTitle: '林远的实验空间',
      chatSub: '我 · Claude Code',
      members: [
        { id: 'u_me', name: '林远', initial: '林', color: '#d06a3a', role: 'owner' },
        { id: 'agent', name: 'Claude Code', initial: 'C', color: '#141413', role: 'agent' },
      ],
      watchers: 3, // 同事可旁观
    },
    exec: {
      id: 'exec',
      name: 'exec',
      chatTitle: '战略研究 · Q2',
      chatSub: '4 人 · 含 Claude Code',
      members: [
        { id: 'u_me', name: '林远', initial: '林', color: '#d06a3a', role: 'owner' },
        { id: 'u_ceo', name: '周立', initial: '周', color: '#1f7a4c', role: 'member' },
        { id: 'u_cfo', name: '陈哲', initial: '陈', color: '#0075de', role: 'member' },
        { id: 'agent', name: 'Claude Code', initial: 'C', color: '#141413', role: 'agent' },
      ],
    },
    squad: {
      id: 'squad',
      name: 'squad',
      chatTitle: '双11 会场活动配置',
      chatSub: '5 人 · 含 Claude Code',
      members: [
        { id: 'u_me', name: '林远', initial: '林', color: '#d06a3a', role: '运营' },
        { id: 'u_pd', name: '叶楠', initial: '叶', color: '#1f7a4c', role: '活动 PM' },
        { id: 'u_ux', name: '沈瑾', initial: '沈', color: '#a86a1a', role: '视觉' },
        { id: 'u_fe', name: '马原', initial: '马', color: '#0075de', role: '前端' },
        { id: 'agent', name: 'Claude Code', initial: 'C', color: '#141413', role: 'agent' },
      ],
    },
  },

  // Group chat list (left rail) — 运营视角的真实工作场景
  chats: [
    { id: 'squad', name: '双11 会场活动配置', preview: 'Claude · 已生成 6 个楼层 JSON，待叶楠 review', time: '14:22', unread: 0, active: true, tag: '活动' },
    { id: 'mining', name: '高价值用户数据挖掘', preview: 'Claude：已从 4.2 亿订单里聚出 3 类人群', time: '13:48', unread: 3, tag: '数据' },
    { id: 'demo', name: '产品 Demo · 会员订阅', preview: 'Claude 正在写 checkout 页的 mock 数据', time: '13:05', unread: 0, tag: 'Demo' },
    { id: 'wiki', name: '运营知识沉淀 · wiki', preview: 'Claude：已把本周 3 场直播经验整理成复盘', time: '12:40', unread: 1, tag: '沉淀' },
    { id: 'deploy', name: '运营策略部署室', preview: '周立：新客首单券的门槛要不要放宽？', time: '11:58', unread: 2, tag: '策略' },
    { id: 'exec', name: '战略研究 · Q2', preview: '竞品 DAU 曲线已更新', time: '昨天', unread: 0 },
    { id: 'c_claude_dm', name: 'Claude Code（私聊）', preview: '我把你的 query 备份到草稿了', time: '昨天', unread: 0, isDm: true },
  ],

  // 双11 会场活动配置 —— 涵盖"数据挖掘 → 活动设计 → 配置部署 → demo 开发"全链路
  squadMessages: [
    {
      id: 'm1', sender: 'u_pd', time: '14:05',
      type: 'text',
      text: '双11 会场下周一要走 UAT，我们还缺一件事：楼层 3 的"为你推荐"要按人群分桶。数据源能不能挖一下？',
    },
    {
      id: 'm2', sender: 'u_me', time: '14:06',
      type: 'text',
      text: '@Claude Code 从 user_behavior 表取最近 90 天订单，按 RFM 聚一下类。目标：拿出 3-5 个高潜人群，每人群给一段画像描述 + 建议商品类目。结果写到 wiki/双11/人群包.md。',
      mentions: ['agent'],
    },
    {
      id: 'm3', sender: 'agent', time: '14:06',
      type: 'agent_ack',
      status: 'thinking',
      text: '收到。分四步：1) 跑 RFM 基础分 SQL；2) K-Means 聚类；3) 给每类生成画像（类目偏好/客单价/活跃时段）；4) 写入 wiki。过程记在话题串。',
      threadId: 't_mining_01',
    },
    {
      id: 'm4', sender: 'agent', time: '14:08',
      type: 'tool_call',
      threadId: 't_mining_01',
      tool: 'Bash',
      summary: 'hive -e "SELECT user_id, COUNT(*), SUM(amt)… FROM user_behavior" · 4.2 亿行',
      files: [
        { path: 'queries/rfm_base.sql', lines: 42 },
        { path: 'outputs/rfm_scored.parquet', lines: 41823910 },
      ],
      duration: '1m 38s',
    },
    {
      id: 'm5', sender: 'u_ux', time: '14:10',
      type: 'text',
      text: '人群出来之后，我需要给每个人群配一个主视觉色和 slogan。@Claude Code 顺手想 3 个方向。',
      mentions: ['agent'],
    },
    {
      id: 'm6', sender: 'agent', time: '14:11',
      type: 'agent_ack',
      status: 'queued',
      text: '沈瑾的视觉 brief 已进队列（T-221），等人群包跑完我接上。',
      threadId: 't_copy_01',
    },
    {
      id: 'm7', sender: 'agent', time: '14:16',
      type: 'thinking_summary',
      threadId: 't_mining_01',
      text: '有意思：中客单价人群（R=15d, F=6, M=480）在"小家电+零食"交叉购买上明显高于平均。另外有一批"只买低价"的价格敏感用户集中在凌晨下单。',
      ticks: ['K-Means k=5，轮廓系数 0.62', '剔除 1.2% 异常样本（退款率 > 40%）', '用购物车共现图校验类目关联'],
    },
    {
      id: 'm8', sender: 'agent', time: '14:21',
      type: 'code_diff',
      threadId: 't_mining_01',
      status: 'ready',
      title: '3 个高潜人群 + 配套活动建议',
      files: 4,
      additions: 186,
      deletions: 0,
      branch: 'wiki/双11-人群包',
      needsReview: 'u_pd',
      snippets: [
        { path: 'wiki/双11/人群包.md', hunks: [
          { type: '+', text: "## A · 夜猫子囤货党（12.3%，1,820 万人）" },
          { type: '+', text: "  - 画像：凌晨 0-2 点下单，客单 ¥180，偏好零食/日用" },
          { type: '+', text: "  - 建议：22 点预热券 + 凌晨秒杀楼层 + 3 件包邮" },
          { type: '+', text: "## B · 小家电升级族（8.7%，1,290 万人）" },
          { type: '+', text: "  - 画像：近 30d 买过小家电，关联零食/清洁" },
          { type: '+', text: "  - 建议：套装满减 + 以旧换新入口前置" },
        ]}
      ],
    },
    {
      id: 'm9', sender: 'u_pd', time: '14:22',
      type: 'text',
      text: '人群 A 太大了，切一下"新客 vs 老客"。另外帮我把 A 的券门槛算一版：ROI 不低于 2.3。',
    },
  ],

  // Claude Code 的运营工作区：SQL、人群包、活动配置、Demo、Wiki
  workspaceFiles: [
    { path: 'queries/', kind: 'dir', open: true, children: [
      { path: 'queries/rfm_base.sql', kind: 'file', status: 'added', additions: 42 },
      { path: 'queries/cluster_check.sql', kind: 'file', status: 'modified', additions: 12, deletions: 3 },
    ]},
    { path: 'outputs/', kind: 'dir', open: true, children: [
      { path: 'outputs/rfm_scored.parquet', kind: 'file', status: 'added', additions: 41823910 },
      { path: 'outputs/segments.csv', kind: 'file', status: 'added', additions: 5 },
    ]},
    { path: 'activity/双11/', kind: 'dir', open: true, children: [
      { path: 'activity/双11/floors.json', kind: 'file', status: 'modified', additions: 86, deletions: 12 },
      { path: 'activity/双11/coupons.yaml', kind: 'file', status: 'modified', additions: 14, deletions: 2 },
      { path: 'activity/双11/ab_test.json', kind: 'file', status: 'queued' },
    ]},
    { path: 'demo/会员订阅/', kind: 'dir', children: [
      { path: 'demo/会员订阅/checkout.tsx', kind: 'file', status: 'queued' },
    ]},
    { path: 'wiki/双11/', kind: 'dir', open: true, children: [
      { path: 'wiki/双11/人群包.md', kind: 'file', status: 'added', additions: 186 },
      { path: 'wiki/双11/复盘模板.md', kind: 'file', status: 'read' },
    ]},
  ],

  // 数据挖掘 + 活动部署的真实终端流
  terminal: [
    { t: '14:06:12', kind: 'cmd', text: '$ hive -f queries/rfm_base.sql' },
    { t: '14:06:14', kind: 'info', text: 'Submitting job · cluster=ops-warehouse' },
    { t: '14:07:52', kind: 'ok', text: '✓ 418,239,100 rows · 1m 38s · 2.3 GB' },
    { t: '14:08:04', kind: 'cmd', text: '$ python cluster.py --k 5 --features rfm' },
    { t: '14:09:11', kind: 'info', text: 'K-Means converged at iter 14 · silhouette=0.62' },
    { t: '14:09:14', kind: 'warn', text: '⚠ 剔除异常样本 1.2% (退款率 > 40%)' },
    { t: '14:16:20', kind: 'cmd', text: '$ claude-ops write wiki/双11/人群包.md' },
    { t: '14:16:42', kind: 'ok', text: '✓ 186 lines · 3 segments with playbook' },
    { t: '14:21:03', kind: 'cmd', text: '$ ops-cli activity validate activity/双11/floors.json' },
    { t: '14:21:06', kind: 'warn', text: '⚠ floor[3].segment 尚未绑定人群 id' },
    { t: '14:21:08', kind: 'info', text: 'waiting for @叶楠 review…' },
  ],

  // 运营的任务清单 —— 覆盖五大场景
  tasks: [
    {
      id: 'T-220', title: '双11 人群挖掘 + 画像', status: 'review', owner: 'u_me',
      assigned: '14:06', updated: '14:22', thread: 't_mining_01',
      progress: 100, reviewer: 'u_pd', category: '数据挖掘',
      steps: [
        { label: '跑 RFM 基础 SQL', done: true, duration: '1m 38s' },
        { label: 'K-Means 聚类 (k=5)', done: true, duration: '1m 7s' },
        { label: '生成画像 + 策略建议', done: true, duration: '22s' },
        { label: '等待 叶楠 review', done: false, current: true },
      ],
    },
    {
      id: 'T-221', title: '双11 主视觉方向 · 3 稿', status: 'queued', owner: 'u_ux',
      assigned: '14:10', updated: '14:11', thread: 't_copy_01',
      progress: 0, category: '活动设计',
      steps: [
        { label: '等人群包输出', done: false, current: true },
      ],
    },
    {
      id: 'T-219', title: '会场楼层 JSON 配置', status: 'running', owner: 'u_me',
      assigned: '11:58', updated: '14:01', thread: 't_floor_01',
      progress: 60, category: '活动配置',
      steps: [
        { label: '生成 6 层基础结构', done: true, duration: '38s' },
        { label: '绑定商品池 + 券', done: true, duration: '1m 14s' },
        { label: '绑定人群分桶（待人群包）', done: false, current: true },
      ],
    },
    {
      id: 'T-218', title: '会员订阅 Demo · checkout', status: 'blocked', owner: 'u_pd',
      assigned: '昨天', updated: '今天 09:14', thread: 't_demo_01',
      progress: 40, category: '产品 Demo',
      blocker: '需要 @沈瑾 确认价格表视觉版式',
      steps: [
        { label: '拉取线上 SKU 样本', done: true, duration: '22s' },
        { label: '起草 checkout.tsx', done: true, duration: '3m 8s' },
        { label: '等待视觉确认', done: false, current: true },
      ],
    },
    {
      id: 'T-215', title: '本周 3 场直播复盘自动整理', status: 'done', owner: 'u_me',
      assigned: '周一', updated: '周一 18:00', thread: 't_wiki_01',
      progress: 100, category: '知识沉淀',
      steps: [
        { label: '抓直播后台数据', done: true, duration: '14s' },
        { label: '对照过往复盘模板', done: true, duration: '4s' },
        { label: '写入 wiki + 推送群', done: true, duration: '1s' },
      ],
    },
    {
      id: 'T-214', title: '新客首单券策略 A/B 部署', status: 'done', owner: 'u_me',
      assigned: '周一', updated: '周二 10:12', thread: 't_ab_01',
      progress: 100, category: '策略部署',
      steps: [
        { label: '拆 3 组门槛方案', done: true, duration: '11s' },
        { label: '生成 ab_test.json', done: true, duration: '6s' },
        { label: '灰度 5% · 监控已挂', done: true, duration: '2s' },
      ],
    },
  ],
};

window.MOCK = MOCK;

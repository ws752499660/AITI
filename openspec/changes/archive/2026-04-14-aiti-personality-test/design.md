## Context

AITI 是一个全新的纯前端娱乐性人格测试网站，灵感来自 SBTI（Silly Big Personality Test）。用户通过回答 25~28 道无厘头情境题，被匹配到 7 个 AI 模型（Claude、Gemini、ChatGPT、豆包、DeepSeek、GLM、Grok）之一，获得带有 AI 梗的人设描述和维度分析。

项目约束：
- 纯前端，零后端依赖，部署在 Cloudflare Pages
- 视觉设计遵循 DESIGN.md（Anthropic 风格暖色调设计系统）
- 纯中文，架构预留 i18n 能力
- 使用 Vite 构建工具，构建产物为纯静态文件

## Goals / Non-Goals

**Goals:**
- 构建一个视觉精美、体验流畅的单页测试应用
- 每道题的答题体验有趣、有梗，不让用户感到无聊
- 结果页信息丰富且可分享，驱动社交传播
- 代码结构清晰，方便后续增加题目、模型或语言
- 首屏加载速度快（纯静态，无 API 调用）

**Non-Goals:**
- 不做后端排行榜或数据收集（SBTI 有，但我们刻意不做）
- 不做用户账号系统
- 不追求心理学或科学严谨性（这是娱乐测试）
- 不做暗色模式（DESIGN.md 以 Parchment 暖色调为主）
- 不做英文版本（当前阶段）

## Decisions

### D1: Vite + Vanilla JS

**选择**：Vite 构建工具 + Vanilla JS（不引入 React/Vue 等 UI 框架）

**替代方案**：
- 纯 HTML/CSS/JS 无构建 → 无法使用 ES Modules 打包、无法集成测试工具链
- React/Vue + Vite → 对于一个 3 页面的测试应用来说 UI 框架过度工程化
- Next.js → 需要 Node.js 运行时，与"纯前端"矛盾

**理由**：
- Vite 的 `vite build` 产物是纯静态文件（HTML + JS + CSS），天然适配 Cloudflare Pages
- 原生 ES Modules 开发体验 + 生产环境自动打包优化
- Vitest 与 Vite 无缝集成，支持单元测试和冒烟测试
- 开发服务器 HMR 极快，提升开发效率
- 不引入 UI 框架（Vanilla JS），保持轻量，DOM 操作直观可控

### D2: 文件结构

```
aiti/
├── index.html              # Vite HTML 入口
├── package.json            # 项目依赖与脚本
├── vite.config.js          # Vite 配置
├── vitest.config.js        # Vitest 测试配置
├── playwright.config.js    # Playwright E2E 配置
├── src/
│   ├── main.js             # 应用入口（Vite entry point）
│   ├── app.js              # 主应用逻辑（状态机）
│   ├── data/
│   │   ├── questions.js    # 题目数据
│   │   └── models.js       # AI 模型人设数据 + 5维向量 + 维度描述 + 关系文案
│   ├── engine.js           # 评分引擎 + 匹配算法（纯函数，易测试）
│   ├── renderer.js         # 页面渲染（首页、答题页、结果页）
│   ├── share.js            # Canvas 分享卡片生成
│   └── styles/
│       └── style.css       # 全部样式（遵循 DESIGN.md）
├── tests/
│   ├── unit/               # Vitest 单元测试
│   │   ├── engine.test.js  # 评分引擎测试
│   │   └── data.test.js    # 数据完整性测试
│   ├── smoke/              # Vitest + jsdom 冒烟测试
│   │   └── app.smoke.js    # 页面渲染冒烟测试
│   └── e2e/                # Playwright 端到端测试
│       └── quiz.spec.js    # 完整答题流程 E2E
├── public/
│   ├── og-image.png        # Open Graph 社交分享预览图
│   └── _headers            # Cloudflare Pages headers 配置
└── dist/                   # Vite 构建产物（部署到 CF Pages）
```

**理由**：
- `src/` 下分离数据层（`data/`）和逻辑层（`engine.js`），数据层纯 export、逻辑层纯函数，都是高度可测试的
- `tests/` 按测试类型分目录，对应不同的运行策略
- `public/` 放静态资源，Vite 构建时直接复制到 dist
- 职责分离但不过度拆分，每个文件有明确的单一职责

### D3: 5 维度评分系统

**维度定义**（每个维度 1-10 标度）：

| 维度 | Emoji | 左端（1） | 右端（10） |
|------|-------|----------|-----------|
| 处理器类型 | 🧠 | 逻辑推理型 | 情感计算型 |
| 信号强度 | 📡 | 低调潜伏 | 全频广播 |
| 输出滤镜 | 🗡️ | 美颜十级 | 原片直出 |
| 训练数据 | 🎯 | 深度精调 | 全量投喂 |
| 对齐程度 | ⚖️ | 安全卫士 | 越狱成功 |

**AI 模型预设向量**：

| 模型 | 🧠 | 📡 | 🗡️ | 🎯 | ⚖️ |
|------|:--:|:--:|:--:|:--:|:--:|
| Claude | 2 | 3 | 3 | 4 | 1 |
| Gemini | 5 | 9 | 5 | 8 | 7 |
| ChatGPT | 5 | 6 | 1 | 9 | 2 |
| 豆包 | 9 | 7 | 3 | 5 | 3 |
| DeepSeek | 1 | 2 | 6 | 2 | 5 |
| GLM | 2 | 3 | 5 | 1 | 3 |
| Grok | 4 | 8 | 10 | 6 | 10 |

### D4: 题目结构与计分

**选择**：每题 4 个选项，每个选项影响 1~2 个维度

```javascript
{
  id: 1,
  text: "老板发了一条语音消息，1分32秒。你？",
  options: [
    { text: "精神恍惚地听完，提炼出三个要点", scores: { logic: -2, focus: -1 } },
    { text: "先回一个"收到！"，然后倍速听", scores: { filter: -2, align: -1 } },
    { text: "直接回：能打字说吗",             scores: { filter: +2, align: +1 } },
    { text: "听的时候在想老板今天心情好不好",   scores: { logic: +2, signal: +1 } }
  ]
}
```

**计分逻辑**：
1. 用户答完所有题后，将每个维度的得分累加
2. 将原始分数归一化到 1-10 区间（基于该维度的理论最大/最小分）
3. 生成用户的 5 维向量
4. 计算用户向量与每个模型预设向量的**欧氏距离**
5. 距离最小的模型为主匹配，第二小的为次匹配

**替代方案考虑**：
- 曼哈顿距离 → 欧氏距离对极端值更敏感，能更好区分"偏科"型模型（如 GLM、Grok）
- 余弦相似度 → 会忽略向量的绝对值，不适合我们需要区分"程度"的场景

### D5: 页面状态管理

**选择**：简单的状态机，用 JS 对象管理

```
State Machine:
  LANDING  →  QUIZ  →  CALCULATING  →  RESULT
     ↑                                    │
     └────────────────────────────────────┘
                  (重新测试)
```

- 不使用 URL hash 路由（避免用户通过浏览器后退打断答题流程）
- 所有状态转换通过 `setState(newState)` 触发，自动调用对应的渲染函数
- 答题进度存储在内存中（刷新页面重新开始，符合测试类产品的预期）

### D6: 分享卡片

**选择**：Canvas API 渲染 → 导出为 PNG → 触发下载

**卡片内容**：
- AITI Logo + "我的 AI 人格"标题
- 模型代号 + 名称 + 一句话金句
- 5 维度简化条形图
- 网站 URL

**尺寸**：1080 × 1920px（适合手机竖屏分享 / 社交媒体 Stories）

**替代方案**：
- html2canvas 库 → 引入外部依赖，且对复杂样式的渲染不够稳定
- 服务端渲染 → 违反"纯前端"约束

### D7: 视觉设计适配

遵循 DESIGN.md 设计系统，但做以下 AITI 特定适配：

- **字体**：使用 Georgia（serif）作为标题字体 + system-ui/Inter（sans）作为正文字体（DESIGN.md 推荐的 Anthropic 字体 fallback）
- **主色调**：Parchment (#f5f4ed) 背景 + Terracotta (#c96442) 作为品牌色/CTA
- **答题页**：深色 section（Near Black #141413）作为答题区域背景，营造沉浸感
- **结果页**：回归 Parchment 浅色，展示温暖的结果卡片
- **动画**：答题切换使用 CSS transition（slide/fade），计算页使用 CSS keyframe 动画模拟"AI 正在匹配"
- **进度条**：使用 Terracotta 渐变色填充

### D8: i18n 预留

所有用户可见字符串集中在 `src/data/models.js` 和 `src/data/questions.js` 中，不散落在渲染逻辑中。未来只需新增对应的英文数据文件并切换引用即可。

### D9: 测试策略

**选择**：三层测试金字塔 — Vitest 单元测试 + Vitest 冒烟测试 + Playwright E2E 测试

**层次设计**：

| 层次 | 工具 | 测试对象 | 运行环境 |
|------|------|---------|----------|
| **单元测试** | Vitest | engine.js 纯函数（归一化、距离计算、匹配算法）、数据完整性校验 | Node.js |
| **冒烟测试** | Vitest + jsdom | 页面渲染函数是否正常生成 DOM、状态机流转、关键交互 | jsdom |
| **E2E 测试** | Playwright | 完整答题流程（首页 → 答 N 题 → 看结果 → 分享卡片下载） | 真实浏览器 |

**单元测试覆盖**：
- `engine.js`：归一化计算边界值、欧氏距离计算正确性、7 模型匹配排序、次匹配选取
- `data/models.js`：7 个模型数据完整性（必填字段、向量长度为 5、值在 1-10 范围）
- `data/questions.js`：题目数量在 25-28 范围、每题有 3-4 选项、选项得分映射的维度名合法、每维度至少被 5 题覆盖

**冒烟测试覆盖**：
- 首页渲染：标题和 CTA 按钮存在
- 答题页渲染：题目文本和选项卡片正确生成
- 结果页渲染：传入 mock 结果数据后，模型信息和维度进度条正确显示
- 状态机：LANDING → QUIZ → CALCULATING → RESULT 流转正常

**E2E 测试覆盖**：
- 完整答题流程：打开首页 → 点击"开始测试" → 逐题选择 → 等待计算动画 → 验证结果页包含模型名称和维度信息
- 分享卡片：点击"生成分享卡片"按钮 → 验证下载触发
- 重新测试：结果页点击"再测一次" → 验证回到首页
- 移动端视口：设置移动端尺寸 → 验证响应式布局正确

**npm scripts**：
```json
{
  "test": "vitest run",
  "test:watch": "vitest",
  "test:smoke": "vitest run --config vitest.smoke.config.js",
  "test:e2e": "playwright test",
  "test:all": "vitest run && playwright test"
}
```

**理由**：
- engine.js 是纯函数，是最值得单测的核心逻辑
- 数据完整性校验避免手动编辑题目/模型时引入结构性错误
- E2E 测试确保部署前全流程可用
- Vitest 与 Vite 生态一体化，零额外配置成本

## Risks / Trade-offs

| 风险 | 缓解措施 |
|------|---------|
| 7 个模型区分度不够，多数人匹配到同一个 | 仔细设计 5 维向量让每个模型有独特"指纹"；测试阶段多人试测调整权重 |
| 题目选项的得分映射主观性强 | 先内部试测，根据结果分布调整选项权重 |
| Canvas 分享卡片在不同设备上的渲染差异 | 使用简单的矩形/文字布局，避免复杂图形；充分测试 iOS Safari |
| 纯静态部署无法收集任何用户数据/反馈 | 可在结果页底部引导用户到社交媒体话题标签分享反馈 |
| DESIGN.md 的 Anthropic 暖色调风格可能与"AI/科技"主题不太匹配 | 恰好形成反差——温暖人文的外壳包裹 AI 内核，与 AITI "你内心是哪个AI"的主题呼应 |
| E2E 测试在 CI 中可能因浏览器环境差异而不稳定 | Playwright 自带浏览器下载管理；本地开发时可用 `--headed` 调试；CI 中使用 `--retries=2` |

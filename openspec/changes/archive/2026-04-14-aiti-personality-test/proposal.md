## Why

SBTI（Silly Big Personality Test）等仿 MBTI 的娱乐性人格测试在中文互联网爆火，用户热衷于通过趣味测试获取"人格标签"并分享到社交媒体。AI 大模型在公众心目中已经形成了鲜明的"刻板印象"（Claude 的审慎、Gemini 的跳脱、Grok 的毒舌等），这为一个 AI 主题的人格测试提供了天然的玩梗素材。

AITI（AI Type Indicator）是一个纯前端的趣味人格测试网站——通过 25~28 道无厘头风格的情境题，测出"你内心是哪个 AI 模型"，结果配有维度分析和可分享的结果卡片。部署在 Cloudflare Pages 上，无需后端。

## What Changes

- **新建完整的纯前端单页应用（SPA）**，包含首页、答题页、结果页三大核心页面
- **设计 5 大人格维度体系**（处理器类型、信号强度、输出滤镜、训练数据、对齐程度），每个维度是一个 1-10 的光谱
- **内置 7 个 AI 模型人设**（Claude、Gemini、ChatGPT、豆包、DeepSeek、GLM、Grok），每个模型有预设的 5 维坐标向量和详细人设描述
- **25~28 道 SBTI 风格的无厘头情境题**，每题 3~4 个选项，选项隐含不同维度的得分权重
- **向量距离匹配算法**：用户答完后生成 5 维得分向量，与 7 个模型的预设向量计算距离，匹配最近的模型
- **结果页展示**：主匹配模型 + 一句话金句 + 5 维度进度条 + 每维度趣味评语 + 次匹配模型 + 模型间关系描述
- **分享卡片生成**：通过 Canvas API 纯前端渲染可截图分享的结果卡片
- **视觉设计遵循 DESIGN.md 规范**：Parchment 暖色调、Georgia serif 标题、warm neutrals、ring shadows、editorial 排版节奏
- **Cloudflare Pages 部署**：纯静态文件，无后端依赖
- **纯中文，架构预留国际化能力**

## Capabilities

### New Capabilities
- `quiz-engine`: 答题引擎 —— 题目数据结构、答题状态管理、进度追踪、选项得分映射
- `scoring-system`: 评分与匹配系统 —— 5 维度得分计算、向量距离算法、模型匹配、次匹配排名
- `result-display`: 结果展示 —— 主/次匹配模型展示、维度进度条、趣味评语、模型间关系描述
- `share-card`: 分享卡片 —— Canvas 渲染结果卡片、下载为图片
- `quiz-content`: 测试内容 —— 7 个 AI 模型人设数据、25~28 道题目及选项、维度描述文案
- `ui-pages`: 页面与交互 —— 首页、答题页、结果页的布局、动画、响应式设计

### Modified Capabilities
（无现有 capability 需要修改，这是全新项目）

## Impact

- **代码**：在项目根目录新建完整的前端应用（index.html + CSS + JS），或使用简单的构建工具
- **部署**：需要配置 Cloudflare Pages 部署，纯静态文件，零后端依赖
- **依赖**：零外部运行时依赖（纯 HTML/CSS/JS），可选使用 Google Fonts（Georgia fallback）
- **SEO**：需要配置 meta tags、Open Graph 标签以支持社交媒体分享预览

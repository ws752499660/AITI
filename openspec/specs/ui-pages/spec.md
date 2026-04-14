## ADDED Requirements

### Requirement: 首页（Landing Page）
系统 SHALL 提供一个首页，介绍 AITI 测试并引导用户开始答题。

#### Scenario: 首页内容
- **WHEN** 用户首次访问网站
- **THEN** 页面 SHALL 显示 AITI 标题（serif 字体）和副标题"测测你内心是哪个 AI 模型"
- **THEN** 页面 SHALL 显示简短的测试说明（题数、预计用时）
- **THEN** 页面 SHALL 包含一个醒目的 Terracotta 品牌色"开始测试"CTA 按钮

#### Scenario: 首页视觉
- **WHEN** 首页渲染
- **THEN** 背景 SHALL 使用 Parchment (#f5f4ed)
- **THEN** 排版 SHALL 遵循 DESIGN.md 的 editorial 节奏（generous spacing）
- **THEN** 标题 SHALL 使用 Georgia serif 字体，weight 500

### Requirement: 答题页
系统 SHALL 提供逐题答题的交互体验。

#### Scenario: 答题页布局
- **WHEN** 用户进入答题阶段
- **THEN** 页面 SHALL 以 Near Black (#141413) 深色背景营造沉浸感
- **THEN** 题目文本 SHALL 居中显示，使用 Ivory (#faf9f5) 色文字
- **THEN** 选项 SHALL 以卡片形式纵向排列，使用 Dark Surface (#30302e) 背景

#### Scenario: 答题交互
- **WHEN** 用户点击一个选项
- **THEN** 被选中的选项 SHALL 有视觉反馈（Terracotta 边框高亮）
- **THEN** 系统 SHALL 在短暂延迟（~300ms）后自动过渡到下一题
- **THEN** 题目切换 SHALL 有平滑的 CSS transition 动画

#### Scenario: 进度条
- **WHEN** 答题过程中
- **THEN** 页面顶部 SHALL 显示进度条
- **THEN** 进度条 SHALL 使用 Terracotta (#c96442) 填充色

### Requirement: 计算过渡页
系统 SHALL 在答题完成和结果展示之间显示一个过渡动画。

#### Scenario: 计算动画
- **WHEN** 用户完成所有题目
- **THEN** 系统 SHALL 显示"AI 正在分析你的人格..."等提示文案
- **THEN** 页面 SHALL 展示 CSS keyframe 动画（如脉冲效果或打字机效果）
- **THEN** 过渡动画 SHALL 持续 2~3 秒后自动跳转到结果页

### Requirement: 结果页
系统 SHALL 提供信息丰富的结果展示页面。

#### Scenario: 结果页视觉
- **WHEN** 结果页渲染
- **THEN** 背景 SHALL 回归 Parchment (#f5f4ed) 暖色调
- **THEN** 模型代号 SHALL 以大号 serif 字体突出展示
- **THEN** 维度进度条 SHALL 使用 Terracotta 渐变填充
- **THEN** 卡片 SHALL 使用 Ivory (#faf9f5) 背景 + Border Cream (#f0eee6) 边框

#### Scenario: 操作按钮
- **WHEN** 结果页渲染
- **THEN** 页面 SHALL 包含"生成分享卡片"按钮（Terracotta 品牌色）
- **THEN** 页面 SHALL 包含"再测一次"按钮（Warm Sand 次级样式）

### Requirement: 响应式设计
系统 SHALL 在移动端和桌面端均提供良好体验。

#### Scenario: 移动端适配
- **WHEN** 在宽度 < 768px 的设备上访问
- **THEN** `.container` 的水平 padding SHALL 为 20px
- **THEN** 页面 SHALL 以单列布局展示所有内容
- **THEN** 标题字号 SHALL 按照 DESIGN.md 的响应式规则缩小
- **THEN** 选项卡片 SHALL 占满屏幕宽度（含适当 padding）
- **THEN** 所有交互元素 SHALL 满足 44×44px 的最小触摸目标

#### Scenario: 小屏移动端适配
- **WHEN** 在宽度 < 480px 的设备上访问
- **THEN** `.container` 的水平 padding SHALL 为 24px
- **THEN** 屏幕边缘到卡片内文字的总距离 SHALL ≥ 40px（24px 容器 + 16px 卡片）
- **THEN** 内容区可用宽度 SHALL ≥ 290px

#### Scenario: 桌面端
- **WHEN** 在宽度 >= 992px 的设备上访问
- **THEN** `.container` 水平 padding SHALL 保持 16px 不变
- **THEN** 内容 SHALL 居中显示，最大宽度约 800px
- **THEN** 标题 SHALL 使用完整的 serif 大字号

### Requirement: SEO 与社交分享
系统 SHALL 配置适当的 meta 标签支持搜索引擎和社交媒体分享。

#### Scenario: Meta 标签
- **WHEN** 页面 HTML 被解析
- **THEN** SHALL 包含 title、description meta 标签
- **THEN** SHALL 包含 Open Graph 标签（og:title、og:description、og:image、og:url）
- **THEN** og:image SHALL 指向预先生成的分享预览图

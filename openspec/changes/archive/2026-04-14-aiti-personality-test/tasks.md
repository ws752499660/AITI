## 1. 项目脚手架

- [x] 1.1 使用 Vite 初始化项目（`npx -y create-vite@latest ./`，选择 Vanilla JS）
- [x] 1.2 安装开发依赖（vitest、jsdom、@playwright/test）
- [x] 1.3 配置 vite.config.js、vitest.config.js、playwright.config.js
- [x] 1.4 创建项目目录结构（src/data/、src/styles/、tests/unit/、tests/smoke/、tests/e2e/、public/）
- [x] 1.5 配置 package.json scripts（dev、build、preview、test、test:smoke、test:e2e、test:all）
- [x] 1.6 创建 index.html 基础骨架（meta tags、Open Graph 标签、字体引入）
- [x] 1.7 创建 public/_headers 文件（Cloudflare Pages 缓存策略配置）

## 2. 设计系统与全局样式

- [x] 2.1 创建 src/styles/style.css：定义 CSS 变量（DESIGN.md 色板、字体、间距、圆角、阴影）
- [x] 2.2 实现全局基础样式（body 背景、字体 reset、按钮组件、卡片组件、进度条组件）
- [x] 2.3 实现响应式断点和移动端适配样式
- [x] 2.4 实现页面过渡动画（fade/slide CSS transition + 计算页 keyframe 动画）

## 3. 测试内容数据

- [x] 3.1 创建 src/data/models.js：定义 7 个 AI 模型的完整人设数据（代号、名称、标题、金句、描述、5 维向量、特征标签）
- [x] 3.2 创建 src/data/questions.js：编写 25~28 道测试题目（题目文本、4 个选项、每选项的维度得分映射）
- [x] 3.3 在 src/data/models.js 中添加维度描述数据（维度名称、emoji、左端/右端标签、各得分区间的趣味评语）
- [x] 3.4 在 src/data/models.js 中添加模型间关系对比文案数据

## 4. 答题引擎

- [x] 4.1 创建 src/engine.js：实现答题状态管理（初始化、记录答案、累加得分）
- [x] 4.2 实现题目随机洗牌（Fisher-Yates shuffle）
- [x] 4.3 实现 5 维度原始分归一化到 1-10 区间
- [x] 4.4 实现欧氏距离计算和模型匹配（主匹配 + 次匹配 + 相似度百分比）
- [x] 4.5 实现维度匹配度数据生成（百分比 + 对应评语选择）

## 5. 单元测试

- [x] 5.1 创建 tests/unit/engine.test.js：测试归一化边界值（全最低分 → 1、全最高分 → 10、混合分数）
- [x] 5.2 测试欧氏距离计算正确性（已知向量对 → 验证距离值）
- [x] 5.3 测试 7 模型匹配排序（构造极端用户向量 → 验证匹配到预期模型）
- [x] 5.4 测试次匹配选取和相似度百分比计算
- [x] 5.5 创建 tests/unit/data.test.js：验证 7 个模型数据完整性（必填字段、向量长度为 5、值在 1-10 范围）
- [x] 5.6 验证题目数据完整性（数量 25-28、每题 3-4 选项、维度名合法、每维度至少被 5 题覆盖）

## 6. 页面渲染

- [x] 6.1 创建 src/renderer.js：实现首页渲染（标题、说明、CTA 按钮）
- [x] 6.2 实现答题页渲染（题目文本、选项卡片、进度条、题号显示）
- [x] 6.3 实现选项点击交互（高亮反馈 → 300ms 延迟 → 切题动画 → 下一题或完成）
- [x] 6.4 实现计算过渡页渲染（"AI 正在分析..."文案 + 脉冲/打字机动画 + 2~3 秒后跳转）
- [x] 6.5 实现结果页渲染（主匹配模型卡片、5 维度进度条 + 评语、次匹配、操作按钮）

## 7. 主应用与状态机

- [x] 7.1 创建 src/main.js：Vite 入口，导入样式和 app 模块
- [x] 7.2 创建 src/app.js：实现页面状态机（LANDING → QUIZ → CALCULATING → RESULT）
- [x] 7.3 实现 setState() 函数和"开始测试"/"再测一次"的事件绑定
- [x] 7.4 整合 engine + renderer，完成完整的答题 → 计算 → 结果流程

## 8. 分享卡片

- [x] 8.1 创建 src/share.js：实现 Canvas 分享卡片渲染（1080×1920px，含标题、模型信息、5 维条形图、URL）
- [x] 8.2 实现卡片下载功能（Canvas → PNG → 触发下载 / 移动端兼容 fallback）
- [x] 8.3 绑定结果页"生成分享卡片"按钮事件

## 9. 冒烟测试

- [x] 9.1 创建 tests/smoke/app.smoke.js：测试首页渲染（标题和 CTA 按钮存在于 DOM 中）
- [x] 9.2 测试答题页渲染（传入题目数据 → 验证题目文本和选项卡片生成）
- [x] 9.3 测试结果页渲染（传入 mock 结果数据 → 验证模型信息和维度进度条显示）
- [x] 9.4 测试状态机流转（LANDING → QUIZ → CALCULATING → RESULT 正常切换）

## 10. E2E 测试

- [x] 10.1 创建 tests/e2e/quiz.spec.js：完整答题流程（首页 → 开始 → 逐题选择 → 等待计算 → 验证结果页）
- [x] 10.2 测试分享卡片生成（点击按钮 → 验证下载触发）
- [x] 10.3 测试重新测试（结果页 → 再测一次 → 验证回到首页）
- [x] 10.4 测试移动端视口（设置移动端尺寸 → 验证响应式布局）

## 11. 视觉打磨与部署准备

- [x] 11.1 生成项目 OG image 测试卡片预览图，放置于 public/og-image.png
- [x] 11.2 执行全量测试，确保 unit、smoke、e2e 全部 passed
- [x] 11.3 运行 vite build 检查打包产物，验证 index.html、css、js assets 的分离和压缩
- [x] 11.4 开发服务器手工走查一遍主流程并多次测试验证 7 个模型的匹配分布合理性，调整题目权重或模型向量

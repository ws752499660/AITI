## ADDED Requirements

### Requirement: Canvas 分享卡片渲染
系统 SHALL 使用 Canvas API 在纯前端渲染一张包含测试结果的分享图片。

#### Scenario: 卡片内容
- **WHEN** 用户点击"生成分享卡片"按钮
- **THEN** 系统 SHALL 渲染一张 1080×1920px 的图片，包含以下内容：
  - AITI 标题和副标题
  - 主匹配模型代号和名称
  - 一句话金句
  - 5 个维度的简化条形图（含维度名称和百分比）
  - 网站 URL

#### Scenario: 卡片视觉风格
- **WHEN** Canvas 渲染分享卡片
- **THEN** 卡片背景 SHALL 使用 Parchment (#f5f4ed) 色调
- **THEN** 标题 SHALL 使用 serif 字体
- **THEN** 进度条 SHALL 使用 Terracotta (#c96442) 色调
- **THEN** 整体风格 SHALL 与网站保持一致

### Requirement: 卡片下载
系统 SHALL 支持将生成的分享卡片以图片文件形式下载到用户设备。

#### Scenario: 下载为 PNG
- **WHEN** 分享卡片渲染完成
- **THEN** 系统 SHALL 自动触发浏览器下载，文件名为"AITI-我的AI人格.png"
- **THEN** 图片格式 SHALL 为 PNG

#### Scenario: 移动端兼容
- **WHEN** 用户在移动设备上生成分享卡片
- **THEN** 系统 SHALL 兼容 iOS Safari 和 Android Chrome 的下载行为
- **THEN** 如果设备不支持自动下载，SHALL 以新标签页打开图片供用户长按保存

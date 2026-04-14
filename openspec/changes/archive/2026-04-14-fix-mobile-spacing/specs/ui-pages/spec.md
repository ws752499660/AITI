## MODIFIED Requirements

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

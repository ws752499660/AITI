## Why

移动端（<640px）屏幕左右间距仅 16px，导致内容过于贴边，阅读体验拥挤。在小屏设备（如 iPhone SE 375px）上，屏幕边缘到文字内容的距离只有 32px，低于现代移动端设计的 40-48px 舒适区间。需要增加容器水平内边距以改善移动端体验。

## What Changes

- 增加移动端 `.container` 的水平 padding（从 16px 提升至 20-24px）
- 调整各断点下卡片内边距的配合，确保嵌套内容仍有足够呼吸空间
- 确保所有页面（Landing / Quiz / Result）在移动端均有一致的间距体验

## Capabilities

### New Capabilities

（无需新增能力）

### Modified Capabilities

- `ui-pages`: 增加移动端水平间距的具体要求，将"适当 padding"明确为 20-24px 的数值标准

## Impact

- `src/styles/style.css` — 修改 `.container` 及 `@media` 响应式规则
- 所有页面均使用 `.container` 类，改动覆盖 Landing、Quiz、Result、Calculating 四个视图
- 不影响桌面端布局（max-width: 992px+ 不变）
- 不涉及 JavaScript 逻辑变更

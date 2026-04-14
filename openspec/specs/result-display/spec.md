## ADDED Requirements

### Requirement: 主匹配模型展示
系统 SHALL 在结果页突出展示用户的主匹配 AI 模型。

#### Scenario: 主匹配模型信息
- **WHEN** 结果页加载
- **THEN** 页面 SHALL 显示模型代号（如 CLDE、GMNI 等）
- **THEN** 页面 SHALL 显示模型名称（如"审慎的伦理学教授"）
- **THEN** 页面 SHALL 显示一句话金句（如"别人在聊天，你在 debug 人生。"）
- **THEN** 页面 SHALL 显示模型的详细人设描述段落

### Requirement: 维度分析条形展示
系统 SHALL 在结果页为每个维度显示用户的得分进度条和趣味评语。

#### Scenario: 维度进度条
- **WHEN** 结果页展示维度分析
- **THEN** 每个维度 SHALL 显示维度名称（含 emoji）、维度标签（如"逻辑推理型"）、进度条和百分比数值
- **THEN** 进度条 SHALL 使用填充宽度直观表示得分位置

#### Scenario: 维度趣味评语
- **WHEN** 某个维度的得分已确定
- **THEN** 系统 SHALL 根据得分区间展示对应的趣味评语文案
- **THEN** 评语 SHALL 采用无厘头/AI 梗的语言风格

### Requirement: 次匹配模型展示
系统 SHALL 在结果页展示次匹配的 AI 模型及与主模型的对比描述。

#### Scenario: 次匹配信息
- **WHEN** 结果页展示次匹配
- **THEN** 页面 SHALL 显示次匹配模型名称和相似度百分比
- **THEN** 页面 SHALL 显示一段主模型与次模型之间的趣味对比文案

### Requirement: 重新测试
系统 SHALL 在结果页提供重新测试的入口。

#### Scenario: 点击重新测试
- **WHEN** 用户在结果页点击"再测一次"按钮
- **THEN** 系统 SHALL 清除所有答题状态并返回首页

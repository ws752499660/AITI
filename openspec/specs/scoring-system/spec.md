## ADDED Requirements

### Requirement: 五维度得分计算
系统 SHALL 在用户答完所有题目后，基于所有选项的得分累加值，计算用户在 5 个维度上的最终得分。

#### Scenario: 原始分累加
- **WHEN** 用户完成所有题目
- **THEN** 系统 SHALL 将用户在每个维度（logic、signal、filter、focus、align）的所有选项得分累加为原始分

#### Scenario: 归一化到 1-10
- **WHEN** 原始分计算完成
- **THEN** 系统 SHALL 将每个维度的原始分归一化到 1-10 的区间
- **THEN** 归一化 SHALL 基于该维度的理论最大分和最小分进行线性映射

### Requirement: 向量距离匹配
系统 SHALL 计算用户 5 维向量与每个 AI 模型预设向量之间的欧氏距离，选出最匹配的模型。

#### Scenario: 主匹配计算
- **WHEN** 用户的 5 维归一化得分已计算完毕
- **THEN** 系统 SHALL 计算用户向量与 7 个 AI 模型预设向量之间的欧氏距离
- **THEN** 距离最小的模型 SHALL 被选为"主匹配"

#### Scenario: 次匹配计算
- **WHEN** 主匹配计算完毕
- **THEN** 距离第二小的模型 SHALL 被选为"次匹配"
- **THEN** 系统 SHALL 同时计算主/次匹配的相似度百分比（基于距离的反比映射）

### Requirement: 维度匹配度展示数据
系统 SHALL 为每个维度生成用户与匹配模型的契合度描述数据。

#### Scenario: 维度匹配度计算
- **WHEN** 主匹配模型确定
- **THEN** 系统 SHALL 为每个维度计算用户得分的百分比位置（1-10 映射到 0%-100%）
- **THEN** 系统 SHALL 为每个维度选择对应的趣味评语（基于得分区间）

### Requirement: AI 模型预设向量
系统 SHALL 内置 7 个 AI 模型的 5 维预设坐标，每个维度取值 1-10。

#### Scenario: 模型向量定义
- **WHEN** 系统初始化
- **THEN** 以下 7 个模型的 5 维向量 SHALL 被加载：Claude(2,3,3,4,1)、Gemini(5,9,5,8,7)、ChatGPT(5,6,1,9,2)、豆包(9,7,3,5,3)、DeepSeek(1,2,6,2,5)、GLM(2,3,5,1,3)、Grok(4,8,10,6,10)

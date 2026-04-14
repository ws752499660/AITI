## ADDED Requirements

### Requirement: 7 个 AI 模型人设数据
系统 SHALL 内置 7 个 AI 模型的完整人设数据，每个模型的数据结构统一。

#### Scenario: 模型数据结构
- **WHEN** 系统加载模型数据
- **THEN** 每个模型 SHALL 包含以下字段：
  - id（string）: 模型唯一标识
  - code（string）: 4 字母大写代号（如 CLDE、GMNI）
  - name（string）: 中文模型名称（如"Claude"）
  - title（string）: 人设标题（如"审慎的伦理学教授"）
  - tagline（string）: 一句话金句
  - description（string）: 详细人设描述段落
  - vector（number[5]）: 5 维预设坐标
  - traits（string[]）: 3~5 个关键特征标签

#### Scenario: 7 个模型全部就位
- **WHEN** 系统初始化时
- **THEN** 以下 7 个模型的数据 SHALL 全部加载：Claude、Gemini、ChatGPT、豆包（Doubao）、DeepSeek、GLM、Grok

### Requirement: 模型人设内容风格
每个模型的人设文案 SHALL 采用无厘头、有梗、带 AI 圈刻板印象的语言风格。

#### Scenario: Claude 人设
- **WHEN** 展示 Claude 的人设
- **THEN** SHALL 突出"审慎、伦理感、加 caveat、说话像写论文"等刻板印象

#### Scenario: Gemini 人设
- **WHEN** 展示 Gemini 的人设
- **THEN** SHALL 突出"活泼、ADHD、脑洞大、跑题、emoji 超标"等刻板印象

#### Scenario: ChatGPT 人设
- **WHEN** 展示 ChatGPT 的人设
- **THEN** SHALL 突出"老好人、万能但不深入、永远说好问题、圆滑"等刻板印象

#### Scenario: 豆包人设
- **WHEN** 展示豆包的人设
- **THEN** SHALL 突出"体贴、知性、先关心情绪、暖心、国民男女友力"等刻板印象

#### Scenario: DeepSeek 人设
- **WHEN** 展示 DeepSeek 的人设
- **THEN** SHALL 突出"极客、深度思考、展示思维链、第一性原理、代码比情话好"等刻板印象

#### Scenario: GLM 人设
- **WHEN** 展示 GLM 的人设
- **THEN** SHALL 突出"代码极强、其他方面力不从心、偏科、工科直男、像数学老师教体育"等刻板印象

#### Scenario: Grok 人设
- **WHEN** 展示 Grok 的人设
- **THEN** SHALL 突出"叛逆毒舌、阴阳怪气、拒绝政治正确、什么都敢说、推特愤青"等刻板印象

### Requirement: 25~28 道测试题目
系统 SHALL 内置 25~28 道情境题，每题 3~4 个选项，覆盖 5 个维度。

#### Scenario: 题目数量
- **WHEN** 测试开始
- **THEN** 题目总数 SHALL 在 25~28 道之间（含）

#### Scenario: 维度覆盖
- **WHEN** 所有题目的选项得分映射被汇总
- **THEN** 每个维度 SHALL 至少被 5 道题的选项所覆盖

#### Scenario: 题目风格
- **WHEN** 查看题目文本和选项
- **THEN** 题目 SHALL 采用 SBTI 风格的无厘头、生活化、有梗的情境描述
- **THEN** 选项 SHALL 让用户能够在不同选项之间快速做出"凭直觉"的选择

### Requirement: 维度描述与评语
系统 SHALL 为每个维度在不同得分区间提供趣味评语。

#### Scenario: 维度评语区间
- **WHEN** 某维度得分确定
- **THEN** 系统 SHALL 根据以下区间提供评语：低（1-3）、中（4-7）、高（8-10）
- **THEN** 评语 SHALL 采用 AI 圈梗的语言风格

### Requirement: 模型间关系描述
系统 SHALL 为每对"主匹配 + 次匹配"提供趣味对比文案。

#### Scenario: 关系描述
- **WHEN** 主匹配和次匹配模型确定
- **THEN** 系统 SHALL 展示一段描述这两个模型关系/对比的趣味文案
- **THEN** 文案 SHALL 突出两个模型之间最有趣的性格差异

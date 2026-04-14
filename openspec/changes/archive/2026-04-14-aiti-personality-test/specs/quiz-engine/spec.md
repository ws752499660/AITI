## ADDED Requirements

### Requirement: 题目数据结构
系统 SHALL 定义标准化的题目数据结构，包含题目 ID、题目文本、选项数组（每项含文本和维度得分映射）。每道题 SHALL 有 3~4 个选项。

#### Scenario: 题目数据格式
- **WHEN** 系统加载题目数据
- **THEN** 每道题 SHALL 包含唯一 id（number）、text（string）、options 数组
- **THEN** 每个 option SHALL 包含 text（string）和 scores 对象（维度名称到分数的映射）

#### Scenario: 选项得分映射
- **WHEN** 一个选项被选中
- **THEN** 该选项的 scores 对象 SHALL 包含 1~2 个维度的得分（正值或负值）
- **THEN** 未包含在 scores 中的维度 SHALL 不受影响（得分增量为 0）

### Requirement: 答题状态管理
系统 SHALL 维护答题过程的完整状态，包括当前题目索引、已选答案数组和累计的维度得分。

#### Scenario: 初始化答题
- **WHEN** 用户从首页点击"开始测试"
- **THEN** 系统 SHALL 将当前题目索引设为 0，已选答案数组清空，所有维度累计得分归零

#### Scenario: 选择答案
- **WHEN** 用户点击一个选项
- **THEN** 系统 SHALL 记录该题的选择并将对应维度的得分累加到总分中
- **THEN** 系统 SHALL 自动跳转到下一题

#### Scenario: 答题完成
- **WHEN** 用户回答完最后一道题
- **THEN** 系统 SHALL 将状态切换到"计算中"阶段并触发评分计算

### Requirement: 进度追踪
系统 SHALL 向用户展示答题进度。

#### Scenario: 显示进度
- **WHEN** 用户在答题过程中
- **THEN** 系统 SHALL 显示当前题号和总题数（如"3 / 28"）
- **THEN** 系统 SHALL 显示进度条，进度条填充比例为 当前题号 / 总题数

### Requirement: 题目随机化
系统 SHALL 在每次开始测试时对题目顺序进行随机打乱，确保用户多次测试时看到不同的题目顺序。

#### Scenario: 题目顺序随机
- **WHEN** 用户开始一次新的测试
- **THEN** 系统 SHALL 将题库中的题目随机洗牌后呈现
- **THEN** 每道题的选项顺序 SHALL 保持不变（不打乱选项）

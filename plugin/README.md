# 天问Block编程大师 (TianWen Block Master)

让 WorkBuddy 直接读懂、生成、校验**天问Block（好好搭搭 twen51）的 .hd 图形化工程**。

## 组件

- **技能 `tianwen-block`**：核心能力包
  - `AI-START-HERE.md`：一页入口（任务路由表 + 6 条硬事实）
  - `blocks/`：15 个板型块速查表（3042 个图形块，AI 直读）
  - `references/`：28 篇知识库文档 + 10 个精选黄金范本 + 语料总索引
  - `scripts/`：Python 工具（block_lookup 查块 / hd_tool 校验 .hd / c2hd 字符转图形 / intent_trace 意图推断）
- **连接器 `tianwen-mtoken`**：天问官方范例代码库、芯片数据手册、Arduino 扩展库
- **连接器 `stc-manual`**：STC 官方数据手册与论坛

两个连接器均为官方公开服务，无需授权。

## 典型用法

- "帮我用天问Block 做一个 ASRPRO 语音控制的台灯" → 生成 .hd 工程
- "看看这个 .hd 是什么功能" → 解析工程（块构成/语音词表/协议）
- "把这段字符代码转成图形工程" → c2hd 转换
- "ASRPRO 怎么驱动 OLED" → 块速查 + 官方范例双路查询

## 来源

数据来自本地仓库 tianwen-block-kit（GitHub: qiangren10-hash/tianwen-block-kit），块定义提取自天问Block 官方软件与官方扩展库，经 156 个真实工程验证。

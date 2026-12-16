# AI-START-HERE — 天问Block 工具包 · 一页入口

> 任何 AI 会话从这里开始。读完本页即可开工，不需要读其他文件就能完成常见任务。

## 这个仓库是什么

让 AI 掌握**天问Block（好好搭搭 twen51）图形化编程**的全部资料：能读懂/生成/校验 `.hd` 工程文件，覆盖 12 种主控板型。

## 任务 → 资源路由表（按需读，别全读）

| 你要做什么 | 直接读 | 说明 |
| --- | --- | --- |
| 查某块怎么用（参数/字段） | `blocks/<板型>.md` | 3042 块按板型分好，纯表格可读 |
| 生成新工程 | `blocks/<板型>.md` + `knowledge-base/04-hd-project-format.md` | 格式规则一篇讲完 |
| 按功能找范例和语法 | `范例语法/<主题>/` | 14 主题归堆：范例清单+语法速览+真实XML片段；总入口 README.md 有工作流 |
| 参考真实工程 | `corpus/<板型>/` | 151 个已验证工程，按板型分目录 |
| 经典范本（人工精选） | `knowledge-base/golden-samples/`（10 个） | 含每项目范式说明见 docs 24/27 |
| 读 .hd 文件 | 直接读，首行 `<!-- edittype="xxx" -->` 声明板型 | XML=图形工程；`asr_procode`=纯C++字符工程 |
| 意图推断（代码+提示词对齐） | `knowledge-base/14-intent-inference.md` | 工具 `universal/intent_trace.py` |
| 字符代码→图形 .hd | `knowledge-base/12-code-to-blocks.md` | 工具 `universal/c2hd.py` |
| 查块细节/生成代码 | `python universal/block_lookup.py <块名>` | 唯一需要跑脚本的场景 |
| 校验 .hd 合法性 | `python universal/hd_lint.py <file>` | 假块名/缺库/字段错/id重复，交付前必跑 |
| 查报错怎么解决 | `python universal/err_lookup.py "<报错原文>"` | 22 案例错误库，场景分类，速查表 48 号 |
| ASRPRO 编程模式手册全文 |  | 40MB PDF 的官方网页版直读版，查指令详解/范例先到这里 |
| 板子硬件参数 | `knowledge-base/19-asrpro-board-spec.md`、`17-asrpro-v5-module.md` | 管脚表/供电/烧录坑 |
| 外设→块映射 | `knowledge-base/20-peripheral-quick-map.md` | 场景直达，防编造块名 |
| 报错排查 | `knowledge-base/21-error-cases.md` | 真实报错→解法 |
| 用户偏好（反复提点） | `knowledge-base/15-user-preference-profile.md` | ⚠️ 生成代码前必读 |

## 硬事实（背下来，防走弯路）

1. **.hd 首行 `edittype` 决定一切**：块家族随板型走——`asr_pro` 用 `myasr_recognition/asr_id`；`asr_pro_e` 用 `asr_easystart_*`（单块含IO/串口直控）；`twen_asr` 用 `myasr_setup`（昵称/音色）；`stc8` 用 `c51_*`；`ch32v003` 用 `ch32v_*`。选错家族 = 工程打不开。
2. **块参数原样序列化在 `//{...}` 伪注释里**——字符代码可逆向回图形块（c2hd.py 的原理）。
3. **事实标准骨架**（asr_pro）：`setup → wakeup → asr_id/asr_snid 命中分支`；图形内嵌代码块 `block_with_textarea` 是社区主流（语料 454 次）。
4. **play_audio 是异步的**：连续播报必须在两条之间加 `prompt_is_playing()` 等待，否则吞播报。
5. **PA4 是烧录脚**（ASRPRO V5.0 板载 WS2812B 也挂这）：别当普通 IO。
6. **绝不发明块名**：`blocks/<板型>.md` 里没有的块，换思路实现（速查表 20 有替代公式）。

## 目录结构

```
tianwen-block-kit/
├── AI-START-HERE.md        ← 本页
├── blocks/                 ← 15 个板型块速查（AI 直读层，3042 块）
├── 范例语法/               ← 14 功能主题归堆（范例清单+语法速览+真实XML片段），总入口 README.md
├── corpus/                 ← 151 个语料工程按板型分目录 + INDEX.md 总索引
│   ├── asr_pro/ (107)  asr_pro_e/ (13)  twen_asr/ (17)  asr_procode/ (10)  other/ (4)
│   └── _provenance-*.json  ← 溯源（一般不用读）
├── knowledge-base/         ← 28 篇深度文档 + golden-samples/ 精选范本（10 个）
│   └── _blocks_raw.json    ← 机器层（块数据库，脚本用；AI 别直接读它）
├── universal/              ← 工具脚本：block_lookup / hd_tool / c2hd / hd_understand / intent_trace
├── tools/                  ← attachments_v5 出厂资料（40MB 手册已转 28 篇，PDF 不入 git）
│   └── official-hd/ official-repos/ ← 大文件归档（gitignore，不入 git）
├── packs/                  ← ★ 分发出口：三平台包 + 更新检查 + 国内镜像（唯一对外出口）
│   ├── workbuddy-plugin/ deepseek-harness/ doubao/ generic/
│   └── update/version.json + check-update.py
├── deepseek-harness/  workbuddy-doubao/  ← 平台适配源（已收敛进 packs/，此两层保留历史）
└── plugin/                 ← 插件清单源（正式版以 packs/workbuddy-plugin/ 为准）
```

## 用户工作习惯（三平台分工）

- **WorkBuddy（我）**：解析/生成/入库/知识库维护，只 commit 不 push
- **豆包**：检索调查 + `git push`（仓库 qiangren10-hash/tianwen-block-kit）
- 新资料流程：用户丢文件/链接 → 解析验证 → 归档 → 更新对应编号文档 + README → commit

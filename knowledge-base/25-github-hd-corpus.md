# 25. GitHub .hd 语料库（PAT 认证搜索批量采集实录）

> 2026-12-16 用 fine-grained PAT（tianwen-hd-search，只读公开仓库，2026-12-23 到期）通过 GitHub Code Search API 全量采集。这是"匿名搜索被锁 → token 解锁"路线的完整记录，语料本体在 `tools/github-hd-corpus/`（2.4MB，151 个 .hd，全部入 git）。

## 采集方法（可复用）

1. **搜索式**：Code Search API（`/search/code?q=...`）认证后可用。**关键发现：`edittype` 是天问 .hd 的独有特征词**，`q=edittype extension:hd` 命中 183 个文件、59 个仓库，去重后实际下载 151 个。
   - 辅助搜索式：`asr_pro extension:hd`（146）、`asr_easystart extension:hd`（17）
2. **下载通道**：只走 `api.github.com`（repo/trees/contents 三件套，contents 返回 base64）。
   - ⚠️ **raw.githubusercontent.com 与 codeload.github.com 在本沙箱被代理掐 SSL**（UNEXPECTED_EOF），串行 raw 下载曾空转 49 分钟 0 落盘——以后凡是 GitHub 文件下载一律走 contents API。
   - 大批量用 ThreadPoolExecutor(8) 并行，151 个文件 65 秒完成，限额 5000/h 绰绰有余。
   - ⚠️ **Windows 260 字符路径上限**：超长中文文件名（LU-ASR01 资料目录嵌套）会被截断互相覆盖。对策：超长名仓库改用 `hd_NN.hd` 序号制 + `_pathmap.json` 记录原路径（已应用于 LzxOL/WHUT）。

## 语料构成（151 个 .hd，全部验证通过，0 损坏）

### 按 edittype 分布（重要格式知识）

| edittype | 数量 | 形态 | 板型/说明 |
| --- | --- | --- | --- |
| `asr_pro` | 107 | XML 图形 | ASRPRO 标准板，块家族 myasr_*/asr_id |
| `twen_asr` | 17 | XML 图形 | **LU-ASR01 语音模块**（myasr_setup 含"昵称-音色-音量-语速"字段、myasr_wakeup_mode、myasr_temp_sensor），独立板型体系 |
| `asr_pro_e` | 13 | XML 图形 | ASRPRO 增强板，块家族 asr_easystart_* |
| `asr_procode` | 10 | **C++ 字符代码** | **.hd 第三形态实证**：文件内容就是字符模式源码（`#include "asr.h"` / `setup.h` / WS2812 驱动等），证明 .hd 双形态规则（04 篇）可扩展为"XML 图形 / 字符代码"两态并存 |
| `twen_asrcode` | 1 | C++ 字符代码 | twen_asr 的字符形态 |
| 无标记 | 3 | C++ 字符代码 | 同 asr_procode 形态（工厂固件） |

图形工程共 **10,940 个块实例**——此前黄金范本只有 5 个约 500 块，语料库把可学习样本量放大了约 20 倍。

### 重点仓库（按价值）

| 仓库 | .hd 数 | 价值 |
| --- | --- | --- |
| **songshuqiang/stm32-** | 75 | ⭐⭐⭐ **官方风格例程库**：目录结构"1.基础范例（智能语音对话/17.英文自定义识别）/4.扩展范例（语音播报温湿度）/6.编程模式范例（舵机）"+ 串口十六进制播报专题——补上"官方例程库"缺位 |
| **Tsai-Jung/project** | 17 | 音乐盒歌曲工程（花海/圣诞星/人间一趟/输入歌曲）+ RGB 灯/逻辑门电路教学范例 |
| **LzxOL/WHUT-CeKong-Junior** | 16 | LU-ASR01 板型全套实景例程（垃圾桶/窗帘/家电/马桶/解压助手）+ 智能管家 |
| datawhalechina/whale-bot | 1 | 知名开源组织（datawhale）的智能小车 ASRPRO 工程 |
| wangzongming/esp-ai | 2 | esp-ai 框架官方例程（asrpro-wakeup / diy-server） |
| windyouzi-dev/mambo_dog | 4 | 曼波机器狗 4 个版本迭代存档（v0.1→V0.2），**可做版本演化分析** |
| xuancong84/OpenSmartHome | 3 | 含 `smarthome.template.hd`（模板工程范式） |
| 其余 ~50 个 | 各 1-3 | 电子狗/四足机器人/智能家居/语音风扇/AI 助手等成品项目 |

### 常见应用主题分布（AI 生成时可对号入座）

语音对话基础例程 → 智能家居（灯/窗帘/家电/温湿度播报）→ 车类（小车/鱼缸/示波器/寻迹）→ 机器人（机器狗/机械臂/四足）→ AI 对话助手（esp-ai 系）→ 教学范例（逻辑门/音乐盒/流水灯）

## 工具层沉淀

- 搜索+下载脚本范式已在本文档固化（并行 contents API + 序号制长路径）
- `_manifest.json`（151 条来源映射）、`_validation.json`（形态/edittype/块数）、WHUT `_pathmap.json` 随语料入库
- 后续可做：① 对 75 个官方例程做块频率统计→反哺 20 篇速查表权重；② asr_procode 字符工程喂给 intent_trace/ hd_understand 做字符形态解析验证；③ 版本演化分析（mambo_dog v0.1→V0.2）

## 安全备忘

- PAT 权限：公开仓库只读，7 天有效（至 2026-12-23），到期重新生成即可
- token 只在内存使用，不入任何仓库文件；用完可在 GitHub 上吊销

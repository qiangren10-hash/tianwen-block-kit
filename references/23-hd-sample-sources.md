# 23. .hd 范例资源清单与获取路线（实测）

> 目标：解决"哪里能拿到真实 .hd 作品"。本文是 2026-12-16 实测结论，替代"网上找范例"的摸索过程。

## 1. 最重要的收获：第二个黄金范本（官方出品）

**CH32V003 迷你时钟**（天问文档中心官方开源，全资料）：

- 文档页：`https://zs.haohaodada.com/twdocs/index.php?p=doc&path=ch32v%2F01-CH32V003迷你时钟`
- 已下载并入库（本库 `golden-samples/mini_clock-ch32v003-official.hd`，64KB，337 块）
- 配套：PCB/原理图/BOM/两个官方扩展库（`sources-extension/PCF8563/`、`sources-extension/Button/`）
- 汇总包：`https://haohaodada.com/jpeguploadfile/twen/mini_clock/mini_clock-master.zip`（15MB，未入 git，本地 `tools/official-hd/`）

**跨板型 .hd 格式验证结论（重要）**：用本官方工程对 04 篇格式做了第二板型验证——

1. CH32V003 的 .hd 与 ASRPRO 的 **XML 结构完全一致**（block/value/shadow/field/next 同构），04 篇读写方法跨板型通用 ✅
2. 文件头部有 `<!-- edittype="ch32v003" -->` **板型编辑标记**——.hd 自带板型声明，AI 读 .hd 时先看这个判断板型（`universal/hd_tool.py validate` 已能识别）
3. 扩展库块在 .hd 中直接以 `type="pcf8563_read"` 出现，块名与扩展库 blocks.js 中 `Blockly.Blocks['...']` 一致
4. `hd_tool.py validate` 对官方工程校验通过（337 块、id 唯一），工具链实测可靠

## 2. 官方扩展库真实结构（07 篇的实例佐证）

`sources-extension/PCF8563/`（RTC 时钟，14 块）与 `Button/`（按键，5 块）为官方发布的完整扩展库，结构与 07 篇描述一致：

```
扩展库/
├── config.json     # id/名称/描述/version/core(["ch32v003"])/color/files 清单
├── <Lib>.xml       # 工具箱：<category name="RTC模块"> + 块的 shadow 默认值模板
├── js/references/<Lib>.js    # Blockly.Blocks['type'] 定义（message/tooltip/颜色/输入）
├── js/generators/<Lib>.js # 生成 C 代码
├── src/<Lib>/*.h   # C 驱动头文件
└── images/         # 分类图标
```

config.json 里还有 `opusList`：用**块工厂**（factory_base）做块时保存的元数据。19 个官方扩展块的 type/message/tooltip 已并入 `_blocks_raw.json` 的 `official-extension` 分组，`block_lookup.py get official-extension pcf8563_read` 可直接查。

## 3. 立创开源平台（oshwhub.com）：有货但要登录

豆包检索确认了至少 8 个带 .hd 附件的作品（2026-12-16 状态）：

| 作品 | 作者页 | .hd 文件 | 备注 |
| --- | --- | --- | --- |
| 语音交互台灯 | hznupeter/yu-yin-tai-deng | 语音台灯.hd | ASRPRO + 2835 LED 灯珠，CC BY-SA 3.0 |
| 深渊镜拾音灯 | fgdiy/shenyuanjing_main_copy | shenyuanjing_ky.hd | **CH32V003** + MAX4466 + 灯条 |
| ESP32 超级大杂烩 | eda_ssvuedyfj/second-generation-multi-paramete | 离线语音模块.hd | 环境检测+语音交互 |
| STC 激光雕刻机 | blackdandelion/STCji-guang-diao-ke-ji | STC激光雕刻机.hd | **STC 板**+A4988×2+激光器 |
| ASRPRO 智能语音管家 | xiaozeng.classmate/intelligent-housekeeping-system- | 基于ASRPR智能语音管家系统.hd | 温湿度/风扇/水泵/红外，1.9k 浏览 |
| 2.4G 无线遥控器 | openjumper/OJ-Serial-remote-controller | 手柄端+接收机端 .hd | 双工程 |
| Hi6000B LED 恒流调光 | dongduzhilang/constant-current-dimming-of-high | 天问Block 项目文件 | ASRPRO 调光 |
| 语音透传遥控器 | trefiol/voice-remote-control | 程序范本 | ASRPRO+无线串口 |

**实测坑**：附件表在游客态页面 HTML/接口里都拿不到（`/api/project/attachments` 返回 104001，需登录；SSR 渲染"暂无数据"）。GitHub 匿名代码搜索同样不可用。→ **需要人工登录 oshwhub.com 后逐个下载**，或用有登录态的浏览器。

**优先下载建议**：STC 激光雕刻机（第三种板型验证）、ASRPRO 智能语音管家（现成 ASRPRO 范例）、语音台灯（入门简单）。

## 4. 官方资源直链（无需登录，实测可下）

- 天问文档中心：`https://zs.haohaodada.com/twdocs/index.php?p=doc`（按板型分目录，ch32v/01-迷你时钟等）
- 好好搭搭资源页：`https://www.haohaodada.com/resource.php`（好搭Block/天问Block/离线版入口）
- 官方 MCP 范例服务（03 篇）：zs.haohaodada.com/project/MTOKEN/mcp，可程序化取范例

## 5. GitHub 侧结论（2026-12-16）

- `Haohaodada-official` 组织：8 仓库全是 pxt/好搭Bit 生态（见 22 篇），无 .hd
- STC32G/ESP32 的 C 语言工程仓库（STCBoxKit、STC32G12K128_Experiments 等）与图形编程无关，**不收**，避免凑数
- 教训：判断"资料是否有用"的唯一标准是**能否得到 .hd 或块定义**，纯 C 仓库对本工具包价值极低

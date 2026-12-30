# 22. 好好搭搭官方 GitHub 组织与外设模块协议

> 来源：GitHub 组织 https://github.com/Haohaodada-official（用户 2026-12-16 提供，全仓库已下载到本地 `tools/official-repos/`，该目录不入 git）。轻量源码副本：`references/sources-pxt/`。

## 1. 生态定位：先分清两条产品线（AI 必读）

好好搭搭有**两套不互通的图形化 IDE**：

| 产品线 | IDE/平台 | 目标板 | 块定义来源 | .hd 文件 |
| --- | --- | --- | --- | --- |
| **天问Block**（本工具包的目标） | twen51.com / 好好搭搭网站版 | ASRPRO、STC 全系、ESP32C3 等 15 种 | Blockly JS（本库 10 篇提取的 2871 块） | ✅ 有 |
| **好搭Bit / MakeCode**（pxt 生态） | makecode.haohaodada.com | micro:bit、好搭Bit | pxt TypeScript（本篇 GitHub 仓库） | ❌ 无（存成 .mkcd 等） |

⚠️ **pxt-* 仓库里的块（如 `ASR.setup`、`HaodaBit.temperature`）不是天问Block 的块**，不能写进 .hd。pxt 生态对本工具包的价值是**外设模块的通信协议**（串口/I2C 命令集），供 ASRPRO 用串口块对接好好搭搭传感器模块时参考。

## 2. 官方组织 8 个仓库盘点（2026-12-16 实查）

| 仓库 | 内容 | 最后更新 | 对本工具包价值 |
| --- | --- | --- | --- |
| pxt-HaodaBit | 好搭Bit 主扩展（1592 行：DHT11 温湿度、MP3/DFPlayer、RGB 灯带、蜂鸣器音符、OLED 等） | 2022-11 | ⭐⭐ DFPlayer 帧协议、DHT11 用法 |
| pxt-ASR | ASR-THREE 离线语音识别模块扩展（52 行） | 2022-11 | ⭐⭐⭐ 串口协议 |
| pxt-ASR-TWO | ASR-TWO 语音模块扩展（339 行，固定命令词组） | 2023-09 | ⭐⭐⭐ I2C 协议 |
| pxt-AIIdentify | AI 摄像头扩展（112 行，图像/颜色/人脸识别） | 2022-01 | ⭐⭐ I2C 协议 |
| pxt-haodaMIDI | MIDI 扩展（631 行） | 2022-11 | ⭐ |
| pxt-HaodaAI | HaodaAI 视觉算法模块扩展（507+ 行：I2C 寄存器型，`initialize mode%addr`、算法开关 `vision_type`、坐标类型设置、Set/Get 寄存器读写） | 2022-11 | ⭐⭐ I2C 视觉协议 |
| pxt-neopixel | 微软 pxt-neopixel 的 fork | 2019-05 | 无（上游通用库） |
| docs | GitBook 时代文档资产：**只有图片和 26 个 PDF**，无 markdown | 2019-11 | ⭐⭐ 外设模块资料 |

**结论**：官方 GitHub 更新停在 2023 年，重心在 pxt 生态；天问Block 相关的文档主线仍在语雀（www.yuque.com/twen51/ai）和官方 MCP。没有公开的 .hd 作品集合。

## 3. 实测提取的模块协议（ASRPRO 对接参考）

### ASR-THREE（pxt-ASR，串口语音识别）
- 接线：模块主串口固定在 P13 方向，识别模块接 6 选 1 引脚；波特率 **115200**
- `asr setup at pin %port` = serial.redirect 重定向串口
- `asr read` = `serial.readString()`，收到**单个 ASCII 字符**时返回其数值（0~255），空串返回 -1
- **ASRPRO 移植要点**：用 Serial1（PA2/PA3，115200）+ `serial_readstr`/`myasr_serial_readstring` 收单字符判定 ID，或用 16 进制帧读取块

### ASR-TWO（pxt-ASR-TWO，I2C 语音模块）
- I2C 地址 **0x53**；`getid()`：写寄存器 0x03（UInt8BE，重复启动）→ 读 1 字节返回识别 ID
- 内置固定命令词组（ID 1~8+，模块出厂词库，不可改）：唤醒词、语音交互、灯、门窗、风扇、浴霸、音乐、电视
- 适合不需要自定义词条的廉价方案；**要自定义词条用 ASRPRO 本体**（见 05/20 篇）

### AI 摄像头（pxt-AIIdentify）
- I2C 地址 **36 (0x24)**
- `get ID`：写 10 → 读 Int8LE 得识别结果 ID
- 颜色坐标：X=寄存器 8、Y=9；人脸坐标：X=11、Y=12
- 补光板载 4 色灯：红 3 / 绿 4 / 蓝 5 / 白 6（开关状态 0/1）
- **ASRPRO 移植要点**：asrpro 无内置 I2C 块（见 20 篇），需走扩展库或改用串口型摄像头模块

### DFPlayer/MP3（pxt-HaodaBit 音乐组）
- 串口 9600，8 字节帧：`0x7E 0xFF 0x06 CMD DH DL 0x00 0x00 0xEF`
- CMD：0x03 指定曲、0x06 设音量（0~30）、上一曲/下一曲/暂停等标准 DFPlayer 命令
- 这与 ASR_LU_MP3 库（18 篇）底层同源（DFPlayer 家族）。ASRPRO 上直接用 `asr_lu_mp3_*` 块即可，不必手搓帧

### DHT11（pxt-HaodaBit 温湿度组）
- 好搭Bit 生态直接提供 temperature(°C/°F)、humidity 块
- ASRPRO **无 DHT11 内置块**（20 篇已声明），需自写 GPIO 时序或改用串口型温湿度模块——这是官方 pxt 源码里 DHT11 读时序（单总线起始拉低 ≥18ms 等）可参考移植

## 4. docs 仓库的 26 个 PDF（2019 好搭Bit 教育模块资料）

超声波传感器（MAX232/LMV324/STM8S003 三种版本各 2 份）、HT16K33 点阵、4 位数码管模块、单按键、电位器（2 种）、单路电机、大电流多级驱动、灯光主版、电机主版、电子电路入门 v2、nduino-hd。**均为外设模块资料，与 ASRPRO 板无关**；此前从 V5.0 附件提取失败的问题不影响——这些是补充参考而非必需。

## 5. .hd 文件搜索现状与后续策略

- GitHub 匿名**代码搜索不可用**（强制登录），WebFetch 拿不到结果
- 用户手动搜索入口（登录后）：
  - `https://github.com/search?q=extension%3Ahd&type=code`
  - `https://github.com/search?q=%22天问block%22&type=code`
  - `https://github.com/search?q=twen51&type=code`
- Gitee 侧可试：搜索"天问block"、"好好搭搭"仓库；以及官网作品广场（club.haohaodada.com 类）导出 .hd
- **更现实的路径**：官方 MCP 的范例服务（zs.haohaodada.com/project/MTOKEN/mcp，03 篇）能取官方范例——范例优先原则（06 篇）本来就是官方推荐路线

## 6. 本地文件清单

```
tools/official-repos/          # 不入 git（285MB，含 docs 图片资产）
├── pxt-ASR-main/  pxt-ASR-TWO-master/  pxt-AIIdentify-master/
├── pxt-HaodaBit-master/  pxt-haodaMIDI-master/  docs-twdocs/
└── *.tar.gz                   # 原始下载包
references/sources-pxt/    # 轻量副本（main.ts + pxt.json + 中文串），入 git
```


## docs.tar.gz 事件记录（2026-12-16）

- 旧 docs.tar.gz（54MB，docs-master 整站导出）截断损坏：gzip -t 报 unexpected end of file，502 个文件全是 png/pdf/jpg 配图，.md 正文 0 个——只有图没有文章，不可修复（截断的 gzip 无法恢复缺失数据）。
- 处置：直接从官方原始源 zs.haohaodada.com/twdocs 全站重新抓取（tools/crawl_twdocs.py），159 篇文档正文全部落盘 .md（按分类分目录：ai/apm32f103/asrpro/ch32v/esp32c3/stc/stc32g/twblock/vision 等），重打包覆盖 docs.tar.gz。
- 验收：gzip -t 退出码 0；包内 158 个 .md；编程模式手册 261KB 全文、多音字 [=\*] 语法均在。新包 1.4MB（旧包 54MB 全是图）。
- 原始 .md 目录保留在 tools/official-repos/docs-twdocs/，docs-master 空壳目录可删。

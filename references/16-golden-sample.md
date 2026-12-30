# 16 · 黄金范本：丰丰字符工程（AI 生成 ASRPRO 复杂工程的训练样本）

## 文件说明

| 文件 | 是什么 | 用途 |
|---|---|---|
| `16-golden-sample-fengfeng.hd` | 丰丰字符工程**修复版**（540 行，尾部含 `edittype="asr_procode"`） | **AI 学习范本**：生成同类工程时照这份写 |
| `tools/丰丰_888原版_带bug对照.hd` | 用户提供的原版 888.hd（bug 未修） | 对照：理解为什么修复版是对的 |
| `tools/丰丰_原始提示词.txt` | 该工程的完整原始提示词 | 范本配套需求 |
| `tools/丰丰_意图对齐报告.md` | 提示词↔代码对齐 + 全部 API 的 SDK 级验证 | 范本配套分析 |
| `tools/丰丰_修复版.cpp`（D 盘根目录） | 修复版代码副本 | 同 golden sample 正文 |

> 表格里 `tools/` 开头的三个是**仓库开发目录**的对照资料（含未修 bug 的原版，AI 不要照抄）。
> 在技能包/插件里只有第一行的 `16-golden-sample-fengfeng.hd`（修复版范本）。
> 本文档正文已经把原版→修复版的差异完整讲清，不依赖那几个文件也能学。

## 原版 → 修复版改了什么（学习重点）

**核心教训：`play_audio()` 是异步的。** 它内部重试调用 `prompt_play_by_cmd_id` 直到成功**启动**播放就返回，不等播完。

原版 voice_task 每个命令 case 写法：

```c
led_set_effect(EFF_FLOW);
play_audio(10500);
led_set_effect(EFF_IDLE);   // ✗ 播放刚开始就执行，灯效被瞬间掐灭
```

修复版（7 处全部修正）：

```c
led_set_effect(EFF_FLOW);
play_audio(10500);
while(prompt_is_playing()) delay(50);   // ✓ 等播完，灯效播报期间持续可见
led_set_effect(EFF_IDLE);
```

`prompt_is_playing()` 由 setup.h → command_info.h 可见，返回非 0 表示正在播放。另附 SDK 级 API 结论（详见对齐报告）：
- `set_state_enter_wakeup(ms)` 参数是**毫秒**
- playid 10001 开机欢迎语由 SDK 自动播，代码不要再手动播
- `sys_sleep_hook()` 是 `__WEAK` 框架钩子，休眠时自动调用

## 这个范本展示了什么工程模式

1. **三区分离**：语音配置（伪注释集中最前）/ 引脚与参数（宏定义区）/ 逻辑（函数区）
2. **RTOS 双任务**：`led_spray_task`（40ms 刷新灯效+喷雾调度）、`voice_task`（10ms 轮询信箱标志），语音回调只置标志不做耗时动作
3. **外设安全队列**：喷雾限时长（≤2s）+ 限间隔（≥3s）+ 硬看门狗（2.3s 无条件关断）+ 极性宏 + 多处冗余强制关断（待机/再见/超时）
4. **灯效状态机**：效果枚举 + 时间驱动渲染 + 自动过渡回待机（WELCOME/FLASH/FADE 自带时长）
5. **拟人灯效设计**：64 灯分 4 区固定配色，波形工具函数（三角波/平滑波/伪随机星光）叠加层次

## AI 使用方法

用户要"农文旅/文化 IP 语音机器人（灯带/喷雾/音乐类外设）"时：
1. 读本范本学结构和安全模式；
2. 按第 15 篇通用规则生成（个人默认来自本地 profile）；
3. 播报联动灯效一律带 `prompt_is_playing` 等待；
4. 生成后用 `hd_understand.py` 自检，用 `c2hd.py` 可转图形工程（配置部分高保真）。

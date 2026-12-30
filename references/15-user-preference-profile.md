# 15 通用偏好模板（无个人默认值）

> **本文件不是作者的个人偏好档案。** 公开包只保留"可迁移的通用规则 + 空白模板"。
> 个人偏好（常用引脚、实物扩展板、交付格式）写在本地 `profile/profile.json`（字段说明见 `profile/README.md`，模板见 `profile/profile.example.json`）。
> **首次使用没有 profile 时：AI 必须先问用户板型、扩展板、默认引脚偏好，不得猜、不得套用任何他人硬件。**

## 一、通用铁律（来自芯片/官方开发板事实，对所有用户生效）

- 引脚数字以 `scripts/data/pin_map.json`（profile 白名单）为准：PAx=x、PBx=8+x、PCx=16+x、PDx=24+x。
- ASRPRO：PA4=PG_EN 编程判断脚（上电高电平进烧录模式）、PB5/PB6=UART0 下载串口、PA2/PA3 与板载 MP3/IIC0/串口1 共线、PC4 非 5V 耐压。细节见 `19`、`53`。
- 引脚写进 `.hd` 的 PIN 字段是**数字**；lint 会按 profile 校验（`hd_lint.py --profile ...`）。
- 舵机电源必须独立供电、共地，不能直接从主控 5V 带多路舵机。

## 二、可迁移的工程经验（ASRPRO 语音/控制类工程通用，不是个人偏好）

1. 舵机角度自己记录（例如 `arm_t.ang`），不依赖 `Servo::read()` 反算——脉宽换算有舍入误差会导致 while 死循环。
2. 不掐断抢占式回复语：SDK 进 ASR_CODE 前已把 ASRTO 回复语抢占式排入，回调里不要调 `prompt_stop_play()`。
3. 上电立即 write(中位)，避免舵机 attach 后乱转。
4. 休眠钩子里关外设（雾化/电机/音乐等），防止休眠后忘关。
5. 识别与执行解耦：识别回调只做分发（置动作请求），耗时动作在常驻任务/主循环执行。
6. 播报排队加超时保护，避免任务卡死。
7. 所有引脚用宏集中定义并注释接线；关键状态串口打印；上电/休眠/急停三类边界都做保护。

## 三、个人偏好模板（复制到本地 `profile/profile.json` 后由用户填写）

```json
{
  "board": null,
  "expansion_board": null,
  "reserved_pins": [],
  "default_servo_sockets": {},
  "preferences": {"need_wiring_table": true, "need_command_table": true, "language": "zh"},
  "confirmed_by_user": false,
  "confirmed_at": null
}
```

- `board`：`twen.py boards --json` 的 real_boards 之一（如 `asrpro`）；未填就必须先问用户。
- `reserved_pins`：用户已占用/不能用的脚（例如 `["PA4"]` 或 `[4]`）。
- `default_servo_sockets`：用户自己核对过丝印的舵机座顺序（如 `{"PC4": 20, "PA5": 5}`）。
- **不得**把任何历史示例工程（如机器人/雾化项目）的硬件配置当成新用户的默认值。

## 四、如何更新

每次项目结束，把用户明确确认过的新偏好追加到本地 `profile/profile.json`（不是本文件）。
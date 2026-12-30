# 本地 Profile（可选，不随公开包分发）

这个目录是**可选的本地个人档案区**，公开包里只保留空白模板 `profile.example.json` 和本说明。
个人偏好、常用引脚、实物扩展板丝印等默认值放在本地的 `profile/profile.json`（由使用者自己生成，不要提交/分发）。

## 首次使用规则（AI 必须先做，不许猜）

没有 `profile/profile.json` 时，**先问用户**下面 4 件事，得到回答后再写入 `profile/profile.json`：

1. **板型**：`asrpro`(ASRPRO V5) / `asrpro_e` / `twen_asr` / `stc8` / `c51` / `ch32v003` / 其他？（对应 `twen.py boards`）
2. **扩展板/外设**：只有主控板，还是接了 6 路舵机扩展板 / 其他模块？
3. **默认引脚偏好**：哪些脚已被外设占用、不能用？（未回答就按通用 `pin_map.json` 的 V5 10 脚白名单，不假设任何"常用脚"）
4. **项目偏好**：是否需要默认带接线表/命令词表/逐句解释等交付格式？

## 通用铁律 vs 个人默认

| 类别 | 示例 | 放哪里 |
|---|---|---|
| 通用铁律（芯片/官方硬件事实） | PA4=PG_EN 烧录判断脚、PB5/PB6=下载串口、PA2/PA3=板载 MP3 共线、PC4 非 5V 耐压 | 公开包 `scripts/data/pin_map.json`、`references/19`/`53` |
| 个人默认（使用者自己的装备/习惯） | 我的扩展板 6 路舵机座顺序、我常用的引脚、我偏好的交付格式 | 本地 `profile/profile.json`（不进公开包） |

## 字段说明（profile.example.json）

- `board`：主控板 id（见 `twen.py boards --json` 的 real_boards）
- `expansion_board`：扩展板名称（自由文本，没有写 null）
- `reserved_pins`：已被占用/不能用的引脚（芯片名或 PIN 数字数组）
- `default_servo_sockets`：舵机座丝印 → PIN 数字的映射（只写自己核对过丝印的）
- `preferences`：交付偏好（可自由扩展）

AI 读 profile 的优先级：`profile/profile.json`（用户确认过的个人默认）> `profile.example.json`（空，不生效）。
profile 缺失时**不得套用任何作者默认值**，必须先问。
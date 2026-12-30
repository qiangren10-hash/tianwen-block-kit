# 58. 跨平台安装与客户端接入（P2-16）

## 运行方式

本包提供两种入口，任选其一：

1. **纯 Python（跨平台，推荐先试）**：需要 Python 3.10+，无第三方依赖。
   ```bash
   python twen.py doctor          # 体检：核心数据 / 可选资料 / IDE
   python twen.py version
   python scripts/twen_kit.py search 温湿度 --json
   python scripts/hd_lint.py 工程.hd
   ```
2. **单文件 twen.exe（仅 Windows，可选）**：自包含，不依赖系统 Python。
   若你的包内 `bin/twen.exe` 存在，可直接 `bin\twen.exe doctor`。
   - 注意：exe 为第三方打包产物，**未做代码签名**；原打包 spec 未随包提供，
     源码 Python 版与 exe 行为可能随版本不同，遇到差异以 `twen.py` 源码 + 实测为准。
   - 如需核对 exe 是否被替换，在拿到 exe 的机器上执行：
     `certutil -hashfile bin\twen.exe SHA256`（本包不记录来源不明的哈希）。

## 启动器脚本

- Windows：`twen.cmd`（若包内没有，可用 `py -3 twen.py %*`）。
- macOS / Linux：`./twen.sh`（首次 `chmod +x twen.sh`）。
- 两者都会优先使用包内 `twen.py`，并把参数原样透传。

## 客户端目录（可选）

- Claude Code / OpenCode / DSH / WorkBuddy 等：把本目录作为名为 `tianwen-block`
  的 skill 目录放入对应的 `skills/` 下即可（各客户端目录名不同，以其文档为准）。
- 若客户端读 `SKILL.md`，入口就是根目录 `SKILL.md`；新会话可先读 `AI-START-HERE.md`。
- 本包不写任何环境变量；`doctor` 只读检查，不会修改系统或安装软件。

## 平台差异

| 项目 | Windows | macOS / Linux |
|---|---|---|
| Python 入口 | `python twen.py` | `python3 twen.py` |
| 启动脚本 | `twen.cmd` / `py -3` | `./twen.sh` |
| 天问Block IDE 路径探测 | 检查 `C:\twenblock` 等常见目录 | 通常未安装 → `doctor` 标为 optional 缺失，**不算整体失败** |
| 烧录/上板 | 需 Windows + 天问Block IDE | 不支持，仅做离线文件分析 |

`doctor` 退出码：0=核心正常（IDE 缺失不影响；可选资料缺失给提示）；1=核心数据缺失；
2=参数/用法错误。`doctor --json` 输出结构见 `references/59-permission-levels.md` 末尾示例。
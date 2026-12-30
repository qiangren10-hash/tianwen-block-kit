# 数据更新机制与指纹（P2-15）

所有“多少块 / 多少库 / 多少工程 / 多少文档 / 多少 profile”的数字只有一个来源：
`scripts/gen_counts.py` 扫描包内真实文件后写入：

- `scripts/data/data_snapshot.json`：机器可读快照（含文件 SHA-256 指纹）。
- `references/55-data-counts.md`：人可读计数页。

## 什么时候重新生成

- 更新 `_blocks_raw.json`、`_official_libs*.json`、`pin_map.json`、`board_registry.json`、
  `corpus/`、`docs-twdocs/` 之后。
- 修改任何 reference 文档之后（文档计数会变）。

## 命令

```bash
python scripts/gen_counts.py            # 重新生成快照与 55 号文档
python scripts/gen_counts.py --check    # 只校验当前数据与快照/文档是否一致（不一致退出码 1）
```

## 口径与指纹

- 计数口径见 `references/55-data-counts.md` 顶部说明；`--check` 会逐项对比。
- 快照记录每个数据源文件的 SHA-256，升级数据后先跑 `--check` 再跑回归。
- 数据源版本号：`twen.py version` 输出 `package_version`；当前为 `1.3.0-p2`。
- 来源与授权：`corpus/PROVENANCE.md`（历史采集日期 unknown，许可证 unknown）。
  后续新增语料必须登记 `repo/path/size/collected_at/license`，license 未核实就写 unknown。
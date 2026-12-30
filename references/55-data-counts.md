# 55 数据计数与快照指纹（自动生成，勿手改）

> 由 `scripts/gen_counts.py` 生成；数字口径唯一以此文件为准。生成时间：2026-12-30 10:56:52；技能包版本：1.3.0-p2。

## 口径说明

| 指标 | 数值 | 口径 |
|---|---|---|
| `_blocks_raw.json` 条目总和 | 3207 | 各板型条目直接相加（含重复 + 伪分类，不是去重块数） |
| 内置块板键数 | 15 | 其中真实板键 13 个 + 伪分类 corpus-observed/official-extension |
| 内置块去重 type | 1052 | 所有板键的块 type 去重 |
| 官方/共享库数量 | 813 | `_official_libs_all.json` 全量（常用子集 `_official_libs.json` 是另一份旧快照） |
| 库块条目数 | 5748 | 813 个库的 blockTypes 直接相加 |
| 库块去重 type | 3550 | 库块 type 去重（与 `_lib_block_map.json` 键数 3550 一致） |
| 内置+库块并集去重 type | 4379 | 两者并集 |
| 官方文档 md | 158 | `docs-twdocs/` |
| 语料 .hd | 153 | `corpus/` |

> 注：旧文档里出现过的 3042 / 2871 / 3555 / 5748 等数字来自更早的数据快照，与当前快照不一致时**以本文件为准**；需要最新数字请重跑 `python scripts/gen_counts.py`。

## 数据文件指纹（SHA-256）

| 文件 | 字节 | SHA-256 |
|---|---|---|
| `scripts/data/_blocks_raw.json` | 761975 | `8ac60ca60c368e00022f5cf2c6e4440b39acef94807940332ad7655806d04fad` |
| `scripts/data/_official_libs_all.json` | 471947 | `3514918416f26edd08476ca87648f20b7a6b50e87d16d432c796f27cd0d82c72` |
| `scripts/data/_lib_block_map.json` | 720334 | `07d4cca0634ae82f5114b14b6ab4eb30cbc3859248610aaa8d008fa2d7e5de7d` |
| `scripts/data/board_registry.json` | 2960 | `386e785ea33f907e894d3e97df740cec26f9f16287063094cf2e1680f200d274` |
| `scripts/data/pin_map.json` | 17371 | `31683198e2c597d9d0a3900a1eb39fe1de4fc8544f85c6424c4cdbc8d17d9d31` |
| `scripts/data/synonyms.json` | 736 | `3d7f17899f9f6f3bf204d0a49c33ad07476d8c9e22e8051caecdff753b1ade30` |

> 复跑：`python scripts/gen_counts.py`（重新生成）；`python scripts/gen_counts.py --check`（校验当前文件是否过期）。

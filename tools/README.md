# 数据生成工具

本目录的脚本用于从天问Block安装目录重新生成知识库里的块注释数据，保证数据可复现、可更新。

| 脚本 | 作用 |
| --- | --- |
| `_extract_blocks.py` | 扫描 `C:\twenblock\app\dist\<主板>\haodabit_blocks\blocks\*.js`，提取所有块定义的 type / 显示文字 / tooltip / helpUrl / 参数，输出 `knowledge-base/_blocks_raw.json` |
| `_gen_block_docs.py` | 把 `_blocks_raw.json` 转成 `knowledge-base/10-blocks-reference.md` 中文注释手册 |
| `_gen_examples.py` | 通过官方 MCP 拉取范例，生成 `knowledge-base/11-annotated-examples.md` 带逐行注释示范代码 |

## 更新数据

天问Block 升级后块定义可能变化，重新生成：

```bash
python tools/_extract_blocks.py     # 重新提取块定义（需本机装天问Block）
python tools/_gen_block_docs.py     # 重新生成注释手册
python tools/_gen_examples.py       # 重新拉范例（需联网，走官方 MCP）
```

提取器同时支持两种块定义风格：`jsonInit({...})` 和老式 `appendField/setTooltip/setHelpUrl` API。

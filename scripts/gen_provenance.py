# -*- coding: utf-8 -*-
"""P0-4：corpus provenance 清理与用户可读版生成。"""
import json, os, collections, hashlib, time

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CDIR = os.path.join(ROOT, 'corpus')
mp = os.path.join(CDIR, '_provenance-manifest.json')
man = json.load(open(mp, encoding='utf-8'))
print('manifest entries', len(man), 'sample keys', list(man[0].keys()))

# 1) 清洗每条：去掉本机绝对路径 local，补来源/许可/日期字段
cleaned = []
for e in man:
    ne = dict(e)
    ne.pop('local', None)
    repo = ne.get('repo', '')
    ne['source_url'] = 'https://github.com/%s' % repo if repo else None
    ne['license'] = 'unknown'
    ne['license_note'] = '采集时未核实仓库 LICENSE；版权归原作者，本包仅作学习/索引用途，再分发前需逐一核实'
    ne['collected_at'] = 'unknown（历史采集未记日期）'
    cleaned.append(ne)
with open(mp, 'w', encoding='utf-8', newline='\n') as f:
    json.dump(cleaned, f, ensure_ascii=False, indent=1)

# 2) 统计实际 corpus 文件
files = []
for dp, dn, fn in os.walk(CDIR):
    for f in fn:
        if f.endswith('.hd'):
            files.append(os.path.relpath(os.path.join(dp, f), CDIR))

# manifest 的 path 是仓库内原始文件名；本地文件命名为 owner__repo__原文件名.hd → 用后缀匹配对账
remaining = set(files)
matched = 0
unmatched_man = []
for e in cleaned:
    bn = os.path.basename(str(e.get('path', ''))).strip()
    if not bn:
        unmatched_man.append(e); continue
    hits = [f for f in remaining if os.path.basename(f).endswith('__' + bn) or bn in os.path.basename(f)]
    if hits:
        matched += 1
        remaining.discard(sorted(hits)[0])
    else:
        unmatched_man.append(e)
unlisted = sorted(remaining)

# 3) 生成用户可读版 provenance
lines = [
    '# corpus 语料来源清单（用户可读版）',
    '',
    '> 自动生成自 `_provenance-manifest.json`（%d 条登记）。抓取/采集日期：历史采集，未逐条记录（标注 unknown）。' % len(cleaned),
    '> 授权状态：**全部为 unknown（未核实）**。这些 .hd 来自 GitHub 公开仓库（`repo/path` 可追溯），版权归各仓库作者；本包只做学习/索引整理，**未声明有权再分发**。对外发布前需逐一核实原仓库 LICENSE，或改为只给仓库链接。',
    '',
    '## 对账',
    '',
    '- corpus 下 .hd 文件：%d 个' % len(files),
    '- manifest 登记：%d 条（其中能按文件名对到本地 .hd 的 %d 条，未对上的 %d 条）' % (len(cleaned), matched, len(unmatched_man)),
    '- 本地存在但 manifest 未登记的 .hd：%d 个（见表末）' % len(unlisted),
    '',
    '## 登记表（repo | 原始路径 | 字节 | 来源 URL | 许可 | 采集日期）',
    '',
    '| # | repo | path | size | source | license | collected_at |',
    '|---|---|---|---|---|---|---|',
]
for i, e in enumerate(cleaned[:135], 1):
    lines.append('| %d | %s | %s | %s | %s | unknown | unknown |' % (
        i, e.get('repo', ''), str(e.get('path', '')).replace('|', '\\|'), e.get('size', ''),
        ('https://github.com/%s' % e.get('repo', '')) if e.get('repo') else ''))
lines += ['', '## manifest 未登记的本地 .hd（%d 个，来源需人工补录）' % len(unlisted), '']
for f in unlisted:
    lines.append('- `corpus/%s`（license unknown，source 待补）' % f.replace('\\', '/'))
lines += ['', '> 生成时间：%s；重新生成：`python scripts/gen_provenance.py`' % time.strftime('%Y-%m-%d'), '']
with open(os.path.join(CDIR, 'PROVENANCE.md'), 'w', encoding='utf-8', newline='\n') as f:
    f.write('\n'.join(lines))
print('files', len(files), 'unlisted', len(unlisted))
print('unlisted sample', unlisted[:8])
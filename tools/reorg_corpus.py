# -*- coding: utf-8 -*-
"""Reorganize tools/github-hd-corpus -> corpus/<edittype>/ with readable INDEX.md."""
import os, re, json, shutil
from collections import Counter

SRC = 'tools/github-hd-corpus'
DST = 'corpus'

# clean previous partial run
if os.path.exists(DST):
    shutil.rmtree(DST)

man = json.load(open(SRC + '/_manifest.json', encoding='utf-8'))
prov = {}
for m in man:
    key = m['local'].replace('\\', '/').replace(SRC + '/', '')
    prov[key] = (m['repo'], m['path'])

val = json.load(open(SRC + '/_validation.json', encoding='utf-8'))
vinfo = {}
for v in val:
    key = v['file'].replace('\\', '/').replace(SRC + '/', '')
    vinfo[key] = v

# LzxOL pathmap (indexed filenames)
pm = {}
pmp = SRC + '/LzxOL__WHUT-CeKong-Junior/_pathmap.json'
if os.path.exists(pmp):
    for e in json.load(open(pmp, encoding='utf-8')):
        rel = 'LzxOL__WHUT-CeKong-Junior/' + os.path.basename(e['local'])
        pm[rel] = e['path']

def bucket(edittype):
    return {'asr_pro': 'asr_pro', 'asr_pro_e': 'asr_pro_e', 'twen_asr': 'twen_asr',
            'asr_procode': 'asr_procode'}.get(edittype, 'other')

def safe(s, n=55):
    return re.sub(r'[<>:"/\\|?*]+', '_', s)[:n]

items = []
for dp, dn, fn in os.walk(SRC):
    for f in fn:
        if f.lower().endswith('.hd'):
            full = os.path.join(dp, f)
            rel = full.replace('\\', '/').replace(SRC + '/', '')
            items.append(rel)

os.makedirs(DST, exist_ok=True)
for d in ['asr_pro', 'asr_pro_e', 'twen_asr', 'asr_procode', 'other']:
    os.makedirs(os.path.join(DST, d), exist_ok=True)

rows, counts = [], Counter()
for rel in sorted(items):
    v = vinfo.get(rel, {})
    et = v.get('edittype', 'unknown')
    form = v.get('form', '?')
    nb = v.get('blocks', 0)
    b = bucket(et)
    fname = os.path.basename(rel)
    repo, opath = prov.get(rel, (None, None))
    if repo is None:
        # derive repo from top-level folder name (repo__xxx)
        top = rel.split('/')[0]
        repo = top.split('__', 1)[0] + '/' + top.split('__', 1)[1] if '__' in top else top
        opath = pm.get(rel, rel)
    if rel in pm:
        opath = pm[rel]
    base = safe(os.path.splitext(fname)[0])
    rs = safe(repo.replace('/', '__'))
    newname = f'{rs}__{base}.hd'
    dst = os.path.join(DST, b, newname)
    i = 1
    while os.path.exists(dst):
        i += 1
        dst = os.path.join(DST, b, f'{rs}__{base}_{i}.hd')
    shutil.copy(os.path.join(SRC, rel), dst)
    counts[b] += 1
    rows.append((b, os.path.basename(dst), repo, opath, et, form, nb))

hdr = ['# .hd 语料索引（%d 个工程）' % len(rows), '',
       '> 结构：`corpus/<板型>/仓库名__文件名.hd`。全部经校验；XML=图形工程，CODE=字符模式 C++ 源码。',
       '> 块定义速查在 `blocks/`，无需读 `knowledge-base/_blocks_raw.json`。', '',
       '| 板型目录 | 文件 | 来源仓库 | 原始路径 | edittype | 形态 | 块数 |',
       '|---|---|---|---|---|---|---|']
body = ['| %s | %s | %s | %s | %s | %s | %d |' % r for r in rows]
open(DST + '/INDEX.md', 'w', encoding='utf-8').write('\n'.join(hdr + body) + '\n')
print('按板型:', dict(counts), '总计', len(rows))

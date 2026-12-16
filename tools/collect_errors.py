#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""collect_errors.py — 故障案例自动采集器（P0 源：GitHub Issues + 官方论坛）。

原则：免登录可 HTTP 请求的来源才进管线；原始报错与 AI 推断分离；
所有候选一律 证据等级C/待验证，人工（或主 AI）核验后才并入 _errors.json。

用法：
  python collect_errors.py forum        # 抓官方论坛帖（tid 可在 FORUM_TIDS 加）
  python collect_errors.py issues       # 抓 GitHub issues（语料仓库+ASRPRO搜索）
  python collect_errors.py all

产出: knowledge-base/_error_candidates.json（与 _errors.json 分离，防止未验证内容混入）
"""
import json
import os
import re
import sys
import time
import urllib.request
import html as htmllib

ROOT = r"D:\tianwen-block-kit"
KB = os.path.join(ROOT, "knowledge-base")
OUT = os.path.join(KB, "_error_candidates.json")

FORUM_TIDS = [734, 867]   # 官方常见问题 / 学习资源汇总，可继续追加
UA = {"User-Agent": "Mozilla/5.0"}

# 命中这些词的 issues/帖子才算故障候选
ERROR_KWS = ["报错", "错误", "失败", "不行", "无法", "问题", "烧录", "识别不了",
             "串口", "乱码", "重启", "卡死", "error", "fail", "bug", "issue"]

def get(url, timeout=15):
    try:
        req = urllib.request.Request(url, headers=UA)
        with urllib.request.urlopen(req, timeout=timeout) as r:
            return r.read().decode("utf-8", errors="ignore")
    except Exception as e:
        print("  ! fetch fail %s (%s)" % (url[:60], e))
        return ""

def now():
    return time.strftime("%Y-%m-%d %H:%M:%S")

def strip_tags(s):
    s = re.sub(r"<script[\s\S]*?</script>|<style[\s\S]*?</style>", " ", s)
    s = re.sub(r"<br\s*/?>", "\n", s)
    s = re.sub(r"<[^>]+>", " ", s)
    s = htmllib.unescape(s)
    return re.sub(r"[ \t]+", " ", s)

def is_error_text(text):
    return sum(1 for k in ERROR_KWS if k in text.lower()) >= 2 or "error" in text.lower()

def new_candidate(source_type, url, title, author, raw_text, note=""):
    return {
        "record_id": "",
        "source_type": source_type,
        "source_url": url,
        "source_title": title,
        "author": author,
        "publish_time": "",
        "crawl_time": now(),
        "access_status": "public",
        "evidence_level": "C",
        "verification_status": "待验证",
        "raw_text": raw_text[:3000],        # 原始文本，一字不动
        "ai_summary": "",                   # AI 推断必须放这里，与原文分离
        "芯片型号": "ASRPRO",
        "开发板型号": "",
        "报错原文": "",
        "note": note,
    }

# ---------------- 论坛（Discuz） ----------------
def collect_forum(cands, seen):
    for tid in FORUM_TIDS:
        url = "https://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=%s" % tid
        page = get(url)
        if not page:
            continue
        title = re.search(r'<title>([^<]+)</title>', page)
        title = htmllib.unescape(title.group(1)).strip() if title else ("论坛帖 tid=%s" % tid)
        posts = re.findall(r'id="postmessage_\d+"[^>]*>([\s\S]*?)</div>', page)
        authors = re.findall(r'<a href="space-uid-\d+[^"]*"[^>]*>([^<]+)</a>', page)
        print("论坛帖 %s《%s》: %d 楼" % (tid, title[:30], len(posts)))
        for i, p in enumerate(posts):
            txt = strip_tags(p).strip()
            if len(txt) < 30 or not is_error_text(txt):
                continue
            key = ("forum", tid, i)
            if key in seen:
                continue
            seen.add(key)
            c = new_candidate("official_forum", url, title,
                              authors[i].strip() if i < len(authors) else "?", txt)
            c["record_id"] = "forum-t%d-l%d" % (tid, i)
            cands.append(c)
            print("  + 楼%d: %s…" % (i, txt[:50]))

# ---------------- GitHub Issues ----------------
def gh(url):
    return get(url)

def collect_issues(cands, seen, pat):
    repos = set()
    # 语料来源仓库
    mf = os.path.join(ROOT, "corpus", "_provenance-manifest.json")
    if os.path.exists(mf):
        try:
            m = json.load(open(mf, encoding="utf-8"))
            for item in (m if isinstance(m, list) else m.get("files", [])):
                repo = item.get("repo") or item.get("repository") or ""
                if repo:
                    repos.add(repo.strip("/"))
        except Exception:
            pass
    # 关键词仓库搜索
    for q in ("ASRPRO", "twen51", "天问Block"):
        d = gh("https://api.github.com/search/repositories?q=%s&per_page=20" % urllib.parse.quote(q))
        if d:
            try:
                for it in json.loads(d).get("items", []):
                    repos.add(it["full_name"])
            except Exception:
                pass
    repos = sorted(repos)
    print("待扫仓库: %d 个" % len(repos))
    n = 0
    for repo in repos:
        d = gh("https://api.github.com/repos/%s/issues?state=all&per_page=50" % repo)
        if not d:
            continue
        try:
            items = json.loads(d)
        except Exception:
            continue
        for it in items:
            body = it.get("body") or ""
            text = "%s\n%s" % (it.get("title", ""), body)
            if not is_error_text(text.lower()) or len(text) < 40:
                continue
            key = ("issue", it.get("html_url"))
            if key in seen:
                continue
            seen.add(key)
            c = new_candidate("github_issue", it.get("html_url", ""),
                              it.get("title", ""), it.get("user", {}).get("login", "?"),
                              strip_tags(text).strip()[:3000])
            c["record_id"] = "gh-%s-%s" % (repo.replace("/", "-"), it.get("number"))
            cands.append(c)
            n += 1
        time.sleep(0.3)
    print("issues 命中: %d 条" % n)

def main():
    mode = sys.argv[1] if len(sys.argv) > 1 else "all"
    cands, seen = [], set()
    if os.path.exists(OUT):
        old = json.load(open(OUT, encoding="utf-8"))
        for c in old:
            cands.append(c)
            seen.add(("forum", c["source_url"], c["record_id"]))
            seen.add(("issue", c["source_url"]))
    old_ids = {c["record_id"] for c in cands}
    before = len(cands)
    if mode in ("forum", "all"):
        collect_forum(cands, seen)
    if mode in ("issues", "all"):
        import urllib.parse
        sys.modules['__main__'].urllib = __import__('urllib')
        globals()['urllib'] = __import__('urllib')
        collect_issues(cands, seen, ERROR_KWS)
    cands = [c for c in cands if not (c["record_id"] in old_ids and c["crawl_time"] != cands[0]["crawl_time"])] if cands else []
    # 去重保留
    uniq = {}
    for c in cands:
        uniq[c["record_id"]] = c
    cands = sorted(uniq.values(), key=lambda c: c["crawl_time"], reverse=True)
    json.dump(cands, open(OUT, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    print("候选总数: %d (新增 %d) -> %s" % (len(cands), len(cands) - before, OUT))

if __name__ == "__main__":
    main()

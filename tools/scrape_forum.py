#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""scrape_forum.py — 官方论坛帖全文抓取（免登录 Discuz）。

抓指定 tid 的全部翻页，逐楼原文提取，产出：
  knowledge-base/49-official-forum-faq.md   官方帖全文（证据等级B：官方渠道收录）
  knowledge-base/_error_candidates.json     其中疑似故障案例追加进候选池
"""
import re
import html as htmllib
import json
import time
import urllib.request

UA = {"User-Agent": "Mozilla/5.0"}
TID = "734"

def get(url):
    req = urllib.request.Request(url, headers=UA)
    with urllib.request.urlopen(req, timeout=15) as r:
        return r.read().decode("utf-8", errors="ignore")

def strip_tags(s):
    s = re.sub(r"<script[\s\S]*?</script>|<style[\s\S]*?</style>", " ", s)
    s = re.sub(r"<br\s*/?>", "\n", s)
    s = re.sub(r"<[^>]+>", " ", s)
    s = htmllib.unescape(s)
    return re.sub(r"[ \t]+", " ", s).strip()

def fetch_thread(tid):
    posts, authors, page = [], [], 1
    while True:
        url = "https://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=%s&page=%d" % (tid, page)
        page_html = get(url)
        if not page_html:
            break
        ps = re.findall(r'id="postmessage_\d+"[^>]*>([\s\S]*?)</div>', page_html)
        au = re.findall(r'<a href="space-uid-\d+[^"]*"[^>]*>([^<]+)</a>', page_html)
        if not ps:
            break
        posts += ps
        authors += au
        print("page %d: +%d 楼 (累计 %d)" % (page, len(ps), len(posts)))
        # 翻页探测：当前页楼数为0或不足每页数即停
        if len(ps) < 10:
            break
        page += 1
        time.sleep(0.4)
    return posts, authors

def main():
    title_m = re.search(r'<title>([^<]+)</title>', get("https://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=%s" % TID))
    title = htmllib.unescape(title_m.group(1)).strip() if title_m else ""
    print("帖名:", title)
    posts, authors = fetch_thread(TID)
    L = ["# 49 - 官方论坛 FAQ 全文（tid=%s）" % TID, ""]
    L.append("> 来源：好好搭搭官方论坛《%s》，免登录抓取，原文逐楼保留（证据等级B：官方渠道收录，部分楼层为用户反馈）。" % title)
    L.append("> 抓取时间：%s" % time.strftime("%Y-%m-%d"))
    L.append("")
    for i, p in enumerate(posts):
        t = strip_tags(p)
        if not t:
            continue
        au = authors[i].strip() if i < len(authors) else "?"
        L.append("## 楼%d · %s" % (i, au))
        L.append("")
        L.append(t)
        L.append("")
    p = r"D:\tianwen-block-kit\knowledge-base\49-official-forum-faq.md"
    open(p, "w", encoding="utf-8").write("\n".join(L) + "\n")
    print("全文:", p, "（%d 楼）" % len(posts))

if __name__ == "__main__":
    main()

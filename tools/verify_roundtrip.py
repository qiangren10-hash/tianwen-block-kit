#!/usr/bin/env python3
"""往返一致性验证：C 代码 → c2hd → .hd → 提取关键信息 → 比对原始代码。
检验字符转图形转换是否保真（关键配置不丢失）。
"""
import re, sys, xml.etree.ElementTree as ET

def local(t):
    return t.split('}')[-1] if '}' in t else t

def extract_hd_config(hd_path):
    """从 .hd 提取语音配置，反向拼成伪注释形式。"""
    root = ET.parse(hd_path).getroot()
    out = {"speak": None, "playids": [], "ids": [], "gpio": [], "branches": []}
    blocks = [e for e in root.iter() if local(e.tag) == 'block']
    for b in blocks:
        t = b.get('type')
        fields = {f.get('name'): (f.text or '') for f in b if local(f.tag) == 'field'}
        if t == 'asr_speak':
            out['speak'] = (fields.get('VOICE_SET'), fields.get('vol'), fields.get('speed'))
        elif t == 'asr_welcom':
            out['playids'].append(('10001', fields.get('NAME')))
        elif t == 'asr_sleep':
            out['playids'].append(('10002', fields.get('NAME')))
        elif t == 'asr_id':
            out['ids'].append((fields.get('id'), fields.get('leibie'), fields.get('ASR'), fields.get('huifu')))
        elif t == 'gpio_digitalw':
            vals = {}
            for v in b:
                if local(v.tag) == 'value':
                    sh = next((c for c in v if local(c.tag) == 'shadow'), None)
                    if sh is not None:
                        f = next((c for c in sh if local(c.tag) == 'field'), None)
                        vals[v.get('name')] = f.text if f is not None else None
            out['gpio'].append((vals.get('PIN'), vals.get('hg')))
        elif t == 'math_number':
            out['branches'].append(fields.get('NUM'))
    return out


def main():
    cpp, hd = sys.argv[1], sys.argv[2]
    code = open(cpp, encoding='utf-8').read()
    cfg = extract_hd_config(hd)

    # 原始代码里的关键值
    speak = re.search(r'//\{speak:([^,}]+),vol:([^,}]+),speed:([^,}]+)', code)
    orig_speak = speak.groups() if speak else None
    orig_ids = re.findall(r'//\{ID:(\d+),keyword:"([^"]*)",ASR:"([^"]*)",ASRTO:"([^"]*)"\}', code)
    orig_gpio = [(m.group(1), m.group(2)) for m in re.finditer(r'digitalWrite\(([^,]+),\s*([01])\)', code)]
    orig_cases = re.findall(r'case\s+(\d+)\s*:', code)

    print("=== 往返一致性验证 ===")
    checks = [
        ("语音配置 speak", orig_speak, cfg['speak']),
        ("词条 ID 定义", orig_ids, [tuple(x) for x in cfg['ids']]),
        ("GPIO 动作", orig_gpio, cfg['gpio']),
        ("switch 分支值", tuple(orig_cases), tuple(cfg['branches'])),
    ]
    all_ok = True
    for name, orig, back in checks:
        ok = orig == back
        all_ok &= ok
        print(f"  [{'OK' if ok else 'DIFF'}] {name}")
        if not ok:
            print(f"        原始: {orig}")
            print(f"        还原: {back}")
    print()
    print("结论:", "全部关键配置保真，转换可逆" if all_ok else "部分信息有差异，需人工核对")
    return 0 if all_ok else 1


if __name__ == '__main__':
    sys.exit(main())

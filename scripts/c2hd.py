#!/usr/bin/env python3
"""字符编程 → 图形编程 逆向转换器（ASRPRO / 天问Block）。

把天问Block 生成的 C/C++ 代码反推回 .hd Blockly 图形工程。
原理：天问代码模板化生成，//{...} 伪注释和控制结构保留了块信息，可高保真还原。

可逆性边界：
  高保真：//{...} 语音伪注释、switch(snid)/if 识别分发、digitalWrite/servo 等标准调用
  近似：块坐标 x/y（布局信息丢失，按顺序重排）、块 id 重新生成
  不可还原：任意手写 C、复杂表达式、非标准写法 —— 这类会输出注释块提示人工补全

用法：
  python c2hd.py <输入.cpp> <输出.hd> [--chip asrpro]
  python c2hd.py --demo                       # 用内置范例演示，输出到 c2hd_demo.hd

零第三方依赖。
"""
import os
import re
import sys
import random
import string
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
try:
    import safe_io
    safe_io.setup()
except Exception:
    pass

# XML 属性值安全字符：排除 " ' & < >（这些会破坏 XML）
_ID_CHARS = string.ascii_letters + string.digits + ";`!@#$%^*()[]{}?,./~+-_=|"
def new_id():
    return "".join(random.choice(_ID_CHARS) for _ in range(20))


def esc(s):
    return (str(s).replace("&", "&amp;").replace("<", "&lt;")
            .replace(">", "&gt;").replace('"', "&quot;"))


# ============ 代码解析 ============
def parse_speak(code):
    m = re.search(r'//\{speak:([^,}]+)(?:,vol:([^,}]+))?(?:,speed:([^,}]+))?', code)
    if not m:
        return None
    return (m.group(1).strip(), (m.group(2) or "10").strip(), (m.group(3) or "10").strip())


def parse_playids(code):
    return [(m.group(1).strip(), m.group(2).strip())
            for m in re.finditer(r'//\{playid:(\d+),voice:([^}]*)\}', code)]


def parse_ids(code):
    return [{"id": m.group(1), "leibie": m.group(2), "ASR": m.group(3), "huifu": m.group(4)}
            for m in re.finditer(
                r'//\{ID:(\d+),\s*keyword:"([^"]*)",\s*ASR:"([^"]*)",\s*ASRTO:"([^"]*)"\}', code)]


def parse_actions(body):
    """解析语句体里的动作，返回块描述列表。
    每项: (块type, [(槽名, shadow类型, 字段名, 值) 或 (槽名, field值)])"""
    acts = []
    # digitalWrite(pin, HIGH/LOW/0/1) → gpio_digitalw 块
    for m in re.finditer(r'digitalWrite\s*\(\s*([^,)]+)\s*,\s*(HIGH|LOW|0|1)\s*\)', body):
        pin = m.group(1).strip()
        val = "1" if m.group(2).upper() in ("HIGH", "1") else "0"
        acts.append(("gpio_digitalw", [("PIN", "pins_digital", "PIN", pin),
                                       ("hg", "pins_value", "PIN", val)]))
    # pwm_set_duty(PWM, duty, maxduty) → pwm_duty 块（PWM 是 field，duty/maxduty 是 value）
    for m in re.finditer(r'pwm_set_duty\s*\(\s*(\w+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)\s*\)', body):
        acts.append(("pwm_duty", [("@field", "PWM", m.group(1).strip()),
                                  ("duty", "math_number", "NUM", m.group(2).strip()),
                                  ("maxduty", "math_number", "NUM", m.group(3).strip())]))
    # PWM_enble(name, frea, MAX, DUTY) → pwm_init 块
    for m in re.finditer(r'PWM_enble\s*\(\s*(\w+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)\s*\)', body):
        acts.append(("pwm_init", [("@field", "PWM_NAME", m.group(1).strip()),
                                  ("frea", "math_number", "NUM", m.group(2).strip()),
                                  ("MAX", "math_number", "NUM", m.group(3).strip()),
                                  ("DUTY", "math_number", "NUM", m.group(4).strip())]))
    # servo 写角度
    for m in re.finditer(r'(?:servo|Servo)\w*\s*\(\s*([^,)]+)\s*,\s*(\d+)\s*\)', body):
        acts.append(("servo_write", [("ioinput", "pins_digital", "PIN", m.group(1).strip()),
                                     ("num", "math_number", "NUM", m.group(2).strip())]))
    return acts


def parse_asr_logic(code):
    """解析 ASR_CODE 函数体，返回识别分发结构。
    返回 dict: {'kind': 'switch'|'if'|'none', 'branches': [(匹配值, [动作...])]}"""
    fm = re.search(r'void\s+ASR_CODE\s*\(\s*\)\s*\{(.*?)\n\}', code, re.S)
    if not fm:
        return {'kind': 'none', 'branches': []}
    body = fm.group(1)
    cm = re.search(r'switch\s*\(\s*snid\s*\)\s*\{(.*?)\n\s*\}', body, re.S)
    if cm:
        parts = re.split(r'case\s+(\d+)\s*:', cm.group(1))
        branches = []
        for i in range(1, len(parts) - 1, 2):
            branches.append((parts[i].strip(), parse_actions(parts[i + 1])))
        return {'kind': 'switch', 'branches': branches}
    ifs = [(m.group(1), parse_actions(m.group(2)))
           for m in re.finditer(r'if\s*\(\s*snid\s*==\s*(\d+)\s*\)\s*\{([^}]*)\}', body)]
    if ifs:
        return {'kind': 'if', 'branches': ifs}
    return {'kind': 'none', 'branches': []}


def parse_pin_init(code):
    """解析 setup() 里的 pinMode/setPinFun → 引脚初始化列表。"""
    pins = set()
    for m in re.finditer(r'pinMode\s*\(\s*([^,)]+)\s*,', code):
        pins.add(m.group(1).strip())
    for m in re.finditer(r'setPinFun\s*\(\s*([^,)]+)\s*,', code):
        pins.add(m.group(1).strip())
    return sorted(pins)


# ============ XML 块构造 ============
class Block:
    """构造一个 Blockly 块 XML 节点。"""
    def __init__(self, btype, x=None, y=None):
        self.type = btype
        self.id = new_id()
        self.x, self.y = x, y
        self.fields = []      # (name, value)
        self.values = []      # (name, shadow_type, field_name, field_value) 或 (name, child_block)
        self.statements = []  # (name, child_block)
        self.next = None
        self.mutation = None
        self.comment = None

    def field(self, name, value):
        self.fields.append((name, value)); return self

    def shadow_value(self, name, shadow_type, field_name, field_value):
        self.values.append(("shadow", name, shadow_type, field_name, field_value)); return self

    def block_value(self, name, child):
        self.values.append(("block", name, child)); return self

    def add_action_values(self, vals):
        """把 parse_actions 返回的槽描述列表加到块上。
        vals 项: ('@field', name, value) 或 (slot, shadow_type, field_name, value)"""
        for v in vals:
            if v[0] == "@field":
                self.field(v[1], v[2])
            elif len(v) == 4:
                self.shadow_value(v[0], v[1], v[2], v[3])
        return self

    def statement(self, name, child):
        self.statements.append((name, child)); return self

    def chain_next(self, child):
        self.next = child; return self

    def set_mutation(self, m):
        self.mutation = m; return self

    def set_comment(self, c):
        self.comment = c; return self

    def to_xml(self):
        attrs = f'type="{self.type}" id="{self.id}"'
        if self.x is not None:
            attrs += f' x="{self.x}" y="{self.y}"'
        parts = []
        if self.mutation:
            parts.append(self.mutation)
        for n, v in self.fields:
            parts.append(f'<field name="{n}">{esc(v)}</field>')
        if self.comment:
            parts.append(f'<comment pinned="false" h="80" w="160">{esc(self.comment)}</comment>')
        for item in self.values:
            if item[0] == "shadow":
                _, name, st, fn, fv = item
                parts.append(f'<value name="{name}"><shadow type="{st}" id="{new_id()}">'
                             f'<field name="{fn}">{esc(fv)}</field></shadow></value>')
            else:
                _, name, child = item
                parts.append(f'<value name="{name}">{child.to_xml()}</value>')
        for name, child in self.statements:
            parts.append(f'<statement name="{name}">{child.to_xml()}</statement>')
        if self.next:
            parts.append(f'<next>{self.next.to_xml()}</next>')
        inner = "".join(parts)
        return f'<block {attrs}>{inner}</block>'


def chain(blocks):
    """把块列表用 next 串成链，返回链头。"""
    if not blocks:
        return None
    head = blocks[0]
    cur = head
    for b in blocks[1:]:
        cur.chain_next(b)
        cur = b
    return head


# ============ 主转换逻辑 ============
def convert(code, chip="asrpro"):
    """把 C 代码转成 .hd XML 字符串。"""
    speak = parse_speak(code)
    playids = parse_playids(code)
    asr_ids = parse_ids(code)
    logic = parse_asr_logic(code)
    pins = parse_pin_init(code)

    top_blocks = []

    # ---- 1. setup 块：语音配置链 ----
    setup_chain = []
    if speak:
        setup_chain.append(Block("asr_speak").field("VOICE_SET", speak[0])
                           .field("vol", speak[1]).field("speed", speak[2]))
    welcome = next((v for pid, v in playids if pid == "10001"), None)
    sleep = next((v for pid, v in playids if pid == "10002"), None)
    if welcome:
        setup_chain.append(Block("asr_welcom").field("NAME", welcome))
    if sleep:
        setup_chain.append(Block("asr_sleep").field("NAME", sleep))
    # asr_id 链（去掉 id=0 如果是唤醒词？保留全部，忠实还原）
    for d in asr_ids:
        setup_chain.append(Block("asr_id").field("ASR", d["ASR"])
                           .field("leibie", d["leibie"]).field("huifu", d["huifu"])
                           .field("id", d["id"]))
    if setup_chain:
        setup_head = chain(setup_chain)
        # setup 块包一层，statement DO 里放语音配置链
        setup = Block("setup", x=0, y=0).statement("DO", setup_head)
        top_blocks.append(setup)

    # ---- 2. hardware_init 块：引脚初始化 ----
    hw_chain = []
    for pin in pins:
        hw_chain.append(Block("gpio_funmode_setup").shadow_value("PIN", "pins_digital", "PIN", pin))
    if hw_chain:
        hw = Block("hardware_init", x=0, y=240).statement("DO", chain(hw_chain))
        top_blocks.append(hw)

    # ---- 3. ASR_CODE 函数：识别分发 ----
    if logic['branches']:
        branches_xml_head = None
        if logic['kind'] == 'switch':
            n = len(logic['branches'])
            sw = Block("controls_switch_case").set_mutation(f'<mutation elseif="{n}" else="1"/>')
            sw.block_value("IF0", Block("asr_snid"))
            # 厂家结构：DO0 是 else 分支，必须存在，否则末条命令词执行不到
            _d0 = Block("haodabit_DELAY1").shadow_value("ioinput", "math_number", "NUM", 100)
            sw.statement("DO0", _d0)
            for idx, (case_val, actions) in enumerate(logic['branches'], start=1):
                sw.block_value(f"IF{idx}", Block("math_number").field("NUM", case_val))
                act_blocks = [Block(atype).add_action_values(vals) for atype, vals in actions]
                if act_blocks:
                    sw.statement(f"DO{idx}", chain(act_blocks))
            branches_xml_head = sw
        else:  # if 链
            if_blocks = []
            for case_val, actions in logic['branches']:
                cmp = Block("logic_compare").field("OP", "EQ")
                cmp.block_value("A", Block("asr_snid"))
                cmp.block_value("B", Block("math_number").field("NUM", case_val))
                ifb = Block("controls_if").block_value("IF0", cmp)
                act_blocks = [Block(atype).add_action_values(vals) for atype, vals in actions]
                if act_blocks:
                    ifb.statement("DO0", chain(act_blocks))
                if_blocks.append(ifb)
            branches_xml_head = chain(if_blocks)
        if branches_xml_head:
            asr_code = Block("procedures_defnoreturn", x=0, y=480).field("NAME", "ASR_CODE")
            asr_code.set_comment("由字符代码逆向生成，请核对逻辑")
            asr_code.statement("STACK", branches_xml_head)
            top_blocks.append(asr_code)

    # ---- 组装 XML ----
    root_attrs = 'xmlns="http://www.w3.org/1999/xhtml"'
    body = "\n".join("  " + b.to_xml() for b in top_blocks)
    edittype = "asr_pro" if chip == "asrpro" else chip
    xml = (f'<xml {root_attrs}>\n{body}\n</xml>\n'
           f'<!-- edittype="{edittype}" -->\n'
           f'<!-- officialLib="[]" -->\n'
           f'<!-- personalLib="[]" -->\n')
    return xml, {
        "setup_blocks": len(setup_chain),
        "hw_pins": pins,
        "logic_kind": logic['kind'],
        "branches": len(logic['branches']),
        "top_blocks": len(top_blocks),
    }


DEMO_CODE = '''#include "asr.h"
#include "setup.h"
uint32_t snid;
void ASR_CODE();
//{speak:小蝶-清新女声,vol:10,speed:10,platform:haohaodada}
//{playid:10001,voice:欢迎使用智能管家，用智能管家唤醒我。}
//{playid:10002,voice:我退下了，用智能管家唤醒我}
void ASR_CODE(){
  switch (snid) {
   case 1:
    digitalWrite(4,0);
    break;
   case 2:
    digitalWrite(4,1);
    break;
  }
}
void setup(){
  //{ID:0,keyword:"唤醒词",ASR:"智能管家",ASRTO:"我在"}
  //{ID:1,keyword:"命令词",ASR:"打开灯光",ASRTO:"灯已打开"}
  //{ID:2,keyword:"命令词",ASR:"关闭灯光",ASRTO:"灯已关闭"}
  pinMode(4,output);
  setPinFun(4,FIRST_FUNCTION);
}
'''


def main():
    args = sys.argv[1:]
    if "--demo" in args:
        code = DEMO_CODE
        out = "c2hd_demo.hd"
    elif len(args) >= 2:
        code = open(args[0], encoding="utf-8", errors="replace").read()
        out = args[1]
    else:
        print(__doc__)
        return
    chip = "asrpro"
    if "--chip" in args:
        i = args.index("--chip")
        if i + 1 < len(args):
            chip = args[i + 1]
    xml, stats = convert(code, chip)
    with open(out, "w", encoding="utf-8") as f:
        f.write(xml)
    print("已生成:", out)
    print("转换统计:", stats)
    print("\n--- 生成的 .hd 预览 ---")
    print(xml[:1500])


if __name__ == "__main__":
    main()

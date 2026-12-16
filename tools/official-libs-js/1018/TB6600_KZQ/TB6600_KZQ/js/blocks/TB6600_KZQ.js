Blockly.Blocks['tb6600_dingshi_chuli'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("指定电机名")
            .appendField(new Blockly.FieldTextInput("TB6600"), "djming")
            .appendField("100us定时中断处理");
        this.appendDummyInput()
            .appendField("输出有效电平")
            .appendField(new Blockly.FieldDropdown([["0 低电平有效", "0"], ["1 高电平有效", "1"]]), "dianping")
            .appendField("脉冲宽度")
            .appendField(new Blockly.FieldNumber(2, 1, 10), "delay");
        this.appendValueInput("xiang_a")
            .setCheck(null)
            .appendField("为实现51的库复用多引脚,          (脉冲)PUL引脚");
        this.appendValueInput("xiang_b")
            .setCheck(null)
            .appendField("库文件里没有做引脚设置,           (正反)DIR引脚");
        this.appendValueInput("xiang_c")
            .setCheck(null)
            .appendField("请初始化引脚(开漏或推挽)          (使能)EN引脚");
        this.appendDummyInput()
            .appendField("限位脚电平选择")
            .appendField(new Blockly.FieldDropdown([["1 不读限位电平", "1"], ["2 高电平有效", "2"], ["3 低电平有效", "3"]]), "youxiao");
        this.appendValueInput("xiang_d")
            .setCheck(null)
            .appendField("限位引脚用于回零，不用可选1");
        this.setInputsInline(false);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(330);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=403');
    }
};
Blockly.Blocks['tb6600_chax_buzhuan'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("查询指定电机名")
            .appendField(new Blockly.FieldTextInput("TB6600"), "djming")
            .appendField("的剩余运转步数返回 (int32)");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(330);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=403');
    }
};
Blockly.Blocks['tb6600_chax_zhuansu'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("查询指定电机名")
            .appendField(new Blockly.FieldTextInput("TB6600"), "djming")
            .appendField("的运转速度 返回(int16)");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(330);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=403');
    }
};
Blockly.Blocks['tb6600_chax_zhuangt'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("查询指定电机名")
            .appendField(new Blockly.FieldTextInput("TB6600"), "djming")
            .appendField("的运转状态返回 1运转 0停止");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(330);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=403');
    }
};
Blockly.Blocks['tb6600_chax_zhuanxiang'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("查询指定电机名")
            .appendField(new Blockly.FieldTextInput("TB6600"), "djming")
            .appendField("的运转方向返回 1正转 0反转");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(330);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=403');
    }
};
Blockly.Blocks['tb6600_qidong_juli'] = {
    init: function() {
        this.appendValueInput("bushu")
            .setCheck(null)
            .appendField("指定")
            .appendField("电机名")
            .appendField(new Blockly.FieldTextInput("TB6600"), "djming")
            .appendField("按距离走");
        this.appendValueInput("sudu")
            .setCheck(null)
            .appendField("步(负数自动反转) 每");
        this.appendDummyInput()
            .appendField("拍1步 加速系数")
            .appendField(new Blockly.FieldNumber(30, 0, 255, 1), "jiasu")
            .appendField("(越小加速越快,0匀速)");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(330);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=403');
    }
};
Blockly.Blocks['tb6600_qidong_zuobiao'] = {
    init: function() {
        this.appendValueInput("zuobiao")
            .setCheck(null)
            .appendField("指定")
            .appendField("电机名")
            .appendField(new Blockly.FieldTextInput("TB6600"), "djming")
            .appendField("移动到坐标");
        this.appendValueInput("sudu")
            .setCheck(null)
            .appendField("  每");
        this.appendDummyInput()
            .appendField("拍1步 加速系数")
            .appendField(new Blockly.FieldNumber(30, 0, 255, 1), "jiasu")
            .appendField("(越小加速越快,0匀速)");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(330);
        this.setTooltip('绝对定位:直接按 目标-当前坐标 的差值下发一次走步;请先用查询运动状态判断,运动中下发会打断当前动作');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=403');
    }
};
Blockly.Blocks['tb6600_qidong_sudu'] = {
    init: function() {
        this.appendValueInput("sudu")
            .setCheck(null)
            .appendField("指定")
            .appendField("电机名")
            .appendField(new Blockly.FieldTextInput("TB6600"), "djming")
            .appendField("连续运转")
            .appendField(new Blockly.FieldDropdown([["正转", "1"], ["反转", "0"]]), "NAME")
            .appendField("  每");
        this.appendDummyInput()
            .appendField("拍1步 加速系数")
            .appendField(new Blockly.FieldNumber(20, 0, 255, 1), "jiasu")
            .appendField("(越小加速越快,0匀速)");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(330);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=403');
    }
};
Blockly.Blocks['tb6600_qidong_huiling'] = {
    init: function() {
        this.appendValueInput("sudu")
            .setCheck(null)
            .appendField("指定")
            .appendField("电机名")
            .appendField(new Blockly.FieldTextInput("TB6600"), "djming")
            .appendField("回零寻原点 向")
            .appendField(new Blockly.FieldDropdown([["正转", "1"], ["反转", "0"]]), "NAME")
            .appendField("逼近限位 每");
        this.appendDummyInput()
            .appendField("拍1步");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(330);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=403');
    }
};
Blockly.Blocks['tb6600_tingzhi'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("指定")
            .appendField("电机名")
            .appendField(new Blockly.FieldTextInput("TB6600"), "djming")
            .appendField(new Blockly.FieldDropdown([["减速停止", "0"], ["立即停止", "1"]]), "MODE");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(330);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=403');
    }
};
Blockly.Blocks['tb6600_shez_zuobiao'] = {
    init: function() {
        this.appendValueInput("zuobiao")
            .setCheck(null)
            .appendField("指定")
            .appendField("电机名")
            .appendField(new Blockly.FieldTextInput("TB6600"), "djming")
            .appendField("的绝对坐标设为");
        this.appendDummyInput()
            .appendField("(掉电后可用储存坐标还原，默认归零)");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(330);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=403');
    }
};
Blockly.Blocks['tb6600_chax_zuobiao'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("查询指定电机名")
            .appendField(new Blockly.FieldTextInput("TB6600"), "djming")
            .appendField("的绝对坐标返回 (int32)");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(330);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=403');
    }
};
Blockly.Blocks['tb6600_chax_jieduan'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("查询指定电机名")
            .appendField(new Blockly.FieldTextInput("TB6600"), "djming")
            .appendField("的运动阶段 0稳1加速2减速3回零逼近4回零退回");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(330);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=403');
    }
};

Blockly.Blocks['cmp_interrupt'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("比较器中断执行");
        this.appendStatementInput("do")
            .setCheck(null);
        this.setInputsInline(true);
        this.setColour(286);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['cmp_shezhi'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("比较器设置")
            .appendField(new Blockly.FieldDropdown([["电源打开", "1"], ["电源关闭", "0"]]), "EN")
            .appendField(new Blockly.FieldDropdown([["上升沿中断允许", "1"], ["上升沿中断禁止", "0"]]), "RiseInte")
            .appendField(new Blockly.FieldDropdown([["下降沿中断允许", "1"], ["下降沿中断禁止", "0"]]), "FallInte")
            .appendField("     中断优先级")
            .appendField(new Blockly.FieldDropdown([["0", "0"], ["1", "1"], ["2", "2"], ["3", "3"]]), "Priority")
            .appendField("       数字滤波延时")
            .appendField(new Blockly.FieldNumber(0, 0, 63), "OutDelayDuty")
            .appendField("us");
        this.appendDummyInput()
            .appendField(new Blockly.FieldDropdown([["正极输入(P3.7)", "0"], ["正极输入(ADC)", "1"]]), "P_Select")
            .appendField(new Blockly.FieldDropdown([["负极输入(P3.6)", "1"], ["负极输入(内部1.19V)", "0"]]), "N_Select")
            .appendField(new Blockly.FieldDropdown([["输出引脚(P3.4)", "0"], ["输出引脚(P4.1)", "1"]]), "P_SW")
            .appendField(new Blockly.FieldDropdown([["允许引脚输出", "1"], ["禁止引脚输出", "0"]]), "Outpt_En")
            .appendField(new Blockly.FieldDropdown([["正向输出结果", "0"], ["反向输出结果", "1"]]), "InvCMPO")
            .appendField(new Blockly.FieldDropdown([["打开模拟滤波", "1"], ["关闭模拟滤波", "0"]]), "100nsFilter");
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(286);
        this.setTooltip('看情况自己设置吧。');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['cmp_du'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("读取比较结果 ");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(286);
        this.setTooltip('1:上升沿触发，0：下降沿触发');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['cmp_read'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("正极输入配置ADC模拟通道");
        this.appendValueInput("NAME")
            .setCheck(null);
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(286);
        this.setTooltip('由ADCIS[2:0]所选择的ADC输入端做正输入.');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};

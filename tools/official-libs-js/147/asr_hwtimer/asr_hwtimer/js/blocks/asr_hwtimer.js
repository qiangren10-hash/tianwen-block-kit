Blockly.Blocks['tim_attachinterrupt'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("定时器")
            .appendField(new Blockly.FieldDropdown([["0", "0"], ["1", "1"], ["2", "2"], ["3", "3"]]), "tim_select");
        this.appendValueInput("TIME")
            .setCheck("Number")
            .appendField("设置每隔");
        this.appendDummyInput()
            .appendField(new Blockly.FieldDropdown([["秒", "1000000"], ["毫秒", "1000"], ["微秒", "1"]]), "UNIT");
        this.appendStatementInput("DO")
            .setCheck(null)
            .appendField("执行");
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['tim_detachinterrupt'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("TIM定时器")
            .appendField(new Blockly.FieldDropdown([["0", "0"], ["1", "1"], ["2", "2"], ["3", "3"]]), "tim_select")
            .appendField("复位");
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['tim_duty_updata'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("定时器")
            .appendField(new Blockly.FieldDropdown([["0", "0"], ["1", "1"], ["2", "2"], ["3", "3"]]), "tim_select");
        this.appendValueInput("TIME")
            .setCheck("Number")
            .appendField("更新定时时间");
        this.appendDummyInput()
            .appendField(new Blockly.FieldDropdown([["秒", "1000000"], ["毫秒", "1000"], ["微秒", "1"]]), "UNIT");
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['tim_disable'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("定时器")
            .appendField(new Blockly.FieldDropdown([["0", "0"], ["1", "1"], ["2", "2"], ["3", "3"]]), "tim_select")
            .appendField("关闭");
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['tim_enable'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("定时器")
            .appendField(new Blockly.FieldDropdown([["0", "0"], ["1", "1"], ["2", "2"], ["3", "3"]]), "tim_select")
            .appendField("启动");
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};

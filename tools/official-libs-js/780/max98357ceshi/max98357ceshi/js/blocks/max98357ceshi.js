Blockly.Blocks['max98357_simple'] = {
    init: function() {
        this.appendValueInput("BCLK")
            .setCheck(null)
            .appendField("MAX98357简易初始化")
            .appendField("BCLK");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('初始化MAX98357简易初始化测试');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['sdard'] = {
    init: function() {
        this.appendValueInput("PIN")
            .setCheck(null)
            .appendField("模块初始化")
            .appendField("引脚");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['sdcard'] = {
    init: function() {
        this.appendValueInput("PIN")
            .setCheck(null)
            .appendField("模块初始化")
            .appendField("引脚");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['sdcard_begin'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("SD卡初始化");
        this.appendValueInput("PIN")
            .setCheck(null)
            .appendField("引脚");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['sdcard_get_sector_count'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("SD卡获取总扇区数");
        this.setInputsInline(true);
        this.setOutput(true, "Number");
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['sdcard_read_disk'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("SD卡读数据");
        this.appendValueInput("sector")
            .setCheck("Number")
            .appendField("扇区");
        this.appendValueInput("cnt")
            .setCheck("Number")
            .appendField("扇区数");
        this.appendDummyInput()
            .appendField("到")
            .appendField(new Blockly.FieldTextInput("buf"), "buf");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['sdcard_write_disk'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("SD卡写数据");
        this.appendValueInput("sector")
            .setCheck("Number")
            .appendField("扇区");
        this.appendValueInput("cnt")
            .setCheck("Number")
            .appendField("扇区数");
        this.appendDummyInput()
            .appendField("从")
            .appendField(new Blockly.FieldTextInput("buf"), "buf");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['sdcard_dis_select'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("SD卡取消片选");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['unnamed'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("SD卡片选选中");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};

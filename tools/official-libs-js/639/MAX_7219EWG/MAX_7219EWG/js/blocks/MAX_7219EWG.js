Blockly.Blocks['stc_jilian_yinjiao'] = {
    init: function() {
        this.appendDummyInput()
            .setAlign(Blockly.ALIGN_CENTRE)
            .appendField(new Blockly.FieldDropdown([["16", "0x10"], ["15", "0x0F"], ["14", "0x0E"], ["13", "0x0D"], ["12", "0x0C"], ["11", "0x0B"], ["10", "0x0A"], ["9", "0x09"], ["8", "0x08"], ["7", "0x07"], ["6", "0x06"], ["5", "0x05"], ["4", "0x04"], ["3", "0x03"], ["2", "0x02"], ["1", "0x01"], ["“0”全部", "0x00"]]), "duoxin");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['stc_quankai_quanguan'] = {
    init: function() {
        this.appendValueInput("quan")
            .setCheck(null)
            .appendField("注：选第“0”为全级联芯片统一模式！！！→")
            .appendField("选第");
        this.appendDummyInput()
            .appendField("个级联芯片")
            .appendField(" ")
            .appendField(new Blockly.FieldDropdown([["设掉电清零", "0x00"], ["设显示数据", "0x01"]]), "mei")
            .appendField("模式");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['stc_qing_chu_shan'] = {
    init: function() {
        this.appendValueInput("shan")
            .setCheck(null)
            .setAlign(Blockly.ALIGN_CENTRE)
            .appendField("注：选第“0”为全级联芯片清零并灭屏！！！→")
            .appendField("选第");
        this.appendDummyInput()
            .setAlign(Blockly.ALIGN_CENTRE)
            .appendField("个级联芯片")
            .appendField(" ")
            .appendField(new Blockly.FieldDropdown([["全", "0x00"], ["第一个", "0x01"], ["第二个", "0x02"], ["第三个", "0x03"], ["第四个", "0x04"], ["第五个", "0x05"], ["第六个", "0x06"], ["第七个", "0x07"], ["第八个", "0x08"]]), "wei")
            .appendField("灭屏并清零");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['stc_xianshi_shuju'] = {
    init: function() {
        this.appendDummyInput()
            .setAlign(Blockly.ALIGN_CENTRE)
            .appendField("MAX7219显示数据位");
        this.appendValueInput("xian")
            .setCheck(null)
            .setAlign(Blockly.ALIGN_CENTRE)
            .appendField(" 选第");
        this.appendDummyInput()
            .setAlign(Blockly.ALIGN_CENTRE)
            .appendField("个级联芯片");
        this.appendValueInput("hang")
            .setCheck(null)
            .setAlign(Blockly.ALIGN_CENTRE)
            .appendField(" 打开");
        this.appendDummyInput()
            .setAlign(Blockly.ALIGN_CENTRE)
            .appendField("位/行");
        this.appendValueInput("lie")
            .setCheck(null)
            .setAlign(Blockly.ALIGN_CENTRE)
            .appendField(" 显示");
        this.appendDummyInput()
            .setAlign(Blockly.ALIGN_CENTRE)
            .appendField("值/列")
            .appendField(new Blockly.FieldDropdown([["不显", "0x00"], ["显示", "0x80"]]), "dian")
            .appendField("小数点");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['stc_liang_du'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("亮度设")
            .appendField(new Blockly.FieldDropdown([["1", "0x00"], ["2", "0x01"], ["3", "0x02"], ["4", "0x03"], ["5", "0x04"], ["6", "0x05"], ["7", "0x06"], ["8", "0x07"], ["9", "0x08"], ["10", "0x09"], ["11", "0x0a"], ["12", "0x0b"], ["13", "0x0c"], ["14", "0x0d"], ["15", "0x0e"], ["16", "0x0f"]]), "liang_du");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['stc_init_7219'] = {
    init: function() {
        this.appendDummyInput()
            .setAlign(Blockly.ALIGN_CENTRE)
            .appendField("MAX7219初始化");
        this.appendValueInput("PIN_CLK")
            .setCheck(null)
            .setAlign(Blockly.ALIGN_CENTRE)
            .appendField("CLK = SCK");
        this.appendValueInput("PIN_CS")
            .setCheck(null)
            .setAlign(Blockly.ALIGN_CENTRE)
            .appendField("LOAD/CS = RCK");
        this.appendValueInput("PIN_DIN")
            .setCheck(null)
            .setAlign(Blockly.ALIGN_CENTRE)
            .appendField("DIN = SI");
        this.appendDummyInput()
            .setAlign(Blockly.ALIGN_RIGHT)
            .appendField(" 级联")
            .appendField(new Blockly.FieldNumber(16, 1, 16), "INIT0")
            .appendField("个 ");
        this.appendDummyInput()
            .setAlign(Blockly.ALIGN_RIGHT)
            .appendField("BCD")
            .appendField(new Blockly.FieldDropdown([["译码器关闭", "0x00"], ["译码器打开", "0x01"]]), "INIT1");
        this.appendDummyInput()
            .setAlign(Blockly.ALIGN_CENTRE)
            .appendField("  亮度设")
            .appendField(new Blockly.FieldDropdown([["1", "0x00"], ["2", "0x01"], ["3", "0x02"], ["4", "0x03"], ["5", "0x04"], ["6", "0x05"], ["7", "0x06"], ["8", "0x07"], ["9", "0x08"], ["10", "0x09"], ["11", "0x0a"], ["12", "0x0b"], ["13", "0x0c"], ["14", "0x0d"], ["15", "0x0e"], ["16", "0x0f"]]), "INIT2");
        this.appendDummyInput()
            .setAlign(Blockly.ALIGN_CENTRE)
            .appendField(" 扫描")
            .appendField(new Blockly.FieldDropdown([["8", "0x07"], ["7", "0x06"], ["6", "0x05"], ["5", "0x04"], ["4", "0x03"], ["3", "0x02"], ["2", "0x01"], ["1", "0x00"]]), "INIT3")
            .appendField("位");
        this.appendDummyInput()
            .setAlign(Blockly.ALIGN_CENTRE)
            .appendField(" ")
            .appendField(new Blockly.FieldDropdown([["设断电", "0x00"], ["设显示", "0x01"]]), "INIT4")
            .appendField("模式");
        this.appendDummyInput()
            .setAlign(Blockly.ALIGN_CENTRE)
            .appendField(" ")
            .appendField(new Blockly.FieldDropdown([["设正常", "0x00"], ["设测试", "0x01"]]), "INIT5")
            .appendField("模式");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};

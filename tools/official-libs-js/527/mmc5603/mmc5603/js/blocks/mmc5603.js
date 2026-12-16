Blockly.Blocks['mmc5603_re_set'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("mmc5603重置");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['mmc_init'] = {
    init: function() {
        this.appendValueInput("SDA")
            .setCheck(null)
            .appendField("mmc5603初始化SDA");
        this.appendValueInput("SCL")
            .setCheck(null)
            .appendField("SCL");
        this.appendValueInput("MMC5603_addr")
            .setCheck(null)
            .appendField("地址");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['mmc5603_dujiaodu'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("mmc5603读")
            .appendField(new Blockly.FieldDropdown([["角度1", "mmc5603_jd[0]"], ["角度2", "mmc5603_jd[1]"], ["角度3", "mmc5603_jd[2]"]]), "mmc5603_reads");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['mmc5603_duid'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("mmc5603读")
            .appendField(new Blockly.FieldDropdown([["ID", "MMC5603_CheckID()"], ["MMC5603_自检", "MMC5603_Auto_SelfTest()"], ["手动检", "MMC5603_Saturation_Checking()"]]), "mmc5603_read_ID_()")
            .appendField("值为1才正常");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['mmc5603_guanbi'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("关闭mmc5603");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['mmc5603_dakai'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("打开mmc5603");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['mmc5603_dujiaodu_gaosi'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("mmc5603读方向（高斯）");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['mmc5603_yun_xing'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("mmc5603刷新数据")
            .appendField(new Blockly.FieldDropdown([["原始", "MMC5603_GetData(mmc5603_jd); "], ["高斯", "mmc5603nj_bpm_algo_handler(mmc5603_gols); "]]), "mmc5603_reads");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['mmc5603_gsdujiaodu'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("mmc5603读(高斯)")
            .appendField(new Blockly.FieldDropdown([["角度1", "mmc5603_gols[0]"], ["角度2", "mmc5603_gols[1]"], ["角度3", "mmc5603_gols[2]"]]), "mmc5603_readgs");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};

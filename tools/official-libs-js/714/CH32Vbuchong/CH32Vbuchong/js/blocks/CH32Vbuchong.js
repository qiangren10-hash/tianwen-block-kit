Blockly.Blocks['hardiic_wait'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("等待硬件I2C  接收一个字节数据  ");
        this.appendDummyInput()
            .appendField(new Blockly.FieldDropdown([["应答", "ENABLE"], ["非应答", "DISABLE"]]), "I2C_ack");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1199');
    }
};
Blockly.Blocks['iwdg_reloadcounter'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("喂狗");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1199');
    }
};
Blockly.Blocks['iwdg_feed_init'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("独立看门狗初始化");
        this.appendDummyInput()
            .appendField("分频")
            .appendField(new Blockly.FieldDropdown([["4", "4"], ["8", "8"], ["16", "16"], ["32", "32"], ["64", "64"], ["128", "128"], ["256", "256"]]), "prer");
        this.appendValueInput("rlr")
            .setCheck("Number")
            .appendField("计数值");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1199');
    }
};
Blockly.Blocks['hardiic_read'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("硬件I2C  读入一个字节数据");
        this.setOutput(true, "Number");
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1199');
    }
};
Blockly.Blocks['hardiic_readdata_start'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("硬件I2C");
        this.appendValueInput("addr")
            .setCheck("Number")
            .appendField("地址为");
        this.appendDummyInput()
            .appendField("读数据  发送起始信号");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1199');
    }
};
Blockly.Blocks['v_define'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("#define");
        this.appendDummyInput()
            .appendField(new Blockly.FieldTextInput("DATA_NAME"), "DATA_NAME")
            .appendField(new Blockly.FieldTextInput("0x00"), "DATA");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1199');
    }
};
Blockly.Blocks['v_include'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("#include");
        this.appendDummyInput()
            .appendField(new Blockly.FieldTextInput("NAME"), "NAME");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1199');
    }
};
Blockly.Blocks['v_read'] = {
    init: function() {
        this.appendDummyInput()
            .appendField(new Blockly.FieldTextInput("NAME"), "NAME");
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1199');
    }
};

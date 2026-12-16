Blockly.Blocks['wakeup'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("W25Qxx 唤醒");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1344&extra=');
    }
};
Blockly.Blocks['w25qx_powerdown'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("W25Qxx 进入掉电模式");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1344&extra=');
    }
};
Blockly.Blocks['w25qx_erasesector'] = {
    init: function() {
        this.appendValueInput("Sector")
            .setCheck(null)
            .appendField("W25Qxx 擦除指定扇区");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1344&extra=');
    }
};
Blockly.Blocks['w25qx_eraseblock'] = {
    init: function() {
        this.appendValueInput("block")
            .setCheck(null)
            .appendField("W25Qxx 擦除指定块");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1344&extra=');
    }
};
Blockly.Blocks['w25qx_erasechip'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("W25Qxx 全片擦除，需要等待很长时间");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1344&extra=');
    }
};
Blockly.Blocks['w25qx_write'] = {
    init: function() {
        this.appendValueInput("addr")
            .setCheck(null)
            .appendField("W25Qxx 在地址");
        this.appendValueInput("len")
            .setCheck(null)
            .appendField("开始写长度");
        this.appendDummyInput()
            .appendField("的数据从")
            .appendField(new Blockly.FieldTextInput("buf"), "buf");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1344&extra=');
    }
};
Blockly.Blocks['w25qx_read'] = {
    init: function() {
        this.appendValueInput("addr")
            .setCheck(null)
            .appendField("W25Qxx 从地址");
        this.appendValueInput("len")
            .setCheck(null)
            .appendField("开始读长度");
        this.appendDummyInput()
            .appendField("的数据到")
            .appendField(new Blockly.FieldTextInput("buf"), "buf");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1344&extra=');
    }
};
Blockly.Blocks['w25q_soft_init'] = {
    init: function() {
        this.appendValueInput("CS_PIN")
            .setCheck(null)
            .appendField("W25Qxx初始化（模拟SPI）")
            .appendField("CS");
        this.appendValueInput("SCK_PIN")
            .setCheck(null)
            .appendField("SCK");
        this.appendValueInput("MOSI_PIN")
            .setCheck(null)
            .appendField("MOSI");
        this.appendValueInput("MISO_PIN")
            .setCheck(null)
            .appendField("MISO");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1344&extra=');
    }
};
Blockly.Blocks['id_read'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("W25Qxx读取芯片ID");
        this.setOutput(true, "Number");
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1344&extra=');
    }
};
Blockly.Blocks['id_control'] = {
    init: function() {
        this.appendDummyInput()
            .appendField(new Blockly.FieldDropdown([["W25Q80", "W25Q80"], ["W25Q16", "W25Q16"], ["W25Q32", "W25Q32"], ["W25Q64", "W25Q64"], ["W25Q128", "W25Q128"]]), "devid");
        this.setOutput(true, "Number");
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1344&extra=');
    }
};

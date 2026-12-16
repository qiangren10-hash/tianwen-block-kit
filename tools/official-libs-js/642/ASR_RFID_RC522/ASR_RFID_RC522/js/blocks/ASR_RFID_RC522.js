Blockly.Blocks['rc522_init'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("RC522初始化");
        this.appendValueInput("NSS")
            .setCheck(null)
            .appendField("SDA(NSS)");
        this.appendValueInput("SCK")
            .setCheck(null)
            .appendField("SCK");
        this.appendValueInput("MOSI")
            .setCheck(null)
            .appendField("MOSI");
        this.appendValueInput("MISO")
            .setCheck(null)
            .appendField("MISO");
        this.appendValueInput("RST")
            .setCheck(null)
            .appendField("RST");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1243&page=1&extra=');
    }
};
Blockly.Blocks['rc522_pcd_code'] = {
    init: function() {
        this.appendDummyInput()
            .appendField(new Blockly.FieldDropdown([["MI_OK", "MI_OK"], ["MI_NOTAGERR", "MI_NOTAGERR"], ["MI_ERR", "MI_ERR"]]), "code");
        this.setInputsInline(true);
        this.setOutput(true, "Number");
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1243&page=1&extra=');
    }
};
Blockly.Blocks['rc522_pcd_request'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("RC522寻卡");
        this.appendDummyInput()
            .appendField("获取到卡片类型(2字节)")
            .appendField(new Blockly.FieldTextInput("ct"), "pTagType");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1243&page=1&extra=');
    }
};
Blockly.Blocks['rc522_pcd_anticoll'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("RC522防冲撞");
        this.appendDummyInput()
            .appendField("获取到卡片序列号(4字节)")
            .appendField(new Blockly.FieldTextInput("sn"), "pSnr");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1243&page=1&extra=');
    }
};
Blockly.Blocks['rc522_pcd_select'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("RC522选卡");
        this.appendDummyInput()
            .appendField("卡片序列号(4字节)")
            .appendField(new Blockly.FieldTextInput("sn"), "pSnr");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1243&page=1&extra=');
    }
};
Blockly.Blocks['rc522_pcd_auth_state'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("RC522验证卡密码");
        this.appendDummyInput()
            .appendField("模式")
            .appendField(new Blockly.FieldDropdown([["验证A密钥", "0x60"], ["验证B密钥", "0x61"]]), "auth_mode");
        this.appendValueInput("addr")
            .setCheck(null)
            .appendField("块地址");
        this.appendDummyInput()
            .appendField("密码")
            .appendField(new Blockly.FieldTextInput("key"), "pKey");
        this.appendDummyInput()
            .appendField("卡片序列号(4字节)")
            .appendField(new Blockly.FieldTextInput("sn"), "pSnr");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1243&page=1&extra=');
    }
};
Blockly.Blocks['rc522_pcd_read'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("RC522读取一块数据");
        this.appendValueInput("addr")
            .setCheck(null)
            .appendField("块地址");
        this.appendDummyInput()
            .appendField("到")
            .appendField(new Blockly.FieldTextInput("buf"), "pData");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1243&page=1&extra=');
    }
};
Blockly.Blocks['rc522_pcd_write'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("RC522写入一块数据");
        this.appendValueInput("addr")
            .setCheck(null)
            .appendField("块地址");
        this.appendDummyInput()
            .appendField("从")
            .appendField(new Blockly.FieldTextInput("buf"), "pData");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1243&page=1&extra=');
    }
};
Blockly.Blocks['rc522_pcd_value'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("RC522扣款和充值");
        this.appendDummyInput()
            .appendField("命令字")
            .appendField(new Blockly.FieldDropdown([["扣款", "0xC0"], ["充值", "0xC1"]]), "dd_mode");
        this.appendValueInput("addr")
            .setCheck(null)
            .appendField("钱包地址");
        this.appendDummyInput()
            .appendField("数据(4字节)")
            .appendField(new Blockly.FieldTextInput("buf"), "pValue");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1243&page=1&extra=');
    }
};
Blockly.Blocks['rc522_pcd_bak_value'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("RC522备份钱包");
        this.appendValueInput("sourceaddr")
            .setCheck(null)
            .appendField("源地址");
        this.appendValueInput("goaladdr")
            .setCheck(null)
            .appendField("目标地址");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1243&page=1&extra=');
    }
};

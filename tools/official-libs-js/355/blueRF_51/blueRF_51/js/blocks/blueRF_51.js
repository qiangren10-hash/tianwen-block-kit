Blockly.Blocks['bluerf_init'] = {
    init: function() {
        this.appendValueInput("PIN")
            .setCheck("Number")
            .appendField("无线发送初始化")
            .appendField("引脚");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(180);
        this.setTooltip('');
        this.setHelpUrl('https://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=384&extra=');
    }
};
Blockly.Blocks['bluerf_1527_send'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("无线发送-1527");
        this.appendDummyInput()
            .appendField("协议类型")
            .appendField(new Blockly.FieldDropdown([["1", "1"], ["2", "2"], ["3", "3"], ["4", "4"], ["5", "5"], ["6 (HT6P20B)", "6"], ["7 (HS2303-PT, i. e. used in AUKEY Remote)", "7"], ["8 (Conrad RS-200 RX)", "8"], ["9 (Conrad RS-200 TX)", "9"], ["10 (1ByOne Doorbell)", "10"], ["11 (HT12E)", "11"], ["12 (SM5212)", "12"], ["13 (公牛无线开关)", "13"], ["14 (Dooya DC1600)", "14"]]), "nProtocol");
        this.appendValueInput("address")
            .setCheck("Number")
            .appendField("地址(20位)");
        this.appendValueInput("dat")
            .setCheck("Number")
            .appendField("数据(4位)");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(180);
        this.setTooltip('');
        this.setHelpUrl('https://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=384&extra=');
    }
};
Blockly.Blocks['bluerf_2262_send'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("无线发送-2262");
        this.appendDummyInput()
            .appendField("协议类型")
            .appendField(new Blockly.FieldDropdown([["1", "1"], ["2", "2"], ["3", "3"], ["4", "4"], ["5", "5"], ["6 (HT6P20B)", "6"], ["7 (HS2303-PT, i. e. used in AUKEY Remote)", "7"], ["8 (Conrad RS-200 RX)", "8"], ["9 (Conrad RS-200 TX)", "9"], ["10 (1ByOne Doorbell)", "10"], ["11 (HT12E)", "11"], ["12 (SM5212)", "12"], ["13 (公牛无线开关)", "13"], ["14 (Dooya DC1600)", "14"]]), "nProtocol");
        this.appendValueInput("sCodeWord")
            .setCheck("String")
            .appendField("数据(12位三态)");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(180);
        this.setTooltip('');
        this.setHelpUrl('https://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=384&extra=');
    }
};
Blockly.Blocks['bluerf_dooya_cmd'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("无线遥控杜亚电机");
        this.appendDummyInput()
            .appendField(new Blockly.FieldDropdown([["正转", "motorCW"], ["反转", "motorCCW"], ["停止", "motorStop"], ["正向点动", "motorInchingCW"], ["反向点动", "motorInchingCCW"]]), "cmd");
        this.appendValueInput("address")
            .setCheck("Number")
            .appendField("地址(28位)");
        this.appendValueInput("ch")
            .setCheck("Number")
            .appendField("通道(4位)");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(180);
        this.setTooltip('');
        this.setHelpUrl('https://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=384&extra=');
    }
};
Blockly.Blocks['bluerf_matchcode'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("无线遥控杜亚电机对码(P2键)");
        this.appendValueInput("address")
            .setCheck("Number")
            .appendField("地址(28位)");
        this.appendValueInput("ch")
            .setCheck("Number")
            .appendField("通道(4位)");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(180);
        this.setTooltip('');
        this.setHelpUrl('https://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=384&extra=');
    }
};
Blockly.Blocks['bluerf_send_number'] = {
    init: function() {
        this.appendValueInput("num")
            .setCheck("Number")
            .appendField("无线发送设置发送次数");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(180);
        this.setTooltip('');
        this.setHelpUrl('https://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=384&extra=');
    }
};

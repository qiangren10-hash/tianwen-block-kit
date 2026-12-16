Blockly.Blocks['irsendrev_recv_begin'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("红外接收初始化");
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
Blockly.Blocks['irsendrev_recv_addr'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("红外接收地址");
        this.setOutput(true, "Number");
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['irsendrev_recv'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("红外接收数据");
        this.setOutput(true, "Number");
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['irsendrev_available'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("红外接收到数据？");
        this.setOutput(true, "Number");
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['irsendrev_recv_callback'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("红外接收回调函数");
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['irsendrev_send_begin'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("红外发送初始化")
            .appendField("引脚")
            .appendField(new Blockly.FieldDropdown([["PWM0", "PWM0"], ["PWM1", "PWM1"], ["PWM2", "PWM2"], ["PWM3", "PWM3"], ["PWM4", "PWM4"], ["PWM5", "PWM5"]]), "channel");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['irsendrev_send_nec'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("红外发送NEC码");
        this.appendValueInput("address")
            .setCheck("Number")
            .appendField("地址");
        this.appendValueInput("command")
            .setCheck("Number")
            .appendField("命令");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['irsendrev_send_raw'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("红外发送脉冲串");
        this.appendValueInput("buf")
            .setCheck("Array")
            .appendField("数组");
        this.appendValueInput("length")
            .setCheck("Number")
            .appendField("长度");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(315);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};

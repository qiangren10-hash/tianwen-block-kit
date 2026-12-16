Blockly.Blocks['rf_receive_init'] = {
    init: function() {
        this.appendValueInput("rec_pin")
            .setCheck(null)
            .appendField("【射频接收模块】<初始化>")
            .appendField("接收引脚>>>");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://help.xbuy.online:1234/block/twen');
    }
};
Blockly.Blocks['rf_receive_pin_enable'] = {
    init: function() {
        this.appendValueInput("rec_pin")
            .setCheck(null)
            .appendField("【射频接收模块】<打开接收>")
            .appendField("接收引脚>>>");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://help.xbuy.online:1234/block/twen');
    }
};
Blockly.Blocks['rf_receive_pin_available'] = {
    init: function() {
        this.appendValueInput("rec_pin")
            .setCheck(null)
            .appendField("【射频接收模块】引脚>>>");
        this.appendDummyInput()
            .appendField("<接收到数据>")
            .appendField("（条件）");
        this.setInputsInline(true);
        this.setOutput(true, "Number");
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://help.xbuy.online:1234/block/twen');
    }
};
Blockly.Blocks['rf_receive_pin_received_value'] = {
    init: function() {
        this.appendValueInput("rec_pin")
            .setCheck(null)
            .appendField("【射频接收模块】引脚>>>");
        this.appendDummyInput()
            .appendField("<接收到的数据>")
            .appendField("（值）");
        this.setInputsInline(true);
        this.setOutput(true, "Number");
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://help.xbuy.online:1234/block/twen');
    }
};
Blockly.Blocks['rf_receive_pin_received_bit_length'] = {
    init: function() {
        this.appendValueInput("rec_pin")
            .setCheck(null)
            .appendField("【射频接收模块】引脚>>>");
        this.appendDummyInput()
            .appendField("<接收到的数据位长度>")
            .appendField("（值）");
        this.setInputsInline(true);
        this.setOutput(true, "Number");
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://help.xbuy.online:1234/block/twen');
    }
};
Blockly.Blocks['rf_receive_pin_received_protocol'] = {
    init: function() {
        this.appendValueInput("rec_pin")
            .setCheck(null)
            .appendField("【射频接收模块】引脚>>>");
        this.appendDummyInput()
            .appendField("<接收到的数据协议>")
            .appendField("（值）");
        this.setInputsInline(true);
        this.setOutput(true, "Number");
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://help.xbuy.online:1234/block/twen');
    }
};
Blockly.Blocks['rf_receive_pin_disable'] = {
    init: function() {
        this.appendValueInput("rec_pin")
            .setCheck(null)
            .appendField("【射频接收模块】<关闭接收>")
            .appendField("接收引脚>>>");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://help.xbuy.online:1234/block/twen');
    }
};
Blockly.Blocks['rf_receive_pin_reset_available'] = {
    init: function() {
        this.appendValueInput("rec_pin")
            .setCheck(null)
            .appendField("【射频接收模块】<重置接收标志位>")
            .appendField("接收引脚>>>");
        this.appendDummyInput()
            .appendField("（下一次接收前必须设置）");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://help.xbuy.online:1234/block/twen');
    }
};
Blockly.Blocks['rf_receive_pin_received_delay'] = {
    init: function() {
        this.appendValueInput("rec_pin")
            .setCheck(null)
            .appendField("【射频接收模块】引脚>>>");
        this.appendDummyInput()
            .appendField("<接收到的数据时延值>")
            .appendField("（值）");
        this.setInputsInline(true);
        this.setOutput(true, "Number");
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://help.xbuy.online:1234/block/twen');
    }
};
Blockly.Blocks['rf_receive_pin_received_rawdata'] = {
    init: function() {
        this.appendValueInput("rec_pin")
            .setCheck(null)
            .appendField("【射频接收模块】引脚>>>");
        this.appendDummyInput()
            .appendField("<接收到的一维数据数组>")
            .appendField("（值）");
        this.setInputsInline(true);
        this.setOutput(true, "Number");
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://help.xbuy.online:1234/block/twen');
    }
};
Blockly.Blocks['rf_receive_pin_set_receive_tolerance'] = {
    init: function() {
        this.appendValueInput("rec_pin")
            .setCheck(null)
            .appendField("【射频接收模块】<设置接收数据公差>")
            .appendField("接收引脚>>>");
        this.appendValueInput("rec_tolerance")
            .setCheck("Number")
            .appendField("公差值：");
        this.appendDummyInput()
            .appendField("（设置值）");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://help.xbuy.online:1234/block/twen');
    }
};
Blockly.Blocks['rf_transmit_init'] = {
    init: function() {
        this.appendValueInput("send_pin")
            .setCheck(null)
            .appendField("【射频发射模块】<初始化>")
            .appendField("发射引脚>>>");
        this.appendDummyInput()
            .appendField("使用定时器：")
            .appendField(new Blockly.FieldDropdown([["TIMER0", "0"], ["TIMER1", "1"], ["TIMER2", "2"], ["TIMER3", "3"]]), "Timer");
        this.appendDummyInput()
            .appendField("使用协议：")
            .appendField(new Blockly.FieldDropdown([["1527", "rf1527"], ["2262", "rf2262"], ["杜亚电机", "dooya"]]), "Protocol");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(330);
        this.setTooltip('');
        this.setHelpUrl('http://help.xbuy.online:1234/block/twen');
    }
};
Blockly.Blocks['rf_transmit_pin_send_1527'] = {
    init: function() {
        this.appendValueInput("send_address_bit")
            .setCheck(null)
            .appendField("【射频发射模块】<发射1527协议>")
            .appendField("地址位(20位)：");
        this.appendValueInput("send_data_bit")
            .setCheck(null)
            .appendField("* 16 + 数据位(4位)：");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(330);
        this.setTooltip('');
        this.setHelpUrl('http://help.xbuy.online:1234/block/twen');
    }
};
Blockly.Blocks['rf_transmit_pin_send_2262'] = {
    init: function() {
        this.appendValueInput("send_2262_data")
            .setCheck(null)
            .appendField("【射频发射模块】<发射2262协议>")
            .appendField("数据(12位三态)：");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(330);
        this.setTooltip('');
        this.setHelpUrl('http://help.xbuy.online:1234/block/twen');
    }
};
Blockly.Blocks['rf_transmit_pin_send_dooya'] = {
    init: function() {
        this.appendValueInput("send_address_bit")
            .setCheck(null)
            .appendField("【射频发射模块】<发射杜亚电机协议>")
            .appendField("地址位(28位)：");
        this.appendValueInput("send_channel_bit")
            .setCheck(null)
            .appendField("通道位(4位)：");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(330);
        this.setTooltip('');
        this.setHelpUrl('http://help.xbuy.online:1234/block/twen');
    }
};
Blockly.Blocks['rf_transmit_pin_send_dooya_control'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("【射频发射模块】<使用杜亚电机协议控制电机>：")
            .appendField(new Blockly.FieldDropdown([["正转", "motorCW"], ["反转", "motorCCW"], ["停止", "motorStop"], ["正向点动", "motorInchingCW"], ["反向点动", "motorInchingCCW"]]), "NAME");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(330);
        this.setTooltip('');
        this.setHelpUrl('http://help.xbuy.online:1234/block/twen');
    }
};
Blockly.Blocks['rf_transmit_pin_send_dooya_match_code'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("【射频发射模块】<发射杜亚电机对码>");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(330);
        this.setTooltip('');
        this.setHelpUrl('http://help.xbuy.online:1234/block/twen');
    }
};
Blockly.Blocks['rf_transmit_pin_send_dooya_cmd'] = {
    init: function() {
        this.appendValueInput("send_cmd")
            .setCheck(null)
            .appendField("【射频发射模块】<发射自定义杜亚命令>：");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(330);
        this.setTooltip('');
        this.setHelpUrl('http://help.xbuy.online:1234/block/twen');
    }
};

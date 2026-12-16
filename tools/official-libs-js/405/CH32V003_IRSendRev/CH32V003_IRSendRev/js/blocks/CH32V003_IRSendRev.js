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
        this.setHelpUrl('https://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1204');
    }
};
Blockly.Blocks['irsendrev_recv_addr'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("红外接收地址");
        this.setOutput(true, "Number");
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1204');
    }
};
Blockly.Blocks['irsendrev_recv'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("红外接收数据");
        this.setOutput(true, "Number");
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1204');
    }
};
Blockly.Blocks['irsendrev_available'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("红外接收到数据？");
        this.setOutput(true, "Number");
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1204');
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
        this.setHelpUrl('https://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1204');
    }
};
Blockly.Blocks['irsendrev_send_begin'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("红外发送初始化")
            .appendField("引脚")
            .appendField(new Blockly.FieldDropdown([["PD2(TIM1_CH1)-00", "PD2(TIM1_CH1)"], ["PA1(TIM1_CH2)-00", "PA1(TIM1_CH2)"], ["PC3(TIM1_CH3)-00", "PC3(TIM1_CH3)"], ["PC4(TIM1_CH4)-00", "PC4(TIM1_CH4)"], ["PC6(TIM1_CH1)-01", "PC6(TIM1_CH1)"], ["PC7(TIM1_CH2)-01", "PC7(TIM1_CH2)"], ["PC0(TIM1_CH3)-01", "PC0(TIM1_CH3)"], ["PD3(TIM1_CH4)-01", "PD3(TIM1_CH4)"], ["PC4(TIM1_CH1)-11", "PC4(TIM1_CH1)"], ["PC7(TIM1_CH2)-11", "PC7(TIM1_CH2)"], ["PC5(TIM1_CH3)-11", "PC5(TIM1_CH3)"], ["PD4(TIM1_CH4)-11", "PD4(TIM1_CH4)"], ["PD4(TIM2_CH1)-00", "PD4(TIM2_CH1)"], ["PD3(TIM2_CH2)-00", "PD3(TIM2_CH2)"], ["PC0(TIM2_CH3)-00", "PC0(TIM2_CH3)"], ["PD7(TIM2_CH4)-00", "PD7(TIM2_CH4)"], ["PC5(TIM1_CH1)-01", "PC5(TIM1_CH1)"], ["PC2(TIM2_CH2)-01", "PC2(TIM2_CH2)"], ["PD2(TIM2_CH3)-01", "PD2(TIM2_CH3)"], ["PC1(TIM2_CH4)-01", "PC1(TIM2_CH4)"], ["PC1(TIM2_CH1)-10", "PC1(TIM2_CH1)"], ["PD3(TIM1_CH2)-10", "PD3(TIM1_CH2)"], ["PC0(TIMW_CH3)-10", "PC0(TIMW_CH3)"], ["PD7(TIM2_CH4)-20", "PD7(TIM2_CH4)"], ["PC1(TIM2_CH1)-11", "PC1(TIM2_CH1)"], ["PC7(TIM2_CH2)-11", "PC7(TIM2_CH2)"], ["PD6(TIM2_CH3)-11", "PD6(TIM2_CH3)"], ["PD5(TIM2-CH4)-11", "PD5(TIM2-CH4)"]]), "channel");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1204');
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
        this.setHelpUrl('https://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1204');
    }
};

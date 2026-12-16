Blockly.Blocks['lb_yu_yin_gpio_super'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("LB")
            .appendField("引脚")
            .appendField(new Blockly.FieldDropdown([["PA0(不支持开漏)", "0"], ["PA1(不支持开漏)", "1"], ["PA2", "2"], ["PA3", "3"], ["PA4(板上已有5V外部上拉)", "4"], ["PA5", "5"], ["PA6", "6"], ["PB5(下载口不推荐)", "13"], ["PB6(下载口不推荐)", "14"], ["PC4(不支持开漏)", "20"]]), "OPT0");
        this.appendDummyInput()
            .appendField("立即设为")
            .appendField(new Blockly.FieldDropdown([["强推高(近似3.3V,最大2mA)", "0"], ["强拉低(近似0V,最大2mA)", "1"], ["开漏悬空(适合低电平吸合型继电器模块的关闭,但PA0,1,PC4无效)", "2"], ["开漏强拉低(PA0,1,PC4无效,最大3mA)", "3"], ["输入模式悬空(适合低电平吸合型继电器模块的关闭)", "4"], ["输入模式(内上拉)", "5"], ["输入模式(内下拉)", "6"]]), "OPT1");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['lb_yu_yin_task_queue_send'] = {
    init: function() {
        this.appendValueInput("PIN0")
            .setCheck(null)
            .appendField("向LB独立框");
        this.appendValueInput("PIN1")
            .setCheck(null)
            .appendField("发送消息");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('向指定的程序框发送消息，消息类型为32位无符号整数，队列长度5，无等待');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['lb_yu_yin_task_boxa'] = {
    init: function() {
        this.appendValueInput("PIN0")
            .setCheck(null)
            .appendField("LB独立程序框")
            .appendField("命名为");
        this.appendDummyInput()
            .appendField(new Blockly.FieldDropdown([["有消息时,触发执行一次", "0"], ["循环执行,无需消息触发", "1"]]), "OP0");
        this.appendStatementInput("N0")
            .setCheck(null);
        this.appendDummyInput();
        this.appendValueInput("PIN1")
            .setCheck(null)
            .appendField("此框适合执行高强度独立任务。循环执行间隔mS");
        this.setInputsInline(true);
        this.setColour(270);
        this.setTooltip('本程序框系独立线程任务，内嵌消息机制，便于快速部署线程任务，快速实现高强度程序独立运行');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['lbm11_yuyinbobaoidjiudi'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("LB就地播报语音ID");
        this.appendValueInput("mIDHao")
            .setCheck("Number")
            .appendField(":");
        this.appendDummyInput()
            .appendField("等播报完")
            .appendField(new Blockly.FieldDropdown([["否", ",false"], ["是", ",true"]]), "mDengDai")
            .appendField("打断播报")
            .appendField(new Blockly.FieldDropdown([["否", ",false);"], ["是", ",true);"]]), "mDaDuan");
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(270);
        this.setTooltip('参数：语音ID；是否播报完再继续执行后面的指令；如果上一句正在播报，是否打断它');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['lbm1a_yuyingongyongid_array'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("识别ID分组名(不能与其它组名重复)")
            .appendField(new Blockly.FieldTextInput("G1"), "gname")
            .appendField("内容如下");
        this.appendDummyInput()
            .appendField(new Blockly.FieldTextInput("1,3,5,7,9"), "gbox");
        this.appendDummyInput()
            .appendField("如果识别ID为以上数组中之一，执行下列程序");
        this.appendStatementInput("codetxt")
            .setCheck(null);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(315);
        this.setTooltip('注意:组名不能与其它组名重复(不支持中文),内容ID号之间必须用英文逗号隔开');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['lb_yu_yin_ciss_get'] = {
    init: function() {
        this.appendDummyInput()
            .appendField(new Blockly.FieldDropdown([["获取播报状态(1播报中,0无播报)", "ciss_get(16)"], ["待开发", "0"], ["... ...", "0"]]), "N0");
        this.setOutput(true, null);
        this.setColour(270);
        this.setTooltip('本图形测试中.....后续功能陆续发布');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['lb_yu_yin_task_queue_receive'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("当前消息值");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(315);
        this.setTooltip('使用当前消息值，并不另行读取最新消息，只有在消息触发模式下，它才会是有效消息值');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['lb_yu_yin_task_queue_receive_new'] = {
    init: function() {
        this.appendValueInput("PIN0")
            .setCheck(null)
            .appendField("强行读取独立程序框");
        this.appendValueInput("PIN1")
            .setCheck(null)
            .setAlign(Blockly.ALIGN_RIGHT)
            .appendField("中的消息值,存入");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('强行从消息队列中读取一条消息，如果队列中没有消息，返回0');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};

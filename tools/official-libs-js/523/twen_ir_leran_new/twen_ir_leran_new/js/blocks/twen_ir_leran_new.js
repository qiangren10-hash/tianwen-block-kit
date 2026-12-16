Blockly.Blocks['ir_learn_driver_dev_new'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("添加设备")
            .appendField("ID")
            .appendField(new Blockly.FieldDropdown([["13000", "3000"], ["14000", "4000"], ["15000", "5000"], ["16000", "6000"], ["17000", "7000"], ["18000", "8000"], ["19000", "9000"]]), "id")
            .appendField("   匹配命令")
            .appendField(new Blockly.FieldTextInput("匹配电视"), "commnd");
        this.appendStatementInput("driver_dev_name")
            .setCheck("ir_learn_driver_asr");
        this.appendDummyInput()
            .appendField("  学习结束")
            .appendField("  播报语音")
            .appendField(new Blockly.FieldTextInput("电视学习完毕"), "play_end");
        this.setColour(210);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=851');
    }
};
Blockly.Blocks['ir_learn_init_new'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("  红外学习库初始化");
        this.appendValueInput("out")
            .setCheck("Number")
            .appendField("发送引脚");
        this.appendValueInput("rev")
            .setCheck("Number")
            .appendField("接收引脚");
        this.appendDummyInput()
            .appendField("定时器")
            .appendField(new Blockly.FieldDropdown([["0", "0"], ["1", "1"], ["2", "2"], ["3", "3"]]), "timer");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(210);
        this.setTooltip('库初始化');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=851');
    }
};
Blockly.Blocks['ir_learn_driver_key_new'] = {
    init: function() {
        this.appendValueInput("ASR")
            .setCheck("ir_learn_driver_asr_new")
            .appendField("匹配按键")
            .appendField(new Blockly.FieldTextInput("请按音量加键"), "play");
        this.setInputsInline(false);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(210);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=851');
    }
};
Blockly.Blocks['ir_learn_driver_asr_new'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("控制设备命令")
            .appendField(new Blockly.FieldTextInput("增大电视音量"), "open")
            .appendField("  回复语")
            .appendField(new Blockly.FieldTextInput("好的，马上执行"), "huifu");
        this.setOutput(true, "ir_learn_driver_asr_new");
        this.setColour(210);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=851');
    }
};
Blockly.Blocks['ir_learn_driver_asr_none_new'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("无语音控制");
        this.setOutput(true, "ir_learn_driver_asr_new");
        this.setColour(210);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=851');
    }
};
Blockly.Blocks['ir_learn_air_callback'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("空调设备匹配")
            .appendField(new Blockly.FieldDropdown([["超时", "Timeout"], ["成功", "Success"]]), "state")
            .appendField("时执行");
        this.appendStatementInput("do")
            .setCheck(null);
        this.setInputsInline(true);
        this.setColour(210);
        this.setTooltip('红外学习回调函数');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=851');
    }
};
Blockly.Blocks['ir_learn_ir_callback'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("红外设备匹配")
            .appendField(new Blockly.FieldDropdown([["超时", "Timeout"], ["成功", "Success"]]), "state")
            .appendField("时执行");
        this.appendStatementInput("do")
            .setCheck(null);
        this.setInputsInline(true);
        this.setColour(210);
        this.setTooltip('红外学习回调函数');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=851');
    }
};
Blockly.Blocks['ir_learn_deal_asr_msg'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("红外学习库处理语音数据");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(210);
        this.setTooltip('语音识别时红外处理数据');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=851');
    }
};
Blockly.Blocks['ir_learn_air'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("添加空调设备")
            .appendField("   匹配命令")
            .appendField(new Blockly.FieldTextInput("匹配空调"), "commnd")
            .appendField("   回复语")
            .appendField(new Blockly.FieldTextInput("请按空调电源键"), "reply");
        this.appendDummyInput()
            .appendField("  学习结束  播报语音")
            .appendField(new Blockly.FieldTextInput("空调学习成功"), "exit_reply");
        this.setColour(210);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=851');
    }
};
Blockly.Blocks['ir_learn_send_command'] = {
    init: function() {
        this.appendValueInput("command")
            .setCheck("Number")
            .appendField("红外设备")
            .appendField(new Blockly.FieldDropdown([["空调", "dev_AIR"], ["ID13000", "dev_3000"], ["ID14000", "dev_4000"], ["ID15000", "dev_5000"], ["ID16000", "dev_6000"], ["ID17000", "dev_7000"], ["ID18000", "dev_8000"], ["ID19000", "dev_9000"]]), "device")
            .appendField("  发送第");
        this.appendDummyInput()
            .appendField("条控制命令");
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(210);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=851');
    }
};
Blockly.Blocks['ir_learn_air_1'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("添加空调设备")
            .appendField("   匹配命令")
            .appendField(new Blockly.FieldTextInput("匹配空调"), "commnd")
            .appendField("   回复语")
            .appendField(new Blockly.FieldTextInput("请按空调电源键"), "reply");
        this.appendDummyInput()
            .appendField("设置")
            .appendField("打开空调")
            .appendField("命令词 ")
            .appendField(new Blockly.FieldTextInput("打开空调"), "open_air")
            .appendField(" 回复语 ")
            .appendField(new Blockly.FieldTextInput("马上打开空调"), "open_air_reply")
            .appendField(" 命令词 ID:10805");
        this.appendDummyInput()
            .appendField("设置")
            .appendField("关闭空调 ")
            .appendField("命令词 ")
            .appendField(new Blockly.FieldTextInput("关闭空调"), "close_air")
            .appendField(" 回复语 ")
            .appendField(new Blockly.FieldTextInput("关闭空调"), "close_air_reply")
            .appendField(" 命令词 ID:10806");
        this.appendDummyInput()
            .appendField("设置")
            .appendField("空调高速风")
            .appendField("命令词 ")
            .appendField(new Blockly.FieldTextInput("空调高速风"), "high_speed_air")
            .appendField(" 回复语 ")
            .appendField(new Blockly.FieldTextInput("马上执行"), "high_speed_air_reply")
            .appendField(" 命令词 ID:10807");
        this.appendDummyInput()
            .appendField("设置")
            .appendField("空调中速风")
            .appendField("命令词 ")
            .appendField(new Blockly.FieldTextInput("空调中速风"), "medium_speed_air")
            .appendField(" 回复语 ")
            .appendField(new Blockly.FieldTextInput("马上执行"), "medium_speed_air_reply")
            .appendField(" 命令词 ID:10808");
        this.appendDummyInput()
            .appendField("设置")
            .appendField("空调低速风")
            .appendField("命令词 ")
            .appendField(new Blockly.FieldTextInput("空调低速风"), "low_speed_air")
            .appendField(" 回复语 ")
            .appendField(new Blockly.FieldTextInput("马上执行"), "low_speed_air_reply")
            .appendField(" 命令词 ID:10809");
        this.appendDummyInput()
            .appendField("设置")
            .appendField("自动风速")
            .appendField("命令词 ")
            .appendField(new Blockly.FieldTextInput("自动风速"), "auto_speed_air")
            .appendField(" 回复语 ")
            .appendField(new Blockly.FieldTextInput("马上执行"), "auto_speed_air_reply")
            .appendField(" 命令词 ID:10810");
        this.appendDummyInput()
            .appendField("设置")
            .appendField("停止扫风")
            .appendField("命令词 ")
            .appendField(new Blockly.FieldTextInput("停止扫风"), "stop_speed_air")
            .appendField(" 回复语 ")
            .appendField(new Blockly.FieldTextInput("马上执行"), "stop_speed_air_reply")
            .appendField(" 命令词 ID:10811");
        this.appendDummyInput()
            .appendField("设置")
            .appendField("开启扫风")
            .appendField("命令词 ")
            .appendField(new Blockly.FieldTextInput("开启扫风"), "open_speed_air")
            .appendField(" 回复语 ")
            .appendField(new Blockly.FieldTextInput("马上执行"), "open_speed_air_reply")
            .appendField(" 命令词 ID:10812");
        this.appendDummyInput()
            .appendField("设置")
            .appendField("十九度")
            .appendField("命令词 ")
            .appendField(new Blockly.FieldTextInput("十九度"), "nineteen_degrees_air")
            .appendField(" 回复语 ")
            .appendField(new Blockly.FieldTextInput("马上执行"), "nineteen_degrees_air_reply")
            .appendField(" 命令词 ID:10813");
        this.appendDummyInput()
            .appendField("设置")
            .appendField("二十度")
            .appendField("命令词 ")
            .appendField(new Blockly.FieldTextInput("二十度"), "twenty_degrees_air")
            .appendField(" 回复语 ")
            .appendField(new Blockly.FieldTextInput("马上执行"), "twenty_degrees_air_reply")
            .appendField(" 命令词 ID:10814");
        this.appendDummyInput()
            .appendField("设置")
            .appendField("二十一度")
            .appendField("命令词 ")
            .appendField(new Blockly.FieldTextInput("二十一度"), "twenty_one_degrees_air")
            .appendField(" 回复语 ")
            .appendField(new Blockly.FieldTextInput("马上执行"), "twenty_one_degrees_air_reply")
            .appendField(" 命令词 ID:10815");
        this.appendDummyInput()
            .appendField("设置")
            .appendField("二十二度")
            .appendField("命令词 ")
            .appendField(new Blockly.FieldTextInput("二十二度"), "twenty_two_degrees_air")
            .appendField(" 回复语 ")
            .appendField(new Blockly.FieldTextInput("马上执行"), "twenty_two_degrees_air_reply")
            .appendField(" 命令词 ID:10816");
        this.appendDummyInput()
            .appendField("设置")
            .appendField("二十三度")
            .appendField("命令词 ")
            .appendField(new Blockly.FieldTextInput("二十三度"), "twenty_three_degrees_air")
            .appendField(" 回复语 ")
            .appendField(new Blockly.FieldTextInput("马上执行"), "twenty_three_degrees_air_reply")
            .appendField(" 命令词 ID:10817");
        this.appendDummyInput()
            .appendField("设置")
            .appendField("二十四度")
            .appendField("命令词 ")
            .appendField(new Blockly.FieldTextInput("二十四度"), "twenty_four_degrees_air")
            .appendField(" 回复语 ")
            .appendField(new Blockly.FieldTextInput("马上执行"), "twenty_four_degrees_air_reply")
            .appendField(" 命令词 ID:10818");
        this.appendDummyInput()
            .appendField("设置")
            .appendField("二十五度")
            .appendField("命令词 ")
            .appendField(new Blockly.FieldTextInput("二十五度"), "twenty_five_degrees_air")
            .appendField(" 回复语 ")
            .appendField(new Blockly.FieldTextInput("马上执行"), "twenty_five_degrees_air_reply")
            .appendField(" 命令词 ID:10819");
        this.appendDummyInput()
            .appendField("设置")
            .appendField("二十六度")
            .appendField("命令词 ")
            .appendField(new Blockly.FieldTextInput("二十六度"), "twenty_six_degrees_air")
            .appendField(" 回复语 ")
            .appendField(new Blockly.FieldTextInput("马上执行"), "twenty_six_degrees_air_reply")
            .appendField(" 命令词 ID:10820");
        this.appendDummyInput()
            .appendField("设置")
            .appendField("二十七度")
            .appendField("命令词 ")
            .appendField(new Blockly.FieldTextInput("二十七度"), "twenty_seven_degrees_air")
            .appendField(" 回复语 ")
            .appendField(new Blockly.FieldTextInput("马上执行"), "twenty_seven_degrees_air_reply")
            .appendField(" 命令词 ID:10821");
        this.appendDummyInput()
            .appendField("设置")
            .appendField("二十八度")
            .appendField("命令词 ")
            .appendField(new Blockly.FieldTextInput("二十八度"), "twenty_eight_degrees_air")
            .appendField(" 回复语 ")
            .appendField(new Blockly.FieldTextInput("马上执行"), "twenty_eight_degrees_air_reply")
            .appendField(" 命令词 ID:10822");
        this.appendDummyInput()
            .appendField("设置")
            .appendField("二十九度")
            .appendField("命令词 ")
            .appendField(new Blockly.FieldTextInput("二十九度"), "twenty_nine_degrees_air")
            .appendField(" 回复语 ")
            .appendField(new Blockly.FieldTextInput("马上执行"), "twenty_nine_degrees_air_reply")
            .appendField(" 命令词 ID:10823");
        this.appendDummyInput()
            .appendField("设置")
            .appendField("三十度")
            .appendField("命令词 ")
            .appendField(new Blockly.FieldTextInput("三十度"), "thirty_degrees_air")
            .appendField(" 回复语 ")
            .appendField(new Blockly.FieldTextInput("马上执行"), "thirty_degrees_air_reply")
            .appendField(" 命令词 ID:10824");
        this.appendDummyInput()
            .appendField("设置")
            .appendField("制冷模式")
            .appendField("命令词 ")
            .appendField(new Blockly.FieldTextInput("制冷模式"), "open_cooling")
            .appendField(" 回复语 ")
            .appendField(new Blockly.FieldTextInput("马上执行"), "open_cooling_reply")
            .appendField(" 命令词 ID:10825");
        this.appendDummyInput()
            .appendField("设置")
            .appendField("制热模式")
            .appendField("命令词 ")
            .appendField(new Blockly.FieldTextInput("制热模式"), "open_heating")
            .appendField(" 回复语 ")
            .appendField(new Blockly.FieldTextInput("马上执行"), "open_heating_reply")
            .appendField(" 命令词 ID:10826");
        this.appendDummyInput()
            .appendField("设置")
            .appendField("送风模式")
            .appendField("命令词 ")
            .appendField(new Blockly.FieldTextInput("送风模式"), "open_fun")
            .appendField(" 回复语 ")
            .appendField(new Blockly.FieldTextInput("马上执行"), "open_fun_reply")
            .appendField(" 命令词 ID:10827");
        this.appendDummyInput()
            .appendField("设置")
            .appendField("除湿模式")
            .appendField("命令词 ")
            .appendField(new Blockly.FieldTextInput("除湿模式"), "open_dehumidification")
            .appendField(" 回复语 ")
            .appendField(new Blockly.FieldTextInput("马上执行"), "open_dehumidification_reply")
            .appendField(" 命令词 ID:10828");
        this.appendDummyInput()
            .appendField("设置")
            .appendField("自动模式")
            .appendField("命令词 ")
            .appendField(new Blockly.FieldTextInput("自动模式"), "auto_mode")
            .appendField(" 回复语 ")
            .appendField(new Blockly.FieldTextInput("马上执行"), "auto_mode_reply")
            .appendField(" 命令词 ID:10829");
        this.appendDummyInput()
            .appendField("设置")
            .appendField("十六度")
            .appendField("命令词 ")
            .appendField(new Blockly.FieldTextInput("十六度"), "sixteen_degrees_air")
            .appendField(" 回复语 ")
            .appendField(new Blockly.FieldTextInput("马上执行"), "sixteen_degrees_air_reply")
            .appendField(" 命令词 ID:10830");
        this.appendDummyInput()
            .appendField("设置")
            .appendField("十七度")
            .appendField("命令词 ")
            .appendField(new Blockly.FieldTextInput("十七度"), "seventeen_degrees_air")
            .appendField(" 回复语 ")
            .appendField(new Blockly.FieldTextInput("马上执行"), "seventeen_degrees_air_reply")
            .appendField(" 命令词 ID:10831");
        this.appendDummyInput()
            .appendField("设置")
            .appendField("十八度")
            .appendField("命令词 ")
            .appendField(new Blockly.FieldTextInput("十八度"), "eighteen_degrees_air")
            .appendField(" 回复语 ")
            .appendField(new Blockly.FieldTextInput("马上执行"), "eighteen_degrees_air_reply")
            .appendField(" 命令词 ID:10832");
        this.appendDummyInput()
            .appendField("设置")
            .appendField("上下扫风")
            .appendField("命令词 ")
            .appendField(new Blockly.FieldTextInput("上下扫风"), "up_and_down_air")
            .appendField(" 回复语 ")
            .appendField(new Blockly.FieldTextInput("马上执行"), "up_and_down_air_reply")
            .appendField(" 命令词 ID:10868");
        this.appendDummyInput()
            .appendField("设置")
            .appendField("左右扫风")
            .appendField("命令词 ")
            .appendField(new Blockly.FieldTextInput("左右扫风"), "left_and_right_air")
            .appendField(" 回复语 ")
            .appendField(new Blockly.FieldTextInput("马上执行"), "left_and_right_air_reply")
            .appendField(" 命令词 ID:10869");
        this.appendDummyInput()
            .appendField("设置")
            .appendField("停止上下扫风")
            .appendField("命令词 ")
            .appendField(new Blockly.FieldTextInput("停止上下扫风"), "stop_up_and_down_air")
            .appendField(" 回复语 ")
            .appendField(new Blockly.FieldTextInput("马上执行"), "stop_up_and_down_air_reply")
            .appendField(" 命令词 ID:10870");
        this.appendDummyInput()
            .appendField("设置")
            .appendField("停止左右扫风")
            .appendField("命令词 ")
            .appendField(new Blockly.FieldTextInput("停止左右扫风"), "stop_left_and_right_air")
            .appendField(" 回复语 ")
            .appendField(new Blockly.FieldTextInput("马上执行"), "stop_left_and_right_air_reply")
            .appendField(" 命令词 ID:10871");
        this.appendDummyInput()
            .appendField("设置")
            .appendField("升高温度")
            .appendField("命令词 ")
            .appendField(new Blockly.FieldTextInput("升高温度"), "highter_temp_air")
            .appendField(" 回复语 ")
            .appendField(new Blockly.FieldTextInput("马上执行"), "highter_temp_air_reply")
            .appendField(" 命令词 ID:10872");
        this.appendDummyInput()
            .appendField("设置")
            .appendField("降低温度")
            .appendField("命令词 ")
            .appendField(new Blockly.FieldTextInput("降低温度"), "lower_temp_air")
            .appendField(" 回复语 ")
            .appendField(new Blockly.FieldTextInput("马上执行"), "lower_temp_air_reply")
            .appendField(" 命令词 ID:10873");
        this.appendDummyInput()
            .appendField("设置")
            .appendField("增加风速")
            .appendField("命令词 ")
            .appendField(new Blockly.FieldTextInput("增加风速"), "higher_fun_air")
            .appendField(" 回复语 ")
            .appendField(new Blockly.FieldTextInput("马上执行"), "higher_fun_air_reply")
            .appendField(" 命令词 ID:10874");
        this.appendDummyInput()
            .appendField("设置")
            .appendField("减小风速")
            .appendField("命令词 ")
            .appendField(new Blockly.FieldTextInput("减小风速"), "lower_fun_air")
            .appendField(" 回复语 ")
            .appendField(new Blockly.FieldTextInput("马上执行"), "lower_fun_air_reply")
            .appendField(" 命令词 ID:10875");
        this.appendDummyInput()
            .appendField("  学习结束  播报语音")
            .appendField(new Blockly.FieldTextInput("空调学习成功"), "exit_reply");
        this.setColour(210);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=851');
    }
};

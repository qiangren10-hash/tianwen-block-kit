Blockly.Blocks['ir_learn_driver_dev'] = {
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
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=851');
    }
};
Blockly.Blocks['ir_data_init_setup'] = {
    init: function() {
        this.appendValueInput("var")
            .setCheck("Variable")
            .appendField("ir_data_t 全局变量");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=851');
    }
};
Blockly.Blocks['ar_return_id'] = {
    init: function() {
        this.appendValueInput("NAME")
            .setCheck("Variable")
            .appendField("从");
        this.appendDummyInput()
            .appendField("获取匹配空调的ID");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('从数据指针里获取空调的ID');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=851');
    }
};
Blockly.Blocks['commond_id'] = {
    init: function() {
        this.appendDummyInput()
            .appendField(new Blockly.FieldDropdown([["打开空调", "5"], ["关闭空调", "6"], ["空调高速风", "7"], ["空调中速风", "8"], ["空调低速风", "9"], ["自动风速", "10"], ["停止扫风", "11"], ["开启扫风", "12"], ["十九度", "13"], ["二十度", "14"], ["二十一度", "15"], ["二十二度", "16"], ["二十三度", "17"], ["二十四度", "18"], ["二十五度", "19"], ["二十六度", "20"], ["二十七度", "21"], ["二十八度", "22"], ["二十九度", "23"], ["三十度", "24"], ["制冷模式", "25"], ["制热模式", "26"], ["送风模式", "27"], ["除湿模式", "28"], ["自动模式", "29"], ["十六度", "30"], ["十七度", "31"], ["十八度", "32"]]), "NAME");
        this.setInputsInline(true);
        this.setOutput(true, "Number");
        this.setColour(260);
        this.setTooltip('发送空调的红外命令');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=851');
    }
};
Blockly.Blocks['ir_learn_send'] = {
    init: function() {
        this.appendValueInput("id")
            .setCheck("Number")
            .appendField("空调红外发送")
            .appendField("ID");
        this.appendValueInput("commond")
            .setCheck("Number")
            .appendField("  指令");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('空调红外数据发送');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=851');
    }
};
Blockly.Blocks['ir_learn'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("  红外学习")
            .appendField("类型")
            .appendField(new Blockly.FieldDropdown([["匹配空调", "IR_START_AIR_KEY_MATCH"], ["匹配电视", "IR_START_KEY_LEARN"], ["匹配机顶盒", "IR_START_KEY_LEARN"], ["匹配固定码设备", "IR_START_KEY_LEARN"], ["停止空调匹配", "IR_STOP_AIR_KEY_MATCH"], ["停止其他匹配", "IR_STOP_KEY_LEARN"]]), "type");
        this.appendDummyInput()
            .appendField("  超时时间")
            .appendField(new Blockly.FieldDropdown([["10秒", "10"], ["20秒", "20"], ["50秒", "50"], ["100秒", "100"]]), "times");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('启动红外学习的设备和超时时间');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=851');
    }
};
Blockly.Blocks['ir_learn_return'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("红外返回类型");
        this.appendValueInput("type")
            .setCheck("Variable");
        this.appendDummyInput()
            .appendField("红外返回值指针*");
        this.appendValueInput("value")
            .setCheck("Variable");
        this.appendStatementInput("name")
            .setCheck(null);
        this.setInputsInline(true);
        this.setColour(260);
        this.setTooltip('红外学习回调函数');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=851');
    }
};
Blockly.Blocks['ir_learn_init'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("  红外学习库初始化");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('库初始化');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=851');
    }
};
Blockly.Blocks['ir_learn_return_data'] = {
    init: function() {
        this.appendValueInput("NAME")
            .setCheck("Variable")
            .appendField("从");
        this.appendDummyInput()
            .appendField("获取匹配设备的红外数据");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('从数据指针中获取红外数据用于保存');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=851');
    }
};
Blockly.Blocks['tv_learn_send'] = {
    init: function() {
        this.appendValueInput("data")
            .setCheck("Variable")
            .appendField("红外码发送数据  &");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('发送学习码的红外数据');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=851');
    }
};
Blockly.Blocks['learn_value_id'] = {
    init: function() {
        this.appendDummyInput()
            .appendField(new Blockly.FieldDropdown([["空调类型", "2"], ["其他类型", "1"]]), "NAME");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('返回的值是空调类型，还是电视等固定码类型，根据不同的类型发送出消息。');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=851');
    }
};
Blockly.Blocks['ir_data_init_code'] = {
    init: function() {
        this.appendValueInput("var")
            .setCheck("Variable")
            .appendField("ir_data_t 局部变量");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=851');
    }
};
Blockly.Blocks['ir_learn_data_save'] = {
    init: function() {
        this.appendValueInput("data")
            .setCheck("Variable")
            .appendField("写 ir_data_t 红外数据");
        this.appendValueInput("id")
            .setCheck("Number")
            .appendField("到存储ID");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('写ir_data类数据到内部存储的ID，红外数据是一个指针');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=851');
    }
};
Blockly.Blocks['ir_learn_driver_end'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("添加学习结束")
            .appendField("ID")
            .appendField(new Blockly.FieldTextInput("13006"), "ID")
            .appendField("  播报语音")
            .appendField(new Blockly.FieldTextInput("电视学习完毕"), "play");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=851');
    }
};
Blockly.Blocks['ir_learn_driver_key'] = {
    init: function() {
        this.appendValueInput("ASR")
            .setCheck("ir_learn_driver_asr")
            .appendField("匹配按键")
            .appendField(new Blockly.FieldTextInput("请按音量加键"), "play");
        this.setInputsInline(false);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=851');
    },
    onchange: function (a) {
        if (!this.workspace.isDragging()) {
            a = !1;
            var b = this;
            do {
                if (-1 != this.MY_LOOP_TYPES.indexOf(b.type)) {
                    a = !0;
                    break
                }
                b = b.getSurroundParent()
            } while (b);
            !a ? (!this.getDisabled() && ((this.setWarningText("此块仅可用于在天问红外学习库添加设备中"), this.isInFlyout) || this.getInheritedDisabled() || this.setDisabled(!0) || this.setSystemDisabled(!0))) : (this.getSystemDisabled() && ((this.setWarningText(null), this.isInFlyout || this.setDisabled(!1)) || this.setSystemDisabled(!1)))
        }
    },
    MY_LOOP_TYPES: ["ir_learn_driver_dev"]
};
Blockly.Blocks['ir_learn_driver_asr'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("控制设备命令")
            .appendField(new Blockly.FieldTextInput("增大电视音量"), "open")
            .appendField("  回复语")
            .appendField(new Blockly.FieldTextInput("好的，马上执行"), "huifu");
        this.setOutput(true, "ir_learn_driver_asr");
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=851');
    },
    onchange: function (a) {
        if (!this.workspace.isDragging()) {
            a = !1;
            var b = this;
            do {
                if (-1 != this.MY_LOOP_TYPES.indexOf(b.type)) {
                    a = !0;
                    break
                }
                b = b.getParent()
            } while (b);
            !a ? (!this.getDisabled() && ((this.setWarningText("此块仅可用于在天问红外学习库匹配按键后"), this.isInFlyout) || this.getInheritedDisabled() || this.setDisabled(!0) || this.setSystemDisabled(!0))) : (this.getSystemDisabled() && ((this.setWarningText(null), this.isInFlyout || this.setDisabled(!1)) || this.setSystemDisabled(!1)))
        }
    },
    MY_LOOP_TYPES: ["ir_learn_driver_key"]
};
Blockly.Blocks['ir_learn_driver_asr_none'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("无语音控制");
        this.setOutput(true, "ir_learn_driver_asr");
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=851');
    }
};

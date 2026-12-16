Blockly.Blocks['xmc_sprintf'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("qmc5883打印地磁参数(要自己搭串口块)，这里不作输出");
        this.appendDummyInput()
            .appendField("sprintf(")
            .appendField(new Blockly.FieldTextInput("q_temp"), "sprintf6")
            .appendField(new Blockly.FieldTextInput("\"MG#%d#%d#%d\\r\\n\"  "), "sprintf")
            .appendField(new Blockly.FieldTextInput("qmc_cichang_dat[0]"), "sprintf2")
            .appendField(new Blockly.FieldTextInput("qmc_cichang_dat[1]"), "sprintf3")
            .appendField(new Blockly.FieldTextInput(" qmc_cichang_dat[2]"), "sprintf4")
            .appendField(")");
        this.setInputsInline(false);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=288');
    }
};
Blockly.Blocks['xmc_zhinanzhen'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("qmc5883指北针");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=288');
    }
};
Blockly.Blocks['xmc_stanby'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("qmc5883待机");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=288');
    }
};
Blockly.Blocks['xmc_work_mod'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("qmc5883工作模式  ")
            .appendField(new Blockly.FieldDropdown([["连续测量模式", "1"], ["休眠模式", "0"]]), "work_m");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=288');
    }
};
Blockly.Blocks['hmc_setup'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("qmc5883配置(放初始化)");
        this.appendDummyInput()
            .appendField("不用放也行,默认有");
        this.appendDummyInput()
            .appendField("读取速率")
            .appendField(new Blockly.FieldDropdown([["默认", "0x78"], ["0.75Hz", "0 << 2"], ["1.5Hz", "1 << 2"], ["3Hz", "2 << 2"], ["7.5Hz", "3 << 2"], ["15Hz", "4 << 2"], ["30Hz", "5 << 2"], ["75Hz", "6 << 2"]]), "qmc_dusulv");
        this.appendDummyInput()
            .appendField("过采样率")
            .appendField(new Blockly.FieldDropdown([["512", "0"], ["256", "1"], ["128", "10"], ["64", "11"]]), "qmc_gcyl");
        this.appendDummyInput()
            .appendField("数据输出速率")
            .appendField(new Blockly.FieldDropdown([["10Hz", "0"], ["50Hz", "1"], ["100Hz", "10"], ["200Hz", "11"]]), "qmc_scsl");
        this.appendDummyInput()
            .appendField("读数据速度")
            .appendField(new Blockly.FieldDropdown([["2G", "0"], ["8G", "1"]]), "qmc_dsjsd");
        this.setInputsInline(false);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=288');
    }
};
Blockly.Blocks['xmc_while'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("qmc5883地磁刷新");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=288');
    }
};
Blockly.Blocks['xmc_init'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("qmc5883地磁初始化");
        this.appendValueInput("SCL")
            .setCheck(null)
            .appendField("SCL");
        this.appendValueInput("SDA")
            .setCheck(null)
            .appendField("SDA");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=288');
    }
};
Blockly.Blocks['xmc_read_xyz'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("qmc5883地磁读")
            .appendField(new Blockly.FieldDropdown([["X", "qmc_cichang_dat[0]"], ["Y", "qmc_cichang_dat[2]"], ["Z", "qmc_cichang_dat[1]"], ["XY", "angle_xy"], ["XZ", "angle_xz"], ["YZ", "angle_yz"]]), "xmc_xyz");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=288');
    }
};
Blockly.Blocks['xmc_continue'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("qmc5883连续读数据模式");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=288');
    }
};
Blockly.Blocks['xmc_read_me'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("qmc5883待机状态返回(不为0或255才对)");
        this.setInputsInline(false);
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=288');
    }
};
Blockly.Blocks['xmc_read_id'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("qmc5883读取ID(255/0xff)对的");
        this.setInputsInline(false);
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=288');
    }
};
Blockly.Blocks['xmc_reset'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("qmc5883软复位");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=288');
    }
};
Blockly.Blocks['xmc_read_statata'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("qmc5883状态/1才对");
        this.setInputsInline(false);
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=288');
    }
};
Blockly.Blocks['xmc_read_cichqd'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("qmc5883读磁场强弱");
        this.setInputsInline(false);
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=288');
    }
};
Blockly.Blocks['xmc_read_temper'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("qmc5883读取温度");
        this.setInputsInline(false);
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=288');
    }
};
Blockly.Blocks['xmc_imis_xyz'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("qmc5883三轴磁力数组");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=288');
    }
};

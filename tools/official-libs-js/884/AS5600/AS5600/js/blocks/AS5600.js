Blockly.Blocks['as5600_init'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("AS5600初始化");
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
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=459&extra=');
    }
};
Blockly.Blocks['as5600_getmagnetstrength'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("AS5600检测磁铁安装位置返回0 .无磁体，1 .磁体过弱，2 .磁铁合适，3 .磁铁过强");
        this.setOutput(true, "Number");
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=459&extra=');
    }
};
Blockly.Blocks['as5600_getrawangle'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("AS5600读取原始值")
            .appendField(new Blockly.FieldDropdown([["不处理", "AS5600_getRawAngle"], ["内部滤波", "AS5600_getAngle"]]), "NAME")
            .appendField("（uint16，滤波会引入迟滞）");
        this.setOutput(true, "Number");
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=459&extra=');
    }
};
Blockly.Blocks['as5600_convertrawangletodegrees'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("AS5600读取磁铁位置角度值")
            .appendField(new Blockly.FieldDropdown([["原值处理", "AS5600_getRawAngle()"], ["内部滤波", "AS5600_getAngle()"]]), "zhi")
            .appendField(new Blockly.FieldDropdown([["1位小数", "ToDegrees"], ["10倍整数", "ToDegZ"]]), "shu")
            .appendField("输出,(例：小数90.1°整数输出901°)");
        this.setOutput(true, "Number");
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=459&extra=');
    }
};

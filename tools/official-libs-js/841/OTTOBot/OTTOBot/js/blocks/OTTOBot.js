Blockly.Blocks['otto_init'] = {
    init: function() {
        this.appendValueInput("A")
            .setCheck("Number")
            .appendField("初始化OTTO机器人     左腿:");
        this.appendValueInput("B")
            .setCheck("Number")
            .appendField("左脚:");
        this.appendValueInput("C")
            .setCheck("Number")
            .appendField("右腿:");
        this.appendValueInput("D")
            .setCheck("Number")
            .appendField("右脚:");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(0);
        this.setTooltip('');
        this.setHelpUrl('http://boxingedu.cn');
    }
};
Blockly.Blocks['otto_run'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("机器人")
            .appendField(new Blockly.FieldDropdown([["前进", "0"], ["后退", "1"], ["左转", "2"], ["右转", "3"]]), "dir")
            .appendField("一步");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(230);
        this.setTooltip('');
        this.setHelpUrl('http://boxingedu.cn');
    }
};
Blockly.Blocks['otto_set_chassis'] = {
    init: function() {
        this.appendValueInput("height")
            .setCheck("Number")
            .appendField("设置");
        this.appendDummyInput()
            .appendField("底盘高度");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(230);
        this.setTooltip('');
        this.setHelpUrl('http://boxingedu.cn');
    }
};
Blockly.Blocks['otto_calibration'] = {
    init: function() {
        this.appendValueInput("A")
            .setCheck("Number")
            .appendField("伺服校准    左腿:");
        this.appendValueInput("B")
            .setCheck("Number")
            .appendField("左脚:");
        this.appendValueInput("C")
            .setCheck("Number")
            .appendField("右腿:");
        this.appendValueInput("D")
            .setCheck("Number")
            .appendField("右脚:");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(0);
        this.setTooltip('');
        this.setHelpUrl('http://boxingedu.cn');
    }
};
Blockly.Blocks['otto_excute'] = {
    init: function() {
        this.appendValueInput("A")
            .setCheck("Number")
            .appendField("伺服运动    左腿:");
        this.appendValueInput("B")
            .setCheck("Number")
            .appendField("左脚:");
        this.appendValueInput("C")
            .setCheck("Number")
            .appendField("右腿:");
        this.appendValueInput("D")
            .setCheck("Number")
            .appendField("右脚:");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(230);
        this.setTooltip('');
        this.setHelpUrl('http://boxingedu.cn');
    }
};

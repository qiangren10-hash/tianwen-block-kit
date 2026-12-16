Blockly.Blocks['led_dis_dir'] = {
    init: function() {
        this.appendValueInput("f_port")
            .setCheck("Number")
            .appendField("字形码端口");
        this.appendValueInput("p_port")
            .setCheck("Number")
            .appendField("位选码端口");
        this.appendValueInput("dis_data")
            .setCheck("Number")
            .appendField("添加显示数值");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('输入0-9999');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};

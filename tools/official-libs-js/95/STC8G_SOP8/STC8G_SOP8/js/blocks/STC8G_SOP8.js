Blockly.Blocks['adc_init_8pin'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("ADC初始化 设置引脚")
            .appendField(new Blockly.FieldDropdown([["ADC_P30", "ADC_P30"], ["ADC_P31", "ADC_P31"], ["ADC_P32", "ADC_P32"], ["ADC_P33", "ADC_P33"], ["ADC_P54", "ADC_P54"], ["ADC_P55", "ADC_P55"]]), "pin")
            .appendField("时钟")
            .appendField(new Blockly.FieldDropdown([["2", "ADC_SYSclk_DIV_2"], ["4", "ADC_SYSclk_DIV_4"], ["6", "ADC_SYSclk_DIV_6"], ["8", "ADC_SYSclk_DIV_8"], ["10", "ADC_SYSclk_DIV_10"], ["12", "ADC_SYSclk_DIV_12"], ["14", "ADC_SYSclk_DIV_14"], ["16", "ADC_SYSclk_DIV_16"], ["18", "ADC_SYSclk_DIV_18"], ["20", "ADC_SYSclk_DIV_20"], ["22", "ADC_SYSclk_DIV_22"], ["24", "ADC_SYSclk_DIV_24"], ["26", "ADC_SYSclk_DIV_26"], ["28", "ADC_SYSclk_DIV_28"], ["30", "ADC_SYSclk_DIV_30"], ["32", "ADC_SYSclk_DIV_32"]]), "speed")
            .appendField("分频 输出值位数")
            .appendField(new Blockly.FieldDropdown([["8BIT", "ADC_8BIT"], ["9BIT", "ADC_9BIT"], ["10BIT", "ADC_10BIT"]]), "precision");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(20);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=285');
    }
};
Blockly.Blocks['adc_8pin_read'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("读入ADC值")
            .appendField(new Blockly.FieldDropdown([["ADC_P30", "ADC_P30"], ["ADC_P32", "ADC_P32"], ["ADC_P31", "ADC_P31"], ["ADC_P33", "ADC_P33"], ["ADC_P54", "ADC_P54"], ["ADC_P55", "ADC_P55"]]), "pin");
        this.setOutput(true, "Number");
        this.setColour(20);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=285');
    }
};

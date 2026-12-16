Blockly.Blocks['nvdata_init'] = {
    init: function() {
        this.appendValueInput("data")
            .setCheck(null)
            .appendField("初始化变量");
        this.appendValueInput("id")
            .setCheck("Number")
            .appendField("到存储数据   ID");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php');
    }
};
Blockly.Blocks['nvdata_write'] = {
    init: function() {
        this.appendValueInput("data")
            .setCheck(null)
            .appendField("写变量");
        this.appendValueInput("id")
            .setCheck("Number")
            .appendField("到存储ID");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php');
    }
};
Blockly.Blocks['nvdata_read'] = {
    init: function() {
        this.appendValueInput("id")
            .setCheck("Number")
            .appendField("从存储ID");
        this.appendValueInput("data")
            .setCheck(null)
            .appendField("读数据到变量");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php');
    }
};
Blockly.Blocks['nvdata_delete'] = {
    init: function() {
        this.appendValueInput("id")
            .setCheck("Number")
            .appendField("删除ID为");
        this.appendDummyInput()
            .appendField("存储数据");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php');
    }
};

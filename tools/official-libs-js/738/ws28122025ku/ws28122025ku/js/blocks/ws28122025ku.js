Blockly.Blocks['ws2025'] = {
    init: function() {
        this.appendValueInput("RGB_YJ")
            .setCheck(null)
            .appendField("2812初始化")
            .appendField("引脚");
        this.appendValueInput("RGB_DS")
            .setCheck(null)
            .appendField("数量");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['ws2025send'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("显示灯");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['ws2025ql'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("清零数据");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['ws2025fuzhi'] = {
    init: function() {
        this.appendValueInput("RGB_NUM")
            .setCheck(null)
            .appendField("第");
        this.appendValueInput("RGB_G")
            .setCheck(null)
            .appendField("绿色赋值");
        this.appendValueInput("RGB_R")
            .setCheck(null)
            .appendField("红色赋值");
        this.appendValueInput("RGB_B")
            .setCheck(null)
            .appendField("蓝色赋值");
        this.setInputsInline(false);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['ws2025rgbhsv'] = {
    init: function() {
        this.appendValueInput("HSV_G")
            .setCheck(null)
            .appendField("亮  绿色转后lv");
        this.appendValueInput("HSV_R")
            .setCheck(null)
            .appendField("度  红色转换hong");
        this.appendValueInput("HSV_B")
            .setCheck(null)
            .appendField("转  蓝色l转换lan");
        this.appendValueInput("HSV_V")
            .setCheck(null)
            .appendField("换  亮度");
        this.setInputsInline(false);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['ws2025hsvrgb'] = {
    init: function() {
        this.appendValueInput("HSV_NUM")
            .setCheck(null)
            .appendField("转后给第");
        this.appendDummyInput()
            .appendField("灯");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['ws2025jianbian'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("渐变颜色");
        this.appendValueInput("DU0")
            .setCheck(null)
            .appendField("开始角度");
        this.appendValueInput("DU1")
            .setCheck(null)
            .appendField("结束角度");
        this.appendValueInput("KAI")
            .setCheck(null)
            .appendField("开始灯数");
        this.appendValueInput("ZHONGSHU")
            .setCheck(null)
            .appendField("灯数量");
        this.setInputsInline(false);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['ws2025xunhuan'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("循环显示");
        this.appendValueInput("DENG1")
            .setCheck(null)
            .appendField("开始灯");
        this.appendValueInput("DENG2")
            .setCheck(null)
            .appendField("结束灯");
        this.appendValueInput("TX")
            .setCheck(null)
            .appendField("延时");
        this.setInputsInline(false);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};

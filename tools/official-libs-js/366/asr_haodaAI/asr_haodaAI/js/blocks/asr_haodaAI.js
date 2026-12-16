Blockly.Blocks['haodaai_getlabel'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("获取好搭智眼检测结果标签");
        this.setOutput(true, "Number");
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['haodaai_set_algorithm'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("设置好搭智眼切换到")
            .appendField(new Blockly.FieldDropdown([["物体分类", "oc"], ["物体识别", "20Classes"], ["颜色识别", "cr"], ["标签识别", "tr"], ["人脸识别", "fr"], ["卡片识别", "card"], ["色块识别", "Blob"], ["线条识别", "Line"], ["二维码识别", "qr"], ["运动物体侦测", "Motion"]]), "algorithm")
            .appendField("算法");
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['haodaai_set_param_num'] = {
    init: function() {
        this.appendValueInput("num")
            .setCheck("Number")
            .appendField("设置好搭智眼参数个数为");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['haodaai_set_param_blob'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("设置好搭智眼色块检测");
        this.appendValueInput("index")
            .setCheck("Number")
            .appendField("参数");
        this.appendValueInput("w")
            .setCheck("Number")
            .appendField("最小宽度");
        this.appendValueInput("h")
            .setCheck("Number")
            .appendField("最小高度");
        this.appendDummyInput()
            .appendField("待检测颜色")
            .appendField(new Blockly.FieldDropdown([["黑色", "Black"], ["白色", "White"], ["红色", "Red"], ["绿色", "Green"], ["蓝色", "Blue"], ["黄色", "Yellow"]]), "color");
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['haodaai_set_param_color'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("设置好搭智眼颜色识别");
        this.appendValueInput("index")
            .setCheck("Number")
            .appendField("参数");
        this.appendDummyInput()
            .appendField("ROI区域中心点");
        this.appendValueInput("x")
            .setCheck("Number")
            .appendField("横坐标");
        this.appendValueInput("y")
            .setCheck("Number")
            .appendField("纵坐标");
        this.appendValueInput("w")
            .setCheck("Number")
            .appendField("宽度");
        this.appendValueInput("h")
            .setCheck("Number")
            .appendField("高度");
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['haodaai_getresult'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("获取好搭智眼检测结果数量");
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['haodaai_getresult_buf'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("获取好搭智眼全部检测结果实际数据");
        this.appendValueInput("index")
            .setCheck("Number")
            .appendField("参数编号");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['haodaai_getqrcodevalue'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("获取好搭智眼二维码识别结果");
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['haodaai_20classes'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("好搭智眼物体识别结果为")
            .appendField(new Blockly.FieldDropdown([["飞机", "Airplane"], ["自行车", "Bicycle"], ["鸟", "Bird"], ["船", "Boat"], ["瓶子", "Bottle"], ["巴士", "Bus"], ["汽车", "Car"], ["猫", "Cat"], ["椅子", "Chair"], ["奶牛", "Cow"], ["桌子", "Table"], ["狗", "Dog"], ["马", "Horse"], ["摩托车", "MotorBike"], ["人", "Person"], ["植物", "Plant"], ["绵羊", "Sheep"], ["沙发", "Sofa"], ["火车", "Train"], ["显示器", "Monitor"]]), "class20");
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['haodaai_card'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("好搭智眼卡片识别结果为")
            .appendField(new Blockly.FieldDropdown([["前进", "Forward"], ["左", "Left"], ["右", "Right"], ["掉头", "TurnAround"], ["暂停", "Park"], ["绿灯", "GreenLight"], ["红灯", "RedLight"], ["速度40", "Speed40"], ["速度60", "Speed60"], ["速度80", "Speed80"], ["√", "Check"], ["×", "Cross"], ["圆圈", "Circle"], ["正方形", "Square"], ["三角形", "Triangle"], ["+", "Plus"], ["-", "Minus"], ["÷", "Divide"], ["=", "Equal"], ["0", "Zero"], ["1", "One"], ["2", "Two"], ["3", "Three"], ["4", "Four"], ["5", "Five"], ["6", "Six"], ["7", "Seven"], ["8", "Eight"], ["9", "Nine"], ["A", "A"], ["B", "B"], ["C", "C"], ["D", "D"], ["E", "E"], ["F", "F"], ["G", "G"], ["F", "F"], ["H", "H"], ["I", "I"], ["G", "G"], ["K", "K"], ["L", "L"], ["M", "M"], ["N", "N"], ["O", "O"], ["P", "P"], ["Q", "Q"], ["R", "R"], ["S", "S"], ["T", "T"], ["U", "U"], ["V", "V"], ["W", "W"], ["X", "X"], ["Y", "Y"], ["Z", "Z"]]), "card");
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['haodaai_begin'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("好搭智眼初始化");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['haodaai_getresult_buf_get1'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("好搭智眼获取检测结果的")
            .appendField(new Blockly.FieldDropdown([["横坐标", "1"], ["纵坐标", "2"], ["宽度", "3"], ["高度", "4"], ["标签", "5"]]), "info");
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['haodaai_getresult_buf_get2'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("好搭智眼获取颜色识别检测结果的")
            .appendField(new Blockly.FieldDropdown([["红色通道", "1"], ["绿色通道", "2"], ["蓝色通道", "3"], ["标签", "5"]]), "info");
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['haodaai_getresult_buf_get3'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("好搭智眼获取线条识别检测结果的")
            .appendField(new Blockly.FieldDropdown([["线条终点横坐标", "1"], ["线条终点纵坐标", "2"], ["线条起点横坐标", "3"], ["线条起点纵坐标", "4"], ["线条倾斜角度", "5"]]), "info");
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};

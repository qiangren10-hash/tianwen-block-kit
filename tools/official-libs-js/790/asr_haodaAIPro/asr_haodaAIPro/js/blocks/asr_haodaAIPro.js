Blockly.Blocks['haodaaipro_waitdevicereadyok'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("好搭智眼Pro等待上电完成");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['haodaaipro_visionbegin'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("好搭智眼Pro切换到")
            .appendField(new Blockly.FieldDropdown([["卡片识别算法", "kCardRecognizer"], ["物体识别算法", "kClassifier"], ["颜色识别算法", "kColorRecognizer"], ["人脸识别算法", "kFaceRecognizer"], ["标签识别算法", "kFindApriltags"], ["色块识别算法", "kFindBlobs"], ["二维码识别算法", "kFindQrcode"], ["运动物体监测算法", "kFindSport"], ["手部关键点算法", "kHandKeysDetection"], ["线条识别算法", "kLineTracking"], ["文字识别算法", "kOCR"], ["人体关键点算法", "kPoseDetection"], ["物体分类算法", "kSelfLearning"], ["相机", "kCamera"], ["自定义算法1", "kCustom1"], ["自定义算法2", "kCustom2"], ["自定义算法3", "kCustom3"], ["算法管理界面", "kLauncher"]]), "algorithm");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['haodaaipro_get_result'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("好搭智眼Pro获取")
            .appendField(new Blockly.FieldDropdown([["卡片识别", "1"], ["物体识别", "2"], ["颜色识别", "3"], ["人脸识别", "4"], ["标签识别", "5"], ["色块识别", "6"], ["二维码识别", "7"], ["运动物体监测", "8"], ["手部关键点", "9"], ["线条识别", "10"], ["文字识别", "11"], ["人体关键点", "12"], ["物体分类", "13"], ["自定义1", "14"], ["自定义2", "15"], ["自定义3", "16"]]), "algorithm")
            .appendField("算法的全部结果");
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['haodaaipro_get_result_num'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("获取识别结果个数");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['haodaaipro_card_recognizer_get'] = {
    init: function() {
        this.appendValueInput("index")
            .setCheck(null)
            .appendField("获取卡片识别算法第");
        this.appendDummyInput()
            .appendField("个结果的")
            .appendField(new Blockly.FieldDropdown([["中心点横坐标", "0"], ["中心点纵坐标", "1"], ["宽度", "2"], ["高度", "3"], ["标签", "4"]]), "type");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['haodaaipro_classifier_get'] = {
    init: function() {
        this.appendValueInput("index")
            .setCheck(null)
            .appendField("获取物体识别算法第");
        this.appendDummyInput()
            .appendField("个结果的")
            .appendField(new Blockly.FieldDropdown([["中心点横坐标", "0"], ["中心点纵坐标", "1"], ["宽度", "2"], ["高度", "3"], ["标签", "4"]]), "type");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['haodaaipro_color_recognizer_get'] = {
    init: function() {
        this.appendValueInput("index")
            .setCheck(null)
            .appendField("获取颜色识别算法第");
        this.appendDummyInput()
            .appendField("个结果的")
            .appendField(new Blockly.FieldDropdown([["红色通道值", "0"], ["绿色通道值", "1"], ["蓝色通道值", "2"], ["标签", "4"]]), "type");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['haodaaipro_face_recognizer_get'] = {
    init: function() {
        this.appendValueInput("index")
            .setCheck(null)
            .appendField("获取人脸识别算法第");
        this.appendDummyInput()
            .appendField("个结果的")
            .appendField(new Blockly.FieldDropdown([["中心点横坐标", "0"], ["中心点纵坐标", "1"], ["宽度", "2"], ["高度", "3"], ["标签", "4"]]), "type");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['haodaaipro_find_apriltags_get'] = {
    init: function() {
        this.appendValueInput("index")
            .setCheck(null)
            .appendField("获取标签识别算法第");
        this.appendDummyInput()
            .appendField("个结果的")
            .appendField(new Blockly.FieldDropdown([["中心点横坐标", "0"], ["中心点纵坐标", "1"], ["宽度", "2"], ["高度", "3"], ["标签", "4"]]), "type");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['haodaaipro_find_blobs_get'] = {
    init: function() {
        this.appendValueInput("index")
            .setCheck(null)
            .appendField("获取色块识别算法第");
        this.appendDummyInput()
            .appendField("个结果的")
            .appendField(new Blockly.FieldDropdown([["中心点横坐标", "0"], ["中心点纵坐标", "1"], ["宽度", "2"], ["高度", "3"], ["标签", "4"]]), "type");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['haodaaipro_find_qrcode_get'] = {
    init: function() {
        this.appendValueInput("index")
            .setCheck(null)
            .appendField("获取二维码识别算法第");
        this.appendDummyInput()
            .appendField("个结果的")
            .appendField(new Blockly.FieldDropdown([["中心点横坐标", "getStrValue_x("], ["中心点纵坐标", "getStrValue_y("], ["宽度", "getStrValue_w("], ["高度", "getStrValue_h("], ["数据", "getStrValue_str("]]), "type");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['haodaaipro_find_sport_get'] = {
    init: function() {
        this.appendValueInput("index")
            .setCheck(null)
            .appendField("获取运动物体监测算法第");
        this.appendDummyInput()
            .appendField("个结果的")
            .appendField(new Blockly.FieldDropdown([["中心点横坐标", "0"], ["中心点纵坐标", "1"], ["宽度", "2"], ["高度", "3"]]), "type");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['haodaaipro_hand_keys_detection_get'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("获取手部关键点算法结果到")
            .appendField(new Blockly.FieldTextInput("buf"), "buf");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['haodaaipro_line_tracking_get'] = {
    init: function() {
        this.appendValueInput("index")
            .setCheck(null)
            .appendField("获取线条识别算法第");
        this.appendDummyInput()
            .appendField("个结果的")
            .appendField(new Blockly.FieldDropdown([["终点横坐标", "0"], ["终点纵坐标", "1"], ["起点横坐标", "2"], ["起点纵坐标", "3"], ["旋转角度", "4"]]), "type");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['haodaaipro_ocr_get'] = {
    init: function() {
        this.appendValueInput("index")
            .setCheck(null)
            .appendField("获取文字识别算法第");
        this.appendDummyInput()
            .appendField("个结果的")
            .appendField(new Blockly.FieldDropdown([["中心点横坐标", "getStrValue_x("], ["中心点纵坐标", "getStrValue_y("], ["宽度", "getStrValue_w("], ["高度", "getStrValue_h("], ["数据", "getStrValue_str("]]), "type");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['haodaaipro_pose_detection_get'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("获取人体关键点算法结果到")
            .appendField(new Blockly.FieldTextInput("buf"), "buf");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['haodaaipro_self_learning_get'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("获取物体分类算法结果的")
            .appendField(new Blockly.FieldDropdown([["标签", "0,4"]]), "type");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['haodaaipro_face_recognizer_set'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("设置好搭智眼Pro人脸识别算法")
            .appendField(new Blockly.FieldDropdown([["删除所有人脸", "removeAllFace"], ["删除当前人脸", "removeOneFace"], ["学习当前人脸", "learnFace"]]), "type");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['haodaaipro_color_recognizer_set_num'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("设置好搭智眼Pro颜色识别算法参数个数")
            .appendField(new Blockly.FieldDropdown([["1", "1"], ["4", "4"], ["9", "9"], ["16", "16"], ["10", "10"], ["20", "20"], ["6", "6"], ["12", "12"]]), "num");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['haodaaipro_find_blobs_set_num'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("设置好搭智眼Pro色块识别算法参数个数")
            .appendField(new Blockly.FieldDropdown([["1", "1"], ["2", "2"], ["3", "3"], ["4", "4"], ["5", "5"], ["6", "6"]]), "num");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['haodaaipro_find_blobs_set'] = {
    init: function() {
        this.appendValueInput("index")
            .setCheck(null)
            .appendField("设置好搭智眼Pro色块检测 参数");
        this.appendDummyInput()
            .appendField("待检测颜色")
            .appendField(new Blockly.FieldDropdown([["黑色", "kColorBlack"], ["白色", "kColorWhite"], ["红色", "kColorRed"], ["绿色", "kColorGreen"], ["蓝色", "kColorBlue"], ["黄色", "kColorYellow"]]), "type");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['haodaaipro_color_recognizer_set'] = {
    init: function() {
        this.appendValueInput("index")
            .setCheck(null)
            .appendField("设置好搭智眼Pro颜色识别 参数");
        this.appendValueInput("_x")
            .setCheck(null)
            .appendField("ROI区域中心点 横坐标");
        this.appendValueInput("_y")
            .setCheck(null)
            .appendField("纵坐标");
        this.appendValueInput("_width")
            .setCheck(null)
            .appendField("宽度");
        this.appendValueInput("_height")
            .setCheck(null)
            .appendField("高度");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['haodaaipro_classifier_enum'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("好搭智眼Pro物体识别结果为")
            .appendField(new Blockly.FieldDropdown([["人", "1"], ["自行车", "2"], ["车", "3"], ["摩托车", "4"], ["飞机", "5"], ["公共汽车", "6"], ["火车", "7"], ["卡车", "8"], ["船", "9"], ["红绿灯", "10"], ["消防栓", "11"], ["停车标志", "12"], ["停车场计时器", "13"], ["长椅", "14"], ["鸟", "15"], ["猫", "16"], ["狗", "17"], ["马", "18"], ["羊", "19"], ["牛", "20"], ["大象", "21"], ["熊", "22"], ["斑马", "23"], ["长颈鹿", "24"], ["背包", "25"], ["伞", "26"], ["手提包", "27"], ["领带", "28"], ["行李箱", "29"], ["飞盘", "30"], ["滑雪", "31"], ["滑雪板", "32"], ["运动球类", "33"], ["风筝", "34"], ["棒球棒", "35"], ["棒球手套", "36"], ["滑板", "37"], ["冲浪板", "38"], ["网球拍", "39"], ["瓶子", "40"], ["酒杯", "41"], ["杯子", "42"], ["叉子", "43"], ["刀子", "44"], ["勺子", "45"], ["碗", "46"], ["香蕉", "47"], ["苹果", "48"], ["三明治", "49"], ["橙子", "50"], ["西兰花", "51"], ["胡萝卜", "52"], ["热狗", "53"], ["披萨", "54"], ["甜甜圈", "55"], ["蛋糕", "56"], ["椅子", "57"], ["沙发", "58"], ["盆栽", "59"], ["床", "60"], ["餐桌", "61"], ["厕所", "62"], ["电视", "63"], ["移动PC", "64"], ["鼠标", "65"], ["遥控", "66"], ["键盘", "67"], ["手机", "68"], ["微波炉", "69"], ["烤箱", "70"], ["烤面包机", "71"], ["水槽", "72"], ["冰箱", "73"], ["书", "74"], ["时钟", "75"], ["花瓶", "76"], ["剪刀", "77"], ["泰迪熊", "78"], ["吹风机", "79"], ["牙刷", "80"]]), "type");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['haodaaipro_card_recognizer_enum'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("好搭智眼Pro卡片识别结果为")
            .appendField(new Blockly.FieldDropdown([["A", "1"], ["B", "2"], ["C", "3"], ["D", "4"], ["0", "5"], ["1", "6"], ["2", "7"], ["3", "8"], ["4", "9"], ["5", "10"], ["6", "11"], ["7", "12"], ["8", "13"], ["9", "14"], ["速度40", "15"], ["速度60", "16"], ["速度80", "17"], ["停车场", "18"], ["红灯", "19"], ["绿灯", "20"], ["暂停", "21"], ["左转", "22"], ["右转", "23"], ["掉头", "24"], ["前进", "25"], ["三角形", "26"], ["圆形", "27"], ["正方形", "28"], ["对号", "29"], ["叉号", "30"]]), "type");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['haodaaipro_color_recognizer_enum'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("好搭智眼Pro颜色识别结果为")
            .appendField(new Blockly.FieldDropdown([["黑色", "1"], ["白色", "2"], ["红色", "3"], ["绿色", "4"], ["蓝色", "5"], ["黄色", "6"]]), "type");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['haodaaipro_init_soft_iic'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("好搭智眼Pro初始化");
        this.appendValueInput("sda")
            .setCheck("Number")
            .appendField("SDA");
        this.appendValueInput("scl")
            .setCheck("Number")
            .appendField("SCL");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['haodaaipro_custom_get'] = {
    init: function() {
        this.appendValueInput("index")
            .setCheck(null)
            .appendField("获取自定义算法第");
        this.appendDummyInput()
            .appendField("个结果的")
            .appendField(new Blockly.FieldDropdown([["中心点横坐标", "0"], ["中心点纵坐标", "1"], ["宽度", "2"], ["高度", "3"], ["标签", "4"]]), "type");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};

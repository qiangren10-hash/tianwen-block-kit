Blockly.Arduino['rgbw_qingchu2'] = function(block) {
    var value_rgbw_qingchu2 = Blockly.Arduino.valueToCode(block, 'rgbw_qingchu2', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = "rgbw_qingchu2(" + value_rgbw_qingchu2 + ");//清除第" + value_rgbw_qingchu2 + "个RGBW颜色" + "\n";
    return code;
};
Blockly.Arduino['rgbw_qingchu1'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    var code = "rgbw_qingchu1();//清除RGBW颜色" + "\n";
    return code;
};
Blockly.Arduino['stc8_rgbw_rainbow'] = function(block) {
    var value_wheelpos = Blockly.Arduino.valueToCode(block, 'WheelPos', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = "rgbw_rainbow(" + value_wheelpos + ");//呼吸灯效果" + "\n";
    return code;
};
Blockly.Arduino['stc8_rgbw_rainbowcycle'] = function(block) {
    var value_wheelpos = Blockly.Arduino.valueToCode(block, 'WheelPos', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = "rgbw_rainbowCycle(" + value_wheelpos + ");//流光溢彩" + "\n";
    return code;
};
Blockly.Arduino['stc8_rgbw_qingchu'] = function(block) {
    var value_x = Blockly.Arduino.valueToCode(block, 'X', Blockly.Arduino.ORDER_ATOMIC);
    var value_y = Blockly.Arduino.valueToCode(block, 'Y', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = "rgbw_qingchu(" + value_x + "," + value_y + ");" + "\n";
    return code;
};
Blockly.Arduino['stc8_rgbw_setbrightness'] = function(block) {
    var value_liangdu = Blockly.Arduino.valueToCode(block, 'liangdu', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = "rgbw_setBrightness(" + value_liangdu + ");" + "//设置LED亮度为" + value_liangdu + "\n";
    return code;
};
Blockly.Arduino['rgbw_show'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    var code = "rgbw_show();//更新RGBW显示" + "\n";
    return code;
};
Blockly.Arduino['stc8_rgbwint'] = function(block) {
    var value_pin = Blockly.Arduino.valueToCode(block, 'PIN', Blockly.Arduino.ORDER_ATOMIC);
    var value_num = Blockly.Arduino.valueToCode(block, 'NUM', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['define_' + "RGBW_PIN " + value_pin + "//设置" + value_pin + "为RGB灯的引脚"] = '#define ' + "RGBW_PIN " + value_pin + "//设置" + value_pin + "为RGB灯的引脚"
    Blockly.Arduino.definitions_['define_' + "RGBW_NUMLEDS " + value_num + "//设置灯珠数量"] = '#define ' + "RGBW_NUMLEDS " + value_num + "//设置灯珠数量"
    var value_pin_port = value_pin.slice(0, 2);
    var value_pin_pin = 0x01 << value_pin.slice(3);
    if (value_pin_pin < 0x10) {
        value_pin_pin = "0x0" + value_pin_pin.toString(16);
    } else {
        value_pin_pin = "0x" + value_pin_pin.toString(16);
    }
    Blockly.Arduino.definitions_['define_RGBW_PIN_MODE '] = '#define RGBW_PIN_MODE  {' + value_pin_port + 'M1&=~' + value_pin_pin + ';' + value_pin_port + 'M0|=' + value_pin_pin + ';} //推挽输出'
    Blockly.Arduino.definitions_['include_' + "mylib/rgbw.h"] = '#include "' + "mylib/rgbw.h" + '"'
    var code = "rgbw_init();" + "//初始化RGBW" + "\n";
    return code;
};
Blockly.Arduino['stc8_rgbw_set_color'] = function(block) {
    var value_num = Blockly.Arduino.valueToCode(block, 'NUM', Blockly.Arduino.ORDER_ATOMIC);
    var value_r = Blockly.Arduino.valueToCode(block, 'R', Blockly.Arduino.ORDER_ATOMIC);
    var value_g = Blockly.Arduino.valueToCode(block, 'G', Blockly.Arduino.ORDER_ATOMIC);
    var value_b = Blockly.Arduino.valueToCode(block, 'B', Blockly.Arduino.ORDER_ATOMIC);
    var value_w = Blockly.Arduino.valueToCode(block, 'W', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = "rgbw_set_color" + "(" + value_num + "," + value_r + "," + value_g + "," + value_b + "," + value_w + ")" + ";" + "//写入第几个灯颜色" + "\n";
    return code;
};
Blockly.Arduino['rgbw_show'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    var code = "rgbw_show();//更新RGBW显示" + "\n";
    return code;
};

Blockly.Arduino['stc8_ledhvs'] = function(block) {
    var value_mun = Blockly.Arduino.valueToCode(block, 'mun', Blockly.Arduino.ORDER_ATOMIC);
    var value_h = Blockly.Arduino.valueToCode(block, 'h', Blockly.Arduino.ORDER_ATOMIC);
    var value_s = Blockly.Arduino.valueToCode(block, 's', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = 'led_hvs(' + value_h + ',' + value_s + ',' + value_mun + ');' + '\n';
    return code;
};
Blockly.Arduino['stc8_led_flag'] = function(block) {
    var dropdown_flag = block.getFieldValue('flag');
    // TODO: Assemble Arduino into code variable.
    var code = 'led_flag(' + dropdown_flag + ');//标志位用来退出流光溢彩和呼吸灯。0 运行 1 退出' + '\n';
    return code;
};
Blockly.Arduino['stc8_led_qingchu2'] = function(block) {
    var value_led_qingchu2 = Blockly.Arduino.valueToCode(block, 'led_qingchu2', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = 'led_qingchu2(' + value_led_qingchu2 + ');//清除第' + value_led_qingchu2 + '个LED颜色' + '\n';
    return code;
};
Blockly.Arduino['stc8_led_qingchu1'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    var code = 'led_qingchu1();//清除LED颜色' + '\n';
    return code;
};
Blockly.Arduino['stc8_led_rainbow'] = function(block) {
    var value_wheelpos = Blockly.Arduino.valueToCode(block, 'WheelPos', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = 'led_rainbow(' + '255-' + value_wheelpos + ');//呼吸灯效果' + '\n';
    return code;
};
Blockly.Arduino['stc8_led_rainbowcycle'] = function(block) {
    var value_wheelpos = Blockly.Arduino.valueToCode(block, 'WheelPos', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = 'led_rainbowCycle(' + '255-' + value_wheelpos + ');//流光溢彩' + '\n';
    return code;
};
Blockly.Arduino['stc8_led_qingchu'] = function(block) {
    var value_x = Blockly.Arduino.valueToCode(block, 'X', Blockly.Arduino.ORDER_ATOMIC);
    var value_y = Blockly.Arduino.valueToCode(block, 'Y', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = 'led_qingchu(' + value_x + ',' + value_y + ');' + '\n';
    return code;
};
Blockly.Arduino['stc8_led_setbrightness'] = function(block) {
    var value_liangdu = Blockly.Arduino.valueToCode(block, 'liangdu', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = 'led_setBrightness(' + value_liangdu + ');' + '//设置LED亮度为' + value_liangdu + '\n';
    return code;
};
Blockly.Arduino['stc8_led_show'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    var code = 'led_show();//更新LED显示' + '\n';
    return code;
};
Blockly.Arduino['stc8_led_init'] = function(block) {
    var dropdown_ledluoji = block.getFieldValue('ledluoji');
    var value_pin = Blockly.Arduino.valueToCode(block, 'PIN', Blockly.Arduino.ORDER_ATOMIC);
    var value_num = Blockly.Arduino.valueToCode(block, 'NUM', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['define_' + 'led_luoji' + '   ' + dropdown_ledluoji] = '#define ' + 'led_luoji' + '   ' + dropdown_ledluoji
    Blockly.Arduino.setups_['led_init_);' + '__初始化'] = 'led_init();' + '//初始化'
    Blockly.Arduino.definitions_['define_' + 'led_PIN' + '   ' + value_pin + '__设置' + value_pin + '为LED的引脚'] = '#define ' + 'led_PIN' + '   ' + value_pin + '//设置' + value_pin + '为LED的引脚'
    Blockly.Arduino.definitions_['define_' + 'led_NUMLEDS' + '   ' + value_num + '__设置灯珠数量'] = '#define ' + 'led_NUMLEDS' + '   ' + value_num + '//设置灯珠数量'
    var value_pin_port = value_pin.slice(0, 2);
    var value_pin_pin = 0x01 << value_pin.slice(3);
    if (value_pin_pin < 0x10) {
        value_pin_pin = '0x0' + value_pin_pin.toString(16);
    } else {
        value_pin_pin = '0x' + value_pin_pin.toString(16);
    }
    Blockly.Arduino.definitions_['define_led_PIN_MODE'] = '#define led_PIN_MODE {' + value_pin_port + 'M1&=~' + value_pin_pin + ';' + value_pin_port + 'M0|=' + value_pin_pin + ';} //' + value_pin + '推挽输出'
    Blockly.Arduino.definitions_['include_' + 'mylib/LED_WS'] = '#include "' + 'mylib/LED_WS.h' + '"'
    return '';
};
Blockly.Arduino['stc8_led_set_color'] = function(block) {
    var value_num = Blockly.Arduino.valueToCode(block, 'NUM', Blockly.Arduino.ORDER_ATOMIC);
    var value_r = Blockly.Arduino.valueToCode(block, 'R', Blockly.Arduino.ORDER_ATOMIC);
    var value_g = Blockly.Arduino.valueToCode(block, 'G', Blockly.Arduino.ORDER_ATOMIC);
    var value_b = Blockly.Arduino.valueToCode(block, 'B', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = 'led_set_color' + '(' + value_num + ',' + value_r + ',' + value_g + ',' + value_b + ',0);//写入第几个LED颜色' + '\n';
    return code;
};
Blockly.Arduino['stc8_led_set_w'] = function(block) {
    var value_num = Blockly.Arduino.valueToCode(block, 'NUM', Blockly.Arduino.ORDER_ATOMIC);
    var value_w = Blockly.Arduino.valueToCode(block, 'W', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = 'led_set_color' + '(' + value_num + ',0,0,0,' + value_w + ');' + '//写入第几个LED暖色' + '\n';
    return code;
};

Blockly.Arduino['ws2025li'] = function(block) {
    var value_rgb_yj = Blockly.Arduino.valueToCode(block, 'RGB_YJ', Blockly.Arduino.ORDER_ATOMIC);
    var value_rgb_ds = Blockly.Arduino.valueToCode(block, 'RGB_DS', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['define_' + 'RGB_YJ ' + value_rgb_yj] = '#define ' + 'RGB_YJ ' + value_rgb_yj
    Blockly.Arduino.definitions_['define_' + 'RGB_DS ' + value_rgb_ds] = '#define ' + 'RGB_DS ' + value_rgb_ds
    Blockly.Arduino.definitions_['include_' + 'lib_ws2812liku'] = '#include "' + 'lib/ws2812liku.h' + '"'
    return '';
};
Blockly.Arduino['ws2025sendli'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    var code = 'rgb_send();' + '\n';
    return code;
};
Blockly.Arduino['ws2025qlli'] = function(block) {
    var value_kaiq = Blockly.Arduino.valueToCode(block, 'KAIQ', Blockly.Arduino.ORDER_ATOMIC);
    var value_jieq = Blockly.Arduino.valueToCode(block, 'JIEQ', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = 'qingling( ' + value_kaiq + ', ' + value_jieq + ');\n';
    return code;
};
Blockly.Arduino['ws2025fuzhili'] = function(block) {
    var value_rgb_num = Blockly.Arduino.valueToCode(block, 'RGB_NUM', Blockly.Arduino.ORDER_ATOMIC);
    var value_rgb_g = Blockly.Arduino.valueToCode(block, 'RGB_G', Blockly.Arduino.ORDER_ATOMIC);
    var value_rgb_r = Blockly.Arduino.valueToCode(block, 'RGB_R', Blockly.Arduino.ORDER_ATOMIC);
    var value_rgb_b = Blockly.Arduino.valueToCode(block, 'RGB_B', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = 'rgb_fuzhi(' + value_rgb_num + ',' +value_rgb_g + ',' + value_rgb_r + ',' + value_rgb_b + ');\n';
    return code;
};
Blockly.Arduino['ws2025rgbhsvli'] = function(block) {
    var value_hsv_g = Blockly.Arduino.valueToCode(block, 'HSV_G', Blockly.Arduino.ORDER_ATOMIC);
    var value_hsv_r = Blockly.Arduino.valueToCode(block, 'HSV_R', Blockly.Arduino.ORDER_ATOMIC);
    var value_hsv_b = Blockly.Arduino.valueToCode(block, 'HSV_B', Blockly.Arduino.ORDER_ATOMIC);
    var value_hsv_v = Blockly.Arduino.valueToCode(block, 'HSV_V', Blockly.Arduino.ORDER_ATOMIC);
    var value_hsv_num = Blockly.Arduino.valueToCode(block, 'HSV_NUM', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = 'RGBhsv(' + value_hsv_g + ',' +value_hsv_r + ',' + value_hsv_b + ',' + value_hsv_v + ',' + value_hsv_num + ');\n';
    return code;
};
Blockly.Arduino['ws2025jianbianli'] = function(block) {
    var value_du0 = Blockly.Arduino.valueToCode(block, 'DU0', Blockly.Arduino.ORDER_ATOMIC);
    var value_du1 = Blockly.Arduino.valueToCode(block, 'DU1', Blockly.Arduino.ORDER_ATOMIC);
    var value_kai = Blockly.Arduino.valueToCode(block, 'KAI', Blockly.Arduino.ORDER_ATOMIC);
    var value_zhongshu = Blockly.Arduino.valueToCode(block, 'ZHONGSHU', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = 'jianbian(' + value_du0 + ',' +value_du1 + ',' + value_kai + ',' + value_zhongshu + ');\n';
    return code;
};
Blockly.Arduino['ws2025xunhuanli'] = function(block) {
    var value_deng1 = Blockly.Arduino.valueToCode(block, 'DENG1', Blockly.Arduino.ORDER_ATOMIC);
    var value_deng2 = Blockly.Arduino.valueToCode(block, 'DENG2', Blockly.Arduino.ORDER_ATOMIC);
    var value_tx = Blockly.Arduino.valueToCode(block, 'TX', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = 'xunhuan(' + value_deng1 + ',' +value_deng2 + ',' +value_tx + ');\n';
    return code;
};

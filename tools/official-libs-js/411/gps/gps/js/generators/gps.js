Blockly.Arduino['gps_read_jw'] = function(block) {
    var dropdown_jingweidu = block.getFieldValue('jingweidu');
    // TODO: Assemble Arduino into code variable.
    var code = dropdown_jingweidu;
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['xyzfangxiang'] = function(block) {
    var dropdown_shdg = block.getFieldValue('shdg');
    // TODO: Assemble Arduino into code variable.
    var code = dropdown_shdg;
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['gps_init'] = function(block) {
    var dropdown_gps_uart = block.getFieldValue('gps_uart');
    var dropdown_duuart = block.getFieldValue('duuart');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['define_' + dropdown_duuart] = '#define ' + dropdown_duuart
    Blockly.Arduino.definitions_['include_' + 'lib_UART'] = '#include "' + 'lib/UART.h' + '"'
    Blockly.Arduino.definitions_['include_' + 'myLib_gps'] = '#include "' + 'myLib/gps.h' + '"'
    Blockly.Arduino.setups_[dropdown_gps_uart] = dropdown_gps_uart
    var code = 'gpsmain();\n' + '\n';
    return code;
};
Blockly.Arduino['gps_read_usr'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    var code = 'gps_zhongduan();' + '\n';
    return code;
};
Blockly.Arduino['gps_read_shijian'] = function(block) {
    var dropdown_shijian = block.getFieldValue('shijian');
    // TODO: Assemble Arduino into code variable.
    var code = dropdown_shijian;
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['gps_read_numb'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    var code = 'weixingshu';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['jwfanx'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    var code = 'gpfangxiang';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['gp_whileok'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    var code = 'gpswhiles();' + '\n';
    return code;
};
Blockly.Arduino['gps_gd'] = function(block) {
    var dropdown_g_gaodu = block.getFieldValue('g_gaodu');
    // TODO: Assemble Arduino into code variable.
    var code = dropdown_g_gaodu;
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['gps_shuomingshu_dxnb'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    return '';
};

Blockly.Arduino['liquidcrysta_clear_ch'] = function(block) {
    var value_rs = Blockly.Arduino.valueToCode(block, 'RS', Blockly.Arduino.ORDER_ATOMIC);
    var value_rw = Blockly.Arduino.valueToCode(block, 'RW', Blockly.Arduino.ORDER_ATOMIC);
    var value_e = Blockly.Arduino.valueToCode(block, 'E', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_CH32V_LCD1602'] = '#include "' + 'myLib/CH32V_LCD1602.h' + '"'
    var code = 'CH32V_LCD1602_' + value_rs + '_' + value_rw + '_' + value_e + '.clear();\n';
    return code;
};
Blockly.Arduino['liquidcrysta_init_ch'] = function(block) {
    var value_rs = Blockly.Arduino.valueToCode(block, 'RS', Blockly.Arduino.ORDER_ATOMIC);
    var value_rw = Blockly.Arduino.valueToCode(block, 'RW', Blockly.Arduino.ORDER_ATOMIC);
    var value_e = Blockly.Arduino.valueToCode(block, 'E', Blockly.Arduino.ORDER_ATOMIC);
    var dropdown_data = block.getFieldValue('DATA');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_CH32V_LCD1602'] = '#include "' + 'myLib/CH32V_LCD1602.h' + '"'
    Blockly.Arduino.definitions_['define_' + 'LCD1602_Data_gpio ' + dropdown_data] = '#define ' + 'LCD1602_Data_gpio ' + dropdown_data
    Blockly.Arduino.definitions_['var_declare_' + 'CH32V_LCD1602 CH32V_LCD1602_' + value_rs  + '_' + value_rw + '_' + value_e + '_' + value_rs  + '_' + value_rw + '_' + value_e + ');\n'] = 'CH32V_LCD1602 CH32V_LCD1602_' + value_rs  + '_' + value_rw + '_' + value_e + '(' + value_rs  + ',' + value_rw + ',' + value_e + ');\n'
    var code = 'CH32V_LCD1602_' + value_rs + '_' + value_rw + '_' + value_e + '.init();\n';
    return code;
};
Blockly.Arduino['liquidcrysta_show_char_ch'] = function(block) {
    var value_char = Blockly.Arduino.valueToCode(block, 'char', Blockly.Arduino.ORDER_ATOMIC);
    var value_rs = Blockly.Arduino.valueToCode(block, 'RS', Blockly.Arduino.ORDER_ATOMIC);
    var value_rw = Blockly.Arduino.valueToCode(block, 'RW', Blockly.Arduino.ORDER_ATOMIC);
    var value_e = Blockly.Arduino.valueToCode(block, 'E', Blockly.Arduino.ORDER_ATOMIC);
    var value_x = Blockly.Arduino.valueToCode(block, 'x', Blockly.Arduino.ORDER_ATOMIC);
    var value_y = Blockly.Arduino.valueToCode(block, 'y', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_CH32V_LCD1602'] = '#include "' + 'myLib/CH32V_LCD1602.h' + '"'
    var code = 'CH32V_LCD1602_' + value_rs + '_' + value_rw + '_' + value_e + '.show_char(' + value_x + ',' + value_y +','+ value_char + ');\n';
    return code;
};
Blockly.Arduino['liquidcrysta_show_string_ch'] = function(block) {
    var value_string = Blockly.Arduino.valueToCode(block, 'string', Blockly.Arduino.ORDER_ATOMIC);
    var value_rs = Blockly.Arduino.valueToCode(block, 'RS', Blockly.Arduino.ORDER_ATOMIC);
    var value_rw = Blockly.Arduino.valueToCode(block, 'RW', Blockly.Arduino.ORDER_ATOMIC);
    var value_e = Blockly.Arduino.valueToCode(block, 'E', Blockly.Arduino.ORDER_ATOMIC);
    var value_x = Blockly.Arduino.valueToCode(block, 'x', Blockly.Arduino.ORDER_ATOMIC);
    var value_y = Blockly.Arduino.valueToCode(block, 'y', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_CH32V_LCD1602'] = '#include "' + 'myLib/CH32V_LCD1602.h' + '"'
    var code = 'CH32V_LCD1602_' + value_rs + '_' + value_rw + '_' + value_e + '.show_string(' + value_x + ',' + value_y +','+ value_string + ');\n';
    return code;
};
Blockly.Arduino['liquidcrysta_show_num_ch'] = function(block) {
    var value_num = Blockly.Arduino.valueToCode(block, 'num', Blockly.Arduino.ORDER_ATOMIC);
    var value_rs = Blockly.Arduino.valueToCode(block, 'RS', Blockly.Arduino.ORDER_ATOMIC);
    var value_rw = Blockly.Arduino.valueToCode(block, 'RW', Blockly.Arduino.ORDER_ATOMIC);
    var value_e = Blockly.Arduino.valueToCode(block, 'E', Blockly.Arduino.ORDER_ATOMIC);
    var value_x = Blockly.Arduino.valueToCode(block, 'x', Blockly.Arduino.ORDER_ATOMIC);
    var value_y = Blockly.Arduino.valueToCode(block, 'y', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_CH32V_LCD1602'] = '#include "' + 'myLib/CH32V_LCD1602.h' + '"'
    var code = 'CH32V_LCD1602_' + value_rs + '_' + value_rw + '_' + value_e + '.show_num(' + value_x + ',' + value_y +','+ value_num + ');\n';
    return code;
};
Blockly.Arduino['liquidcrysta_show_float_ch'] = function(block) {
    var value_num = Blockly.Arduino.valueToCode(block, 'num', Blockly.Arduino.ORDER_ATOMIC);
    var value_rs = Blockly.Arduino.valueToCode(block, 'RS', Blockly.Arduino.ORDER_ATOMIC);
    var value_rw = Blockly.Arduino.valueToCode(block, 'RW', Blockly.Arduino.ORDER_ATOMIC);
    var value_e = Blockly.Arduino.valueToCode(block, 'E', Blockly.Arduino.ORDER_ATOMIC);
    var dropdown_precision = block.getFieldValue('precision');
    var value_x = Blockly.Arduino.valueToCode(block, 'x', Blockly.Arduino.ORDER_ATOMIC);
    var value_y = Blockly.Arduino.valueToCode(block, 'y', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_CH32V_LCD1602'] = '#include "' + 'myLib/CH32V_LCD1602.h' + '"'
    var code = 'CH32V_LCD1602_' + value_rs + '_' + value_rw + '_' + value_e + '.show_float(' + value_x + ',' + value_y +','+ value_num +','+ dropdown_precision + ');\n';
    return code;
};

Blockly.Arduino['tm1650_begin'] = function(block) {
    var value_sda = Blockly.Arduino.valueToCode(block, 'SDA', Blockly.Arduino.ORDER_ATOMIC);
    var value_scl = Blockly.Arduino.valueToCode(block, 'SCL', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_CH32V_TM1650'] = '#include "' + 'myLib/CH32V_TM1650.h' + '"'
    Blockly.Arduino.definitions_['var_declare_' + 'TM1650 tm1650_' + value_sda + '_' + value_scl + '_' + value_sda + '_ ' + value_scl + ''] = 'TM1650 tm1650_' + value_sda + '_' + value_scl + '(' + value_sda + ', ' + value_scl + ');'
    var code = 'tm1650_' + value_sda + '_' + value_scl + '.begin();' + '\n';
    return code;
};
Blockly.Arduino['digitnums'] = function(block) {
    var dropdown_pin = block.getFieldValue('PIN');
    // TODO: Assemble Arduino into code variable.
    var code = dropdown_pin;
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['math_number_bit'] = function(block) {
    var dropdown_pin = block.getFieldValue('PIN');
    // TODO: Assemble Arduino into code variable.
    var code = dropdown_pin;
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['inout_onoff'] = function(block) {
    var dropdown_pin = block.getFieldValue('PIN');
    // TODO: Assemble Arduino into code variable.
    var code = dropdown_pin;
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['tm1650_display_time'] = function(block) {
    var value_sda = Blockly.Arduino.valueToCode(block, 'SDA', Blockly.Arduino.ORDER_ATOMIC);
    var value_scl = Blockly.Arduino.valueToCode(block, 'SCL', Blockly.Arduino.ORDER_ATOMIC);
    var value_m = Blockly.Arduino.valueToCode(block, 'm', Blockly.Arduino.ORDER_ATOMIC);
    var value_s = Blockly.Arduino.valueToCode(block, 's', Blockly.Arduino.ORDER_ATOMIC);
    var value_point = Blockly.Arduino.valueToCode(block, 'point', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_CH32V_TM1650'] = '#include "' + 'myLib/CH32V_TM1650.h' + '"'
    var code = 'tm1650_' + value_sda + '_' + value_scl + '.display_time(' + value_m + ', ' + value_s + ', ' + value_point + ');' + '\n';
    return code;
};
Blockly.Arduino['tm1650_display_num'] = function(block) {
    var value_sda = Blockly.Arduino.valueToCode(block, 'SDA', Blockly.Arduino.ORDER_ATOMIC);
    var value_scl = Blockly.Arduino.valueToCode(block, 'SCL', Blockly.Arduino.ORDER_ATOMIC);
    var value_num = Blockly.Arduino.valueToCode(block, 'num', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_CH32V_TM1650'] = '#include "' + 'myLib/CH32V_TM1650.h' + '"'
    var code = 'tm1650_' + value_sda + '_' + value_scl + '.display_num(' + value_num + ');' + '\n';
    return code;
};
Blockly.Arduino['tm1650_display_bit'] = function(block) {
    var value_sda = Blockly.Arduino.valueToCode(block, 'SDA', Blockly.Arduino.ORDER_ATOMIC);
    var value_scl = Blockly.Arduino.valueToCode(block, 'SCL', Blockly.Arduino.ORDER_ATOMIC);
    var value_bit = Blockly.Arduino.valueToCode(block, 'bit', Blockly.Arduino.ORDER_ATOMIC);
    var value_num = Blockly.Arduino.valueToCode(block, 'num', Blockly.Arduino.ORDER_ATOMIC);
    var value_point = Blockly.Arduino.valueToCode(block, 'point', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_CH32V_TM1650'] = '#include "' + 'myLib/CH32V_TM1650.h' + '"'
    var code = 'tm1650_' + value_sda + '_' + value_scl + '.display_bit(' + value_num + ', (' + value_bit + '-1), ' + value_point + ');' + '\n';
    return code;
};
Blockly.Arduino['tm1650_clear'] = function(block) {
    var value_sda = Blockly.Arduino.valueToCode(block, 'SDA', Blockly.Arduino.ORDER_ATOMIC);
    var value_scl = Blockly.Arduino.valueToCode(block, 'SCL', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_CH32V_TM1650'] = '#include "' + 'myLib/CH32V_TM1650.h' + '"'
    var code = 'tm1650_' + value_sda + '_' + value_scl + '.clear();' + '\n';
    return code;
};
Blockly.Arduino['tm1650_display_float'] = function(block) {
    var value_sda = Blockly.Arduino.valueToCode(block, 'SDA', Blockly.Arduino.ORDER_ATOMIC);
    var value_scl = Blockly.Arduino.valueToCode(block, 'SCL', Blockly.Arduino.ORDER_ATOMIC);
    var value_num = Blockly.Arduino.valueToCode(block, 'num', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_CH32V_TM1650'] = '#include "' + 'myLib/CH32V_TM1650.h' + '"'
    var code = 'tm1650_' + value_sda + '_' + value_scl + '.display_float(' + value_num + ');' + '\n';
    return code;
};

Blockly.Arduino['setbrightness'] = function(block) {
    var value_sda = Blockly.Arduino.valueToCode(block, 'SDA', Blockly.Arduino.ORDER_ATOMIC);
    var value_scl = Blockly.Arduino.valueToCode(block, 'SCL', Blockly.Arduino.ORDER_ATOMIC);
    var value_level = Blockly.Arduino.valueToCode(block, 'level', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = 'tm1637_' + value_sda + '_' + value_scl + '.SetBrightness(' + value_level + ');' + '\n';
    return code;
};
Blockly.Arduino['tm1637_begin'] = function(block) {
    var value_sda = Blockly.Arduino.valueToCode(block, 'SDA', Blockly.Arduino.ORDER_ATOMIC);
    var value_scl = Blockly.Arduino.valueToCode(block, 'SCL', Blockly.Arduino.ORDER_ATOMIC);
    var value_brightness = Blockly.Arduino.valueToCode(block, 'brightness', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_asr_tm1637'] = '#include "' + 'myLib/asr_tm1637.h' + '"'
    Blockly.Arduino.definitions_['var_declare_' + 'TM1637 tm1637_' + value_sda + '_' + value_scl + '_' + value_sda + '_ ' + value_scl + ''] = 'TM1637 tm1637_' + value_sda + '_' + value_scl + '(' + value_sda + ', ' + value_scl + ');'
    var code = 'tm1637_' + value_sda + '_' + value_scl + '.begin(' + value_brightness + ');' + '\n';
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
Blockly.Arduino['tm1637_display_time'] = function(block) {
    var value_sda = Blockly.Arduino.valueToCode(block, 'SDA', Blockly.Arduino.ORDER_ATOMIC);
    var value_scl = Blockly.Arduino.valueToCode(block, 'SCL', Blockly.Arduino.ORDER_ATOMIC);
    var value_m = Blockly.Arduino.valueToCode(block, 'm', Blockly.Arduino.ORDER_ATOMIC);
    var value_s = Blockly.Arduino.valueToCode(block, 's', Blockly.Arduino.ORDER_ATOMIC);
    var value_point = Blockly.Arduino.valueToCode(block, 'point', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_asr_tm1637'] = '#include "' + 'myLib/asr_tm1637.h' + '"'
    Blockly.Arduino.definitions_['var_declare_' + 'TM1637 tm1637_' + value_sda + '_' + value_scl + '_' + value_sda + '_ ' + value_scl + ''] = 'TM1637 tm1637_' + value_sda + '_' + value_scl + '(' + value_sda + ', ' + value_scl + ');'
    var code = 'tm1637_' + value_sda + '_' + value_scl + '.display_time(' + value_m + ', ' + value_s + ', ' + value_point + ');' + '\n';
    return code;
};
Blockly.Arduino['tm1637_display_num'] = function(block) {
    var value_sda = Blockly.Arduino.valueToCode(block, 'SDA', Blockly.Arduino.ORDER_ATOMIC);
    var value_scl = Blockly.Arduino.valueToCode(block, 'SCL', Blockly.Arduino.ORDER_ATOMIC);
    var value_num = Blockly.Arduino.valueToCode(block, 'num', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_asr_tm1637'] = '#include "' + 'myLib/asr_tm1637.h' + '"'
    Blockly.Arduino.definitions_['var_declare_' + 'TM1637 tm1637_' + value_sda + '_' + value_scl + '_' + value_sda + '_ ' + value_scl + ''] = 'TM1637 tm1637_' + value_sda + '_' + value_scl + '(' + value_sda + ', ' + value_scl + ');'
    var code = 'tm1637_' + value_sda + '_' + value_scl + '.display_num(' + value_num + ');' + '\n';
    return code;
};
Blockly.Arduino['tm1637_display_bit'] = function(block) {
    var value_sda = Blockly.Arduino.valueToCode(block, 'SDA', Blockly.Arduino.ORDER_ATOMIC);
    var value_scl = Blockly.Arduino.valueToCode(block, 'SCL', Blockly.Arduino.ORDER_ATOMIC);
    var value_bit = Blockly.Arduino.valueToCode(block, 'bit', Blockly.Arduino.ORDER_ATOMIC);
    var value_num = Blockly.Arduino.valueToCode(block, 'num', Blockly.Arduino.ORDER_ATOMIC);
    var value_point = Blockly.Arduino.valueToCode(block, 'point', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib/asr_tm1637'] = '#include "' + 'myLib/asr_tm1637.h' + '"'
    Blockly.Arduino.definitions_['var_declare_' + 'TM1637 tm1637_' + value_sda + '_' + value_scl + '_' + value_sda + '_' + value_scl + ''] = 'TM1637 tm1637_' + value_sda + '_' + value_scl + '(' + value_sda + ',' + value_scl + ');'
    var code = 'tm1637_' + value_sda + '_' + value_scl + '.display_bit(' + value_num + ',' + value_bit + '-1,' + value_point + ');' + '\n';
    return code;
};
Blockly.Arduino['tm1637_clear'] = function(block) {
    var value_sda = Blockly.Arduino.valueToCode(block, 'SDA', Blockly.Arduino.ORDER_ATOMIC);
    var value_scl = Blockly.Arduino.valueToCode(block, 'SCL', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_asr_tm1637'] = '#include "' + 'myLib/asr_tm1637.h' + '"'
    Blockly.Arduino.definitions_['var_declare_' + 'TM1637 tm1637_' + value_sda + '_' + value_scl + '_' + value_sda + '_ ' + value_scl + ''] = 'TM1637 tm1637_' + value_sda + '_' + value_scl + '(' + value_sda + ', ' + value_scl + ');'
    var code = 'tm1637_' + value_sda + '_' + value_scl + '.clear();' + '\n';
    return code;
};

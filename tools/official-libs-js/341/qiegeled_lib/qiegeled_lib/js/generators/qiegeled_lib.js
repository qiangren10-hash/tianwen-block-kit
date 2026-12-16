Blockly.Arduino['asrpro_qiege_led'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    var code = 'TM1650_Init();//TM1650初始化\n';
    return code;
};
Blockly.Arduino['tm1650_clear'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_TM1650'] = '#include "mylib/TM1650.h"';
    var code = 'TM1650_clear();//TM1650清除\n';
    return code;
};
Blockly.Arduino['tm1650_display'] = function(block) {
    var dropdown_state = block.getFieldValue('state');
    var value_num = Blockly.Arduino.valueToCode(block, 'num', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_TM1650'] = '#include "mylib/TM1650.h"';
    var code = 'TM1650_display' + dropdown_state + '(' + value_num + ');\n';
    return code;
};
Blockly.Arduino['tm1650_displaybit'] = function(block) {
    var value_digit = Blockly.Arduino.valueToCode(block, 'digit', Blockly.Arduino.ORDER_ATOMIC);
    var value_bit = Blockly.Arduino.valueToCode(block, 'bit', Blockly.Arduino.ORDER_ATOMIC);
    var value_dot = Blockly.Arduino.valueToCode(block, 'dot', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_TM1650'] = '#include "mylib/TM1650.h"';
    var code = 'TM1650_displayBit('+value_bit+','+value_digit+','+value_dot+');\n';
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

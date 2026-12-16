Blockly.Arduino['define_name2'] = function(block) {
    var text_name = block.getFieldValue('NAME');
    var text_char = block.getFieldValue('CHAR');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['define_' + text_name + '  ' + text_char + '\n '] = '#define ' + text_name + '  ' + text_char + '\n '
    return '';
};
Blockly.Arduino['_type'] = function(block) {
    var value_pin = Blockly.Arduino.valueToCode(block, 'PIN', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['define_' + 'LED PA0'] = '#define ' + 'LED PA0'
    Blockly.Arduino.definitions_['include_' + 'myLib_xxx'] = '#include "' + 'myLib/xxx.h' + '"'
    Blockly.Arduino.definitions_['var_declare_' + 'uint8_t global_value;'] = 'uint8_t global_value;'
    Blockly.Arduino.definitions_['var_declare_' + 'class_name myclass_' + value_pin + '_' + value_pin + ''] = 'class_name myclass_' + value_pin + '(' + value_pin + ');'
    Blockly.Arduino.setups_['myclass_' + value_pin + '_init'] = 'myclass_' + value_pin + '.init();'
    var code = 'myclass_' + value_pin + '.write();' + '\n';
    return code;
};
Blockly.Arduino['define_name'] = function(block) {
    var text_name = block.getFieldValue('NAME');
    var text_char = block.getFieldValue('CHAR');
    // TODO: Assemble Arduino into code variable.
    var code = ' #define ' + text_name + '  ' + text_char + '\n';
    return code;
};

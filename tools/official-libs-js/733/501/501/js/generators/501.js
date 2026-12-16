Blockly.Arduino['hc_sr501'] = function(block) {
    var value_input = Blockly.Arduino.valueToCode(block, 'input', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['define_' + 'HC-SR501 PA0'] = '#define ' + 'HC-SR501 PA0'
    Blockly.Arduino.definitions_['include_' + 'myLib_xxx'] = '#include "' + 'myLib/xxx.h' + '"'
    Blockly.Arduino.definitions_['var_declare_' + 'uint8_t global_value;'] = 'uint8_t global_value;'
    Blockly.Arduino.definitions_['var_declare_' + 'class_name myclass_' + value_input + '_' + value_input + ''] = 'class_name myclass_' + value_input + '(' + value_input + ');'
    Blockly.Arduino.setups_['myclass_' + value_input + '_init'] = 'myclass_' + value_input + '.init();'
    var code = 'myclass_' + value_input + '.write();' + '\n';
    return code;
};
Blockly.Arduino['hc'] = function(block) {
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
Blockly.Arduino['_501'] = function(block) {
    var value_arg1 = Blockly.Arduino.valueToCode(block, 'ARG1', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_mylib_xxx1'] = '#include "mylib/xxx1.h"';
    var code = 'xxx_init(' + value_arg1 + ');//xxx1_初始化或输出\n';
    return code;
};

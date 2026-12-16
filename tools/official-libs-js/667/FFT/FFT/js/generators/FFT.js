Blockly.Arduino['wood_fft'] = function(block) {
    var value_in_list = Blockly.Arduino.valueToCode(block, 'in_list', Blockly.Arduino.ORDER_ATOMIC);
    var value_fft_list = Blockly.Arduino.valueToCode(block, 'fft_list', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    
    Blockly.Arduino.definitions_['include_' + 'myLib_fft'] = '#include "' + 'myLib/fft.h' + '"'
    Blockly.Arduino.definitions_['var_declare_' + 'uint8_t global_value;'] = 'uint8_t global_value;'
    Blockly.Arduino.definitions_['var_declare_' + 'class_name myclass_' + value_in_list + '_' + value_in_list + ''] = 'class_name myclass_' + value_in_list + '(' + value_in_list + ');'
    Blockly.Arduino.setups_['myclass_' + value_in_list + '_init'] = 'myclass_' + value_in_list + '.init();'
    var code = 'myclass_' + value_in_list + '.write();' + '\n';
    return code;
};

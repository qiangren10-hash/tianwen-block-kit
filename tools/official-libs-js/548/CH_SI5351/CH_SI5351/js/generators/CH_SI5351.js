Blockly.Arduino['ch32_si351_setfre'] = function(block) {
    var value_sda = Blockly.Arduino.valueToCode(block, 'SDA', Blockly.Arduino.ORDER_ATOMIC);
    var value_scl = Blockly.Arduino.valueToCode(block, 'SCL', Blockly.Arduino.ORDER_ATOMIC);
    var text_hz = block.getFieldValue('hz');
    var dropdown_channel = block.getFieldValue('channel');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_SI5351'] = '#include "' + 'myLib/SI5351.h' + '"'
    Blockly.Arduino.definitions_['var_declare_' + 'SI5351 SI5351_' + value_sda + '_'+value_scl+'_'+ value_sda +'_'+value_scl +');\n'] = 'SI5351 SI5351_' + value_sda + '_'+value_scl+'('+ value_sda +','+value_scl +');\n'
    var code = 'SI5351_' + value_sda + '_'+value_scl+'.SetFrequency('+text_hz +','+dropdown_channel +');\n';
    return code;
};
Blockly.Arduino['ch32_si351_init'] = function(block) {
    var value_sda = Blockly.Arduino.valueToCode(block, 'SDA', Blockly.Arduino.ORDER_ATOMIC);
    var value_scl = Blockly.Arduino.valueToCode(block, 'SCL', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_SI5351'] = '#include "' + 'myLib/SI5351.h' + '"'
    Blockly.Arduino.definitions_['var_declare_' + 'SI5351 SI5351_' + value_sda + '_'+value_scl+'_'+ value_sda +'_'+value_scl +');\n'] = 'SI5351 SI5351_' + value_sda + '_'+value_scl+'('+ value_sda +','+value_scl +');\n'
    Blockly.Arduino.setups_['SI5351_' + value_sda + '_'+value_scl+'_begin_);\n'] = 'SI5351_' + value_sda + '_'+value_scl+'.begin();\n'
    return '';
};

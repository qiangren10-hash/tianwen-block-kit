Blockly.Arduino['wenbensr'] = function(block) {
    var value_wenben = Blockly.Arduino.valueToCode(block, 'wenben', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['define_' + 'LED PA0'] = '#define ' + 'LED PA0'
    Blockly.Arduino.definitions_['include_' + 'myLib_asr_ds18b20'] = '#include "' + 'myLib/asr_ds18b20.h' + '"'
    Blockly.Arduino.definitions_['var_declare_' + 'String wwwbbb;uint16_t bucang;char dddd[240];'] = 'String wwwbbb;uint16_t bucang;char dddd[240];'
    Blockly.Arduino.definitions_['var_declare_' + 'class_name myclass_' + value_wenben + '_' + value_wenben + ''] = 'class_name myclass_' + value_wenben + '(' + value_wenben + ');'
    Blockly.Arduino.setups_['myclass_' + value_wenben + '_init'] = 'myclass_' + value_wenben + '.init();'
    var code = 'myclass_' + value_wenben + '.write();';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};

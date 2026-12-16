Blockly.Arduino['adc_init_8pin'] = function(block) {
    var dropdown_pin = block.getFieldValue('pin');
    var dropdown_speed = block.getFieldValue('speed');
    var dropdown_precision = block.getFieldValue('precision');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_mylib_ADC_8Pin'] = '#include "mylib/ADC_8Pin.h"';
    var code = 'adc_8pin_init(' + dropdown_pin + ',' + dropdown_speed + ',' + dropdown_precision + ');//ADC_初始化\n';
    return code;
};
Blockly.Arduino['adc_8pin_read'] = function(block) {
    var dropdown_pin = block.getFieldValue('pin');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_mylib_ADC_8Pin'] = '#include "mylib/ADC_8Pin.h"';
    var code = 'adc_8pin_read('+ dropdown_pin +')';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};

Blockly.Arduino['asr_init'] = function(block) {
    var dropdown_led1 = block.getFieldValue('led1');
    var value_arg1 = Blockly.Arduino.valueToCode(block, 'ARG1', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_asr_event'] = '#include "' + 'myLib/asr_event.h' + '"'
    Blockly.Arduino.setups_['pinMode_' + value_arg1 + '_ output'] = 'pinMode(' + value_arg1 + ', output);'
    Blockly.Arduino.setups_['set_pin_to_gpio_mode_' + value_arg1 + ''] = 'set_pin_to_gpio_mode(' + value_arg1 + ');'
    var code = 'digitalWrite(' + value_arg1 + ',' + dropdown_led1 + ');' + '\n';
    return code;
};

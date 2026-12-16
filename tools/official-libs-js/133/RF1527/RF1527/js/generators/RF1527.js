Blockly.Arduino['rf1527_init'] = function(block) {
    var value_ioinput = Blockly.Arduino.valueToCode(block, 'ioinput', Blockly.Arduino.ORDER_ATOMIC);
    var dropdown_timer = block.getFieldValue('Timer');
    var value_arg1 = Blockly.Arduino.valueToCode(block, 'arg1', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_rf1527.h'] = '#include "asr_rf1527.h"';
Blockly.Arduino.definitions_['define_rf1527_class'+value_ioinput] = 'rf1527 rf_'+value_ioinput+'('+value_ioinput+',TIMER'+dropdown_timer+','+value_arg1+');';

    var code = '';
    return code;
};
Blockly.Arduino['rf1527_send'] = function(block) {
    var value_pin = Blockly.Arduino.valueToCode(block, 'pin', Blockly.Arduino.ORDER_ATOMIC);
    var value_arg1 = Blockly.Arduino.valueToCode(block, 'arg1', Blockly.Arduino.ORDER_ATOMIC);
    var value_arg2 = Blockly.Arduino.valueToCode(block, 'arg2', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code =  'rf_'+value_pin+'.send('+value_arg1+','+value_arg2+');\n';
    return code;
};

Blockly.Arduino['ultrasonic_getdistance_2'] = function(block) {
    var value_trig = Blockly.Arduino.valueToCode(block, 'TRIG', Blockly.Arduino.ORDER_ATOMIC);
    var value_echo = Blockly.Arduino.valueToCode(block, 'ECHO', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_asr_ultrasonic'] = '#include "myLib/asr_ultrasonic.h"';
    Blockly.Arduino.definitions_['var_declare_Ultrasonic_' + value_trig + '_' + value_echo] = 'Ultrasonic Ultrasonic_' +  value_trig + '_' + value_echo + '(' + value_trig + ',' + value_echo + ');'
    var code = 'Ultrasonic_' + value_trig + '_' + value_echo + '.getDistance(400)';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['ultrasonic_getdistance'] = function(block) {
    var value_pin = Blockly.Arduino.valueToCode(block, 'PIN', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_asr_ultrasonic'] = '#include "myLib/asr_ultrasonic.h"';
    Blockly.Arduino.definitions_['var_declare_Ultrasonic_' + value_pin] = 'Ultrasonic Ultrasonic_' + value_pin + '(' + value_pin + ');'
    var code = 'Ultrasonic_' + value_pin + '.getDistance(400)';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};

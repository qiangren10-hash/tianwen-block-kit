Blockly.Arduino['pulsewidth_getwidth_1'] = function(block) {
    var value_frq = Blockly.Arduino.valueToCode(block, 'FRQ', Blockly.Arduino.ORDER_ATOMIC);
    var value_pin = Blockly.Arduino.valueToCode(block, 'PIN', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_asr_pulsewidth'] = '#include "myLib/asr_pulsewidth.h"';
    Blockly.Arduino.definitions_['var_declare_PulseWidth_' + value_pin] = 'PulseWidth PulseWidth' + '_' + value_pin + '(' + value_pin + ');'
    var code = 'PulseWidth_' + value_pin + '.getWidth' + '(' + value_frq + ')';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['pulsewidth_getwidth'] = function(block) {
    var value_frq = Blockly.Arduino.valueToCode(block, 'FRQ', Blockly.Arduino.ORDER_ATOMIC);
    var value_pin = Blockly.Arduino.valueToCode(block, 'PIN', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_asr_pulsewidth'] = '#include "myLib/asr_pulsewidth.h"';
    Blockly.Arduino.definitions_['var_declare_PulseWidth_' + value_pin] = 'PulseWidth PulseWidth' + '_' + value_pin + '(' + value_pin + ');'
    var code = 'PulseWidth_' + value_pin + '.getWidth' + '(' + value_frq + ')';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};

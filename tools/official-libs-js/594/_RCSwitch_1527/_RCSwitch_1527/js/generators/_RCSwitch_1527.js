Blockly.Arduino['rcswitch_init'] = function(block) {
    var value_ioinput = Blockly.Arduino.valueToCode(block, 'ioinput', Blockly.Arduino.ORDER_ATOMIC);
    var dropdown_protocol = block.getFieldValue('Protocol');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_asr_rcswitch.h'] = '#include "tw32_rcswitch.h"';
    Blockly.Arduino.definitions_['define_'+value_ioinput+'_class']=dropdown_protocol+" myswitch_"+value_ioinput+';';
    var code = 'myswitch_'+value_ioinput+'.enableReceive('+value_ioinput+');\r\n';
    return code;
};
Blockly.Arduino['rcswitch_available'] = function(block) {
    var value_ioinput = Blockly.Arduino.valueToCode(block, 'ioinput', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = 'myswitch_'+value_ioinput+'.available()';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['rcswitch_value'] = function(block) {
    var value_ioinput = Blockly.Arduino.valueToCode(block, 'ioinput', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = 'myswitch_'+value_ioinput+'.getReceivedValue()';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['rcswitch_bitlen'] = function(block) {
    var value_ioinput = Blockly.Arduino.valueToCode(block, 'ioinput', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = 'myswitch_'+value_ioinput+'.getReceivedBitlength()';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['rcswitch_protocol'] = function(block) {
    var value_ioinput = Blockly.Arduino.valueToCode(block, 'ioinput', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = 'myswitch_'+value_ioinput+'.getReceivedProtocol()';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['rcswitch_resetavailable'] = function(block) {
    var value_ioinput = Blockly.Arduino.valueToCode(block, 'ioinput', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = 'myswitch_'+value_ioinput+'.resetAvailable();\r\n';
    return code;
};

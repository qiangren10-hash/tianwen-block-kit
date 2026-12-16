Blockly.Arduino['lb_text_library_value_to_text'] = function(block) {
    var dropdown_n0 = block.getFieldValue('N0');
    var value_v = Blockly.Arduino.valueToCode(block, 'V', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_LB_TextLibrary'] = '#include "' + 'myLib/LB_TextLibrary.h' + '"'
    var code = dropdown_n0 + value_v + ')';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};

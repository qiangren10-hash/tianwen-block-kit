Blockly.Arduino['ca_get_sum_check'] = function(block) {
    var dropdown_algorithm = block.getFieldValue('algorithm');
    var value_ptr = Blockly.Arduino.valueToCode(block, 'ptr', Blockly.Arduino.ORDER_ATOMIC);
    var value_size = Blockly.Arduino.valueToCode(block, 'size', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_common_algorithm'] = '#include "' + 'myLib/common_algorithm.h' + '"'
    var code = 'ca_get_' + dropdown_algorithm + '(' + value_ptr + ',' + value_size + ')';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};

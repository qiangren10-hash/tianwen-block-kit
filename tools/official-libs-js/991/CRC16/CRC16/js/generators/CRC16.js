Blockly.Arduino['crc_16'] = function(block) {
    var value_data = Blockly.Arduino.valueToCode(block, 'data', Blockly.Arduino.ORDER_ATOMIC);
    var value_len = Blockly.Arduino.valueToCode(block, 'len', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'CRC_16'] = '#include "' + 'CRC_16.h' + '"'
    var code = 'CRC16(' + value_data + ',' + value_len + ')';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};

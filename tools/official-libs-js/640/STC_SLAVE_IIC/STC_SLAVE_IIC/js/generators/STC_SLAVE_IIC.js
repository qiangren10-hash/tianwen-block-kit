Blockly.Arduino['read_iic_slave_reg'] = function(block) {
    var value_addr = Blockly.Arduino.valueToCode(block, 'addr', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_slave_iic'] = '#include "' + 'myLib/slave_iic.h' + '"'
    var code = 'data_received[' + value_addr + '] ';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['iic_slave_reg'] = function(block) {
    var value_addr = Blockly.Arduino.valueToCode(block, 'addr', Blockly.Arduino.ORDER_ATOMIC);
    var value_value = Blockly.Arduino.valueToCode(block, 'value', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_slave_iic'] = '#include "' + 'myLib/slave_iic.h' + '"'
    var code = 'data_received[' + value_addr + '] = ' + value_value + ';' + '\n';
    return code;
};
Blockly.Arduino['slave_iic_init'] = function(block) {
    var value_addr = Blockly.Arduino.valueToCode(block, 'addr', Blockly.Arduino.ORDER_ATOMIC);
    var text_num = block.getFieldValue('num');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['define_' + 'DEVICE_REG_MAX_LEN ' + text_num] = '#define ' + 'DEVICE_REG_MAX_LEN ' + text_num
    Blockly.Arduino.definitions_['include_' + 'myLib_slave_iic'] = '#include "' + 'myLib/slave_iic.h' + '"'
    Blockly.Arduino.setups_['hardiic_slave_init_' + value_addr + ''] = 'hardiic_slave_init(' + value_addr + ');'
    return '';
};

Blockly.Arduino['wniic_read_one_byte'] = function(block) {
    var value_addr = Blockly.Arduino.valueToCode(block, 'addr', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = 'wniic.read_one_byte(' + value_addr + ')';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['wniic_write_one_byte'] = function(block) {
    var value_addr = Blockly.Arduino.valueToCode(block, 'addr', Blockly.Arduino.ORDER_ATOMIC);
    var value_data = Blockly.Arduino.valueToCode(block, 'data', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = 'wniic.write_one_byte(' + value_addr + ', ' + value_data + ');' + '\n';
    return code;
};
Blockly.Arduino['wniic_begin'] = function(block) {
    var value_sda = Blockly.Arduino.valueToCode(block, 'SDA', Blockly.Arduino.ORDER_ATOMIC);
    var value_scl = Blockly.Arduino.valueToCode(block, 'SCL', Blockly.Arduino.ORDER_ATOMIC);
    var value_addr = Blockly.Arduino.valueToCode(block, 'ADDR', Blockly.Arduino.ORDER_ATOMIC);
    var dropdown_mcutype = block.getFieldValue('mcutype');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'mylib_TW32f0xx_twwniic'] = '#include "' + 'mylib/TW32f0xx_twwniic.h' + '"'
    Blockly.Arduino.definitions_['define_' + '  ' + dropdown_mcutype] = '#define ' + '  ' + dropdown_mcutype
    var code = 'wniic.begin(' + value_sda + ',' + value_scl + ', ' + value_addr + ');' + '\n';
    return code;
};
Blockly.Arduino['wniic_read'] = function(block) {
    var value_addr = Blockly.Arduino.valueToCode(block, 'addr', Blockly.Arduino.ORDER_ATOMIC);
    var value_length = Blockly.Arduino.valueToCode(block, 'length', Blockly.Arduino.ORDER_ATOMIC);
    var text_read_buf = block.getFieldValue('read_buf');
    // TODO: Assemble Arduino into code variable.
    var code = 'wniic.read(' + value_addr + ', ' + text_read_buf + ', ' + value_length + ');' + '\n';
    return code;
};
Blockly.Arduino['wniic_write'] = function(block) {
    var value_addr = Blockly.Arduino.valueToCode(block, 'addr', Blockly.Arduino.ORDER_ATOMIC);
    var value_length = Blockly.Arduino.valueToCode(block, 'length', Blockly.Arduino.ORDER_ATOMIC);
    var text_write_buf = block.getFieldValue('write_buf');
    // TODO: Assemble Arduino into code variable.
    var code = 'wniic.write(' + value_addr + ', ' + text_write_buf + ', ' + value_length + ');' + '\n';
    return code;
};
Blockly.Arduino['wniic_twbuf'] = function(block) {
    var text_write_buf = block.getFieldValue('write_buf');
    var text_lenggs = block.getFieldValue('lenggs');
    var dropdown_types = block.getFieldValue('types');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['var_declare_' + dropdown_types + ' ' + text_write_buf + '[' + text_lenggs + ']' + ';'] = dropdown_types + ' ' + text_write_buf + '[' + text_lenggs + ']' + ';'
    return '';
};

Blockly.Arduino['at24cxx_read_one_byte'] = function(block) {
    var value_addr = Blockly.Arduino.valueToCode(block, 'addr', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'mylib_AT24CXX'] = '#include "' + 'mylib/AT24CXX.h' + '"'
    var code = 'at24cxx.read_one_byte(' + value_addr + ')';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['at24cxx_write_one_byte'] = function(block) {
    var value_addr = Blockly.Arduino.valueToCode(block, 'addr', Blockly.Arduino.ORDER_ATOMIC);
    var value_data = Blockly.Arduino.valueToCode(block, 'data', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'mylib_AT24CXX'] = '#include "' + 'mylib/AT24CXX.h' + '"'
    var code = 'at24cxx.write_one_byte(' + value_addr + ', ' + value_data + ');' + '\n';
    return code;
};
Blockly.Arduino['at24cxx_begin'] = function(block) {
    var dropdown_type = block.getFieldValue('type');
    var value_sda = Blockly.Arduino.valueToCode(block, 'SDA', Blockly.Arduino.ORDER_ATOMIC);
    var value_scl = Blockly.Arduino.valueToCode(block, 'SCL', Blockly.Arduino.ORDER_ATOMIC);
    var value_addr = Blockly.Arduino.valueToCode(block, 'ADDR', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'mylib_AT24CXX'] = '#include "' + 'mylib/AT24CXX.h' + '"'
    Blockly.Arduino.definitions_['var_declare_' + 'AT24CXX at24cxx;'] = 'AT24CXX at24cxx;'
    var code = 'at24cxx.begin(' + value_sda + ',' + value_scl + ',' + dropdown_type + ', ' + value_addr + ');' + '\n';
    return code;
};
Blockly.Arduino['at24cxx_read'] = function(block) {
    var value_addr = Blockly.Arduino.valueToCode(block, 'addr', Blockly.Arduino.ORDER_ATOMIC);
    var value_length = Blockly.Arduino.valueToCode(block, 'length', Blockly.Arduino.ORDER_ATOMIC);
    var text_read_buf = block.getFieldValue('read_buf');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'mylib_AT24CXX'] = '#include "' + 'mylib/AT24CXX.h' + '"'
    var code = 'at24cxx.read(' + value_addr + ', ' + text_read_buf + ', ' + value_length + ');' + '\n';
    return code;
};
Blockly.Arduino['at24cxx_write'] = function(block) {
    var value_addr = Blockly.Arduino.valueToCode(block, 'addr', Blockly.Arduino.ORDER_ATOMIC);
    var value_length = Blockly.Arduino.valueToCode(block, 'length', Blockly.Arduino.ORDER_ATOMIC);
    var text_write_buf = block.getFieldValue('write_buf');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'mylib_AT24CXX'] = '#include "' + 'mylib/AT24CXX.h' + '"'
    var code = 'at24cxx.write(' + value_addr + ', ' + text_write_buf + ', ' + value_length + ');' + '\n';
    return code;
};

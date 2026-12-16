Blockly.Arduino['stc_fifo_store_char'] = function(block) {
    var text_buf = block.getFieldValue('buf');
    var value_data = Blockly.Arduino.valueToCode(block, 'data', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = 'store_char(' + value_data + ',' + text_buf + '_BUF,&' + text_buf + ',' + text_buf + '_SIZE ' + ');' + '\n';
    return code;
};
Blockly.Arduino['stc_fifo_init'] = function(block) {
    var text_name = block.getFieldValue('NAME');
    var text_mun = block.getFieldValue('mun');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'mylib_FIFO'] = '#include "' + 'mylib/FIFO.h' + '"'
    Blockly.Arduino.definitions_['define_' + text_name + '_SIZE ' + text_mun] = '#define ' + text_name + '_SIZE ' + text_mun
    Blockly.Arduino.definitions_['var_declare_' + 'uint8 xdata ' + text_name + '_BUF[' + text_name + '_SIZE' + '];'] = 'uint8 xdata ' + text_name + '_BUF[' + text_name + '_SIZE' + '];'
    Blockly.Arduino.definitions_['var_declare_' + 'ring_buffer ' + text_name + ';'] = 'ring_buffer ' + text_name + ';'
    return '';
};
Blockly.Arduino['stc_fifo_store_all_char'] = function(block) {
    var text_buf = block.getFieldValue('buf');
    var text_data = block.getFieldValue('data');
    var value_len = Blockly.Arduino.valueToCode(block, 'len', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = 'store_all_char(' + text_data + ',' + text_buf + '_BUF,' + value_len + ',&' + text_buf + ',' + text_buf + '_SIZE );' + '\n';
    return code;
};
Blockly.Arduino['stc_fifo_available'] = function(block) {
    var text_buf = block.getFieldValue('buf');
    // TODO: Assemble Arduino into code variable.
    var code = 'available(&' + text_buf + ',' + text_buf + '_SIZE )';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['stc_fifo_read'] = function(block) {
    var text_buf = block.getFieldValue('buf');
    // TODO: Assemble Arduino into code variable.
    var code = 'read(' + text_buf + '_BUF,&' + text_buf + ',' + text_buf + '_SIZE )';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['stc_fifo_read_all_buf'] = function(block) {
    var text_buf = block.getFieldValue('buf');
    var text_data = block.getFieldValue('data');
    var value_len = Blockly.Arduino.valueToCode(block, 'len', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = 'read_all_buf(' + text_data + ',' + text_buf + '_BUF,' + value_len + ',&' + text_buf + ',' + text_buf + '_SIZE);' + '\n';
    return code;
};

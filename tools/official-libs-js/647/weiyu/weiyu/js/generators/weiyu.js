Blockly.Arduino['wei'] = function(block) {
    var dropdown_name = block.getFieldValue('NAME');
    var text_buf = block.getFieldValue('buf');
    var statements_yuju = Blockly.Arduino.statementToCode(block, 'yuju');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['var_declare_' + 'typedef xdata  ' + dropdown_name + ' ' + text_buf + '{' + '\n' + statements_yuju + '};'] = 'typedef xdata  ' + dropdown_name + ' ' + text_buf + '{' + '\n' + statements_yuju + '};'
    return '';
};
Blockly.Arduino['shengning_wei'] = function(block) {
    var text_buf = block.getFieldValue('buf');
    var dropdown_name = block.getFieldValue('NAME');
    var text_rt = block.getFieldValue('rt');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['var_declare_' + dropdown_name + '  ' + text_rt + '  ' + text_buf + ';'] = dropdown_name + '  ' + text_rt + '  ' + text_buf + ';'
    return '';
};
Blockly.Arduino['fuzhi_wei'] = function(block) {
    var text_bianliang = block.getFieldValue('bianliang');
    var text_chengyuan = block.getFieldValue('chengyuan');
    var text_wei = block.getFieldValue('wei');
    var value_name = Blockly.Arduino.valueToCode(block, 'NAME', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = text_bianliang + '.' + text_chengyuan + text_wei + ' = ' + value_name + ';' + '\n';
    return code;
};
Blockly.Arduino['red_wei'] = function(block) {
    var text_bianliang = block.getFieldValue('bianliang');
    var text_chengyuan = block.getFieldValue('chengyuan');
    var text_wei = block.getFieldValue('wei');
    // TODO: Assemble Arduino into code variable.
    var code = text_bianliang + '.' + text_chengyuan + text_wei;
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['bit1'] = function(block) {
    var text_bianliang = block.getFieldValue('bianliang');
    var text_wei = block.getFieldValue('wei');
    var text_leixing = block.getFieldValue('leixing');
    var text_len = block.getFieldValue('len');
    // TODO: Assemble Arduino into code variable.
    var code = text_leixing + ' ' + text_bianliang + text_wei + ':' + text_len + ';' + '\n';
    return code;
};
Blockly.Arduino['fuzhi_wei1'] = function(block) {
    var text_bianliang = block.getFieldValue('bianliang');
    var text_chengyuan = block.getFieldValue('chengyuan');
    var value_name = Blockly.Arduino.valueToCode(block, 'NAME', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = text_bianliang + '.' + text_chengyuan + ' = ' + value_name + ';' + '\n';
    return code;
};
Blockly.Arduino['red_wei1'] = function(block) {
    var text_bianliang = block.getFieldValue('bianliang');
    var text_chengyuan = block.getFieldValue('chengyuan');
    // TODO: Assemble Arduino into code variable.
    var code = text_bianliang + '.' + text_chengyuan;
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['bit11'] = function(block) {
    var text_bianliang = block.getFieldValue('bianliang');
    var text_leixing = block.getFieldValue('leixing');
    // TODO: Assemble Arduino into code variable.
    var code = text_leixing + ' ' + text_bianliang + ';' + '\n';
    return code;
};

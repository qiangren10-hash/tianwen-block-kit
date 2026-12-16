Blockly.Arduino['ifdefined'] = function(block) {
    var text_name = block.getFieldValue('NAME');
    var statements_ifdefs = Blockly.Arduino.statementToCode(block, 'ifdefs');
    // TODO: Assemble Arduino into code variable.
    var code = '#if defined(' + text_name + ')\n' + statements_ifdefs + '#endif' + '\n';
    return code;
};
Blockly.Arduino['guileikuang'] = function(block) {
    var text_bb = block.getFieldValue('bb');
    var statements_gg = Blockly.Arduino.statementToCode(block, 'gg');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['var_declare_' + statements_gg + '__' + text_bb + '__'] = statements_gg + '//' + text_bb + '//'
    return '';
};
Blockly.Arduino['def_shuoming'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    return '';
};
Blockly.Arduino['define_define'] = function(block) {
    var variable_var = Blockly.Arduino.variableDB_.getName(block.getFieldValue('VAR'), Blockly.Variables.NAME_TYPE);
    var value_pinp = Blockly.Arduino.valueToCode(block, 'PINP', Blockly.Arduino.ORDER_ATOMIC);
    var text_zhushii = block.getFieldValue('zhushii');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['define_' + '   ' + variable_var + '  ' + value_pinp + '__' + text_zhushii + '__'] = '#define ' + '   ' + variable_var + '  ' + value_pinp + '//' + text_zhushii + '//'
    return '';
};
Blockly.Arduino['define_include'] = function(block) {
    var text_lujing = block.getFieldValue('lujing');
    var text_touwenjian = block.getFieldValue('touwenjian');
    var text_leixing = block.getFieldValue('leixing');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + text_lujing + '_' + text_touwenjian + '.' + text_leixing] = '#include "' + text_lujing + '/' + text_touwenjian + '.' + text_leixing + '"'
    return '';
};
Blockly.Arduino['guileikuang2'] = function(block) {
    var text_rr = block.getFieldValue('rr');
    var statements_gg = Blockly.Arduino.statementToCode(block, 'gg');
    // TODO: Assemble Arduino into code variable.
    var code = '//' + text_rr + '\n' + statements_gg + '\n';
    return code;
};
Blockly.Arduino['define_else'] = function(block) {
    var statements_elsdef = Blockly.Arduino.statementToCode(block, 'elsdef');
    // TODO: Assemble Arduino into code variable.
    var code = '#else' + '\n' + statements_elsdef + '\n' + '\n';
    return code;
};
Blockly.Arduino['elsedefined'] = function(block) {
    var statements_ifdefs = Blockly.Arduino.statementToCode(block, 'ifdefs');
    // TODO: Assemble Arduino into code variable.
    var code = '#else' + '\n' + statements_ifdefs + '\n' + '\n';
    return code;
};

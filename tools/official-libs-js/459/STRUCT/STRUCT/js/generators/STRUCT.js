Blockly.Arduino['struct_definition'] = function(block) {
    var text_struct = block.getFieldValue('STRUCT');
    var statements_do = Blockly.Arduino.statementToCode(block, 'DO');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['var_declare_' + 'typedef struct {\n' + statements_do + '\n} ' + text_struct + ';'] = 'typedef struct {\n' + statements_do.replace(/\s+$/,'') + '\n} ' + text_struct + ';'
    return '';
};
Blockly.Arduino['struct_declare'] = function(block) {
    var variable_var = block.getFieldValue("VAR").startsWith('*') ? '*' : '' + Blockly.Arduino.variableDB_.getName(block.getFieldValue('VAR'), Blockly.Variables.NAME_TYPE).replace(/^\*/, '');
    var text_struct = block.getFieldValue('STRUCT');
    // TODO: Assemble Arduino into code variable.
    if (!this.getScope()) {
        Blockly.Arduino.definitions_['var_declare_variables_' + variable_var] = text_struct + ' ' + variable_var + ';';
        return '';
    } else {
        var code = text_struct + ' ' + variable_var + ';' + '\n';
        return code;
    }
};
Blockly.Arduino['struct_get_member'] = function(block) {
    var variable_var = block.getFieldValue("VAR").startsWith('*') ? '*' : '' + Blockly.Arduino.variableDB_.getName(block.getFieldValue('VAR'), Blockly.Variables.NAME_TYPE).replace(/^\*/, '');
    var variable_member = block.getFieldValue("MEMBER").startsWith('*') ? '*' : '' + Blockly.Arduino.variableDB_.getName(block.getFieldValue('MEMBER'), Blockly.Variables.NAME_TYPE).replace(/^\*/, '');
    // TODO: Assemble Arduino into code variable.
    var code = variable_var + '.' + variable_member;
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['struct_set_member'] = function(block) {
    var variable_var = block.getFieldValue("VAR").startsWith('*') ? '*' : '' + Blockly.Arduino.variableDB_.getName(block.getFieldValue('VAR'), Blockly.Variables.NAME_TYPE).replace(/^\*/, '');
    var variable_member = block.getFieldValue("MEMBER").startsWith('*') ? '*' : '' + Blockly.Arduino.variableDB_.getName(block.getFieldValue('MEMBER'), Blockly.Variables.NAME_TYPE).replace(/^\*/, '');
    var value_value = Blockly.Arduino.valueToCode(block, 'VALUE', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = variable_var + '.' + variable_member + ' = ' + value_value + ';' + '\n';
    return code;
};
Blockly.Arduino['struct_declare_member'] = function(block) {
    var variable_var = block.getFieldValue("VAR").startsWith('*') ? '*' : '' + Blockly.Arduino.variableDB_.getName(block.getFieldValue('VAR'), Blockly.Variables.NAME_TYPE).replace(/^\*/, '');
    var dropdown_ioinput = block.getFieldValue('ioinput');
    // TODO: Assemble Arduino into code variable.
    var code = dropdown_ioinput + ' ' + variable_var + ';' + '\n';
    return code;
};

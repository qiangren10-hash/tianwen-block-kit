Blockly.Arduino['declare_map_var'] = function(block) {
    var variable_variable = Blockly.Arduino.variableDB_.getName(block.getFieldValue('variable'), Blockly.Variables.NAME_TYPE);
    var text_key_type = block.getFieldValue('key_type');
    var text_value_type = block.getFieldValue('value_type');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'map>'] = '#include ' + '<map>'
    var code = 'std::map<' + text_key_type + ', ' + text_value_type + '> ' + variable_variable + ';' + '\n';
    return code;
};
Blockly.Arduino['declare_map_var_assignment'] = function(block) {
    var variable_variable = Blockly.Arduino.variableDB_.getName(block.getFieldValue('variable'), Blockly.Variables.NAME_TYPE);
    var text_key_type = block.getFieldValue('key_type');
    var text_value_type = block.getFieldValue('value_type');
    var value_value = Blockly.Arduino.valueToCode(block, 'value', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'map>'] = '#include ' + '<map>'
    var code = 'std::map<' + text_key_type + ', ' + text_value_type + '> ' + variable_variable + ' = ' + value_value + ';' + '\n';
    return code;
};
Blockly.Arduino['data_map_length'] = function(block) {
    var variable_variable = Blockly.Arduino.variableDB_.getName(block.getFieldValue('variable'), Blockly.Variables.NAME_TYPE);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'map>'] = '#include ' + '<map>'
    var code = variable_variable + '.size()';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['fun_map_add'] = function(block) {
    var variable_variable = Blockly.Arduino.variableDB_.getName(block.getFieldValue('variable'), Blockly.Variables.NAME_TYPE);
    var value_key = Blockly.Arduino.valueToCode(block, 'key', Blockly.Arduino.ORDER_ATOMIC);
    var value_value = Blockly.Arduino.valueToCode(block, 'value', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'map>'] = '#include ' + '<map>'
    var code = variable_variable + '[' + value_key + '] = ' + value_value + ';' + '\n';
    return code;
};
Blockly.Arduino['data_map_get'] = function(block) {
    var variable_variable = Blockly.Arduino.variableDB_.getName(block.getFieldValue('variable'), Blockly.Variables.NAME_TYPE);
    var value_key = Blockly.Arduino.valueToCode(block, 'key', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'map>'] = '#include ' + '<map>'
    var code = variable_variable + '[' + value_key + ']';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['data_map_count'] = function(block) {
    var variable_variable = Blockly.Arduino.variableDB_.getName(block.getFieldValue('variable'), Blockly.Variables.NAME_TYPE);
    var value_key = Blockly.Arduino.valueToCode(block, 'key', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'map>'] = '#include ' + '<map>'
    var code = variable_variable + '.count(' + value_key + ') > 0';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['map_clear'] = function(block) {
    var variable_variable = Blockly.Arduino.variableDB_.getName(block.getFieldValue('variable'), Blockly.Variables.NAME_TYPE);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'map>'] = '#include ' + '<map>'
    var code = variable_variable + '.clear();' + '\n';
    return code;
};
Blockly.Arduino['map_remove'] = function(block) {
    var variable_variable = Blockly.Arduino.variableDB_.getName(block.getFieldValue('variable'), Blockly.Variables.NAME_TYPE);
    var value_key = Blockly.Arduino.valueToCode(block, 'key', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'map>'] = '#include ' + '<map>'
    var code = variable_variable + '.erase(' + text_key_type + ');' + '\n';
    return code;
};
Blockly.Arduino['data_map_iterator'] = function(block) {
    var variable_variable = Blockly.Arduino.variableDB_.getName(block.getFieldValue('variable'), Blockly.Variables.NAME_TYPE);
    var dropdown_type = block.getFieldValue('type');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'map>'] = '#include ' + '<map>'
    var code = variable_variable + '.' + dropdown_type + '()';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['declare_map_iterator_assignment'] = function(block) {
    var variable_iterator = Blockly.Arduino.variableDB_.getName(block.getFieldValue('iterator'), Blockly.Variables.NAME_TYPE);
    var variable_variable = Blockly.Arduino.variableDB_.getName(block.getFieldValue('variable'), Blockly.Variables.NAME_TYPE);
    var dropdown_type = block.getFieldValue('type');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'map>'] = '#include ' + '<map>'
    var code = 'auto &' + variable_iterator + ' = ' + variable_variable + '.' + dropdown_type + '();' + '\n';
    return code;
};
Blockly.Arduino['fun_map_for'] = function(block) {
    var variable_variable = Blockly.Arduino.variableDB_.getName(block.getFieldValue('variable'), Blockly.Variables.NAME_TYPE);
    var variable_key = Blockly.Arduino.variableDB_.getName(block.getFieldValue('key'), Blockly.Variables.NAME_TYPE);
    var variable_value = Blockly.Arduino.variableDB_.getName(block.getFieldValue('value'), Blockly.Variables.NAME_TYPE);
    var statements_code = Blockly.Arduino.statementToCode(block, 'code');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'map>'] = '#include ' + '<map>'
    var code = 'for (const auto &_pair : ' + variable_variable + ') {' + '\n\t' + 'const auto ' + variable_key + ' = ' + '_pair.first;' + '\n\t' + 'const auto ' + variable_value + ' = _pair.second;' + '\n' + statements_code + '}' + '\n';
    return code;
};
Blockly.Arduino['data_map_empty'] = function(block) {
    var variable_variable = Blockly.Arduino.variableDB_.getName(block.getFieldValue('variable'), Blockly.Variables.NAME_TYPE);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'map>'] = '#include ' + '<map>'
    var code = variable_variable + '.empty()';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['map_remove_iterator'] = function(block) {
    var variable_variable = Blockly.Arduino.variableDB_.getName(block.getFieldValue('variable'), Blockly.Variables.NAME_TYPE);
    var value_iterator = Blockly.Arduino.valueToCode(block, 'iterator', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'map>'] = '#include ' + '<map>'
    var code = variable_variable + '.erase(' + value_iterator + ');' + '\n';
    return code;
};

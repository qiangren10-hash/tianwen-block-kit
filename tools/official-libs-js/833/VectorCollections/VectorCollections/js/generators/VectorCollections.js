Blockly.Arduino['declare_vector'] = function(block) {
    var variable_variable = Blockly.Arduino.variableDB_.getName(block.getFieldValue('variable'), Blockly.Variables.NAME_TYPE);
    var text_type = block.getFieldValue('type');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'vector>'] = '#include ' + '<vector>'
    var code = 'std::vector<' + text_type + '> ' + variable_variable + ';' + '\n';
    return code;
};
Blockly.Arduino['declare_vector_assignment'] = function(block) {
    var variable_variable = Blockly.Arduino.variableDB_.getName(block.getFieldValue('variable'), Blockly.Variables.NAME_TYPE);
    var text_type = block.getFieldValue('type');
    var value_assignment = Blockly.Arduino.valueToCode(block, 'assignment', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'vector>'] = '#include ' + '<vector>'
    var code = 'std::vector<' + text_type + '> ' + variable_variable + ' = ' + value_assignment + ';' + '\n';
    return code;
};
Blockly.Arduino['data_vector_length'] = function(block) {
    var variable_variable = Blockly.Arduino.variableDB_.getName(block.getFieldValue('variable'), Blockly.Variables.NAME_TYPE);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'vector>'] = '#include ' + '<vector>'
    var code = variable_variable + '.size()';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['fun_vector_add'] = function(block) {
    var variable_variable = Blockly.Arduino.variableDB_.getName(block.getFieldValue('variable'), Blockly.Variables.NAME_TYPE);
    var value_data = Blockly.Arduino.valueToCode(block, 'data', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'vector>'] = '#include ' + '<vector>'
    var code = variable_variable + '.push_back(' + value_data + ');' + '\n';
    return code;
};
Blockly.Arduino['fun_vector_clear'] = function(block) {
    var variable_variable = Blockly.Arduino.variableDB_.getName(block.getFieldValue('variable'), Blockly.Variables.NAME_TYPE);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'map>'] = '#include ' + '<map>'
    var code = variable_variable + '.clear();' + '\n';
    return code;
};
Blockly.Arduino['fun_vector_remove'] = function(block) {
    var variable_variable = Blockly.Arduino.variableDB_.getName(block.getFieldValue('variable'), Blockly.Variables.NAME_TYPE);
    var value_index = Blockly.Arduino.valueToCode(block, 'index', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'map>'] = '#include ' + '<map>'
    var code = variable_variable + '.erase(' + variable_variable + '.begin() +' + value_index + ');' + '\n';
    return code;
};
Blockly.Arduino['data_vector_get'] = function(block) {
    var variable_variable = Blockly.Arduino.variableDB_.getName(block.getFieldValue('variable'), Blockly.Variables.NAME_TYPE);
    var value_index = Blockly.Arduino.valueToCode(block, 'index', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'vector>'] = '#include ' + '<vector>'
    var code = variable_variable + '[' + value_index + ']';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['data_vector_get_from'] = function(block) {
    var variable_variable = Blockly.Arduino.variableDB_.getName(block.getFieldValue('variable'), Blockly.Variables.NAME_TYPE);
    var dropdown_position = block.getFieldValue('position');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'vector>'] = '#include ' + '<vector>'
    var code = variable_variable + dropdown_position + '()';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['fun_vector_remove_end'] = function(block) {
    var variable_variable = Blockly.Arduino.variableDB_.getName(block.getFieldValue('variable'), Blockly.Variables.NAME_TYPE);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'map>'] = '#include ' + '<map>'
    var code = 'if (!' + variable_variable + '.empty()) { ' + variable_variable + '.pop_back();' + ' }' + '\n';
    return code;
};
Blockly.Arduino['data_vector_iterator_begin'] = function(block) {
    var variable_variable = Blockly.Arduino.variableDB_.getName(block.getFieldValue('variable'), Blockly.Variables.NAME_TYPE);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'map>'] = '#include ' + '<map>'
    var code = variable_variable + '.begin()';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['data_vector_empty'] = function(block) {
    var variable_variable = Blockly.Arduino.variableDB_.getName(block.getFieldValue('variable'), Blockly.Variables.NAME_TYPE);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'vector>'] = '#include ' + '<vector>'
    var code = variable_variable + '.empty()';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['fun_vector_remove_first'] = function(block) {
    var variable_variable = Blockly.Arduino.variableDB_.getName(block.getFieldValue('variable'), Blockly.Variables.NAME_TYPE);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'map>'] = '#include ' + '<map>'
    var code = 'if (!' + variable_variable + '.empty()) { ' + variable_variable + '.erase(' + variable_variable + '.begin()); }' + '\n';
    return code;
};
Blockly.Arduino['declare_vector_iterator_assignment'] = function(block) {
    var variable_iterator_variable = Blockly.Arduino.variableDB_.getName(block.getFieldValue('iterator_variable'), Blockly.Variables.NAME_TYPE);
    var variable_variable = Blockly.Arduino.variableDB_.getName(block.getFieldValue('variable'), Blockly.Variables.NAME_TYPE);
    var dropdown_iterator = block.getFieldValue('iterator');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'vector>'] = '#include ' + '<vector>'
    var code = 'auto ' + variable_iterator_variable + ' = ' + variable_variable + '.' + dropdown_iterator + '();' + '\n';
    return code;
};
Blockly.Arduino['fun_vector_for'] = function(block) {
    var variable_variable = Blockly.Arduino.variableDB_.getName(block.getFieldValue('variable'), Blockly.Variables.NAME_TYPE);
    var variable_item = Blockly.Arduino.variableDB_.getName(block.getFieldValue('item'), Blockly.Variables.NAME_TYPE);
    var statements_code = Blockly.Arduino.statementToCode(block, 'code');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'vector>'] = '#include ' + '<vector>'
    var code = 'for ( const auto &' + variable_item + ' : ' + variable_variable + ') {' + statements_code + '}' + '\n';
    return code;
};
Blockly.Arduino['data_vector_iterator_end'] = function(block) {
    var variable_variable = Blockly.Arduino.variableDB_.getName(block.getFieldValue('variable'), Blockly.Variables.NAME_TYPE);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'map>'] = '#include ' + '<map>'
    var code = variable_variable + '.end()';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};

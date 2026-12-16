Blockly.Arduino['declare_flag_var'] = function(block) {
    var variable_flags = Blockly.Arduino.variableDB_.getName(block.getFieldValue('flags'), Blockly.Variables.NAME_TYPE);
    var dropdown_bit = block.getFieldValue('bit');
    // TODO: Assemble Arduino into code variable.
    var code = 'uint' + dropdown_bit + '_t ' + variable_flags + ';' + '\n';
    return code;
};
Blockly.Arduino['declare_flag_var_assignment'] = function(block) {
    var variable_flags = Blockly.Arduino.variableDB_.getName(block.getFieldValue('flags'), Blockly.Variables.NAME_TYPE);
    var dropdown_bit = block.getFieldValue('bit');
    var value_value = Blockly.Arduino.valueToCode(block, 'value', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = 'uint' + dropdown_bit + '_t ' + variable_flags + ' = ' + value_value + ';' + '\n';
    return code;
};
Blockly.Arduino['fun_flag_add'] = function(block) {
    var variable_flags = Blockly.Arduino.variableDB_.getName(block.getFieldValue('flags'), Blockly.Variables.NAME_TYPE);
    var variable_flag = Blockly.Arduino.variableDB_.getName(block.getFieldValue('flag'), Blockly.Variables.NAME_TYPE);
    // TODO: Assemble Arduino into code variable.
    var code = variable_flags + ' |= ' + variable_flag + ';' + '\n';
    return code;
};
Blockly.Arduino['declare_flag_val_assignment'] = function(block) {
    var variable_flag = Blockly.Arduino.variableDB_.getName(block.getFieldValue('flag'), Blockly.Variables.NAME_TYPE);
    var variable_flags = Blockly.Arduino.variableDB_.getName(block.getFieldValue('flags'), Blockly.Variables.NAME_TYPE);
    var value_bit = Blockly.Arduino.valueToCode(block, 'bit', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = 'const auto ' + variable_flag + ' = ' + variable_flags + ' << ' + value_bit + ';' + '\n';
    return code;
};
Blockly.Arduino['fun_flag_remove'] = function(block) {
    var variable_flags = Blockly.Arduino.variableDB_.getName(block.getFieldValue('flags'), Blockly.Variables.NAME_TYPE);
    var variable_flag = Blockly.Arduino.variableDB_.getName(block.getFieldValue('flag'), Blockly.Variables.NAME_TYPE);
    // TODO: Assemble Arduino into code variable.
    var code = variable_flags + ' &= ' + '~' + variable_flag + ';' + '\n';
    return code;
};
Blockly.Arduino['data_flag_has'] = function(block) {
    var variable_flags = Blockly.Arduino.variableDB_.getName(block.getFieldValue('flags'), Blockly.Variables.NAME_TYPE);
    var variable_flag = Blockly.Arduino.variableDB_.getName(block.getFieldValue('flag'), Blockly.Variables.NAME_TYPE);
    // TODO: Assemble Arduino into code variable.
    var code = '(' + variable_flags + ' & ' + variable_flag + ') == ' + variable_flag;
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};

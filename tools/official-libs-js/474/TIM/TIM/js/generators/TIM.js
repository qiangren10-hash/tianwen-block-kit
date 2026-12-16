Blockly.Arduino['tim_zhuce'] = function(block) {
    var text_a1 = block.getFieldValue('A1');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['var_declare_' + 'uint16 xdata TIM_' + text_a1 + '=0;'] = 'uint16 xdata TIM_' + text_a1 + '=0;'
    Blockly.Arduino.definitions_['var_declare_' + 'bit flag_' + text_a1 + '=1;'] = 'bit flag_' + text_a1 + '=1;'
    var code = 'TIM_' + text_a1 + '= ' + 'TIM_' + text_a1 + ' + 1;' + '\n';
    return code;
};
Blockly.Arduino['tim_run'] = function(block) {
    var text_a1 = block.getFieldValue('A1');
    var value_me = Blockly.Arduino.valueToCode(block, 'me', Blockly.Arduino.ORDER_ATOMIC);
    var dropdown_tim = block.getFieldValue('tim');
    var statements_name = Blockly.Arduino.statementToCode(block, 'NAME');
    // TODO: Assemble Arduino into code variable.
    var code = 'if(flag_' + text_a1 + '){' + '\n' + '  if(TIM_' + text_a1 + ' > ' + value_me + ' * ' + dropdown_tim + '){' + '\n' + '  TIM_' + text_a1 + ' = 0;' + '\n' + statements_name + '\n' + ' }' + '\n' + '}' + '\n';
    return code;
};
Blockly.Arduino['tim_offon'] = function(block) {
    var text_a1 = block.getFieldValue('A1');
    var value_me = Blockly.Arduino.valueToCode(block, 'me', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = 'TIM_' + text_a1 + ' =  0;' + '\n' + 'flag_' + text_a1 + ' = ' + value_me + ';' + '\n';
    return code;
};
Blockly.Arduino['tim_bool'] = function(block) {
    var dropdown_bool = block.getFieldValue('bool');
    // TODO: Assemble Arduino into code variable.
    var code = dropdown_bool;
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};

Blockly.Arduino['ys_us_jq'] = function(block) {
    var value_yc = Blockly.Arduino.valueToCode(block, 'yc', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + "Lib/delay.h"] = '#include "' + "Lib/delay.h" + '"'
    var code = "ys_us_jq(" + value_yc + ");" + "\n";
    return code;
};
Blockly.Arduino['ys_us'] = function(block) {
    var value_ys = Blockly.Arduino.valueToCode(block, 'ys', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + "Lib/delay.h"] = '#include "' + "Lib/delay.h" + '"'
    var code = "ys_us(" + value_ys + ");" + "\n";
    return code;
};
Blockly.Arduino['wanneng1'] = function(block) {
    var text_name = block.getFieldValue('NAME');
    // TODO: Assemble Arduino into code variable.
    var code = ''+ text_name;
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['zijia_a'] = function(block) {
    var dropdown_bian = block.getFieldValue('BIAN');
    var variable_lian = Blockly.Arduino.variableDB_.getName(block.getFieldValue('LIAN'), Blockly.Variables.NAME_TYPE);
    // TODO: Assemble Arduino into code variable.
    var code = dropdown_bian + variable_lian;
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['zijia_c'] = function(block) {
    var variable_bian = Blockly.Arduino.variableDB_.getName(block.getFieldValue('BIAN'), Blockly.Variables.NAME_TYPE);
    var dropdown_lian = block.getFieldValue('LIAN');
    // TODO: Assemble Arduino into code variable.
    var code = variable_bian + dropdown_lian;
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['zijia_b'] = function(block) {
    var variable_bian = Blockly.Arduino.variableDB_.getName(block.getFieldValue('BIAN'), Blockly.Variables.NAME_TYPE);
    var dropdown_lian = block.getFieldValue('LIAN');
    // TODO: Assemble Arduino into code variable.
    var code = variable_bian + dropdown_lian + ';';
    return code;
};
Blockly.Arduino['bianliang'] = function(block) {
    var number_name = block.getFieldValue('NAME');
    // TODO: Assemble Arduino into code variable.
    var code = number_name;
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};

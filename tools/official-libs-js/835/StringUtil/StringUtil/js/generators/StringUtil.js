Blockly.Arduino['data_empty'] = function(block) {
    var value_input_string = Blockly.Arduino.valueToCode(block, 'input_string', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = value_input_string + '.length() == 0';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['data_contains'] = function(block) {
    var value_input_string = Blockly.Arduino.valueToCode(block, 'input_string', Blockly.Arduino.ORDER_ATOMIC);
    var value_target_string = Blockly.Arduino.valueToCode(block, 'target_string', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = value_input_string + '.indexOf(' + value_target_string + ', 0) != -1';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['data_split_string_by_delimiter'] = function(block) {
    var value_input_string = Blockly.Arduino.valueToCode(block, 'input_string', Blockly.Arduino.ORDER_ATOMIC);
    var value_delimiter = Blockly.Arduino.valueToCode(block, 'delimiter', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'stringutil'] = '#include "' + 'stringutil.h' + '"'
    var code = 'SplitStringByDelimiter(' + value_input_string + ', ' + value_delimiter + ')';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['fun_trim_string'] = function(block) {
    var value_input_string = Blockly.Arduino.valueToCode(block, 'input_string', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = value_input_string + '.trim();' + '\n';
    return code;
};
Blockly.Arduino['data_sub_string_rannge'] = function(block) {
    var value_input_string = Blockly.Arduino.valueToCode(block, 'input_string', Blockly.Arduino.ORDER_ATOMIC);
    var value_start_index = Blockly.Arduino.valueToCode(block, 'start_index', Blockly.Arduino.ORDER_ATOMIC);
    var value_end_index = Blockly.Arduino.valueToCode(block, 'end_index', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = value_input_string + '.substring(' + value_start_index + ', ' + value_end_index + ')';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['data_sub_string'] = function(block) {
    var value_input_string = Blockly.Arduino.valueToCode(block, 'input_string', Blockly.Arduino.ORDER_ATOMIC);
    var value_start_index = Blockly.Arduino.valueToCode(block, 'start_index', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = value_input_string + '.substring(' + value_start_index + ')';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['data_blank'] = function(block) {
    var value_input_string = Blockly.Arduino.valueToCode(block, 'input_string', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = value_input_string + '.trim().length() == 0';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};

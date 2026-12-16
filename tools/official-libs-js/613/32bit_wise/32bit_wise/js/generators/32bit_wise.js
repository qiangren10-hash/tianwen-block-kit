Blockly.Arduino['sub_wise'] = function(block) {
    var value_pin = Blockly.Arduino.valueToCode(block, 'PIN', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = value_pin + ' -- ' + ';' + '\n';
    return code;
};
Blockly.Arduino['add_wise'] = function(block) {
    var value_pin = Blockly.Arduino.valueToCode(block, 'PIN', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = value_pin + ' ++ ' + ';' + '\n';
    return code;
};
Blockly.Arduino['and_wise'] = function(block) {
    var variable_i = Blockly.Arduino.variableDB_.getName(block.getFieldValue('i'), Blockly.Variables.NAME_TYPE);
    var value_name = Blockly.Arduino.valueToCode(block, 'NAME', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = variable_i + ' &= ' + variable_i + ';' + '\n';
    return code;
};
Blockly.Arduino['or_wise'] = function(block) {
    var variable_i = Blockly.Arduino.variableDB_.getName(block.getFieldValue('i'), Blockly.Variables.NAME_TYPE);
    var value_name = Blockly.Arduino.valueToCode(block, 'NAME', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = variable_i + ' |= ' + variable_i + ';' + '\n';
    return code;
};
Blockly.Arduino['and_ope'] = function(block) {
    var value_name = Blockly.Arduino.valueToCode(block, 'NAME', Blockly.Arduino.ORDER_ATOMIC);
    var value_name1 = Blockly.Arduino.valueToCode(block, 'NAME1', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = value_name + ' &= ' + value_name1 + ';' + '\n';
    return code;
};
Blockly.Arduino['or_ope'] = function(block) {
    var value_name = Blockly.Arduino.valueToCode(block, 'NAME', Blockly.Arduino.ORDER_ATOMIC);
    var value_name1 = Blockly.Arduino.valueToCode(block, 'NAME1', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = value_name + ' |= ' + value_name1 + ';' + '\n';
    return code;
};
Blockly.Arduino['add_ope'] = function(block) {
    var value_name = Blockly.Arduino.valueToCode(block, 'NAME', Blockly.Arduino.ORDER_ATOMIC);
    var value_name1 = Blockly.Arduino.valueToCode(block, 'NAME1', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = value_name + ' += ' + value_name1 + ';' + '\n';
    return code;
};
Blockly.Arduino['sub_ope'] = function(block) {
    var value_name = Blockly.Arduino.valueToCode(block, 'NAME', Blockly.Arduino.ORDER_ATOMIC);
    var value_name1 = Blockly.Arduino.valueToCode(block, 'NAME1', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = value_name + ' -= ' + value_name1 + ';' + '\n';
    return code;
};

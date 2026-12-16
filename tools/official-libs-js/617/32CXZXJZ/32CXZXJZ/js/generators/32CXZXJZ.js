Blockly.Arduino['return_0'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    var code = 'return' + ';' + '\n';
    return code;
};
Blockly.Arduino['goto_pro'] = function(block) {
    var value_name = Blockly.Arduino.valueToCode(block, 'NAME', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = 'goto  ' + value_name + ';' + '\n';
    return code;
};
Blockly.Arduino['break'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    var code = 'break' + ';' + '\n';
    return code;
};
Blockly.Arduino['return_1'] = function(block) {
    var value_name = Blockly.Arduino.valueToCode(block, 'NAME', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = 'return  ' + value_name + ';' + '\n';
    return code;
};
Blockly.Arduino['goto_mark'] = function(block) {
    var value_name = Blockly.Arduino.valueToCode(block, 'NAME', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = value_name + ':' + '\n';
    return code;
};

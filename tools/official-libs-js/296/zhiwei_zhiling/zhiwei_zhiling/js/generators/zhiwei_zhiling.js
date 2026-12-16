Blockly.Arduino['zhi_1'] = function(block) {
    var value_name = Blockly.Arduino.valueToCode(block, 'NAME', Blockly.Arduino.ORDER_ATOMIC);
    var value_pin = Blockly.Arduino.valueToCode(block, 'PIN', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = value_name + " = (" + value_name + "|" + value_pin + ");" + "\n";
    return code;
};
Blockly.Arduino['zhi_0'] = function(block) {
    var value_name = Blockly.Arduino.valueToCode(block, 'NAME', Blockly.Arduino.ORDER_ATOMIC);
    var value_pin = Blockly.Arduino.valueToCode(block, 'PIN', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = value_name + " = (" + value_name + "&~" + value_pin + ");" + "\n";
    return code;
};

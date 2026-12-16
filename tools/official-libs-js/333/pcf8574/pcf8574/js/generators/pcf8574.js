Blockly.Arduino['erp_pcf8574_start'] = function(block) {
    var text_name = block.getFieldValue('NAME');
    var value_addr = Blockly.Arduino.valueToCode(block, 'addr', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + "Wire.h"] = '#include "' + "Wire.h" + '"'
    Blockly.Arduino.definitions_['include_' + "PCF8574.h"] = '#include "' + "PCF8574.h" + '"'
    "PCF8574 " + text_name + ";"
    var code = text_name + ".begin(" + value_addr + ");" + "\n";
    return code;
};
Blockly.Arduino['erp_pcf8574_mode2'] = function(block) {
    var text_name2 = block.getFieldValue('NAME2');
    var value_pin = Blockly.Arduino.valueToCode(block, 'pin', Blockly.Arduino.ORDER_ATOMIC);
    var dropdown_name = block.getFieldValue('NAME');
    // TODO: Assemble Arduino into code variable.
    var code = text_name2 + ".pinMode(" + value_pin + "," + dropdown_name + ");" + "\n";
    return code;
};
Blockly.Arduino['erp_pcf8574_out'] = function(block) {
    var text_name2 = block.getFieldValue('NAME2');
    var value_pin = Blockly.Arduino.valueToCode(block, 'pin', Blockly.Arduino.ORDER_ATOMIC);
    var value_d = Blockly.Arduino.valueToCode(block, 'd', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = text_name2 + ".digitalWrite(" + value_pin + "," + value_d + ");" + "\n";
    return code;
};
Blockly.Arduino['erp_pcf8574_in'] = function(block) {
    var text_name2 = block.getFieldValue('NAME2');
    var value_pin = Blockly.Arduino.valueToCode(block, 'pin', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = text_name2 + ".digitalRead(" + value_pin + ");";
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['erp_pcf8574_toggle'] = function(block) {
    var text_name2 = block.getFieldValue('NAME2');
    var value_pin = Blockly.Arduino.valueToCode(block, 'pin', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = text_name2 + ".toggle(" + value_pin + ");" + "\n";
    return code;
};

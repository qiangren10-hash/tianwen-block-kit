Blockly.Arduino['asrpro_io_set'] = function(block) {
    var value_name = Blockly.Arduino.valueToCode(block, 'NAME', Blockly.Arduino.ORDER_ATOMIC);
    var dropdown_name = block.getFieldValue('NAME');
    // TODO: Assemble Arduino into code variable.
    var code = "setPinFun(" + value_name + "," + dropdown_name + ");" + "\n";
    return code;
};
Blockly.Arduino['asr_pro_io'] = function(block) {
    var dropdown_name = block.getFieldValue('NAME');
    // TODO: Assemble Arduino into code variable.
    var code = dropdown_name;
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['asrpro_io_pull'] = function(block) {
    var value_name = Blockly.Arduino.valueToCode(block, 'NAME', Blockly.Arduino.ORDER_ATOMIC);
    var dropdown_name = block.getFieldValue('NAME');
    // TODO: Assemble Arduino into code variable.
    var code = "dpmu_set_io_pull(pinToFun[" + value_name + "]," + dropdown_name + ");" + "\n";
    return code;
};
Blockly.Arduino['asrpro_io_open_drain'] = function(block) {
    var value_name = Blockly.Arduino.valueToCode(block, 'NAME', Blockly.Arduino.ORDER_ATOMIC);
    var dropdown_name = block.getFieldValue('NAME');
    // TODO: Assemble Arduino into code variable.
    var code = "dpmu_set_io_open_drain(pinToFun[" + value_name + "]," + dropdown_name + ");" + "\n";
    return code;
};
Blockly.Arduino['asrpro_io_direction'] = function(block) {
    var value_name = Blockly.Arduino.valueToCode(block, 'NAME', Blockly.Arduino.ORDER_ATOMIC);
    var dropdown_name = block.getFieldValue('NAME');
    // TODO: Assemble Arduino into code variable.
    var code = "dpmu_set_io_direction(pinToFun[" + value_name + "]," + dropdown_name + ");" + "\n";
    return code;
};
Blockly.Arduino['asrpro_io_driver_strength'] = function(block) {
    var value_name = Blockly.Arduino.valueToCode(block, 'NAME', Blockly.Arduino.ORDER_ATOMIC);
    var dropdown_name = block.getFieldValue('NAME');
    // TODO: Assemble Arduino into code variable.
    var code = "dpmu_set_io_driver_strength(pinToFun[" + value_name + "]," + dropdown_name + ");" + "\n";
    return code;
};
Blockly.Arduino['asrpro_io_adio'] = function(block) {
    var dropdown_io_name = block.getFieldValue('IO_NAME');
    var dropdown_mode = block.getFieldValue('MODE');
    // TODO: Assemble Arduino into code variable.
    var code = "dpmu_set_adio_reuse(" + dropdown_io_name + "," + dropdown_mode + ");" + "\n";
    return code;
};

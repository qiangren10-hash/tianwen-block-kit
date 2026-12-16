Blockly.Arduino['my_led_off'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.setups_["P0M0 &= 0xf8;P0M1 &= 0xf8;//P0低三位模式为准双向"] = "P0M0 &= 0xf8;P0M1 &= 0xf8;//P0低三位模式为准双向"
    var code = "P0_1 = 1;" + "\n";
    return code;
};
Blockly.Arduino['my_led_on'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.setups_["P0M0 &= 0xf8;P0M1 &= 0xf8;//P0低三位模式为准双向"] = "P0M0 &= 0xf8;P0M1 &= 0xf8;//P0低三位模式为准双向"
    var code = "P0_1 = 0;" + "\n";
    return code;
};

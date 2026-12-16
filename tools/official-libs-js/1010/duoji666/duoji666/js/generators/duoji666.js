Blockly.Arduino['asrpro_my_servo_init'] = function(block) {
    var value_pin = Blockly.Arduino.valueToCode(block, 'PIN', Blockly.Arduino.ORDER_ATOMIC);
    var value_min_us = Blockly.Arduino.valueToCode(block, 'MIN_US', Blockly.Arduino.ORDER_ATOMIC);
    var value_max_us = Blockly.Arduino.valueToCode(block, 'MAX_US', Blockly.Arduino.ORDER_ATOMIC);
    var value_angle = Blockly.Arduino.valueToCode(block, 'ANGLE', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'ASRPRO_my_servo'] = '#include ' + '<ASRPRO_my_servo.h>'
    var code = 'asrpro_my_servo_init(' + value_pin + ',' + value_min_us + ',' + value_max_us + ',' + value_angle + ');' + '\n' + '\n';
    return code;
};

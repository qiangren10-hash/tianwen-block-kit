Blockly.Arduino['servo_write'] = function(block) {
    var value_ioinput = Blockly.Arduino.valueToCode(block, 'ioinput', Blockly.Arduino.ORDER_ATOMIC);
    var value_num = Blockly.Arduino.valueToCode(block, 'num', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_ch32v_servo'] = '#include "myLib/CH32V_SERVO.h"'
    Blockly.Arduino.definitions_['var_declare_servo_' + value_ioinput] = 'Servo servo_' + value_ioinput + ';'
    Blockly.Arduino.setups_['servo_attach_' + value_ioinput] = 'servo_' + value_ioinput + '.attach(' + value_ioinput + ');'
    var code = 'servo_' + value_ioinput + '.write(' + value_num + ');\n';
    return code;
};

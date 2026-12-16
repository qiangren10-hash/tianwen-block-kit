Blockly.Arduino['pwm15_init'] = function(block) {
    var dropdown_pwm_ch = block.getFieldValue('pwm_ch');
    var value_freq = Blockly.Arduino.valueToCode(block, 'freq', Blockly.Arduino.ORDER_ATOMIC);
    var value_duty = Blockly.Arduino.valueToCode(block, 'duty', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_STC8A_PWM_15BIT'] = '#include "mylib/STC8A_PWM_15BIT.h"';
if (!Blockly.Arduino.definitions_['include_PWM15_DUTY_MAX']) 
Blockly.Arduino.definitions_['include_PWM15_DUTY_MAX'] = '#define PWM15_DUTY_MAX 1000';
    var code = 'pwm15_init('+dropdown_pwm_ch+','+value_freq+','+value_duty+');\n';
    return code;
};
Blockly.Arduino['pwm15_duty'] = function(block) {
    var dropdown_pwm_ch = block.getFieldValue('pwm_ch');
    var value_duty = Blockly.Arduino.valueToCode(block, 'duty', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_STC8A_PWM_15BIT'] = '#include "mylib/STC8A_PWM_15BIT.h"';
    var code = 'pwm15_duty('+dropdown_pwm_ch+','+value_duty+');\n';
    return code;
};
Blockly.Arduino['pwm15_freq'] = function(block) {
    var value_freq = Blockly.Arduino.valueToCode(block, 'freq', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_STC8A_PWM_15BIT'] = '#include "mylib/STC8A_PWM_15BIT.h"';
    var code = 'pwm15_freq('+value_freq+');\n';
    return code;
};
Blockly.Arduino['pwm15_duty_max'] = function(block) {
    var value_duty_max = Blockly.Arduino.valueToCode(block, 'duty_max', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_STC8A_PWM_15BIT'] = '#include "mylib/STC8A_PWM_15BIT.h"';
Blockly.Arduino.definitions_['include_PWM15_DUTY_MAX'] = '#define PWM15_DUTY_MAX '+value_duty_max;
    return '';
};

Blockly.Arduino['asrpro_hsd_led_wei'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    var code = "pwm_set_duty(PWM2,300,1000)" + "\n";
    return code;
};
Blockly.Arduino['asrpro_hsd_led_zhong'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    var code = "pwm_set_duty(PWM2,500,1000)" + "\n";
    return code;
};
Blockly.Arduino['asrpro_hsd_led_gao'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    var code = "pwm_set_duty(PWM2,1000,1000)" + "\n";
    return code;
};

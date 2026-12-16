Blockly.Arduino['asrpro_isa_led_off'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'asr_event.h'] = '#include "' + 'asr_event.h' + '"'
    var code = 'digital_write(4,1);' + '\n';
    return code;
};
Blockly.Arduino['asrpro_isa_led_on'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'asr_event.h'] = '#include "' + 'asr_event.h' + '"'
    var code = 'digital_write(4,0);' + '\n';
    return code;
};
Blockly.Arduino['asrpro_isa_led_medium'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'asr_event.h'] = '#include "' + 'asr_event.h' + '"'
    var code = 'set_pwm((4),1000,700);' + '\n';
    return code;
};
Blockly.Arduino['asrpro_isa_led_large'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'asr_event.h'] = '#include "' + 'asr_event.h' + '"'
    var code = 'set_pwm((4),1000,1000);' + '\n';
    return code;
};
Blockly.Arduino['asrpro_isa_led_small'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'asr_event.h'] = '#include "' + 'asr_event.h' + '"'
    var code = 'set_pwm((4),1000,500);' + '\n';
    return code;
};

Blockly.Arduino['play_audio_int'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_mylib_asr_event'] = '#include "myLib/asr_event.h"'
    return '';
};
Blockly.Arduino['play_audio'] = function(block) {
    var value_arg1 = Blockly.Arduino.valueToCode(block, 'arg1', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_mylib_asr_event'] = '#include "myLib/asr_event.h"'
    var code = 'play_audio('+value_arg1+');\n';
    return code;
};

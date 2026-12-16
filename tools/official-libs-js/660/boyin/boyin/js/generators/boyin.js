Blockly.Arduino['bo_shen2'] = function(block) {
    var value_arg2 = Blockly.Arduino.valueToCode(block, 'arg2', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_mylib_asr_event'] = '#include "myLib/asr_event.h"'
    var code = 'prompt_play_by_cmd_id(' + value_arg2 + ', -1, play_end_callback, false)';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['bo_shen_int'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_mylib_LB_YuYinKu1A'] = '#include "myLib/LB_YuYinKu1A.h"'
    Blockly.Arduino.definitions_['include_mylib_asr_event'] = '#include "myLib/asr_event.h"'
    return '';
};
Blockly.Arduino['bo_shen'] = function(block) {
    var value_arg1 = Blockly.Arduino.valueToCode(block, 'arg1', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_mylib_asr_event'] = '#include "myLib/asr_event.h"'
    var code = 'play_audio('+value_arg1+');\n';
    return code;
};
Blockly.Arduino['bo_shen3'] = function(block) {
    var value_arg2 = Blockly.Arduino.valueToCode(block, 'arg2', Blockly.Arduino.ORDER_ATOMIC);
    var dropdown_name = block.getFieldValue('NAME');
    var dropdown_name2 = block.getFieldValue('NAME2');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_mylib_LB_YuYinKu1A'] = '#include "myLib/LB_YuYinKu1A.h"'
    var code = 'F11_BoBaoIDJiuDi0(' + value_arg2 + ',' + dropdown_name + ',' + dropdown_name2 + ');' + '\n';
    return code;
};
Blockly.Arduino['bo_shen5'] = function(block) {
    var value_arg2 = Blockly.Arduino.valueToCode(block, 'arg2', Blockly.Arduino.ORDER_ATOMIC);
    var dropdown_name = block.getFieldValue('NAME');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_mylib_asr_event'] = '#include "myLib/asr_event.h"'
    var code = 'play_num((int64_t)(' + value_arg2 + '* 100),' + dropdown_name + ');' + '\n';
    return code;
};

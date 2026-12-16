Blockly.Arduino['tts_alert'] = function(block) {
    var dropdown_port = block.getFieldValue('port');
    var dropdown_alert = block.getFieldValue('alert');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'lib_UART'] = '#include "' + 'lib/UART.h' + '"'
    Blockly.Arduino.definitions_['include_' + 'mylib_TW_TTS'] = '#include "' + 'mylib/TW_TTS.h' + '"'
    var code = 'TTS_alert(' + dropdown_port + ',' + dropdown_alert + ');' + '\n';
    return code;
};
Blockly.Arduino['tts_tone'] = function(block) {
    var dropdown_port = block.getFieldValue('port');
    var value_tone = Blockly.Arduino.valueToCode(block, 'tone', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'lib_UART'] = '#include "' + 'lib/UART.h' + '"'
    Blockly.Arduino.definitions_['include_' + 'mylib_TW_TTS'] = '#include "' + 'mylib/TW_TTS.h' + '"'
    var code = 'TTS_tone(' + dropdown_port + ',' + value_tone + ');' + '\n';
    return code;
};
Blockly.Arduino['tts_speed'] = function(block) {
    var dropdown_port = block.getFieldValue('port');
    var value_spd = Blockly.Arduino.valueToCode(block, 'spd', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'lib_UART'] = '#include "' + 'lib/UART.h' + '"'
    Blockly.Arduino.definitions_['include_' + 'mylib_TW_TTS'] = '#include "' + 'mylib/TW_TTS.h' + '"'
    var code = 'TTS_speed(' + dropdown_port + ',' + value_spd + ');' + '\n';
    return code;
};
Blockly.Arduino['tts_volume'] = function(block) {
    var dropdown_port = block.getFieldValue('port');
    var value_vol = Blockly.Arduino.valueToCode(block, 'vol', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'lib_UART'] = '#include "' + 'lib/UART.h' + '"'
    Blockly.Arduino.definitions_['include_' + 'mylib_TW_TTS'] = '#include "' + 'mylib/TW_TTS.h' + '"'
    var code = 'TTS_volume(' + dropdown_port + ',' + value_vol + ');' + '\n';
    return code;
};
Blockly.Arduino['tts_play_num'] = function(block) {
    var dropdown_port = block.getFieldValue('port');
    var dropdown_num = block.getFieldValue('num');
    var value_val = Blockly.Arduino.valueToCode(block, 'val', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'lib_UART'] = '#include "' + 'lib/UART.h' + '"'
    Blockly.Arduino.definitions_['include_' + 'mylib_TW_TTS'] = '#include "' + 'mylib/TW_TTS.h' + '"'
    var code = 'TTS_play(' + dropdown_port + ',"' + dropdown_num + value_val + '");' + '\n';
    return code;
};
Blockly.Arduino['tts_play'] = function(block) {
    var dropdown_port = block.getFieldValue('port');
    var value_str = Blockly.Arduino.valueToCode(block, 'str', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'lib_UART'] = '#include "' + 'lib/UART.h' + '"'
    Blockly.Arduino.definitions_['include_' + 'mylib_TW_TTS'] = '#include "' + 'mylib/TW_TTS.h' + '"'
    var code = 'TTS_play(' + dropdown_port + ',' + value_str + ');' + '\n';
    return code;
};
Blockly.Arduino['tts_init'] = function(block) {
    var dropdown_port = block.getFieldValue('port');
    // var dropdown_bit = block.getFieldValue('bit');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'lib_UART'] = '#include "' + 'lib/UART.h' + '"'
    Blockly.Arduino.definitions_['include_' + 'mylib_TW_TTS'] = '#include "' + 'mylib/TW_TTS.h' + '"'
    var tim =dropdown_port.slice(5,7);
    var code = 'TTS_begin' + dropdown_port  + '9600,TIM'+tim+');' + '\n';
    return code;
};
Blockly.Arduino['tts_msg'] = function(block) {
    var dropdown_port = block.getFieldValue('port');
    var dropdown_msg = block.getFieldValue('msg');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'lib_UART'] = '#include "' + 'lib/UART.h' + '"'
    Blockly.Arduino.definitions_['include_' + 'mylib_TW_TTS'] = '#include "' + 'mylib/TW_TTS.h' + '"'
    var code = 'TTS_play_msg(' + dropdown_port + ',' + dropdown_msg + ');' + '\n';
    return code;
};
Blockly.Arduino['tts_ring'] = function(block) {
    var dropdown_port = block.getFieldValue('port');
    var dropdown_ring = block.getFieldValue('ring');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'lib_UART'] = '#include "' + 'lib/UART.h' + '"'
    Blockly.Arduino.definitions_['include_' + 'mylib_TW_TTS'] = '#include "' + 'mylib/TW_TTS.h' + '"'
    var code = 'TTS_play_ring(' + dropdown_port + ',' + dropdown_ring + ');' + '\n';
    return code;
};
Blockly.Arduino['tts_action'] = function(block) {
    var dropdown_port = block.getFieldValue('port');
    var dropdown_action = block.getFieldValue('action');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'lib_UART'] = '#include "' + 'lib/UART.h' + '"'
    Blockly.Arduino.definitions_['include_' + 'mylib_TW_TTS'] = '#include "' + 'mylib/TW_TTS.h' + '"'
    var code = dropdown_action + dropdown_port + ');' + '\n';
    return code;
};
Blockly.Arduino['tts_querystate'] = function(block) {
    var dropdown_port = block.getFieldValue('port');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'lib_UART'] = '#include "' + 'lib/UART.h' + '"'
    Blockly.Arduino.definitions_['include_' + 'mylib_TW_TTS'] = '#include "' + 'mylib/TW_TTS.h' + '"'
    var code = 'TTS_queryState(' + dropdown_port + ')';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['tts_state'] = function(block) {
    var dropdown_state = block.getFieldValue('state');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'lib_UART'] = '#include "' + 'lib/UART.h' + '"'
    Blockly.Arduino.definitions_['include_' + 'mylib_TW_TTS'] = '#include "' + 'mylib/TW_TTS.h' + '"'
    var code = dropdown_state;
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};

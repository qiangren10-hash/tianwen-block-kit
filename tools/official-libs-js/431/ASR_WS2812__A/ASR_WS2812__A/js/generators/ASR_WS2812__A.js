Blockly.Arduino['asr_ws2812_a_pixel_init'] = function(block) {
    var value_num_leds = Blockly.Arduino.valueToCode(block, 'num_leds', Blockly.Arduino.ORDER_ATOMIC);
    var value_port = Blockly.Arduino.valueToCode(block, 'port', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_ASR_WS2812'] = '#include "myLib/asr_ws2812.h"';
    Blockly.Arduino.definitions_['WS2812_' + value_port] = 'WS2812_A ASR_WS2812_' + value_port + '(' + value_port + ');';
    var code = 'ASR_WS2812_' + value_port + '.pixel_init(' + value_num_leds + ');\n';
    return code;
};
Blockly.Arduino['asr_ws2812_a_pixel_set_color'] = function(block) {
    var value_num = Blockly.Arduino.valueToCode(block, 'num', Blockly.Arduino.ORDER_ATOMIC);
    var colour_color = block.getFieldValue('color');
    var value_light = Blockly.Arduino.valueToCode(block, 'light', Blockly.Arduino.ORDER_ATOMIC);
    var value_port = Blockly.Arduino.valueToCode(block, 'port', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_ASR_WS2812'] = '#include "myLib/asr_ws2812.h"';
    Blockly.Arduino.definitions_['WS2812_' + value_port] = 'WS2812 ASR_WS2812_' + value_port + '(' + value_port + ');';
    var sColorChange = [];
    for (var i = 1; i < 7; i += 2) {
        sColorChange.push(parseInt(parseInt("0x" + colour_color.slice(i, i + 2))));
    }
    var code = 'ASR_WS2812_' + value_port + '.setBrightness(' + value_light + ');\n' +
        'ASR_WS2812_' + value_port + '.pixel_set_color(' + value_num + ',' + sColorChange[0] + ',' + sColorChange[1] + ',' + sColorChange[2] + ');\n';
    return code;
};
Blockly.Arduino['asr_ws2812_a_pixel_set_color2'] = function(block) {
    var value_num = Blockly.Arduino.valueToCode(block, 'num', Blockly.Arduino.ORDER_ATOMIC);
    var value_r = Blockly.Arduino.valueToCode(block, 'R', Blockly.Arduino.ORDER_ATOMIC);
    var value_g = Blockly.Arduino.valueToCode(block, 'G', Blockly.Arduino.ORDER_ATOMIC);
    var value_b = Blockly.Arduino.valueToCode(block, 'B', Blockly.Arduino.ORDER_ATOMIC);
    var value_port = Blockly.Arduino.valueToCode(block, 'port', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_ASR_WS2812'] = '#include "myLib/asr_ws2812.h"';
    Blockly.Arduino.definitions_['WS2812_' + value_port] = 'WS2812 ASR_WS2812_' + value_port + '(' + value_port + ');';
    var code = 'ASR_WS2812_' + value_port + '.pixel_set_color('+value_num+',' + value_r + ',' + value_g + ',' + value_b +');\n';
    return code;
};
Blockly.Arduino['asr_ws2812_a_pixel_set_all_color'] = function(block) {
    var colour_color = block.getFieldValue('color');
    var value_light = Blockly.Arduino.valueToCode(block, 'light', Blockly.Arduino.ORDER_ATOMIC);
    var value_port = Blockly.Arduino.valueToCode(block, 'port', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_ASR_WS2812'] = '#include "myLib/asr_ws2812.h"';
    Blockly.Arduino.definitions_['WS2812_' + value_port] = 'WS2812 ASR_WS2812_' + value_port + '(' + value_port + ');';
    var sColorChange = [];
    for (var i = 1; i < 7; i += 2) {
        sColorChange.push(parseInt(parseInt("0x" + colour_color.slice(i, i + 2))));
    }
    var code = 'ASR_WS2812_' + value_port + '.setBrightness(' + value_light + ');\n' +
        'ASR_WS2812_' + value_port + '.pixel_set_all_color(' + sColorChange[0] + ',' + sColorChange[1] + ',' + sColorChange[2] + ');\n';
    return code;
};
Blockly.Arduino['asr_ws2812_a_pixel_set_all_color2'] = function(block) {
    var value_r = Blockly.Arduino.valueToCode(block, 'R', Blockly.Arduino.ORDER_ATOMIC);
    var value_g = Blockly.Arduino.valueToCode(block, 'G', Blockly.Arduino.ORDER_ATOMIC);
    var value_b = Blockly.Arduino.valueToCode(block, 'B', Blockly.Arduino.ORDER_ATOMIC);
    var value_port = Blockly.Arduino.valueToCode(block, 'port', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_ASR_WS2812'] = '#include "myLib/asr_ws2812.h"';
    Blockly.Arduino.definitions_['WS2812_' + value_port] = 'WS2812 ASR_WS2812_' + value_port + '(' + value_port + ');';
    var code = 'ASR_WS2812_' + value_port + '.pixel_set_all_color(' + value_r + ',' + value_g + ',' + value_b +');\n';
    return code;
};
Blockly.Arduino['asr_ws2812_a_pixel_show'] = function(block) {
    var value_port = Blockly.Arduino.valueToCode(block, 'port', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_ASR_WS2812'] = '#include "myLib/asr_ws2812.h"';
    Blockly.Arduino.definitions_['WS2812_' + value_port] = 'WS2812 ASR_WS2812_' + value_port + '(' + value_port + ');';
    var code = 'ASR_WS2812_' + value_port + '.pixel_show();\n';
    return code;
};
Blockly.Arduino['asr_ws2812_a_pixel_clear'] = function(block) {
    var value_port = Blockly.Arduino.valueToCode(block, 'port', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_ASR_WS2812'] = '#include "myLib/asr_ws2812.h"';
    Blockly.Arduino.definitions_['WS2812_' + value_port] = 'WS2812 ASR_WS2812_' + value_port + '(' + value_port + ');';
    var code = 'ASR_WS2812_' + value_port + '.pixel_clear();\n';
    return code;
};
Blockly.Arduino['asr_ws2812_a_rainbow'] = function(block) {
    var value_wait = Blockly.Arduino.valueToCode(block, 'wait', Blockly.Arduino.ORDER_ATOMIC);
    var value_port = Blockly.Arduino.valueToCode(block, 'port', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_ASR_WS2812'] = '#include "myLib/asr_ws2812.h"';
    Blockly.Arduino.definitions_['WS2812_' + value_port] = 'WS2812 ASR_WS2812_' + value_port + '(' + value_port + ');';
    var code = 'ASR_WS2812_' + value_port + '.rainbowCycle(' + value_wait + ');\n';
    return code;
};
Blockly.Arduino['asr_ws2812_a_rainbowcycle'] = function(block) {
    var value_wait = Blockly.Arduino.valueToCode(block, 'wait', Blockly.Arduino.ORDER_ATOMIC);
    var value_port = Blockly.Arduino.valueToCode(block, 'port', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_ASR_WS2812'] = '#include "myLib/asr_ws2812.h"';
    Blockly.Arduino.definitions_['WS2812_' + value_port] = 'WS2812 ASR_WS2812_' + value_port + '(' + value_port + ');';
    var code = 'ASR_WS2812_' + value_port + '.rainbow(' + value_wait + ');\n';
    return code;
};
Blockly.Arduino['asr_ws2812_a_setbrightness'] = function(block) {
    var value_light = Blockly.Arduino.valueToCode(block, 'light', Blockly.Arduino.ORDER_ATOMIC);
    var value_port = Blockly.Arduino.valueToCode(block, 'port', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_ASR_WS2812'] = '#include "myLib/asr_ws2812.h"';
    Blockly.Arduino.definitions_['WS2812_' + value_port] = 'WS2812 ASR_WS2812_' + value_port + '(' + value_port + ');';
    var code = 'ASR_WS2812_' + value_port + '.setBrightness(' + value_light + ');\n';
    return code;
};
Blockly.Arduino['asr_ws2812_a_rainbow2'] = function(block) {
    var value_wait = Blockly.Arduino.valueToCode(block, 'wait', Blockly.Arduino.ORDER_ATOMIC);
    var value_port = Blockly.Arduino.valueToCode(block, 'port', Blockly.Arduino.ORDER_ATOMIC);
    var value_curr_snid = Blockly.Arduino.valueToCode(block, 'curr_snid', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_ASR_WS2812'] = '#include "myLib/asr_ws2812.h"';
    Blockly.Arduino.definitions_['WS2812_' + value_port] = 'WS2812 ASR_WS2812_' + value_port + '(' + value_port + ');';
    var code = 'ASR_WS2812_' + value_port + '.rainbowCycle2(' + value_wait + ' ,' + value_curr_snid + ');\n';
    return code;
};
Blockly.Arduino['asr_ws2812_a_rainbowcycle2'] = function(block) {
    var value_wait = Blockly.Arduino.valueToCode(block, 'wait', Blockly.Arduino.ORDER_ATOMIC);
    var value_port = Blockly.Arduino.valueToCode(block, 'port', Blockly.Arduino.ORDER_ATOMIC);
    var value_curr_snid = Blockly.Arduino.valueToCode(block, 'curr_snid', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_ASR_WS2812'] = '#include "myLib/asr_ws2812.h"';
    Blockly.Arduino.definitions_['WS2812_' + value_port] = 'WS2812 ASR_WS2812_' + value_port + '(' + value_port + ');';
    var code = 'ASR_WS2812_' + value_port + '.rainbow2(' + value_wait + ' ,' + value_curr_snid + ');\n';
    return code;
};
Blockly.Arduino['asr_ws2812_a_rainbow3'] = function(block) {
    var value_wait = Blockly.Arduino.valueToCode(block, 'wait', Blockly.Arduino.ORDER_ATOMIC);
    var value_port = Blockly.Arduino.valueToCode(block, 'port', Blockly.Arduino.ORDER_ATOMIC);
    var value_curr_snid = Blockly.Arduino.valueToCode(block, 'curr_snid', Blockly.Arduino.ORDER_ATOMIC);
    var value_storage_id = Blockly.Arduino.valueToCode(block, 'storage_id', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_ASR_WS2812'] = '#include "myLib/asr_ws2812.h"';
    Blockly.Arduino.definitions_['WS2812_' + value_port] = 'WS2812 ASR_WS2812_' + value_port + '(' + value_port + ');';
    var code = 'ASR_WS2812_' + value_port + '.rainbowCycle3(' + value_wait + ' ,' + value_curr_snid + ' ,' + value_storage_id + ');\n';
    return code;
};
Blockly.Arduino['asr_ws2812_a_rainbowcycle3'] = function(block) {
    var value_wait = Blockly.Arduino.valueToCode(block, 'wait', Blockly.Arduino.ORDER_ATOMIC);
    var value_port = Blockly.Arduino.valueToCode(block, 'port', Blockly.Arduino.ORDER_ATOMIC);
    var value_curr_snid = Blockly.Arduino.valueToCode(block, 'curr_snid', Blockly.Arduino.ORDER_ATOMIC);
    var value_storage_id = Blockly.Arduino.valueToCode(block, 'storage_id', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_ASR_WS2812'] = '#include "myLib/asr_ws2812.h"';
    Blockly.Arduino.definitions_['WS2812_' + value_port] = 'WS2812 ASR_WS2812_' + value_port + '(' + value_port + ');';
    var code = 'ASR_WS2812_' + value_port + '.rainbow3(' + value_wait + ' ,' + value_curr_snid + ' ,' + value_storage_id + ');\n';
    return code;
};

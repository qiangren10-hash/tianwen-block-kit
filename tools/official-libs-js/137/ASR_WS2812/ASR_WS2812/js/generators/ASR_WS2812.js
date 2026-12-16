Blockly.Arduino['asr_ws2812_pixel_init'] = function(block) {
    var value_num_leds = Blockly.Arduino.valueToCode(block, 'num_leds', Blockly.Arduino.ORDER_ATOMIC);
    var value_port = Blockly.Arduino.valueToCode(block, 'port', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_ASR_WS2812'] = '#include "myLib/asr_ws2812.h"';
    Blockly.Arduino.definitions_['WS2812_' + value_port] = 'WS2812 ASR_WS2812_' + value_port + '(' + value_port + ');';
    var code = 'ASR_WS2812_' + value_port + '.pixel_init(' + value_num_leds + ');\n';
    return code;
};
Blockly.Arduino['asr_ws2812_pixel_set_color'] = function(block) {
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
Blockly.Arduino['asr_ws2812_pixel_set_color2'] = function(block) {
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
Blockly.Arduino['asr_ws2812_pixel_set_all_color'] = function(block) {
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
Blockly.Arduino['asr_ws2812_pixel_set_all_color2'] = function(block) {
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
Blockly.Arduino['asr_ws2812_pixel_show'] = function(block) {
    var value_port = Blockly.Arduino.valueToCode(block, 'port', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_ASR_WS2812'] = '#include "myLib/asr_ws2812.h"';
    Blockly.Arduino.definitions_['WS2812_' + value_port] = 'WS2812 ASR_WS2812_' + value_port + '(' + value_port + ');';
    var code = 'ASR_WS2812_' + value_port + '.pixel_show();\n';
    return code;
};
Blockly.Arduino['asr_ws2812_pixel_clear'] = function(block) {
    var value_port = Blockly.Arduino.valueToCode(block, 'port', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_ASR_WS2812'] = '#include "myLib/asr_ws2812.h"';
    Blockly.Arduino.definitions_['WS2812_' + value_port] = 'WS2812 ASR_WS2812_' + value_port + '(' + value_port + ');';
    var code = 'ASR_WS2812_' + value_port + '.pixel_clear();\n';
    return code;
};
Blockly.Arduino['asr_ws2812_rainbow'] = function(block) {
    var value_wait = Blockly.Arduino.valueToCode(block, 'wait', Blockly.Arduino.ORDER_ATOMIC);
    var value_port = Blockly.Arduino.valueToCode(block, 'port', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_ASR_WS2812'] = '#include "myLib/asr_ws2812.h"';
    Blockly.Arduino.definitions_['WS2812_' + value_port] = 'WS2812 ASR_WS2812_' + value_port + '(' + value_port + ');';
    var code = 'ASR_WS2812_' + value_port + '.rainbowCycle(' + value_wait + ');\n';
    return code;
};
Blockly.Arduino['asr_ws2812_rainbowcycle'] = function(block) {
    var value_wait = Blockly.Arduino.valueToCode(block, 'wait', Blockly.Arduino.ORDER_ATOMIC);
    var value_port = Blockly.Arduino.valueToCode(block, 'port', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_ASR_WS2812'] = '#include "myLib/asr_ws2812.h"';
    Blockly.Arduino.definitions_['WS2812_' + value_port] = 'WS2812 ASR_WS2812_' + value_port + '(' + value_port + ');';
    var code = 'ASR_WS2812_' + value_port + '.rainbow(' + value_wait + ');\n';
    return code;
};
Blockly.Arduino['asr_ws2812_setbrightness'] = function(block) {
    var value_light = Blockly.Arduino.valueToCode(block, 'light', Blockly.Arduino.ORDER_ATOMIC);
    var value_port = Blockly.Arduino.valueToCode(block, 'port', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_ASR_WS2812'] = '#include "myLib/asr_ws2812.h"';
    Blockly.Arduino.definitions_['WS2812_' + value_port] = 'WS2812 ASR_WS2812_' + value_port + '(' + value_port + ');';
    var code = 'ASR_WS2812_' + value_port + '.setBrightness(' + value_light + ');\n';
    return code;
};
Blockly.Arduino['asr_ws2812_pixel_set_color_range'] = function(block) {
    var value_num = Blockly.Arduino.valueToCode(block, 'num', Blockly.Arduino.ORDER_ATOMIC);
    var value_num2 = Blockly.Arduino.valueToCode(block, 'num2', Blockly.Arduino.ORDER_ATOMIC);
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
        'for (uint pixel_num = ' + value_num + '; pixel_num <= ' + value_num2 + '; pixel_num++) {\n' +
        '  ASR_WS2812_' + value_port + '.pixel_set_color(pixel_num,' + sColorChange[0] + ',' + sColorChange[1] + ',' + sColorChange[2] + ');\n' +
        '}\n';
    return code;
};
Blockly.Arduino['asr_ws2812_pixel_set_color2_range'] = function(block) {
    var value_num = Blockly.Arduino.valueToCode(block, 'num', Blockly.Arduino.ORDER_ATOMIC);
    var value_num2 = Blockly.Arduino.valueToCode(block, 'num2', Blockly.Arduino.ORDER_ATOMIC);
    var value_r = Blockly.Arduino.valueToCode(block, 'R', Blockly.Arduino.ORDER_ATOMIC);
    var value_g = Blockly.Arduino.valueToCode(block, 'G', Blockly.Arduino.ORDER_ATOMIC);
    var value_b = Blockly.Arduino.valueToCode(block, 'B', Blockly.Arduino.ORDER_ATOMIC);
    var value_port = Blockly.Arduino.valueToCode(block, 'port', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_ASR_WS2812'] = '#include "myLib/asr_ws2812.h"';
    Blockly.Arduino.definitions_['WS2812_' + value_port] = 'WS2812 ASR_WS2812_' + value_port + '(' + value_port + ');';
    var code = 'for (uint pixel_num = ' + value_num + '; pixel_num <= ' + value_num2 + '; pixel_num++) {\n' +
        '  ASR_WS2812_' + value_port + '.pixel_set_color(pixel_num,' + value_r + ',' + value_g + ',' + value_b +');\n' +
        '}\n';
    return code;
};

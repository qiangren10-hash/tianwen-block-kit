Blockly.Arduino['ws2812_set_bright'] = function(block) {
    var value_bright = Blockly.Arduino.valueToCode(block, 'bright', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = 'ws2812.setBrightness('+value_bright+');\n';
    return code;
};
Blockly.Arduino['ws2812_all_hsv'] = function(block) {
    var value_so_r = Blockly.Arduino.valueToCode(block, 'so_r', Blockly.Arduino.ORDER_ATOMIC);
    var value_so_g = Blockly.Arduino.valueToCode(block, 'so_g', Blockly.Arduino.ORDER_ATOMIC);
    var value_so_b = Blockly.Arduino.valueToCode(block, 'so_b', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = 'ws2812.set_hsv(1,'+value_so_r+','+value_so_g+','+value_so_b+',1);\n';
    return code;
};
Blockly.Arduino['ws2812_set_hsv'] = function(block) {
    var value_so_leds = Blockly.Arduino.valueToCode(block, 'so_leds', Blockly.Arduino.ORDER_ATOMIC);
    var value_so_r = Blockly.Arduino.valueToCode(block, 'so_r', Blockly.Arduino.ORDER_ATOMIC);
    var value_so_g = Blockly.Arduino.valueToCode(block, 'so_g', Blockly.Arduino.ORDER_ATOMIC);
    var value_so_b = Blockly.Arduino.valueToCode(block, 'so_b', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = 'ws2812.set_hsv('+value_so_leds+','+value_so_r+','+value_so_g+','+value_so_b+',0);\n';
    return code;
};
Blockly.Arduino['ws2812_demo_13'] = function(block) {
    var number_spd = block.getFieldValue('spd');
    // TODO: Assemble Arduino into code variable.
    var code = 'ws2812.demo_13('+number_spd+');\n';
    return code;
};
Blockly.Arduino['ws2812_demo_12'] = function(block) {
    var number_spd = block.getFieldValue('spd');
    // TODO: Assemble Arduino into code variable.
    var code = 'ws2812.demo_12('+number_spd+');\n';
    return code;
};
Blockly.Arduino['ws2812_demo_11'] = function(block) {
    var number_spd = block.getFieldValue('spd');
    // TODO: Assemble Arduino into code variable.
    var code = 'ws2812.demo_11('+number_spd+');\n';
    return code;
};
Blockly.Arduino['delay'] = function(block) {
    var number_delay = block.getFieldValue('delay');
    // TODO: Assemble Arduino into code variable.
    var code = 'delay('+number_delay+');\n';
    return code;
};
Blockly.Arduino['ws2812_demo_10'] = function(block) {
    var number_spd = block.getFieldValue('spd');
    // TODO: Assemble Arduino into code variable.
    var code = 'ws2812.demo_10('+number_spd+');\n';
    return code;
};
Blockly.Arduino['del_app'] = function(block) {
    var text_val = block.getFieldValue('val');
    // TODO: Assemble Arduino into code variable.
    var code = ''+text_val+'s = 0;\n';
    return code;
};
Blockly.Arduino['new_app'] = function(block) {
    var text_thr = block.getFieldValue('thr');
    var number_val = block.getFieldValue('val');
    var statements_star = Blockly.Arduino.statementToCode(block, 'star');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['var_declare_' + 'uint8_t '+text_thr+'s = 1;\n'] = 'uint8_t '+text_thr+'s = 1;\n'
    Blockly.Arduino.definitions_['var_declare_' + 'void '+text_thr+'_){\n\trandomSeed_millis_));\n\twhile_'+text_thr+'s == 1){\n\t'+statements_star+'\n\t}\n\tws2812_clear_);\n\tvTaskDelete_NULL);\n}\n'] = 'void '+text_thr+'(){\n\trandomSeed(millis());\n\twhile('+text_thr+'s == 1){\n\t'+statements_star+'\n\t}\n\tws2812.clear();\n\tvTaskDelete(NULL);\n}\n'
    var code = ''+text_thr+'s = 1;\nxTaskCreate('+text_thr+','+'"'+text_thr+'"'+','+number_val+',NULL,4,NULL);\n';
    return code;
};
Blockly.Arduino['ws2812_demo_9'] = function(block) {
    var number_spd = block.getFieldValue('spd');
    var dropdown_pin = block.getFieldValue('pin');
    // TODO: Assemble Arduino into code variable.
    var code = 'ws2812.demo_9('+number_spd+','+dropdown_pin+');\n';
    return code;
};
Blockly.Arduino['ws2812_demo_8'] = function(block) {
    var number_spd = block.getFieldValue('spd');
    var dropdown_pin = block.getFieldValue('pin');
    // TODO: Assemble Arduino into code variable.
    var code = 'ws2812.demo_8('+number_spd+','+dropdown_pin+');\n';
    return code;
};
Blockly.Arduino['ws2812_demo_7'] = function(block) {
    var number_spd = block.getFieldValue('spd');
    // TODO: Assemble Arduino into code variable.
    var code = 'ws2812.demo_7('+number_spd+');\n';
    return code;
};
Blockly.Arduino['ws2812_demo_6'] = function(block) {
    var number_spd = block.getFieldValue('spd');
    // TODO: Assemble Arduino into code variable.
    var code = 'ws2812.demo_6('+number_spd+');\n';
    return code;
};
Blockly.Arduino['ws2812_demo_5'] = function(block) {
    var number_spd = block.getFieldValue('spd');
    // TODO: Assemble Arduino into code variable.
    var code = 'ws2812.demo_5('+number_spd+');\n';
    return code;
};
Blockly.Arduino['ws2812_demo_3'] = function(block) {
    var number_r = block.getFieldValue('r');
    var number_g = block.getFieldValue('g');
    var number_b = block.getFieldValue('b');
    var number_spd = block.getFieldValue('spd');
    // TODO: Assemble Arduino into code variable.
    var code = 'ws2812.demo_3('+number_r+','+number_g+','+number_b+','+number_spd+');\n';
    return code;
};
Blockly.Arduino['ws2812_demo_4'] = function(block) {
    var number_spd = block.getFieldValue('spd');
    // TODO: Assemble Arduino into code variable.
    var code = 'ws2812.demo_4('+number_spd+');\n';
    return code;
};
Blockly.Arduino['ws2812_clear'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    var code = 'ws2812.clear();//\n';
    return code;
};
Blockly.Arduino['ws2812_all_set'] = function(block) {
    var value_r = Blockly.Arduino.valueToCode(block, 'r', Blockly.Arduino.ORDER_ATOMIC);
    var value_g = Blockly.Arduino.valueToCode(block, 'g', Blockly.Arduino.ORDER_ATOMIC);
    var value_b = Blockly.Arduino.valueToCode(block, 'b', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = 'ws2812.pixel_set_all_color('+value_r+','+value_g+','+value_b+');\n';
    return code;
};
Blockly.Arduino['ws2812_demo_2'] = function(block) {
    var number_spd = block.getFieldValue('spd');
    // TODO: Assemble Arduino into code variable.
    var code = 'ws2812.demo_2('+number_spd+');\n';
    return code;
};
Blockly.Arduino['ws2812_show'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    var code = 'ws2812.pixel_show();\n';
    return code;
};
Blockly.Arduino['ws2812_init'] = function(block) {
    var dropdown_init_pin = block.getFieldValue('init_pin');
    var number_init_val = block.getFieldValue('init_val');
    var number_init_bir = block.getFieldValue('init_bir');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + "newS2812.h"] = '#include "' + "newS2812.h" + '"'
    Blockly.Arduino.definitions_['var_declare_' + 'WS2812 ws2812 = WS2812_'+dropdown_init_pin+'_'+number_init_val+'_'+number_init_bir+');\n'] = 'WS2812 ws2812 = WS2812('+dropdown_init_pin+','+number_init_val+','+number_init_bir+');\n'
    Blockly.Arduino.definitions_['define_' + 'N_PIXELS '+number_init_val+' \n'] = '#define ' + 'N_PIXELS '+number_init_val+' \n'
    return '';
};
Blockly.Arduino['ws2812_set_one'] = function(block) {
    var value_so_leds = Blockly.Arduino.valueToCode(block, 'so_leds', Blockly.Arduino.ORDER_ATOMIC);
    var value_so_r = Blockly.Arduino.valueToCode(block, 'so_r', Blockly.Arduino.ORDER_ATOMIC);
    var value_so_g = Blockly.Arduino.valueToCode(block, 'so_g', Blockly.Arduino.ORDER_ATOMIC);
    var value_so_b = Blockly.Arduino.valueToCode(block, 'so_b', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = 'ws2812.pixel_set_color('+value_so_leds+','+value_so_r+','+value_so_g+','+value_so_b+');\n';
    return code;
};
Blockly.Arduino['ws2812_demo_0'] = function(block) {
    var number_spd = block.getFieldValue('spd');
    // TODO: Assemble Arduino into code variable.
    var code = 'ws2812.rainbowCycle('+number_spd+');\n';
    return code;
};
Blockly.Arduino['ws2812_demo_1'] = function(block) {
    var number_spd = block.getFieldValue('spd');
    // TODO: Assemble Arduino into code variable.
    var code = 'ws2812.rainbow('+number_spd+');\n';
    return code;
};
Blockly.Arduino['ws2812_set_one'] = function(block) {
    var value_so_leds = Blockly.Arduino.valueToCode(block, 'so_leds', Blockly.Arduino.ORDER_ATOMIC);
    var value_so_r = Blockly.Arduino.valueToCode(block, 'so_r', Blockly.Arduino.ORDER_ATOMIC);
    var value_so_g = Blockly.Arduino.valueToCode(block, 'so_g', Blockly.Arduino.ORDER_ATOMIC);
    var value_so_b = Blockly.Arduino.valueToCode(block, 'so_b', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = 'ws2812.pixel_set_color('+value_so_leds+','+value_so_r+','+value_so_g+','+value_so_b+');\n';
    return code;
};

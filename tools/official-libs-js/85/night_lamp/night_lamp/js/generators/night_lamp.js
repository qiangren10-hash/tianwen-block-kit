Blockly.Arduino['night_lamp_zhupin'] = function(block) {
    var dropdown_zhuban = block.getFieldValue('zhuban');
    var dropdown_zhupin = block.getFieldValue('zhupin');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['define_' + dropdown_zhuban] = '#define ' + dropdown_zhuban
    Blockly.Arduino.definitions_['define_' + dropdown_zhupin] = '#define ' + dropdown_zhupin
    Blockly.Arduino.definitions_['include_' + 'myLib_roclock'] = '#include "' + 'myLib/roclock.h' + '"'
    var code = 'rcclock_set_irc();' + '\n';
    return code;
};
Blockly.Arduino['night_lamp_key_code'] = function(block) {
    var dropdown_key = block.getFieldValue('key');
    // TODO: Assemble Arduino into code variable.
    var code = dropdown_key;
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['night_lamp_ircode'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    var code = 'night_lamp_ir_key';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['night_lamp_rgb_show_color'] = function(block) {
    var value_number = Blockly.Arduino.valueToCode(block, 'number', Blockly.Arduino.ORDER_ATOMIC);
    var colour_color = block.getFieldValue('color');
    var value_light = Blockly.Arduino.valueToCode(block, 'light', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_rgb'] = '#include "rgb.h"'
     var sColorChange = [];
    for (var i = 1; i < 7; i += 2) {
        sColorChange.push((parseInt((parseInt("0x" + colour_color.slice(i, i + 2))) * value_light / 255)));
    }
    var code =  'rgb_show(' + value_number + ',' + sColorChange[0] + ',' + sColorChange[1] + ',' + sColorChange[2] + ');\n';
    return code;
};
Blockly.Arduino['night_lamp_rgb_show_color2'] = function(block) {
    var value_num = Blockly.Arduino.valueToCode(block, 'num', Blockly.Arduino.ORDER_ATOMIC);
    var value_r = Blockly.Arduino.valueToCode(block, 'R', Blockly.Arduino.ORDER_ATOMIC);
    var value_g = Blockly.Arduino.valueToCode(block, 'G', Blockly.Arduino.ORDER_ATOMIC);
    var value_b = Blockly.Arduino.valueToCode(block, 'B', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = 'rgb_show('+value_num+',' + value_r + ',' + value_g + ',' + value_b +');\n';
    return code;
};
Blockly.Arduino['night_lamp_key_handle'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    var code = 'night_lamp_key_handle(short_pressed_callback,long_pressed_callback);//小夜灯按键检测\n';
    return code;
};
Blockly.Arduino['night_lamp_init'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_mylib_night_lamp'] = '#include "mylib/night_lamp.h"'
    var code = 'night_lamp_init();//小夜灯初始化\n';
    return code;
};
Blockly.Arduino['night_lamp_short_pressed_callback'] = function(block) {
    var statements_do = Blockly.Arduino.statementToCode(block, 'DO');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['var_declare_short_pressed_callback'] = 'void short_pressed_callback(){\n' + statements_do + '}';
    return null;
};
Blockly.Arduino['night_lamp_ir_handle'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    var code = 'night_lamp_ir_handle(ir_callback);//小夜灯红外信号检测\n';
    return code;
};
Blockly.Arduino['night_lamp_long_pressed_callback'] = function(block) {
    var statements_do = Blockly.Arduino.statementToCode(block, 'DO');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['var_declare_long_pressed_callback'] = 'void long_pressed_callback(){\n' + statements_do + '}';
    return null;
};
Blockly.Arduino['night_lamp_ir_callback'] = function(block) {
    var statements_do = Blockly.Arduino.statementToCode(block, 'DO');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['var_declare_ir_callback'] = 'void ir_callback(){\n' + statements_do + '}';
    return null;
};
Blockly.Arduino['night_lamp_rgb_show_all1'] = function(block) {
    var colour_color = block.getFieldValue('color');
    var value_light = Blockly.Arduino.valueToCode(block, 'light', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_rgb'] = '#include "rgb.h"'
     var sColorChange = [];
    for (var i = 1; i < 7; i += 2) {
        sColorChange.push((parseInt((parseInt("0x" + colour_color.slice(i, i + 2))) * value_light / 255)));
    }
    var code =  'night_lamp_rgb_show_all(' + sColorChange[0] + ',' + sColorChange[1] + ',' + sColorChange[2] + ');\n';
    return code;
};
Blockly.Arduino['night_lamp_rgb_show_all2'] = function(block) {
    var value_r = Blockly.Arduino.valueToCode(block, 'R', Blockly.Arduino.ORDER_ATOMIC);
    var value_g = Blockly.Arduino.valueToCode(block, 'G', Blockly.Arduino.ORDER_ATOMIC);
    var value_b = Blockly.Arduino.valueToCode(block, 'B', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = 'night_lamp_rgb_show_all(' + value_r + ',' + value_g + ',' + value_b +');\n';
    return code;
};
Blockly.Arduino['night_lamp_long_key_time_set'] = function(block) {
    var text_time = block.getFieldValue('time');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_mylib_night_lamp'] = '#include "mylib/night_lamp.h"'
    Blockly.Arduino.definitions_['define_NIGHT_LAMP_KEY_LONG_TIME'] = '#define NIGHT_LAMP_KEY_LONG_TIME ' + text_time;
    return null;
};
Blockly.Arduino['night_lamp_ir_rec_flag'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    var code = 'night_lamp_ir_rec_flag';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['night_lamp_ir_rec_flag_clear'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    var code = 'night_lamp_ir_rec_flag = 0;\n';
    return code;
};
Blockly.Arduino['night_lamp_ir_key_clear'] = function(block) {
    var value_name = Blockly.Arduino.valueToCode(block, 'NAME', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = 'night_lamp_ir_key = '+value_name+';\n';
    return code;
};
Blockly.Arduino['night_lamp_count'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    var code = 'night_lamp_count';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};

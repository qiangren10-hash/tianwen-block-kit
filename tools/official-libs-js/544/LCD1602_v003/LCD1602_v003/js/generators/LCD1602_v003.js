Blockly.Arduino['liquidcrysta_clear_v103'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_CH32V_LCD1602'] = '#include "' + 'myLib/CH32V_LCD1602.h' + '"'
    var code = 'CH32V_LCD1602_' + '.clear();\n';
    return code;
};
Blockly.Arduino['liquidcrysta_init_v103'] = function(block) {
    var value_rs = Blockly.Arduino.valueToCode(block, 'RS', Blockly.Arduino.ORDER_ATOMIC);
    var value_rw = Blockly.Arduino.valueToCode(block, 'RW', Blockly.Arduino.ORDER_ATOMIC);
    var value_e = Blockly.Arduino.valueToCode(block, 'E', Blockly.Arduino.ORDER_ATOMIC);
    var dropdown_data = block.getFieldValue('DATA');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_CH32V_LCD1602'] = '#include "' + 'myLib/CH32V_LCD1602.h' + '"'
    Blockly.Arduino.definitions_['define_' + 'LCD1602_Data_gpio ' + dropdown_data] = '#define ' + 'LCD1602_Data_gpio ' + dropdown_data
    Blockly.Arduino.definitions_['var_declare_' + 'CH32V_LCD1602 CH32V_LCD1602_' + '_' + value_rs  + '_' + value_rw + '_' + value_e  + ');\n'] = 'CH32V_LCD1602 CH32V_LCD1602_' + '(' + value_rs  + ',' + value_rw + ',' + value_e  + ');\n'
    var code = 'CH32V_LCD1602_' + '.init();\n';
    return code;
};
Blockly.Arduino['liquidcrysta_show_char_v103'] = function(block) {
    var value_char = Blockly.Arduino.valueToCode(block, 'char', Blockly.Arduino.ORDER_ATOMIC);
    var value_x = Blockly.Arduino.valueToCode(block, 'x', Blockly.Arduino.ORDER_ATOMIC);
    var value_y = Blockly.Arduino.valueToCode(block, 'y', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_CH32V_LCD1602'] = '#include "' + 'myLib/CH32V_LCD1602.h' + '"'
    var code = 'CH32V_LCD1602_' + '.show_char(' + value_x + ',' + value_y +','+ value_char + ');\n';
    return code;
};
Blockly.Arduino['liquidcrysta_show_string_v103'] = function(block) {
    var value_string = Blockly.Arduino.valueToCode(block, 'string', Blockly.Arduino.ORDER_ATOMIC);
    var value_x = Blockly.Arduino.valueToCode(block, 'x', Blockly.Arduino.ORDER_ATOMIC);
    var value_y = Blockly.Arduino.valueToCode(block, 'y', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_CH32V_LCD1602'] = '#include "' + 'myLib/CH32V_LCD1602.h' + '"'
    var code = 'CH32V_LCD1602_' + '.show_string(' + value_x + ',' + value_y +','+ value_string + ');\n';
    return code;
};
Blockly.Arduino['liquidcrysta_show_num_v103'] = function(block) {
    var value_num = Blockly.Arduino.valueToCode(block, 'num', Blockly.Arduino.ORDER_ATOMIC);
    var value_x = Blockly.Arduino.valueToCode(block, 'x', Blockly.Arduino.ORDER_ATOMIC);
    var value_y = Blockly.Arduino.valueToCode(block, 'y', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_CH32V_LCD1602'] = '#include "' + 'myLib/CH32V_LCD1602.h' + '"'
    var code = 'CH32V_LCD1602_' + '.show_num(' + value_x + ',' + value_y +','+ value_num + ');\n';
    return code;
};
Blockly.Arduino['liquidcrysta_show_float_v103'] = function(block) {
    var value_num = Blockly.Arduino.valueToCode(block, 'num', Blockly.Arduino.ORDER_ATOMIC);
    var dropdown_precision = block.getFieldValue('precision');
    var value_x = Blockly.Arduino.valueToCode(block, 'x', Blockly.Arduino.ORDER_ATOMIC);
    var value_y = Blockly.Arduino.valueToCode(block, 'y', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_CH32V_LCD1602'] = '#include "' + 'myLib/CH32V_LCD1602.h' + '"'
    var code = 'CH32V_LCD1602_' + '.show_float(' + value_x + ',' + value_y +','+ value_num +','+ dropdown_precision + ');\n';
    return code;
};
Blockly.Arduino['v103_liquidcrystal_begin'] = function(block) {
    var dropdown_sda = block.getFieldValue('SDA');
    var dropdown_scl = block.getFieldValue('SCL');
    var value_addr = Blockly.Arduino.valueToCode(block, 'ADDR', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_CH32V_LCD1602_IIC'] = '#include "myLib/CH32V_LCD1602_IIC.h"'
    Blockly.Arduino.definitions_['declare_CH32V_IIC_' + dropdown_sda  + '_' + dropdown_scl] = 'CH32V_IIC CH32V_IIC_' + dropdown_sda + '_' + dropdown_scl + '(' + dropdown_sda + ',' + dropdown_scl + ');'
    var code = 'CH32V_IIC_' + dropdown_sda + '_' + dropdown_scl + '.begin('+value_addr+');\n';
    return code;
};
Blockly.Arduino['v103_liquidcrystal_clear'] = function(block) {
    var dropdown_sda = block.getFieldValue('SDA');
    var dropdown_scl = block.getFieldValue('SCL');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_CH32V_LCD1602_IIC'] = '#include "myLib/CH32V_LCD1602_IIC.h"'
    Blockly.Arduino.definitions_['declare_CH32V_IIC_' + dropdown_sda  + '_' + dropdown_scl] = 'CH32V_IIC CH32V_IIC_' + dropdown_sda + '_' + dropdown_scl + '(' + dropdown_sda + ',' + dropdown_scl + ');'
    var code = 'CH32V_IIC_' + dropdown_sda + '_' + dropdown_scl + '.clear();\n';
    return code;
};
Blockly.Arduino['v103_liquidcrystal_setcursor'] = function(block) {
    var dropdown_sda = block.getFieldValue('SDA');
    var dropdown_scl = block.getFieldValue('SCL');
    var value_x = Blockly.Arduino.valueToCode(block, 'X', Blockly.Arduino.ORDER_ATOMIC);
    var value_y = Blockly.Arduino.valueToCode(block, 'Y', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_CH32V_LCD1602_IIC'] = '#include "myLib/CH32V_LCD1602_IIC.h"'
    Blockly.Arduino.definitions_['declare_CH32V_IIC_' + dropdown_sda  + '_' + dropdown_scl] = 'CH32V_IIC CH32V_IIC_' + dropdown_sda + '_' + dropdown_scl + '(' + dropdown_sda + ',' + dropdown_scl + ');'
    var code = 'CH32V_IIC_' + dropdown_sda + '_' + dropdown_scl + '.setCursor(' + value_x + ',' + value_y + ');\n';
    return code;
};
Blockly.Arduino['v103_liquidcrystal_printstr'] = function(block) {
    var dropdown_sda = block.getFieldValue('SDA');
    var dropdown_scl = block.getFieldValue('SCL');
    var value_str = Blockly.Arduino.valueToCode(block, 'str', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_CH32V_LCD1602_IIC'] = '#include "myLib/CH32V_LCD1602_IIC.h"'
    Blockly.Arduino.definitions_['declare_CH32V_IIC_' + dropdown_sda  + '_' + dropdown_scl] = 'CH32V_IIC CH32V_IIC_' + dropdown_sda + '_' + dropdown_scl + '(' + dropdown_sda + ',' + dropdown_scl + ');'
    var code = 'CH32V_IIC_' + dropdown_sda + '_' + dropdown_scl + '.printstr(' + value_str + ');\n';
    return code;
};
Blockly.Arduino['v103_liquidcrystal_blink_on'] = function(block) {
    var dropdown_sda = block.getFieldValue('SDA');
    var dropdown_scl = block.getFieldValue('SCL');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_CH32V_LCD1602_IIC'] = '#include "myLib/CH32V_LCD1602_IIC.h"'
    Blockly.Arduino.definitions_['declare_CH32V_IIC_' + dropdown_sda  + '_' + dropdown_scl] = 'CH32V_IIC CH32V_IIC_' + dropdown_sda + '_' + dropdown_scl + '(' + dropdown_sda + ',' + dropdown_scl + ');'
    var code = 'CH32V_IIC_' + dropdown_sda + '_' + dropdown_scl + '.blink_on();\n';
    return code;
};
Blockly.Arduino['v103_liquidcrystal_blink_off'] = function(block) {
    var dropdown_sda = block.getFieldValue('SDA');
    var dropdown_scl = block.getFieldValue('SCL');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_CH32V_LCD1602_IIC'] = '#include "myLib/CH32V_LCD1602_IIC.h"'
    Blockly.Arduino.definitions_['declare_CH32V_IIC_' + dropdown_sda  + '_' + dropdown_scl] = 'CH32V_IIC CH32V_IIC_' + dropdown_sda + '_' + dropdown_scl + '(' + dropdown_sda + ',' + dropdown_scl + ');'
    var code = 'CH32V_IIC_' + dropdown_sda + '_' + dropdown_scl + '.blink_off();\n';
    return code;
};
Blockly.Arduino['v103_liquidcrystal_cursor_on'] = function(block) {
    var dropdown_sda = block.getFieldValue('SDA');
    var dropdown_scl = block.getFieldValue('SCL');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_CH32V_LCD1602_IIC'] = '#include "myLib/CH32V_LCD1602_IIC.h"'
    Blockly.Arduino.definitions_['declare_CH32V_IIC_' + dropdown_sda  + '_' + dropdown_scl] = 'CH32V_IIC CH32V_IIC_' + dropdown_sda + '_' + dropdown_scl + '(' + dropdown_sda + ',' + dropdown_scl + ');'
    var code = 'CH32V_IIC_' + dropdown_sda + '_' + dropdown_scl + '.cursor_on();\n';
    return code;
};
Blockly.Arduino['v103_liquidcrystal_cursor_off'] = function(block) {
    var dropdown_sda = block.getFieldValue('SDA');
    var dropdown_scl = block.getFieldValue('SCL');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_CH32V_LCD1602_IIC'] = '#include "myLib/CH32V_LCD1602_IIC.h"'
    Blockly.Arduino.definitions_['declare_CH32V_IIC_' + dropdown_sda  + '_' + dropdown_scl] = 'CH32V_IIC CH32V_IIC_' + dropdown_sda + '_' + dropdown_scl + '(' + dropdown_sda + ',' + dropdown_scl + ');'
    var code = 'CH32V_IIC_' + dropdown_sda + '_' + dropdown_scl + '.cursor_off();\n';
    return code;
};
Blockly.Arduino['v103_liquidcrystal_nodisplay'] = function(block) {
    var dropdown_sda = block.getFieldValue('SDA');
    var dropdown_scl = block.getFieldValue('SCL');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_CH32V_LCD1602_IIC'] = '#include "myLib/CH32V_LCD1602_IIC.h"'
    Blockly.Arduino.definitions_['declare_CH32V_IIC_' + dropdown_sda  + '_' + dropdown_scl] = 'CH32V_IIC CH32V_IIC_' + dropdown_sda + '_' + dropdown_scl + '(' + dropdown_sda + ',' + dropdown_scl + ');'
    var code = 'CH32V_IIC_' + dropdown_sda + '_' + dropdown_scl + '.noDisplay();\n';
    return code;
};
Blockly.Arduino['v103_liquidcrystal_display'] = function(block) {
    var dropdown_sda = block.getFieldValue('SDA');
    var dropdown_scl = block.getFieldValue('SCL');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_CH32V_LCD1602_IIC'] = '#include "myLib/CH32V_LCD1602_IIC.h"'
    Blockly.Arduino.definitions_['declare_CH32V_IIC_' + dropdown_sda  + '_' + dropdown_scl] = 'CH32V_IIC CH32V_IIC_' + dropdown_sda + '_' + dropdown_scl + '(' + dropdown_sda + ',' + dropdown_scl + ');'
    var code = 'CH32V_IIC_' + dropdown_sda + '_' + dropdown_scl + '.display();\n';
    return code;
};
Blockly.Arduino['v103_liquidcrystal_nobacklight'] = function(block) {
    var dropdown_sda = block.getFieldValue('SDA');
    var dropdown_scl = block.getFieldValue('SCL');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_CH32V_LCD1602_IIC'] = '#include "myLib/CH32V_LCD1602_IIC.h"'
    Blockly.Arduino.definitions_['declare_CH32V_IIC_' + dropdown_sda  + '_' + dropdown_scl] = 'CH32V_IIC CH32V_IIC_' + dropdown_sda + '_' + dropdown_scl + '(' + dropdown_sda + ',' + dropdown_scl + ');'
    var code = 'CH32V_IIC_' + dropdown_sda + '_' + dropdown_scl + '.noBacklight();\n';
    return code;
};
Blockly.Arduino['v103_liquidcrystal_backlight'] = function(block) {
    var dropdown_sda = block.getFieldValue('SDA');
    var dropdown_scl = block.getFieldValue('SCL');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_CH32V_LCD1602_IIC'] = '#include "myLib/CH32V_LCD1602_IIC.h"'
    Blockly.Arduino.definitions_['declare_CH32V_IIC_' + dropdown_sda  + '_' + dropdown_scl] = 'CH32V_IIC CH32V_IIC_' + dropdown_sda + '_' + dropdown_scl + '(' + dropdown_sda + ',' + dropdown_scl + ');'
    var code = 'CH32V_IIC_' + dropdown_sda + '_' + dropdown_scl + '.backlight();\n';
    return code;
};

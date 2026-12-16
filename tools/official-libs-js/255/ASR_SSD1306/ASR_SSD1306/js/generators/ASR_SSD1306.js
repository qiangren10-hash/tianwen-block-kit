Blockly.Arduino['ssd1306_hardiic_sda'] = function(block) {
    var dropdown_sdapin = block.getFieldValue('sdapin');
    // TODO: Assemble Arduino into code variable.
    var code = dropdown_sdapin;
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['ssd1306_color'] = function(block) {
    var dropdown_color = block.getFieldValue('color');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_ssd1306'] = '#include "myLib/asr_ssd1306.h"';
    var code = dropdown_color;
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['ssd1306_init'] = function(block) {
    var value_width = Blockly.Arduino.valueToCode(block, 'WIDTH', Blockly.Arduino.ORDER_ATOMIC);
    var value_height = Blockly.Arduino.valueToCode(block, 'HEIGHT', Blockly.Arduino.ORDER_ATOMIC);
    var value_sda = Blockly.Arduino.valueToCode(block, 'SDA', Blockly.Arduino.ORDER_ATOMIC);
    var value_scl = Blockly.Arduino.valueToCode(block, 'SCL', Blockly.Arduino.ORDER_ATOMIC);
    var value_addr = Blockly.Arduino.valueToCode(block, 'addr', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['define_' + 'ASC2_12'] = '#define ' + 'ASC2_12';
    Blockly.Arduino.definitions_['include_ssd1306'] = '#include "myLib/asr_ssd1306.h"';
    Blockly.Arduino.definitions_['include_ssd1306_class'] = 'SSD1306 ssd1306('+value_width+','+value_height+','+value_sda+','+ value_scl+');';
    var code = 'ssd1306.begin('+value_addr+');\n';
    return code;
};
Blockly.Arduino['ssd1306_clear'] = function(block) {
    var value_color = Blockly.Arduino.valueToCode(block, 'color', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_ssd1306'] = '#include "myLib/asr_ssd1306.h"';
    var code = 'ssd1306.clear('+value_color+');\n';
    return code;
};
Blockly.Arduino['ssd1306_drawline'] = function(block) {
    var value_x1 = Blockly.Arduino.valueToCode(block, 'x1', Blockly.Arduino.ORDER_ATOMIC);
    var value_y1 = Blockly.Arduino.valueToCode(block, 'y1', Blockly.Arduino.ORDER_ATOMIC);
    var value_x2 = Blockly.Arduino.valueToCode(block, 'x2', Blockly.Arduino.ORDER_ATOMIC);
    var value_y2 = Blockly.Arduino.valueToCode(block, 'y2', Blockly.Arduino.ORDER_ATOMIC);
    var value_color = Blockly.Arduino.valueToCode(block, 'color', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_ssd1306'] = '#include "myLib/asr_ssd1306.h"';
    var code = 'ssd1306.draw_line('+value_x1+','+value_y1+','+value_x2+','+value_y2+','+value_color+');\n';
    return code;
};
Blockly.Arduino['ssd1306_drawrect'] = function(block) {
    var dropdown_rect_type = block.getFieldValue('rect_type');
    var value_x1 = Blockly.Arduino.valueToCode(block, 'x1', Blockly.Arduino.ORDER_ATOMIC);
    var value_y1 = Blockly.Arduino.valueToCode(block, 'y1', Blockly.Arduino.ORDER_ATOMIC);
    var value_x2 = Blockly.Arduino.valueToCode(block, 'x2', Blockly.Arduino.ORDER_ATOMIC);
    var value_y2 = Blockly.Arduino.valueToCode(block, 'y2', Blockly.Arduino.ORDER_ATOMIC);
    var value_color = Blockly.Arduino.valueToCode(block, 'color', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_ssd1306'] = '#include "myLib/asr_ssd1306.h"';
    var code = 'ssd1306.'+dropdown_rect_type+'_rectangle('+value_x1+','+value_y1+','+value_x2+','+value_y2+','+value_color+');\n';
    return code;
};
Blockly.Arduino['ssd1306_drawcircle'] = function(block) {
    var dropdown_circle_type = block.getFieldValue('circle_type');
    var value_x = Blockly.Arduino.valueToCode(block, 'x', Blockly.Arduino.ORDER_ATOMIC);
    var value_y = Blockly.Arduino.valueToCode(block, 'y', Blockly.Arduino.ORDER_ATOMIC);
    var value_r = Blockly.Arduino.valueToCode(block, 'r', Blockly.Arduino.ORDER_ATOMIC);
    var value_color = Blockly.Arduino.valueToCode(block, 'color', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_ssd1306'] = '#include "myLib/asr_ssd1306.h"';
    var code = 'ssd1306.'+dropdown_circle_type+'_circle('+value_x+','+value_y+','+value_r+','+value_color+');\n';
    return code;
};
Blockly.Arduino['ssd1306_triangle'] = function(block) {
    var dropdown_triangle_type = block.getFieldValue('triangle_type');
    var value_x1 = Blockly.Arduino.valueToCode(block, 'x1', Blockly.Arduino.ORDER_ATOMIC);
    var value_y1 = Blockly.Arduino.valueToCode(block, 'y1', Blockly.Arduino.ORDER_ATOMIC);
    var value_x2 = Blockly.Arduino.valueToCode(block, 'x2', Blockly.Arduino.ORDER_ATOMIC);
    var value_y2 = Blockly.Arduino.valueToCode(block, 'y2', Blockly.Arduino.ORDER_ATOMIC);
    var value_x3 = Blockly.Arduino.valueToCode(block, 'x3', Blockly.Arduino.ORDER_ATOMIC);
    var value_y3 = Blockly.Arduino.valueToCode(block, 'y3', Blockly.Arduino.ORDER_ATOMIC);
    var value_color = Blockly.Arduino.valueToCode(block, 'color', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_ssd1306'] = '#include "myLib/asr_ssd1306.h"';
    var code = 'ssd1306.'+dropdown_triangle_type+'_triangle('+value_x1+','+value_y1+','+value_x2+','+value_y2+','+value_x3+','+value_y3+','+value_color+');\n';
    return code;
};
Blockly.Arduino['ssd1306_roundrect'] = function(block) {
    var dropdown_roundrect_type = block.getFieldValue('roundrect_type');
    var value_x = Blockly.Arduino.valueToCode(block, 'x', Blockly.Arduino.ORDER_ATOMIC);
    var value_y = Blockly.Arduino.valueToCode(block, 'y', Blockly.Arduino.ORDER_ATOMIC);
    var value_w = Blockly.Arduino.valueToCode(block, 'w', Blockly.Arduino.ORDER_ATOMIC);
    var value_h = Blockly.Arduino.valueToCode(block, 'h', Blockly.Arduino.ORDER_ATOMIC);
    var value_r = Blockly.Arduino.valueToCode(block, 'r', Blockly.Arduino.ORDER_ATOMIC);
    var value_color = Blockly.Arduino.valueToCode(block, 'color', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_ssd1306'] = '#include "myLib/asr_ssd1306.h"';
    var code = 'ssd1306.'+dropdown_roundrect_type+'_round_rect('+value_x+','+value_y+','+value_w+','+value_h+','+value_r+','+value_color+');\n';
    return code;
};
Blockly.Arduino['ssd1306_setcursor'] = function(block) {
    var value_x = Blockly.Arduino.valueToCode(block, 'x', Blockly.Arduino.ORDER_ATOMIC);
    var value_y = Blockly.Arduino.valueToCode(block, 'y', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_ssd1306'] = '#include "myLib/asr_ssd1306.h"';
    var code = 'ssd1306.set_cursor('+value_x+','+value_y+');\n';
    return code;
};
Blockly.Arduino['ssd1306_settextsize'] = function(block) {
    var dropdown_size = block.getFieldValue('size');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['define_' + 'ASC2_' + dropdown_size] = '#define ' + 'ASC2_' + dropdown_size;
    Blockly.Arduino.definitions_['include_ssd1306'] = '#include "myLib/asr_ssd1306.h"';
    var code = 'ssd1306.set_text_size('+dropdown_size+');\n';
    return code;
};
Blockly.Arduino['ssd1306_print'] = function(block) {
    var dropdown_print_type = block.getFieldValue('print_type');
    var value_text = Blockly.Arduino.valueToCode(block, 'text', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_ssd1306'] = '#include "myLib/asr_ssd1306.h"';
    var code = 'ssd1306.'+dropdown_print_type+'('+value_text+');\n';
    return code;
};
Blockly.Arduino['ssd1306_showfont'] = function(block) {
    var value_font = Blockly.Arduino.valueToCode(block, 'font', Blockly.Arduino.ORDER_ATOMIC);
    var dropdown_size = block.getFieldValue('size');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_ssd1306'] = '#include "myLib/asr_ssd1306.h"';
    var code = 'ssd1306.draw_hanzi_'+dropdown_size+'('+value_font+');\n';
    return code;
};
Blockly.Arduino['ssd1306_setwrap'] = function(block) {
    var dropdown_bool = block.getFieldValue('bool');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_ssd1306'] = '#include "myLib/asr_ssd1306.h"';
    var code = 'ssd1306.set_text_wrap('+dropdown_bool+');\n';
    return code;
};
Blockly.Arduino['ssd1306_set_direction'] = function(block) {
    var dropdown_dir = block.getFieldValue('dir');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_ssd1306'] = '#include "myLib/asr_ssd1306.h"';
    var code = 'ssd1306.set_direction('+dropdown_dir+');\n';
    return code;
};
Blockly.Arduino['ssd1306_drawpoint'] = function(block) {
    var value_x = Blockly.Arduino.valueToCode(block, 'x', Blockly.Arduino.ORDER_ATOMIC);
    var value_y = Blockly.Arduino.valueToCode(block, 'y', Blockly.Arduino.ORDER_ATOMIC);
    var value_color = Blockly.Arduino.valueToCode(block, 'color', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_ssd1306'] = '#include "myLib/asr_ssd1306.h"';
    var code = 'ssd1306.draw_point('+value_x+','+value_y+','+value_color+');\n';
    return code;
};
Blockly.Arduino['ssd1306_showpicture'] = function(block) {
    var value_x = Blockly.Arduino.valueToCode(block, 'x', Blockly.Arduino.ORDER_ATOMIC);
    var value_y = Blockly.Arduino.valueToCode(block, 'y', Blockly.Arduino.ORDER_ATOMIC);
    var value_length = Blockly.Arduino.valueToCode(block, 'length', Blockly.Arduino.ORDER_ATOMIC);
    var value_width = Blockly.Arduino.valueToCode(block, 'width', Blockly.Arduino.ORDER_ATOMIC);
    var text_buf = block.getFieldValue('buf');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_ssd1306'] = '#include "myLib/asr_ssd1306.h"';
    var code = 'ssd1306.show_picture('+value_x+','+value_y+','+value_length+','+value_width+','+text_buf+');\n';
    return code;
};
Blockly.Arduino['ssd1306_display'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_ssd1306'] = '#include "myLib/asr_ssd1306.h"';
    var code = 'ssd1306.display();\n';
    return code;
};
Blockly.Arduino['ssd1306_set_text_color'] = function(block) {
    var value_color = Blockly.Arduino.valueToCode(block, 'color', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_ssd1306'] = '#include "myLib/asr_ssd1306.h"';
    var code = 'ssd1306.set_text_color('+value_color+','+value_color+');\n';
    return code;
};
Blockly.Arduino['ssd1306_init_hardiic'] = function(block) {
    var value_width = Blockly.Arduino.valueToCode(block, 'WIDTH', Blockly.Arduino.ORDER_ATOMIC);
    var value_height = Blockly.Arduino.valueToCode(block, 'HEIGHT', Blockly.Arduino.ORDER_ATOMIC);
    var value_addr = Blockly.Arduino.valueToCode(block, 'addr', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['define_' + 'ASC2_12'] = '#define ' + 'ASC2_12';
    Blockly.Arduino.definitions_['include_ssd1306'] = '#include "myLib/asr_ssd1306.h"';
    Blockly.Arduino.definitions_['include_ssd1306_class'] = 'SSD1306 ssd1306('+value_width+','+value_height+');';
    var code = 'ssd1306.begin('+value_addr+');//SCL(PA3) SDA(PA2)\n';
    return code;
};
Blockly.Arduino['ssd1306_hardiic_scl'] = function(block) {
    var dropdown_sclpin = block.getFieldValue('sclpin');
    // TODO: Assemble Arduino into code variable.
    var code = dropdown_sclpin;
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};

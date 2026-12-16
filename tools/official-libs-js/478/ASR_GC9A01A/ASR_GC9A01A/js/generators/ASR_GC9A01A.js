Blockly.Arduino['gc9a01a_color'] = function(block) {
    var dropdown_color = block.getFieldValue('color');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_GC9A01A'] = '#include ' + '"myLib/GC9A01A.h"'
    var code = dropdown_color;
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['gc9a01a_clear'] = function(block) {
    var value_color = Blockly.Arduino.valueToCode(block, 'color', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_GC9A01A'] = '#include ' + '"myLib/GC9A01A.h"'
    var code = 'gc9a01a.clear(' + value_color + ');' + '\n';
    return code;
};
Blockly.Arduino['gc9a01a_drawline'] = function(block) {
    var value_x1 = Blockly.Arduino.valueToCode(block, 'x1', Blockly.Arduino.ORDER_ATOMIC);
    var value_y1 = Blockly.Arduino.valueToCode(block, 'y1', Blockly.Arduino.ORDER_ATOMIC);
    var value_x2 = Blockly.Arduino.valueToCode(block, 'x2', Blockly.Arduino.ORDER_ATOMIC);
    var value_y2 = Blockly.Arduino.valueToCode(block, 'y2', Blockly.Arduino.ORDER_ATOMIC);
    var value_color = Blockly.Arduino.valueToCode(block, 'color', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_GC9A01A'] = '#include ' + '"myLib/GC9A01A.h"'
    var code = 'gc9a01a.draw_line(' + value_x1 + ',' + value_y1 + ',' + value_x2 + ',' + value_y2 + ',' + value_color + ');' + '\n';
    return code;
};
Blockly.Arduino['gc9a01a_drawrect'] = function(block) {
    var dropdown_rect_type = block.getFieldValue('rect_type');
    var value_x1 = Blockly.Arduino.valueToCode(block, 'x1', Blockly.Arduino.ORDER_ATOMIC);
    var value_y1 = Blockly.Arduino.valueToCode(block, 'y1', Blockly.Arduino.ORDER_ATOMIC);
    var value_x2 = Blockly.Arduino.valueToCode(block, 'x2', Blockly.Arduino.ORDER_ATOMIC);
    var value_y2 = Blockly.Arduino.valueToCode(block, 'y2', Blockly.Arduino.ORDER_ATOMIC);
    var value_color = Blockly.Arduino.valueToCode(block, 'color', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_GC9A01A'] = '#include ' + '"myLib/GC9A01A.h"'
    var code = 'gc9a01a.' + dropdown_rect_type + '_rectangle(' + value_x1 + ',' + value_y1 + ',' + value_x2 + ',' + value_y2 + ',' + value_color + ');' + '\n';
    return code;
};
Blockly.Arduino['gc9a01a_drawcircle'] = function(block) {
    var dropdown_circle_type = block.getFieldValue('circle_type');
    var value_x = Blockly.Arduino.valueToCode(block, 'x', Blockly.Arduino.ORDER_ATOMIC);
    var value_y = Blockly.Arduino.valueToCode(block, 'y', Blockly.Arduino.ORDER_ATOMIC);
    var value_r = Blockly.Arduino.valueToCode(block, 'r', Blockly.Arduino.ORDER_ATOMIC);
    var value_color = Blockly.Arduino.valueToCode(block, 'color', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_GC9A01A'] = '#include ' + '"myLib/GC9A01A.h"'
    var code = 'gc9a01a.' + dropdown_circle_type + '_circle(' + value_x + ',' + value_y + ',' + value_r + ',' + value_color + ');' + '\n';
    return code;
};
Blockly.Arduino['gc9a01a_triangle'] = function(block) {
    var dropdown_triangle_type = block.getFieldValue('triangle_type');
    var value_x1 = Blockly.Arduino.valueToCode(block, 'x1', Blockly.Arduino.ORDER_ATOMIC);
    var value_y1 = Blockly.Arduino.valueToCode(block, 'y1', Blockly.Arduino.ORDER_ATOMIC);
    var value_x2 = Blockly.Arduino.valueToCode(block, 'x2', Blockly.Arduino.ORDER_ATOMIC);
    var value_y2 = Blockly.Arduino.valueToCode(block, 'y2', Blockly.Arduino.ORDER_ATOMIC);
    var value_x3 = Blockly.Arduino.valueToCode(block, 'x3', Blockly.Arduino.ORDER_ATOMIC);
    var value_y3 = Blockly.Arduino.valueToCode(block, 'y3', Blockly.Arduino.ORDER_ATOMIC);
    var value_color = Blockly.Arduino.valueToCode(block, 'color', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_GC9A01A'] = '#include ' + '"myLib/GC9A01A.h"'
    var code = 'gc9a01a.' + dropdown_triangle_type + '_triangle(' + value_x1 + ',' + value_y1 + ',' + value_x2 + ',' + value_y2 + ',' + value_x3 + ',' + value_y3 + ',' + value_color + ');' + '\n';
    return code;
};
Blockly.Arduino['gc9a01a_roundrect'] = function(block) {
    var dropdown_roundrect_type = block.getFieldValue('roundrect_type');
    var value_x = Blockly.Arduino.valueToCode(block, 'x', Blockly.Arduino.ORDER_ATOMIC);
    var value_y = Blockly.Arduino.valueToCode(block, 'y', Blockly.Arduino.ORDER_ATOMIC);
    var value_w = Blockly.Arduino.valueToCode(block, 'w', Blockly.Arduino.ORDER_ATOMIC);
    var value_h = Blockly.Arduino.valueToCode(block, 'h', Blockly.Arduino.ORDER_ATOMIC);
    var value_r = Blockly.Arduino.valueToCode(block, 'r', Blockly.Arduino.ORDER_ATOMIC);
    var value_color = Blockly.Arduino.valueToCode(block, 'color', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_GC9A01A'] = '#include ' + '"myLib/GC9A01A.h"'
    var code = 'gc9a01a.' + dropdown_roundrect_type + '_round_rect(' + value_x + ',' + value_y + ',' + value_w + ',' + value_h + ',' + value_r + ',' + value_color + ');' + '\n';
    return code;
};
Blockly.Arduino['gc9a01a_setcursor'] = function(block) {
    var value_x = Blockly.Arduino.valueToCode(block, 'x', Blockly.Arduino.ORDER_ATOMIC);
    var value_y = Blockly.Arduino.valueToCode(block, 'y', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_GC9A01A'] = '#include ' + '"myLib/GC9A01A.h"'
    var code = 'gc9a01a.set_cursor(' + value_x + ',' + value_y + ');' + '\n';
    return code;
};
Blockly.Arduino['gc9a01a_settextcolor'] = function(block) {
    var value_textcolor = Blockly.Arduino.valueToCode(block, 'textcolor', Blockly.Arduino.ORDER_ATOMIC);
    var value_textbgcolor = Blockly.Arduino.valueToCode(block, 'textbgcolor', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_GC9A01A'] = '#include ' + '"myLib/GC9A01A.h"'
    var code = 'gc9a01a.set_text_color(' + value_textbgcolor + ',' + value_textcolor + ');' + '\n';
    return code;
};
Blockly.Arduino['gc9a01a_settextsize'] = function(block) {
    var dropdown_size = block.getFieldValue('size');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['define_' + 'ASC2_' + dropdown_size] = '#define ' + 'ASC2_' + dropdown_size;
    Blockly.Arduino.definitions_['include_' + 'myLib_GC9A01A'] = '#include ' + '"myLib/GC9A01A.h"'
    var code = 'gc9a01a.set_text_size(' + dropdown_size + ');' + '\n';
    return code;
};
Blockly.Arduino['gc9a01a_print'] = function(block) {
    var dropdown_print_type = block.getFieldValue('print_type');
    var value_text = Blockly.Arduino.valueToCode(block, 'text', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_GC9A01A'] = '#include ' + '"myLib/GC9A01A.h"'
    var code = 'gc9a01a.' + dropdown_print_type + '(' + value_text + ');' + '\n';
    return code;
};
Blockly.Arduino['gc9a01a_soft_init'] = function(block) {
    var dropdown_reso = block.getFieldValue('reso');
    var value_cs = Blockly.Arduino.valueToCode(block, 'CS', Blockly.Arduino.ORDER_ATOMIC);
    var value_sck = Blockly.Arduino.valueToCode(block, 'SCK', Blockly.Arduino.ORDER_ATOMIC);
    var value_mosi = Blockly.Arduino.valueToCode(block, 'MOSI', Blockly.Arduino.ORDER_ATOMIC);
    var value_dc = Blockly.Arduino.valueToCode(block, 'DC', Blockly.Arduino.ORDER_ATOMIC);
    var value_rst = Blockly.Arduino.valueToCode(block, 'RST', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var cs_gpio_pin = value_cs%8;
    var dc_gpio_pin = value_dc%8;
    var rst_gpio_pin = value_rst%8;
    var sck_gpio_pin = value_sck%8;
    var mosi_gpio_pin = value_mosi%8;
    Blockly.Arduino.definitions_['define_gc9a01a_cspin'] = '#define GC9A01A_CS_PIN ' + value_cs;
    Blockly.Arduino.definitions_['define_gc9a01a_csgpio'] = '#define GC9A01A_CS_GPIO_PIN gpio_pin_' + cs_gpio_pin;
    Blockly.Arduino.definitions_['define_gc9a01a_dcpin'] = '#define GC9A01A_A0_PIN ' + value_dc;
    Blockly.Arduino.definitions_['define_gc9a01a_dcgpio'] = '#define GC9A01A_A0_GPIO_PIN gpio_pin_' + dc_gpio_pin;
    Blockly.Arduino.definitions_['define_gc9a01a_rstpin'] = '#define GC9A01A_RES_PIN ' + value_rst;
    Blockly.Arduino.definitions_['define_gc9a01a_rstgpio'] = '#define GC9A01A_RES_GPIO_PIN gpio_pin_' + rst_gpio_pin;
    Blockly.Arduino.definitions_['define_gc9a01a_sckpin'] = '#define GC9A01A_SCK_PIN ' + value_sck;
    Blockly.Arduino.definitions_['define_gc9a01a_sckgpio'] = '#define GC9A01A_SCK_GPIO_PIN gpio_pin_' + sck_gpio_pin;
    Blockly.Arduino.definitions_['define_spi_mosipin'] = '#define GC9A01A_SDA_PIN ' + value_mosi;
    Blockly.Arduino.definitions_['define_gc9a01a_mosigpio'] = '#define GC9A01A_SDA_GPIO_PIN gpio_pin_' + mosi_gpio_pin;
    Blockly.Arduino.definitions_['define_ASC2_12'] = '#define ' + 'ASC2_12';
    Blockly.Arduino.definitions_['include_' + 'myLib_GC9A01A'] = '#include ' + '"myLib/GC9A01A.h"'
    Blockly.Arduino.definitions_['var_declare_' + 'GC9A01A gc9a01a_' + dropdown_reso + ''] = 'GC9A01A gc9a01a(' + dropdown_reso + ');'
    var code = 'gc9a01a.init();' + '\n';
    return code;
};
Blockly.Arduino['gc9a01a_showfont'] = function(block) {
    var value_font = Blockly.Arduino.valueToCode(block, 'font', Blockly.Arduino.ORDER_ATOMIC);
    var dropdown_size = block.getFieldValue('size');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_GC9A01A'] = '#include ' + '"myLib/GC9A01A.h"'
    var code = 'gc9a01a.draw_hanzi_' + dropdown_size + '(' + value_font + ');' + '\n';
    return code;
};
Blockly.Arduino['gc9a01a_setwrap'] = function(block) {
    var dropdown_bool = block.getFieldValue('bool');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_GC9A01A'] = '#include ' + '"myLib/GC9A01A.h"'
    var code = 'gc9a01a.set_text_wrap(' + dropdown_bool + ');' + '\n';
    return code;
};
Blockly.Arduino['gc9a01a_setbgmode'] = function(block) {
    var dropdown_bool = block.getFieldValue('bool');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_GC9A01A'] = '#include ' + '"myLib/GC9A01A.h"'
    var code = 'gc9a01a.set_bg_mode(' + dropdown_bool + ');' + '\n';
    return code;
};
Blockly.Arduino['gc9a01a_set_direction'] = function(block) {
    var dropdown_dir = block.getFieldValue('dir');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_GC9A01A'] = '#include ' + '"myLib/GC9A01A.h"'
    var code = 'gc9a01a.set_direction(' + dropdown_dir + ');' + '\n';
    return code;
};
Blockly.Arduino['gc9a01a_drawpoint'] = function(block) {
    var value_x = Blockly.Arduino.valueToCode(block, 'x', Blockly.Arduino.ORDER_ATOMIC);
    var value_y = Blockly.Arduino.valueToCode(block, 'y', Blockly.Arduino.ORDER_ATOMIC);
    var value_color = Blockly.Arduino.valueToCode(block, 'color', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_GC9A01A'] = '#include ' + '"myLib/GC9A01A.h"'
    var code = 'gc9a01a.draw_point(' + value_x + ',' + value_y + ',' + value_color + ');' + '\n';
    return code;
};
Blockly.Arduino['gc9a01a_showpicture'] = function(block) {
    var value_x = Blockly.Arduino.valueToCode(block, 'x', Blockly.Arduino.ORDER_ATOMIC);
    var value_y = Blockly.Arduino.valueToCode(block, 'y', Blockly.Arduino.ORDER_ATOMIC);
    var value_width = Blockly.Arduino.valueToCode(block, 'width', Blockly.Arduino.ORDER_ATOMIC);
    var value_height = Blockly.Arduino.valueToCode(block, 'height', Blockly.Arduino.ORDER_ATOMIC);
    var text_buf = block.getFieldValue('buf');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_GC9A01A'] = '#include ' + '"myLib/GC9A01A.h"'
    var code = 'gc9a01a.show_picture(' + value_x + ',' + value_y + ',' + value_width + ',' + value_height + ',' + text_buf + ');' + '\n';
    return code;
};
Blockly.Arduino['gc9a01a_color_block'] = function(block) {
    var colour_gc9a01a_color_type = block.getFieldValue('gc9a01a_color_type');
    // TODO: Assemble Arduino into code variable.
    var str_1 = colour_gc9a01a_color_type.charAt(1);
    var str_2 = colour_gc9a01a_color_type.charAt(2);
    var str_3 = colour_gc9a01a_color_type.charAt(3);
    var str_4 = colour_gc9a01a_color_type.charAt(4);
    var str_5 = colour_gc9a01a_color_type.charAt(5);
    var str_6 = colour_gc9a01a_color_type.charAt(6);
    
    str_1 = string_Hex_to_Bin(str_1);
    str_2 = string_Hex_to_Bin(str_2);
    str_3 = string_Hex_to_Bin(str_3);
    str_4 = string_Hex_to_Bin(str_4);
    str_5 = string_Hex_to_Bin(str_5);
    str_6 = string_Hex_to_Bin(str_6);
    
    str_2 = str_2.charAt(0);
    str_4 = str_4.substring(0, 2);
    str_6 = str_6.charAt(0);
    
    var str = str_1 + str_2 + str_3 + str_4 + str_5 + str_6;
    var code = '0x' + string_Bin_to_Hex(str.substring(0, 4)) + string_Bin_to_Hex(str.substring(4, 8)) + string_Bin_to_Hex(str.substring(8, 12)) + string_Bin_to_Hex(str.substring(12, 16));
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['gc9a01a_show_qrcode'] = function(block) {
    var value_x = Blockly.Arduino.valueToCode(block, 'x', Blockly.Arduino.ORDER_ATOMIC);
    var value_y = Blockly.Arduino.valueToCode(block, 'y', Blockly.Arduino.ORDER_ATOMIC);
    var dropdown_size = block.getFieldValue('size');
    var dropdown_level = block.getFieldValue('level');
    var value_mesg = Blockly.Arduino.valueToCode(block, 'mesg', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_GC9A01A'] = '#include ' + '"myLib/GC9A01A.h"'
    var code = 'gc9a01a.show_qrcode(' + value_x + ',' + value_y + ',' + dropdown_size + ',' + dropdown_level + ',' + value_mesg + ');' + '\n';
    return code;
};
Blockly.Arduino['gc9a01a_rgb_gbr_order'] = function(block) {
    var dropdown_bool = block.getFieldValue('bool');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_spitft_RGB_OREDR'] = '#define GC9A01A_RGB_GBR_ORDER  '+dropdown_bool;
    Blockly.Arduino.definitions_['include_' + 'myLib_GC9A01A'] = '#include ' + '"myLib/GC9A01A.h"'
    return '';
};

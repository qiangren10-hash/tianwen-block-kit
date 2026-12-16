Blockly.Arduino['gc9a01a_color'] = function(block) {
    var dropdown_color = block.getFieldValue('color');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_GC9A01A'] = '#include ' + '"myLib/GC9A01A.h"'
    var code = dropdown_color;
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['gc9a01a_hardspi_init'] = function(block) {
    var dropdown_resolution = block.getFieldValue('resolution');
    var value_cs = Blockly.Arduino.valueToCode(block, 'CS', Blockly.Arduino.ORDER_ATOMIC);
    var value_dc = Blockly.Arduino.valueToCode(block, 'DC', Blockly.Arduino.ORDER_ATOMIC);
    var value_rst = Blockly.Arduino.valueToCode(block, 'RST', Blockly.Arduino.ORDER_ATOMIC);
    var value_bl = Blockly.Arduino.valueToCode(block, 'BL', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_GC9A01A'] = '#include ' + '"myLib/GC9A01A.h"'
    Blockly.Arduino.definitions_['define_' + 'GC9A01A_CS_PIN' + value_cs] = '#define ' + 'GC9A01A_CS_PIN' + value_cs
    var value_cs_port = value_cs.slice(0, 2);
    var value_cs_pin = 0x01 << value_cs.slice(3);
    if (value_cs_pin < 0x10) {
        value_cs_pin = '0x0' + value_cs_pin.toString(16);
    } else {
        value_cs_pin = '0x' + value_cs_pin.toString(16);
    }
    Blockly.Arduino.definitions_['define_GC9A01A_CS_OUTPUT'] = '#define GC9A01A_CS_OUTPUT {' + value_cs_port + 'M1&=~' + value_cs_pin + ';' + value_cs_port + 'M0|=' + value_cs_pin + ';} //' + value_cs + '推挽输出'
    Blockly.Arduino.definitions_['define_' + 'GC9A01A_A0_PIN' + value_dc] = '#define ' + 'GC9A01A_A0_PIN' + value_dc
    var value_dc_port = value_dc.slice(0, 2);
    var value_dc_pin = 0x01 << value_dc.slice(3);
    if (value_dc_pin < 0x10) {
        value_dc_pin = '0x0' + value_dc_pin.toString(16);
    } else {
        value_dc_pin = '0x' + value_dc_pin.toString(16);
    }
    Blockly.Arduino.definitions_['define_GC9A01A_A0_OUTPUT'] = '#define GC9A01A_A0_OUTPUT {' + value_dc_port + 'M1&=~' + value_dc_pin + ';' + value_dc_port + 'M0|=' + value_dc_pin + ';} //' + value_dc + '推挽输出'
    Blockly.Arduino.definitions_['define_' + 'GC9A01A_RES_PIN' + value_rst] = '#define ' + 'GC9A01A_RES_PIN' + value_rst
    var value_rst_port = value_rst.slice(0, 2);
    var value_rst_pin = 0x01 << value_rst.slice(3);
    if (value_rst_pin < 0x10) {
        value_rst_pin = '0x0' + value_rst_pin.toString(16);
    } else {
        value_rst_pin = '0x' + value_rst_pin.toString(16);
    }
    Blockly.Arduino.definitions_['define_GC9A01A_RES_OUTPUT'] = '#define GC9A01A_RES_OUTPUT {' + value_rst_port + 'M1&=~' + value_rst_pin + ';' + value_rst_port + 'M0|=' + value_rst_pin + ';} //' + value_rst + '推挽输出'
    Blockly.Arduino.definitions_['define_' + 'GC9A01A_LED_PIN' + value_bl] = '#define ' + 'GC9A01A_LED_PIN' + value_bl
    var value_bl_port = value_bl.slice(0, 2);
    var value_bl_pin = 0x01 << value_bl.slice(3);
    if (value_bl_pin < 0x10) {
        value_bl_pin = '0x0' + value_bl_pin.toString(16);
    } else {
        value_bl_pin = '0x' + value_bl_pin.toString(16);
    }
    Blockly.Arduino.definitions_['define_GC9A01A_LED_OUTPUT'] = '#define GC9A01A_LED_OUTPUT {' + value_bl_port + 'M1&=~' + value_bl_pin + ';' + value_bl_port + 'M0|=' + value_bl_pin + ';} //' + value_bl + '推挽输出'
    Blockly.Arduino.definitions_['include_' + 'myLib_GC9A01A'] = '#include ' + '"myLib/GC9A01A.h"'
    var code = 'gc9a01a_init('+dropdown_resolution+');\n';
    return code;
};
Blockly.Arduino['gc9a01a_clear'] = function(block) {
    var value_color = Blockly.Arduino.valueToCode(block, 'color', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_GC9A01A'] = '#include ' + '"myLib/GC9A01A.h"'
    var code = 'gc9a01a_clear(' + value_color+');\n';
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
    var code = 'gc9a01a_draw_line('+value_x1+','+value_y1+','+value_x2+','+value_y2+','+value_color+');\n';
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
    Blockly.Arduino.definitions_['include_GC9A01A_'+dropdown_rect_type.toUpperCase()+'_RECTANGLE'] = '#define GC9A01A_'+dropdown_rect_type.toUpperCase()+'_RECTANGLE'
    Blockly.Arduino.definitions_['include_' + 'myLib_GC9A01A'] = '#include ' + '"myLib/GC9A01A.h"'
    var code = 'gc9a01a_'+dropdown_rect_type+'_rectangle('+value_x1+','+value_y1+','+value_x2+','+value_y2+','+value_color+');\n';
    return code;
};
Blockly.Arduino['gc9a01a_drawcircle'] = function(block) {
    var dropdown_circle_type = block.getFieldValue('circle_type');
    var value_x = Blockly.Arduino.valueToCode(block, 'x', Blockly.Arduino.ORDER_ATOMIC);
    var value_y = Blockly.Arduino.valueToCode(block, 'y', Blockly.Arduino.ORDER_ATOMIC);
    var value_r = Blockly.Arduino.valueToCode(block, 'r', Blockly.Arduino.ORDER_ATOMIC);
    var value_color = Blockly.Arduino.valueToCode(block, 'color', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_gc9a01a_'+dropdown_circle_type.toUpperCase()+'_CIRCLE'] = '#define GC9A01A_'+dropdown_circle_type.toUpperCase() +'_CIRCLE'
    Blockly.Arduino.definitions_['include_' + 'myLib_GC9A01A'] = '#include ' + '"myLib/GC9A01A.h"'
    var code = 'gc9a01a_'+dropdown_circle_type+'_circle('+value_x+','+value_y+','+value_r+','+value_color+');\n';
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
    Blockly.Arduino.definitions_['include_gc9a01a_'+dropdown_triangle_type.toUpperCase()+'_TRIANGEL'] = '#define GC9A01A_'+dropdown_triangle_type.toUpperCase()  +'_TRIANGEL'
    Blockly.Arduino.definitions_['include_' + 'myLib_GC9A01A'] = '#include ' + '"myLib/GC9A01A.h"'
    var code = 'gc9a01a_'+dropdown_triangle_type+'_triangle('+value_x1+','+value_y1+','+value_x2+','+value_y2+','+value_x3+','+value_y3+','+value_color+');\n';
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
    Blockly.Arduino.definitions_['include_gc9a01a_'+dropdown_roundrect_type.toUpperCase()+'_ROUND_RECT'] = '#define GC9A01A_'+dropdown_roundrect_type.toUpperCase()   +'_ROUND_RECT'
    Blockly.Arduino.definitions_['include_' + 'myLib_GC9A01A'] = '#include ' + '"myLib/GC9A01A.h"'
    var code = 'gc9a01a_'+dropdown_roundrect_type+'_round_rect('+value_x+','+value_y+','+value_w+','+value_h+','+value_r+','+value_color+');\n';
    return code;
};
Blockly.Arduino['gc9a01a_setcursor'] = function(block) {
    var value_x = Blockly.Arduino.valueToCode(block, 'x', Blockly.Arduino.ORDER_ATOMIC);
    var value_y = Blockly.Arduino.valueToCode(block, 'y', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_GC9A01A'] = '#include ' + '"myLib/GC9A01A.h"'
    var code = 'gc9a01a_set_cursor('+value_x+','+value_y+');\n';
    return code;
};
Blockly.Arduino['gc9a01a_set_actual_addr'] = function(block) {
    var value_x0 = Blockly.Arduino.valueToCode(block, 'x0', Blockly.Arduino.ORDER_ATOMIC);
    var value_y0 = Blockly.Arduino.valueToCode(block, 'y0', Blockly.Arduino.ORDER_ATOMIC);
    var value_x1 = Blockly.Arduino.valueToCode(block, 'x1', Blockly.Arduino.ORDER_ATOMIC);
    var value_y1 = Blockly.Arduino.valueToCode(block, 'y1', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_GC9A01A'] = '#include ' + '"myLib/GC9A01A.h"'
    var code = 'gc9a01a_set_actual_addr('+value_x0+','+value_y0+','+value_x1+','+value_y1+');\n';
    return code;
};
Blockly.Arduino['gc9a01a_soft_init'] = function(block) {
    var dropdown_resolution = block.getFieldValue('resolution');
    var value_cs = Blockly.Arduino.valueToCode(block, 'CS', Blockly.Arduino.ORDER_ATOMIC);
    var value_dc = Blockly.Arduino.valueToCode(block, 'DC', Blockly.Arduino.ORDER_ATOMIC);
    var value_rst = Blockly.Arduino.valueToCode(block, 'RST', Blockly.Arduino.ORDER_ATOMIC);
    var value_sda = Blockly.Arduino.valueToCode(block, 'SDA', Blockly.Arduino.ORDER_ATOMIC);
    var value_scl = Blockly.Arduino.valueToCode(block, 'SCL', Blockly.Arduino.ORDER_ATOMIC);
    var value_bl = Blockly.Arduino.valueToCode(block, 'BL', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['define_' + 'GC9A01A_SPI_MODE   0 __使用软件SPI'] = '#define ' + 'GC9A01A_SPI_MODE   0 //使用软件SPI'
    Blockly.Arduino.definitions_['define_' + 'GC9A01A_CS_PIN' + value_cs] = '#define ' + 'GC9A01A_CS_PIN' + value_cs
    var value_cs_port = value_cs.slice(0, 2);
    var value_cs_pin = 0x01 << value_cs.slice(3);
    if (value_cs_pin < 0x10) {
        value_cs_pin = '0x0' + value_cs_pin.toString(16);
    } else {
        value_cs_pin = '0x' + value_cs_pin.toString(16);
    }
    Blockly.Arduino.definitions_['define_GC9A01A_CS_OUTPUT'] = '#define GC9A01A_CS_OUTPUT {' + value_cs_port + 'M1&=~' + value_cs_pin + ';' + value_cs_port + 'M0|=' + value_cs_pin + ';} //' + value_cs + '推挽输出'
    Blockly.Arduino.definitions_['define_' + 'GC9A01A_A0_PIN' + value_dc] = '#define ' + 'GC9A01A_A0_PIN' + value_dc
    var value_dc_port = value_dc.slice(0, 2);
    var value_dc_pin = 0x01 << value_dc.slice(3);
    if (value_dc_pin < 0x10) {
        value_dc_pin = '0x0' + value_dc_pin.toString(16);
    } else {
        value_dc_pin = '0x' + value_dc_pin.toString(16);
    }
    Blockly.Arduino.definitions_['define_GC9A01A_A0_OUTPUT'] = '#define GC9A01A_A0_OUTPUT {' + value_dc_port + 'M1&=~' + value_dc_pin + ';' + value_dc_port + 'M0|=' + value_dc_pin + ';} //' + value_dc + '推挽输出'
    Blockly.Arduino.definitions_['define_' + 'GC9A01A_RES_PIN' + value_rst] = '#define ' + 'GC9A01A_RES_PIN' + value_rst
    var value_rst_port = value_rst.slice(0, 2);
    var value_rst_pin = 0x01 << value_rst.slice(3);
    if (value_rst_pin < 0x10) {
        value_rst_pin = '0x0' + value_rst_pin.toString(16);
    } else {
        value_rst_pin = '0x' + value_rst_pin.toString(16);
    }
    Blockly.Arduino.definitions_['define_GC9A01A_RES_OUTPUT'] = '#define GC9A01A_RES_OUTPUT {' + value_rst_port + 'M1&=~' + value_rst_pin + ';' + value_rst_port + 'M0|=' + value_rst_pin + ';} //' + value_rst + '推挽输出'
    Blockly.Arduino.definitions_['define_' + 'GC9A01A_SDA_PIN' + value_sda] = '#define ' + 'GC9A01A_SDA_PIN' + value_sda
    var value_sda_port = value_sda.slice(0, 2);
    var value_sda_pin = 0x01 << value_sda.slice(3);
    if (value_sda_pin < 0x10) {
        value_sda_pin = '0x0' + value_sda_pin.toString(16);
    } else {
        value_sda_pin = '0x' + value_sda_pin.toString(16);
    }
    Blockly.Arduino.definitions_['define_GC9A01A_SDA_OUTPUT'] = '#define GC9A01A_SDA_OUTPUT {' + value_sda_port + 'M1&=~' + value_sda_pin + ';' + value_sda_port + 'M0|=' + value_sda_pin + ';} //' + value_sda + '推挽输出'
    Blockly.Arduino.definitions_['define_' + 'GC9A01A_SCK_PIN' + value_scl] = '#define ' + 'GC9A01A_SCK_PIN' + value_scl
    var value_scl_port = value_scl.slice(0, 2);
    var value_scl_pin = 0x01 << value_scl.slice(3);
    if (value_scl_pin < 0x10) {
        value_scl_pin = '0x0' + value_scl_pin.toString(16);
    } else {
        value_scl_pin = '0x' + value_scl_pin.toString(16);
    }
    Blockly.Arduino.definitions_['define_GC9A01A_SCK_OUTPUT'] = '#define GC9A01A_SCK_OUTPUT {' + value_scl_port + 'M1&=~' + value_scl_pin + ';' + value_scl_port + 'M0|=' + value_scl_pin + ';} //' + value_scl + '推挽输出'
    Blockly.Arduino.definitions_['define_' + 'GC9A01A_LED_PIN' + value_bl] = '#define ' + 'GC9A01A_LED_PIN' + value_bl
    var value_bl_port = value_bl.slice(0, 2);
    var value_bl_pin = 0x01 << value_bl.slice(3);
    if (value_bl_pin < 0x10) {
        value_bl_pin = '0x0' + value_bl_pin.toString(16);
    } else {
        value_bl_pin = '0x' + value_bl_pin.toString(16);
    }
    Blockly.Arduino.definitions_['define_GC9A01A_LED_OUTPUT'] = '#define GC9A01A_LED_OUTPUT {' + value_bl_port + 'M1&=~' + value_bl_pin + ';' + value_bl_port + 'M0|=' + value_bl_pin + ';} //' + value_bl + '推挽输出'
    Blockly.Arduino.definitions_['include_' + 'myLib_GC9A01A'] = '#include ' + '"myLib/GC9A01A.h"'
    var code = 'gc9a01a_init('+dropdown_resolution+');\n';
    return code;
};
Blockly.Arduino['gc9a01a_showfont'] = function(block) {
    var value_font = Blockly.Arduino.valueToCode(block, 'font', Blockly.Arduino.ORDER_ATOMIC);
    var value_x = Blockly.Arduino.valueToCode(block, 'x', Blockly.Arduino.ORDER_ATOMIC);
    var value_y = Blockly.Arduino.valueToCode(block, 'y', Blockly.Arduino.ORDER_ATOMIC);
    var value_fc = Blockly.Arduino.valueToCode(block, 'fc', Blockly.Arduino.ORDER_ATOMIC);
    var value_bc = Blockly.Arduino.valueToCode(block, 'bc', Blockly.Arduino.ORDER_ATOMIC);
    var dropdown_size = block.getFieldValue('size');
    var dropdown_mode = block.getFieldValue('mode');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_gc9a01a_SHOW_FONT'+dropdown_size] = '#define GC9A01A_SHOW_FONT'+dropdown_size
    Blockly.Arduino.definitions_['include_' + 'myLib_GC9A01A'] = '#include ' + '"myLib/GC9A01A.h"'
    var code = 'gc9a01a_show_font'+dropdown_size+'('+value_font+','+value_x+','+value_y+','+value_fc+','+value_bc+','+dropdown_mode+');\n';
    return code;
};
Blockly.Arduino['gc9a01a_set_direction'] = function(block) {
    var dropdown_dir = block.getFieldValue('dir');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_GC9A01A'] = '#include ' + '"myLib/GC9A01A.h"'
    var code = 'gc9a01a_set_direction('+dropdown_dir+');\n';
    return code;
};
Blockly.Arduino['gc9a01a_drawpoint'] = function(block) {
    var value_x = Blockly.Arduino.valueToCode(block, 'x', Blockly.Arduino.ORDER_ATOMIC);
    var value_y = Blockly.Arduino.valueToCode(block, 'y', Blockly.Arduino.ORDER_ATOMIC);
    var value_color = Blockly.Arduino.valueToCode(block, 'color', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_GC9A01A'] = '#include ' + '"myLib/GC9A01A.h"'
    var code = 'gc9a01a_draw_point('+value_x+','+value_y+','+value_color+');\n';
    return code;
};
Blockly.Arduino['gc9a01a_showpicture'] = function(block) {
    var value_x = Blockly.Arduino.valueToCode(block, 'x', Blockly.Arduino.ORDER_ATOMIC);
    var value_y = Blockly.Arduino.valueToCode(block, 'y', Blockly.Arduino.ORDER_ATOMIC);
    var value_length = Blockly.Arduino.valueToCode(block, 'length', Blockly.Arduino.ORDER_ATOMIC);
    var value_width = Blockly.Arduino.valueToCode(block, 'width', Blockly.Arduino.ORDER_ATOMIC);
    var text_buf = block.getFieldValue('buf');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_gc9a01a_DRAW_IMG'] = '#define GC9A01A_DRAW_IMG'
    Blockly.Arduino.definitions_['include_' + 'myLib_GC9A01A'] = '#include ' + '"myLib/GC9A01A.h"'
    var code = 'gc9a01a_show_picture('+value_x+','+value_y+','+value_length+','+value_width+','+text_buf+');\n';
    return code;
};
Blockly.Arduino['gc9a01a_color_block'] = function(block) {
    var colour_st7735_color_type = block.getFieldValue('st7735_color_type');
    // TODO: Assemble Arduino into code variable.
    var str_1 = colour_st7735_color_type.charAt(1);
    var str_2 = colour_st7735_color_type.charAt(2);
    var str_3 = colour_st7735_color_type.charAt(3);
    var str_4 = colour_st7735_color_type.charAt(4);
    var str_5 = colour_st7735_color_type.charAt(5);
    var str_6 = colour_st7735_color_type.charAt(6);
    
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
Blockly.Arduino['gc9a01a_showchar'] = function(block) {
    var value_char = Blockly.Arduino.valueToCode(block, 'char', Blockly.Arduino.ORDER_ATOMIC);
    var value_x = Blockly.Arduino.valueToCode(block, 'x', Blockly.Arduino.ORDER_ATOMIC);
    var value_y = Blockly.Arduino.valueToCode(block, 'y', Blockly.Arduino.ORDER_ATOMIC);
    var value_fc = Blockly.Arduino.valueToCode(block, 'fc', Blockly.Arduino.ORDER_ATOMIC);
    var value_bc = Blockly.Arduino.valueToCode(block, 'bc', Blockly.Arduino.ORDER_ATOMIC);
    var dropdown_size = block.getFieldValue('size');
    var dropdown_mode = block.getFieldValue('mode');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_ASC2_'+dropdown_size] = '#define ASC2_'+dropdown_size;
    Blockly.Arduino.definitions_['include_' + 'myLib_GC9A01A'] = '#include ' + '"myLib/GC9A01A.h"'
    var code = 'gc9a01a_show_char('+value_x+','+value_y+','+value_char+','+value_fc+','+value_bc+','+dropdown_size+','+dropdown_mode+');\n';
    return code;
};
Blockly.Arduino['gc9a01a_showstring'] = function(block) {
    var value_string = Blockly.Arduino.valueToCode(block, 'string', Blockly.Arduino.ORDER_ATOMIC);
    var value_x = Blockly.Arduino.valueToCode(block, 'x', Blockly.Arduino.ORDER_ATOMIC);
    var value_y = Blockly.Arduino.valueToCode(block, 'y', Blockly.Arduino.ORDER_ATOMIC);
    var value_fc = Blockly.Arduino.valueToCode(block, 'fc', Blockly.Arduino.ORDER_ATOMIC);
    var value_bc = Blockly.Arduino.valueToCode(block, 'bc', Blockly.Arduino.ORDER_ATOMIC);
    var dropdown_size = block.getFieldValue('size');
    var dropdown_mode = block.getFieldValue('mode');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_ASC2_'+dropdown_size] = '#define ASC2_'+dropdown_size;
    Blockly.Arduino.definitions_['include_' + 'myLib_GC9A01A'] = '#include ' + '"myLib/GC9A01A.h"'
    var code = 'gc9a01a_show_string('+value_x+','+value_y+','+value_string+','+value_fc+','+value_bc+','+dropdown_size+','+dropdown_mode+');\n';
    return code;
};
Blockly.Arduino['gc9a01a_shownum'] = function(block) {
    var value_num = Blockly.Arduino.valueToCode(block, 'num', Blockly.Arduino.ORDER_ATOMIC);
    var value_x = Blockly.Arduino.valueToCode(block, 'x', Blockly.Arduino.ORDER_ATOMIC);
    var value_y = Blockly.Arduino.valueToCode(block, 'y', Blockly.Arduino.ORDER_ATOMIC);
    var value_fc = Blockly.Arduino.valueToCode(block, 'fc', Blockly.Arduino.ORDER_ATOMIC);
    var value_bc = Blockly.Arduino.valueToCode(block, 'bc', Blockly.Arduino.ORDER_ATOMIC);
    var dropdown_size = block.getFieldValue('size');
    var dropdown_mode = block.getFieldValue('mode');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_ASC2_'+dropdown_size] = '#define ASC2_'+dropdown_size;
    Blockly.Arduino.definitions_['include_gc9a01a_SHOW_NUM'] = '#define GC9A01A_SHOW_NUM'
    Blockly.Arduino.definitions_['include_' + 'myLib_GC9A01A'] = '#include ' + '"myLib/GC9A01A.h"'
    var code = 'gc9a01a_show_num('+value_x+','+value_y+','+value_num+','+value_fc+','+value_bc+','+dropdown_size+','+dropdown_mode+');\n';
    return code;
};
Blockly.Arduino['gc9a01a_showfloat'] = function(block) {
    var value_num = Blockly.Arduino.valueToCode(block, 'num', Blockly.Arduino.ORDER_ATOMIC);
    var value_pre = Blockly.Arduino.valueToCode(block, 'pre', Blockly.Arduino.ORDER_ATOMIC);
    var value_x = Blockly.Arduino.valueToCode(block, 'x', Blockly.Arduino.ORDER_ATOMIC);
    var value_y = Blockly.Arduino.valueToCode(block, 'y', Blockly.Arduino.ORDER_ATOMIC);
    var value_fc = Blockly.Arduino.valueToCode(block, 'fc', Blockly.Arduino.ORDER_ATOMIC);
    var value_bc = Blockly.Arduino.valueToCode(block, 'bc', Blockly.Arduino.ORDER_ATOMIC);
    var dropdown_size = block.getFieldValue('size');
    var dropdown_mode = block.getFieldValue('mode');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_ASC2_'+dropdown_size] = '#define ASC2_'+dropdown_size;
    Blockly.Arduino.definitions_['include_gc9a01a_SHOW_NUM'] = '#define GC9A01A_SHOW_NUM'
    Blockly.Arduino.definitions_['include_' + 'myLib_GC9A01A'] = '#include ' + '"myLib/GC9A01A.h"'
    var code = 'gc9a01a_show_float('+value_x+','+value_y+','+value_num+','+value_pre+','+value_fc+','+value_bc+','+dropdown_size+','+dropdown_mode+');\n';
    return code;
};
Blockly.Arduino['gc9a01a_backlight'] = function(block) {
    var dropdown_bright = block.getFieldValue('bright');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_GC9A01A'] = '#include ' + '"myLib/GC9A01A.h"'
    var code = 'gc9a01a_backlight('+dropdown_bright+');\n';
    return code;
};
Blockly.Arduino['gc9a01a_color_mode'] = function(block) {
    var dropdown_mode = block.getFieldValue('mode');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_gc9a01a_color_mode'] = '#define	GC9A01A_RGB_BGR_ORDER	'+dropdown_mode
    Blockly.Arduino.definitions_['include_' + 'myLib_GC9A01A'] = '#include ' + '"myLib/GC9A01A.h"'
    return '';
};

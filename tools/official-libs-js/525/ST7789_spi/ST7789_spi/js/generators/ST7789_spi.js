Blockly.Arduino['stc8_st7789_color'] = function(block) {
    var dropdown_color = block.getFieldValue('color');
    // TODO: Assemble Arduino into code variable.
    var code = dropdown_color;
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['stc8_st7789_hardspi_init'] = function(block) {
    var dropdown_resolution = block.getFieldValue('resolution');
    var value_cs = Blockly.Arduino.valueToCode(block, 'CS', Blockly.Arduino.ORDER_ATOMIC);
    var value_dc = Blockly.Arduino.valueToCode(block, 'DC', Blockly.Arduino.ORDER_ATOMIC);
    var value_rst = Blockly.Arduino.valueToCode(block, 'RST', Blockly.Arduino.ORDER_ATOMIC);
    var value_bl = Blockly.Arduino.valueToCode(block, 'BL', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['define_' + 'st7789_CS_PIN ' + value_cs] = '#define ' + 'st7789_CS_PIN ' + value_cs
    var value_cs_port = value_cs.slice(0, 2);
    var value_cs_pin = 0x01 << value_cs.slice(3);
    if (value_cs_pin < 0x10) {
        value_cs_pin = '0x0' + value_cs_pin.toString(16);
    } else {
        value_cs_pin = '0x' + value_cs_pin.toString(16);
    }
    Blockly.Arduino.definitions_['define_st7789_CS_OUTPUT'] = '#define st7789_CS_OUTPUT {' + value_cs_port + 'M1&=~' + value_cs_pin + ';' + value_cs_port + 'M0|=' + value_cs_pin + ';} //' + value_cs + '推挽输出'
    Blockly.Arduino.definitions_['define_' + 'st7789_DC_PIN ' + value_dc] = '#define ' + 'st7789_DC_PIN ' + value_dc
    var value_dc_port = value_dc.slice(0, 2);
    var value_dc_pin = 0x01 << value_dc.slice(3);
    if (value_dc_pin < 0x10) {
        value_dc_pin = '0x0' + value_dc_pin.toString(16);
    } else {
        value_dc_pin = '0x' + value_dc_pin.toString(16);
    }
    Blockly.Arduino.definitions_['define_st7789_DC_OUTPUT'] = '#define st7789_DC_OUTPUT {' + value_dc_port + 'M1&=~' + value_dc_pin + ';' + value_dc_port + 'M0|=' + value_dc_pin + ';} //' + value_dc + '推挽输出'
    Blockly.Arduino.definitions_['define_' + 'st7789_RES_PIN ' + value_rst] = '#define ' + 'st7789_RES_PIN ' + value_rst
    var value_rst_port = value_rst.slice(0, 2);
    var value_rst_pin = 0x01 << value_rst.slice(3);
    if (value_rst_pin < 0x10) {
        value_rst_pin = '0x0' + value_rst_pin.toString(16);
    } else {
        value_rst_pin = '0x' + value_rst_pin.toString(16);
    }
    Blockly.Arduino.definitions_['define_st7789_RES_OUTPUT'] = '#define st7789_RES_OUTPUT {' + value_rst_port + 'M1&=~' + value_rst_pin + ';' + value_rst_port + 'M0|=' + value_rst_pin + ';} //' + value_rst + '推挽输出'
    Blockly.Arduino.definitions_['define_' + 'st7789_BL_PIN ' + value_bl] = '#define ' + 'st7789_BL_PIN ' + value_bl
    var value_bl_port = value_bl.slice(0, 2);
    var value_bl_pin = 0x01 << value_bl.slice(3);
    if (value_bl_pin < 0x10) {
        value_bl_pin = '0x0' + value_bl_pin.toString(16);
    } else {
        value_bl_pin = '0x' + value_bl_pin.toString(16);
    }
    Blockly.Arduino.definitions_['define_st7789_BL_OUTPUT'] = '#define st7789_BL_OUTPUT {' + value_bl_port + 'M1&=~' + value_bl_pin + ';' + value_bl_port + 'M0|=' + value_bl_pin + ';} //' + value_bl + '推挽输出'
    Blockly.Arduino.definitions_['include_st7789'] = '#include "myLib/st7789.h"';
    var code = 'st7789_init('+dropdown_resolution+');\n';
    return code;
};
Blockly.Arduino['stc8_st7789_clear'] = function(block) {
    var value_color = Blockly.Arduino.valueToCode(block, 'color', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = 'st7789_clear(' + value_color+');\n';
    return code;
};
Blockly.Arduino['stc8_st7789_drawline'] = function(block) {
    var value_x1 = Blockly.Arduino.valueToCode(block, 'x1', Blockly.Arduino.ORDER_ATOMIC);
    var value_y1 = Blockly.Arduino.valueToCode(block, 'y1', Blockly.Arduino.ORDER_ATOMIC);
    var value_x2 = Blockly.Arduino.valueToCode(block, 'x2', Blockly.Arduino.ORDER_ATOMIC);
    var value_y2 = Blockly.Arduino.valueToCode(block, 'y2', Blockly.Arduino.ORDER_ATOMIC);
    var value_color = Blockly.Arduino.valueToCode(block, 'color', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = 'st7789_draw_line('+value_x1+','+value_y1+','+value_x2+','+value_y2+','+value_color+');\n';
    return code;
};
Blockly.Arduino['stc8_st7789_drawrect'] = function(block) {
    var dropdown_rect_type = block.getFieldValue('rect_type');
    var value_x1 = Blockly.Arduino.valueToCode(block, 'x1', Blockly.Arduino.ORDER_ATOMIC);
    var value_y1 = Blockly.Arduino.valueToCode(block, 'y1', Blockly.Arduino.ORDER_ATOMIC);
    var value_x2 = Blockly.Arduino.valueToCode(block, 'x2', Blockly.Arduino.ORDER_ATOMIC);
    var value_y2 = Blockly.Arduino.valueToCode(block, 'y2', Blockly.Arduino.ORDER_ATOMIC);
    var value_color = Blockly.Arduino.valueToCode(block, 'color', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_st7789_'+dropdown_rect_type.toUpperCase()+'_RECTANGLE'] = '#define st7789_'+dropdown_rect_type.toUpperCase()+'_RECTANGLE'
    var code = 'st7789_'+dropdown_rect_type+'_rectangle('+value_x1+','+value_y1+','+value_x2+','+value_y2+','+value_color+');\n';
    return code;
};
Blockly.Arduino['stc8_st7789_drawcircle'] = function(block) {
    var dropdown_circle_type = block.getFieldValue('circle_type');
    var value_x = Blockly.Arduino.valueToCode(block, 'x', Blockly.Arduino.ORDER_ATOMIC);
    var value_y = Blockly.Arduino.valueToCode(block, 'y', Blockly.Arduino.ORDER_ATOMIC);
    var value_r = Blockly.Arduino.valueToCode(block, 'r', Blockly.Arduino.ORDER_ATOMIC);
    var value_color = Blockly.Arduino.valueToCode(block, 'color', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_st7789_'+dropdown_circle_type.toUpperCase()+'_CIRCLE'] = '#define st7789_'+dropdown_circle_type.toUpperCase() +'_CIRCLE'
    var code = 'st7789_'+dropdown_circle_type+'_circle('+value_x+','+value_y+','+value_r+','+value_color+');\n';
    return code;
};
Blockly.Arduino['stc8_st7789_triangle'] = function(block) {
    var dropdown_triangle_type = block.getFieldValue('triangle_type');
    var value_x1 = Blockly.Arduino.valueToCode(block, 'x1', Blockly.Arduino.ORDER_ATOMIC);
    var value_y1 = Blockly.Arduino.valueToCode(block, 'y1', Blockly.Arduino.ORDER_ATOMIC);
    var value_x2 = Blockly.Arduino.valueToCode(block, 'x2', Blockly.Arduino.ORDER_ATOMIC);
    var value_y2 = Blockly.Arduino.valueToCode(block, 'y2', Blockly.Arduino.ORDER_ATOMIC);
    var value_x3 = Blockly.Arduino.valueToCode(block, 'x3', Blockly.Arduino.ORDER_ATOMIC);
    var value_y3 = Blockly.Arduino.valueToCode(block, 'y3', Blockly.Arduino.ORDER_ATOMIC);
    var value_color = Blockly.Arduino.valueToCode(block, 'color', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_st7789_'+dropdown_triangle_type.toUpperCase()+'_TRIANGEL'] = '#define st7789_'+dropdown_triangle_type.toUpperCase()  +'_TRIANGEL'
    var code = 'st7789_'+dropdown_triangle_type+'_triangle('+value_x1+','+value_y1+','+value_x2+','+value_y2+','+value_x3+','+value_y3+','+value_color+');\n';
    return code;
};
Blockly.Arduino['stc8_st7789_roundrect'] = function(block) {
    var dropdown_roundrect_type = block.getFieldValue('roundrect_type');
    var value_x = Blockly.Arduino.valueToCode(block, 'x', Blockly.Arduino.ORDER_ATOMIC);
    var value_y = Blockly.Arduino.valueToCode(block, 'y', Blockly.Arduino.ORDER_ATOMIC);
    var value_w = Blockly.Arduino.valueToCode(block, 'w', Blockly.Arduino.ORDER_ATOMIC);
    var value_h = Blockly.Arduino.valueToCode(block, 'h', Blockly.Arduino.ORDER_ATOMIC);
    var value_r = Blockly.Arduino.valueToCode(block, 'r', Blockly.Arduino.ORDER_ATOMIC);
    var value_color = Blockly.Arduino.valueToCode(block, 'color', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_st7789_'+dropdown_roundrect_type.toUpperCase()+'_ROUND_RECT'] = '#define st7789_'+dropdown_roundrect_type.toUpperCase()   +'_ROUND_RECT'
    
    var code = 'st7789_'+dropdown_roundrect_type+'_round_rect('+value_x+','+value_y+','+value_w+','+value_h+','+value_r+','+value_color+');\n';
    return code;
};
Blockly.Arduino['stc8_st7789_setcursor'] = function(block) {
    var value_x = Blockly.Arduino.valueToCode(block, 'x', Blockly.Arduino.ORDER_ATOMIC);
    var value_y = Blockly.Arduino.valueToCode(block, 'y', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = 'st7789_set_cursor('+value_x+','+value_y+');\n';
    return code;
};
Blockly.Arduino['stc8_st7789_set_actual_addr'] = function(block) {
    var value_x0 = Blockly.Arduino.valueToCode(block, 'x0', Blockly.Arduino.ORDER_ATOMIC);
    var value_y0 = Blockly.Arduino.valueToCode(block, 'y0', Blockly.Arduino.ORDER_ATOMIC);
    var value_x1 = Blockly.Arduino.valueToCode(block, 'x1', Blockly.Arduino.ORDER_ATOMIC);
    var value_y1 = Blockly.Arduino.valueToCode(block, 'y1', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = 'st7789_set_actual_addr('+value_x0+','+value_y0+','+value_x1+','+value_y1+');\n';
    return code;
};
Blockly.Arduino['stc8_st7789_soft_init'] = function(block) {
    var dropdown_resolution = block.getFieldValue('resolution');
    var value_cs = Blockly.Arduino.valueToCode(block, 'CS', Blockly.Arduino.ORDER_ATOMIC);
    var value_dc = Blockly.Arduino.valueToCode(block, 'DC', Blockly.Arduino.ORDER_ATOMIC);
    var value_rst = Blockly.Arduino.valueToCode(block, 'RST', Blockly.Arduino.ORDER_ATOMIC);
    var value_sda = Blockly.Arduino.valueToCode(block, 'SDA', Blockly.Arduino.ORDER_ATOMIC);
    var value_scl = Blockly.Arduino.valueToCode(block, 'SCL', Blockly.Arduino.ORDER_ATOMIC);
    var value_bl = Blockly.Arduino.valueToCode(block, 'BL', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['define_' + 'st7789_SPI_MODE 0 __使用软件SPI'] = '#define ' + 'st7789_SPI_MODE 0 //使用软件SPI'
    Blockly.Arduino.definitions_['define_' + 'st7789_CS_PIN ' + value_cs] = '#define ' + 'st7789_CS_PIN ' + value_cs
    var value_cs_port = value_cs.slice(0, 2);
    var value_cs_pin = 0x01 << value_cs.slice(3);
    if (value_cs_pin < 0x10) {
        value_cs_pin = '0x0' + value_cs_pin.toString(16);
    } else {
        value_cs_pin = '0x' + value_cs_pin.toString(16);
    }
    Blockly.Arduino.definitions_['define_st7789_CS_OUTPUT'] = '#define st7789_CS_OUTPUT {' + value_cs_port + 'M1&=~' + value_cs_pin + ';' + value_cs_port + 'M0|=' + value_cs_pin + ';} //' + value_cs + '推挽输出'
    Blockly.Arduino.definitions_['define_' + 'st7789_DC_PIN ' + value_dc] = '#define ' + 'st7789_DC_PIN ' + value_dc
    var value_dc_port = value_dc.slice(0, 2);
    var value_dc_pin = 0x01 << value_dc.slice(3);
    if (value_dc_pin < 0x10) {
        value_dc_pin = '0x0' + value_dc_pin.toString(16);
    } else {
        value_dc_pin = '0x' + value_dc_pin.toString(16);
    }
    Blockly.Arduino.definitions_['define_st7789_DC_OUTPUT'] = '#define st7789_DC_OUTPUT {' + value_dc_port + 'M1&=~' + value_dc_pin + ';' + value_dc_port + 'M0|=' + value_dc_pin + ';} //' + value_dc + '推挽输出'
    Blockly.Arduino.definitions_['define_' + 'st7789_RES_PIN ' + value_rst] = '#define ' + 'st7789_RES_PIN ' + value_rst
    var value_rst_port = value_rst.slice(0, 2);
    var value_rst_pin = 0x01 << value_rst.slice(3);
    if (value_rst_pin < 0x10) {
        value_rst_pin = '0x0' + value_rst_pin.toString(16);
    } else {
        value_rst_pin = '0x' + value_rst_pin.toString(16);
    }
    Blockly.Arduino.definitions_['define_st7789_RES_OUTPUT'] = '#define st7789_RES_OUTPUT {' + value_rst_port + 'M1&=~' + value_rst_pin + ';' + value_rst_port + 'M0|=' + value_rst_pin + ';} //' + value_rst + '推挽输出'
    Blockly.Arduino.definitions_['define_' + 'st7789_SDA_PIN ' + value_sda] = '#define ' + 'st7789_SDA_PIN ' + value_sda
    var value_sda_port = value_sda.slice(0, 2);
    var value_sda_pin = 0x01 << value_sda.slice(3);
    if (value_sda_pin < 0x10) {
        value_sda_pin = '0x0' + value_sda_pin.toString(16);
    } else {
        value_sda_pin = '0x' + value_sda_pin.toString(16);
    }
    Blockly.Arduino.definitions_['define_st7789_SDA_OUTPUT'] = '#define st7789_SDA_OUTPUT {' + value_sda_port + 'M1&=~' + value_sda_pin + ';' + value_sda_port + 'M0|=' + value_sda_pin + ';} //' + value_sda + '推挽输出'
    Blockly.Arduino.definitions_['define_' + 'st7789_SCL_PIN ' + value_scl] = '#define ' + 'st7789_SCL_PIN ' + value_scl
    var value_scl_port = value_scl.slice(0, 2);
    var value_scl_pin = 0x01 << value_scl.slice(3);
    if (value_scl_pin < 0x10) {
        value_scl_pin = '0x0' + value_scl_pin.toString(16);
    } else {
        value_scl_pin = '0x' + value_scl_pin.toString(16);
    }
    Blockly.Arduino.definitions_['define_st7789_SCL_OUTPUT'] = '#define st7789_SCL_OUTPUT {' + value_scl_port + 'M1&=~' + value_scl_pin + ';' + value_scl_port + 'M0|=' + value_scl_pin + ';} //' + value_scl + '推挽输出'
    Blockly.Arduino.definitions_['define_' + 'st7789_BL_PIN ' + value_bl] = '#define ' + 'st7789_BL_PIN ' + value_bl
    var value_bl_port = value_bl.slice(0, 2);
    var value_bl_pin = 0x01 << value_bl.slice(3);
    if (value_bl_pin < 0x10) {
        value_bl_pin = '0x0' + value_bl_pin.toString(16);
    } else {
        value_bl_pin = '0x' + value_bl_pin.toString(16);
    }
    Blockly.Arduino.definitions_['define_st7789_BL_OUTPUT'] = '#define st7789_BL_OUTPUT {' + value_bl_port + 'M1&=~' + value_bl_pin + ';' + value_bl_port + 'M0|=' + value_bl_pin + ';} //' + value_bl + '推挽输出'
    Blockly.Arduino.definitions_['include_st7789'] = '#include "myLib/st7789.h"';
    var code = 'st7789_init('+dropdown_resolution+');\n';
    return code;
};
Blockly.Arduino['stc8_st7789_showfont'] = function(block) {
    var value_font = Blockly.Arduino.valueToCode(block, 'font', Blockly.Arduino.ORDER_ATOMIC);
    var value_x = Blockly.Arduino.valueToCode(block, 'x', Blockly.Arduino.ORDER_ATOMIC);
    var value_y = Blockly.Arduino.valueToCode(block, 'y', Blockly.Arduino.ORDER_ATOMIC);
    var value_fc = Blockly.Arduino.valueToCode(block, 'fc', Blockly.Arduino.ORDER_ATOMIC);
    var value_bc = Blockly.Arduino.valueToCode(block, 'bc', Blockly.Arduino.ORDER_ATOMIC);
    var dropdown_size = block.getFieldValue('size');
    var dropdown_mode = block.getFieldValue('mode');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_st7789_SHOW_FONT'+dropdown_size] = '#define st7789_SHOW_FONT'+dropdown_size
    
    var code = 'st7789_show_font'+dropdown_size+'('+value_font+','+value_x+','+value_y+','+value_fc+','+value_bc+','+dropdown_mode+');\n';
    return code;
};
Blockly.Arduino['stc8_st7789_set_direction'] = function(block) {
    var dropdown_dir = block.getFieldValue('dir');
    // TODO: Assemble Arduino into code variable.
    var code = 'st7789_set_direction('+dropdown_dir+');\n';
    return code;
};
Blockly.Arduino['stc8_st7789_drawpoint'] = function(block) {
    var value_x = Blockly.Arduino.valueToCode(block, 'x', Blockly.Arduino.ORDER_ATOMIC);
    var value_y = Blockly.Arduino.valueToCode(block, 'y', Blockly.Arduino.ORDER_ATOMIC);
    var value_color = Blockly.Arduino.valueToCode(block, 'color', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = 'st7789_draw_point('+value_x+','+value_y+','+value_color+');\n';
    return code;
};
Blockly.Arduino['stc8_st7789_showpicture'] = function(block) {
    var value_x = Blockly.Arduino.valueToCode(block, 'x', Blockly.Arduino.ORDER_ATOMIC);
    var value_y = Blockly.Arduino.valueToCode(block, 'y', Blockly.Arduino.ORDER_ATOMIC);
    var value_length = Blockly.Arduino.valueToCode(block, 'length', Blockly.Arduino.ORDER_ATOMIC);
    var value_width = Blockly.Arduino.valueToCode(block, 'width', Blockly.Arduino.ORDER_ATOMIC);
    var text_buf = block.getFieldValue('buf');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_st7789_DRAW_IMG'] = '#define st7789_DRAW_IMG'
    
    var code = 'st7789_show_picture('+value_x+','+value_y+','+value_length+','+value_width+','+text_buf+');\n';
    return code;
};
Blockly.Arduino['stc8_st7789_color_block'] = function(block) {
    var colour_st7789_color_type = block.getFieldValue('st7789_color_type');
    // TODO: Assemble Arduino into code variable.
    var str_1 = colour_st7789_color_type.charAt(1);
    var str_2 = colour_st7789_color_type.charAt(2);
    var str_3 = colour_st7789_color_type.charAt(3);
    var str_4 = colour_st7789_color_type.charAt(4);
    var str_5 = colour_st7789_color_type.charAt(5);
    var str_6 = colour_st7789_color_type.charAt(6);
    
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
Blockly.Arduino['stc8_st7789_showchar'] = function(block) {
    var value_char = Blockly.Arduino.valueToCode(block, 'char', Blockly.Arduino.ORDER_ATOMIC);
    var value_x = Blockly.Arduino.valueToCode(block, 'x', Blockly.Arduino.ORDER_ATOMIC);
    var value_y = Blockly.Arduino.valueToCode(block, 'y', Blockly.Arduino.ORDER_ATOMIC);
    var value_fc = Blockly.Arduino.valueToCode(block, 'fc', Blockly.Arduino.ORDER_ATOMIC);
    var value_bc = Blockly.Arduino.valueToCode(block, 'bc', Blockly.Arduino.ORDER_ATOMIC);
    var dropdown_size = block.getFieldValue('size');
    var dropdown_mode = block.getFieldValue('mode');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_ASC2_'+dropdown_size] = '#define ASC2_'+dropdown_size;
    
    var code = 'st7789_show_char('+value_x+','+value_y+','+value_char+','+value_fc+','+value_bc+','+dropdown_size+','+dropdown_mode+');\n';
    return code;
};
Blockly.Arduino['stc8_st7789_showstring'] = function(block) {
    var value_string = Blockly.Arduino.valueToCode(block, 'string', Blockly.Arduino.ORDER_ATOMIC);
    var value_x = Blockly.Arduino.valueToCode(block, 'x', Blockly.Arduino.ORDER_ATOMIC);
    var value_y = Blockly.Arduino.valueToCode(block, 'y', Blockly.Arduino.ORDER_ATOMIC);
    var value_fc = Blockly.Arduino.valueToCode(block, 'fc', Blockly.Arduino.ORDER_ATOMIC);
    var value_bc = Blockly.Arduino.valueToCode(block, 'bc', Blockly.Arduino.ORDER_ATOMIC);
    var dropdown_size = block.getFieldValue('size');
    var dropdown_mode = block.getFieldValue('mode');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_ASC2_'+dropdown_size] = '#define ASC2_'+dropdown_size;
    
    var code = 'st7789_show_string('+value_x+','+value_y+','+value_string+','+value_fc+','+value_bc+','+dropdown_size+','+dropdown_mode+');\n';
    return code;
};
Blockly.Arduino['stc8_st7789_shownum'] = function(block) {
    var value_num = Blockly.Arduino.valueToCode(block, 'num', Blockly.Arduino.ORDER_ATOMIC);
    var value_x = Blockly.Arduino.valueToCode(block, 'x', Blockly.Arduino.ORDER_ATOMIC);
    var value_y = Blockly.Arduino.valueToCode(block, 'y', Blockly.Arduino.ORDER_ATOMIC);
    var value_fc = Blockly.Arduino.valueToCode(block, 'fc', Blockly.Arduino.ORDER_ATOMIC);
    var value_bc = Blockly.Arduino.valueToCode(block, 'bc', Blockly.Arduino.ORDER_ATOMIC);
    var dropdown_size = block.getFieldValue('size');
    var dropdown_mode = block.getFieldValue('mode');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_ASC2_'+dropdown_size] = '#define ASC2_'+dropdown_size;
    Blockly.Arduino.definitions_['include_st7789_SHOW_NUM'] = '#define st7789_SHOW_NUM'
    
    var code = 'st7789_show_num('+value_x+','+value_y+','+value_num+','+value_fc+','+value_bc+','+dropdown_size+','+dropdown_mode+');\n';
    return code;
};
Blockly.Arduino['stc8_st7789_showfloat'] = function(block) {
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
    Blockly.Arduino.definitions_['include_st7789_SHOW_NUM'] = '#define st7789_SHOW_NUM'
    
    var code = 'st7789_show_float('+value_x+','+value_y+','+value_num+','+value_pre+','+value_fc+','+value_bc+','+dropdown_size+','+dropdown_mode+');\n';
    return code;
};
Blockly.Arduino['stc8_st7789_backlight'] = function(block) {
    var dropdown_bright = block.getFieldValue('bright');
    // TODO: Assemble Arduino into code variable.
    var code = 'st7789_backlight('+dropdown_bright+');\n';
    return code;
};
Blockly.Arduino['stc8_st7789_color_mode'] = function(block) {
    var dropdown_mode = block.getFieldValue('mode');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_st7789_color_mode'] = '#define	st7789_RGB_GBR_ORDER	'+dropdown_mode
    return '';
};

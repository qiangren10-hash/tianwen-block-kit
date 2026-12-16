Blockly.Arduino['wst7789_color'] = function(block) {
    var dropdown_color = block.getFieldValue('color');
    // TODO: Assemble Arduino into code variable.
    var code = dropdown_color;
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['wst7789_init'] = function(block) {
    var dropdown_mode = block.getFieldValue('mode');
    var dropdown_resolution = block.getFieldValue('resolution');
    var value_dataporth = Blockly.Arduino.valueToCode(block, 'DATAPORTH', Blockly.Arduino.ORDER_ATOMIC);
    var value_reset = Blockly.Arduino.valueToCode(block, 'RESET', Blockly.Arduino.ORDER_ATOMIC);
    var value_cs = Blockly.Arduino.valueToCode(block, 'CS', Blockly.Arduino.ORDER_ATOMIC);
    var value_rs = Blockly.Arduino.valueToCode(block, 'RS', Blockly.Arduino.ORDER_ATOMIC);
    var value_wr = Blockly.Arduino.valueToCode(block, 'WR', Blockly.Arduino.ORDER_ATOMIC);
    var value_rd = Blockly.Arduino.valueToCode(block, 'RD', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['define_' + "USR_LCM_IF  " + dropdown_mode] = '#define ' + "USR_LCM_IF  " + dropdown_mode
    Blockly.Arduino.definitions_['define_' + "ST7789_DATAPORTH  " + value_dataporth] = '#define ' + "ST7789_DATAPORTH  " + value_dataporth
    Blockly.Arduino.definitions_['define_ST7789_DATAPORTH_IN'] = '#define ST7789_DATAPORTH_IN {' + value_dataporth + 'M1=0xff;' + value_dataporth + 'M0=0x00;} //' + value_dataporth + '高阻输入'
    Blockly.Arduino.definitions_['define_ST7789_DATAPORTH_OUT'] = '#define ST7789_DATAPORTH_OUT {' + value_dataporth + 'M1=0x00;' + value_dataporth + 'M0=0xff;} //' + value_dataporth + '推挽输出'
    Blockly.Arduino.definitions_['define_' + "ST7789_RESET   " + value_reset] = '#define ' + "ST7789_RESET   " + value_reset
    var value_reset_port = value_reset.slice(0, 2);
    var value_reset_pin = 0x01 << value_reset.slice(3);
    if (value_reset_pin < 0x10) {
        value_reset_pin = '0x0' + value_reset_pin.toString(16);
    } else {
        value_reset_pin = '0x' + value_reset_pin.toString(16);
    }
    Blockly.Arduino.definitions_['define_ST7789_RESET_OUT'] = '#define ST7789_RESET_OUT {' + value_reset_port + 'M1&=~' + value_reset_pin + ';' + value_reset_port + 'M0|=' + value_reset_pin + ';} //' + value_reset + '推挽输出'
    Blockly.Arduino.definitions_['define_' + "ST7789_CS    " + value_cs] = '#define ' + "ST7789_CS    " + value_cs
    var value_cs_port = value_cs.slice(0, 2);
    var value_cs_pin = 0x01 << value_cs.slice(3);
    if (value_cs_pin < 0x10) {
        value_cs_pin = '0x0' + value_cs_pin.toString(16);
    } else {
        value_cs_pin = '0x' + value_cs_pin.toString(16);
    }
    Blockly.Arduino.definitions_['define_ST7789_CS_OUT'] = '#define ST7789_CS_OUT {' + value_cs_port + 'M1&=~' + value_cs_pin + ';' + value_cs_port + 'M0|=' + value_cs_pin + ';} //' + value_cs + '推挽输出'
    Blockly.Arduino.definitions_['define_' + "ST7789_RS     " + value_rs] = '#define ' + "ST7789_RS     " + value_rs
    var value_rs_port = value_rs.slice(0, 2);
    var value_rs_pin = 0x01 << value_rs.slice(3);
    if (value_rs_pin < 0x10) {
        value_rs_pin = '0x0' + value_rs_pin.toString(16);
    } else {
        value_rs_pin = '0x' + value_rs_pin.toString(16);
    }
    Blockly.Arduino.definitions_['define_ST7789_RS_OUT'] = '#define ST7789_RS_OUT {' + value_rs_port + 'M1&=~' + value_rs_pin + ';' + value_rs_port + 'M0|=' + value_rs_pin + ';} //' + value_rs + '推挽输出'
    Blockly.Arduino.definitions_['define_' + "ST7789_WR      " + value_wr] = '#define ' + "ST7789_WR      " + value_wr
    var value_wr_port = value_wr.slice(0, 2);
    var value_wr_pin = 0x01 << value_wr.slice(3);
    if (value_wr_pin < 0x10) {
        value_wr_pin = '0x0' + value_wr_pin.toString(16);
    } else {
        value_wr_pin = '0x' + value_wr_pin.toString(16);
    }
    Blockly.Arduino.definitions_['define_ST7789_WR_OUT'] = '#define ST7789_WR_OUT {' + value_wr_port + 'M1&=~' + value_wr_pin + ';' + value_wr_port + 'M0|=' + value_wr_pin + ';} //' + value_wr + '推挽输出'
    Blockly.Arduino.definitions_['define_' + "ST7789_RD       " + value_rd] = '#define ' + "ST7789_RD       " + value_rd
    var value_rd_port = value_rd.slice(0, 2);
    var value_rd_pin = 0x01 << value_rd.slice(3);
    if (value_rd_pin < 0x10) {
        value_rd_pin = '0x0' + value_rd_pin.toString(16);
    } else {
        value_rd_pin = '0x' + value_rd_pin.toString(16);
    }
    Blockly.Arduino.definitions_['define_ST7789_RD_OUT'] = '#define ST7789_RD_OUT {' + value_rd_port + 'M1&=~' + value_rd_pin + ';' + value_rd_port + 'M0|=' + value_rd_pin + ';} //' + value_rd + '推挽输出'
    Blockly.Arduino.definitions_['include_st7789'] = '#include "myLib/ST7789.h"';
    var code = 'ST7789_init();\n';
    return code;
};
Blockly.Arduino['wst7789_clear'] = function(block) {
    var value_color = Blockly.Arduino.valueToCode(block, 'color', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = 'ST7789_clear(' + value_color + ');' + '\n';
    return code;
};
Blockly.Arduino['wst7789_draw_line'] = function(block) {
    var value_x1 = Blockly.Arduino.valueToCode(block, 'x1', Blockly.Arduino.ORDER_ATOMIC);
    var value_y1 = Blockly.Arduino.valueToCode(block, 'y1', Blockly.Arduino.ORDER_ATOMIC);
    var value_x2 = Blockly.Arduino.valueToCode(block, 'x2', Blockly.Arduino.ORDER_ATOMIC);
    var value_y2 = Blockly.Arduino.valueToCode(block, 'y2', Blockly.Arduino.ORDER_ATOMIC);
    var value_color = Blockly.Arduino.valueToCode(block, 'color', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = 'ST7789_draw_line(' + value_x1 + ',' + value_y1 + ',' + value_x2 + ',' + value_y2 + ',' + value_color + ');' + '\n';
    return code;
};
Blockly.Arduino['wst7789_draw_rectangle'] = function(block) {
    var dropdown_rect_type = block.getFieldValue('rect_type');
    var value_x1 = Blockly.Arduino.valueToCode(block, 'x1', Blockly.Arduino.ORDER_ATOMIC);
    var value_y1 = Blockly.Arduino.valueToCode(block, 'y1', Blockly.Arduino.ORDER_ATOMIC);
    var value_x2 = Blockly.Arduino.valueToCode(block, 'x2', Blockly.Arduino.ORDER_ATOMIC);
    var value_y2 = Blockly.Arduino.valueToCode(block, 'y2', Blockly.Arduino.ORDER_ATOMIC);
    var value_color = Blockly.Arduino.valueToCode(block, 'color', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['define_ST7789_'+dropdown_rect_type +'_RECTANGLE'] = '#define ' + 'ST7789_' + dropdown_rect_type.toUpperCase() + '_RECTANGLE';
    Blockly.Arduino.definitions_['include_st7789'] = '#include "myLib/ST7789.h"';
    var code = 'ST7789_' + dropdown_rect_type + '_rectangle(' + value_x1 + ',' + value_y1 + ',' + value_x2 + ',' + value_y2 + ',' + value_color + ');' + '\n';
    return code;
};
Blockly.Arduino['wst7789_draw_circle'] = function(block) {
    var dropdown_circle_type = block.getFieldValue('circle_type');
    var value_x = Blockly.Arduino.valueToCode(block, 'x', Blockly.Arduino.ORDER_ATOMIC);
    var value_y = Blockly.Arduino.valueToCode(block, 'y', Blockly.Arduino.ORDER_ATOMIC);
    var value_r = Blockly.Arduino.valueToCode(block, 'r', Blockly.Arduino.ORDER_ATOMIC);
    var value_color = Blockly.Arduino.valueToCode(block, 'color', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['define_ST7789_'+dropdown_circle_type+'_CIRCLE'] = '#define ' + 'ST7789_' + dropdown_circle_type.toUpperCase() + '_CIRCLE';
    Blockly.Arduino.definitions_['include_st7789'] = '#include "myLib/ST7789.h"';
    var code = 'ST7789_' + dropdown_circle_type + '_circle(' + value_x + ',' + value_y + ',' + value_r + ',' + value_color + ');' + '\n';
    return code;
};
Blockly.Arduino['wst7789_draw_triangel'] = function(block) {
    var dropdown_triangle_type = block.getFieldValue('triangle_type');
    var value_x1 = Blockly.Arduino.valueToCode(block, 'x1', Blockly.Arduino.ORDER_ATOMIC);
    var value_y1 = Blockly.Arduino.valueToCode(block, 'y1', Blockly.Arduino.ORDER_ATOMIC);
    var value_x2 = Blockly.Arduino.valueToCode(block, 'x2', Blockly.Arduino.ORDER_ATOMIC);
    var value_y2 = Blockly.Arduino.valueToCode(block, 'y2', Blockly.Arduino.ORDER_ATOMIC);
    var value_x3 = Blockly.Arduino.valueToCode(block, 'x3', Blockly.Arduino.ORDER_ATOMIC);
    var value_y3 = Blockly.Arduino.valueToCode(block, 'y3', Blockly.Arduino.ORDER_ATOMIC);
    var value_color = Blockly.Arduino.valueToCode(block, 'color', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['define_ST7789_'+dropdown_triangle_type +'_TRIANGEL'] = '#define ' + 'ST7789_' + dropdown_triangle_type .toUpperCase() + '_TRIANGEL';
    Blockly.Arduino.definitions_['include_st7789'] = '#include "myLib/ST7789.h"';
    var code = 'ST7789_' + dropdown_triangle_type + '_triangel(' + value_x1 + ',' + value_y1 + ',' + value_x2 + ',' + value_y2 + ',' + value_x3 + ',' + value_y3 + ',' + value_color + ');' + '\n';
    return code;
};
Blockly.Arduino['wst7789_draw_round_rect'] = function(block) {
    var dropdown_roundrect_type = block.getFieldValue('roundrect_type');
    var value_x1 = Blockly.Arduino.valueToCode(block, 'x1', Blockly.Arduino.ORDER_ATOMIC);
    var value_y1 = Blockly.Arduino.valueToCode(block, 'y1', Blockly.Arduino.ORDER_ATOMIC);
    var value_x2 = Blockly.Arduino.valueToCode(block, 'x2', Blockly.Arduino.ORDER_ATOMIC);
    var value_y2 = Blockly.Arduino.valueToCode(block, 'y2', Blockly.Arduino.ORDER_ATOMIC);
    var value_r = Blockly.Arduino.valueToCode(block, 'r', Blockly.Arduino.ORDER_ATOMIC);
    var value_color = Blockly.Arduino.valueToCode(block, 'color', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['define_ST7789_'+dropdown_roundrect_type  +'_RECT'] = '#define ' + 'ST7789_' + dropdown_roundrect_type.toUpperCase() + '_ROUND_RECT';
    Blockly.Arduino.definitions_['include_st7789'] = '#include "myLib/ST7789.h"';
    var code = 'ST7789_' + dropdown_roundrect_type + '_round_rect(' + value_x1 + ',' + value_y1 + ',' + value_x2 + ',' + value_y2 + ',' + value_r + ',' + value_color + ');' + '\n';
    return code;
};
Blockly.Arduino['wst7789_set_windows'] = function(block) {
    var value_x1 = Blockly.Arduino.valueToCode(block, 'x1', Blockly.Arduino.ORDER_ATOMIC);
    var value_y1 = Blockly.Arduino.valueToCode(block, 'y1', Blockly.Arduino.ORDER_ATOMIC);
    var value_x2 = Blockly.Arduino.valueToCode(block, 'x2', Blockly.Arduino.ORDER_ATOMIC);
    var value_y2 = Blockly.Arduino.valueToCode(block, 'y2', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = 'ST7789_set_windows(' + value_x1 + ',' + value_y1 + ',' + value_x2 + ',' + value_y2 + ');' + '\n';
    return code;
};
Blockly.Arduino['wst7789_showfont'] = function(block) {
    var value_font = Blockly.Arduino.valueToCode(block, 'font', Blockly.Arduino.ORDER_ATOMIC);
    var value_x = Blockly.Arduino.valueToCode(block, 'x', Blockly.Arduino.ORDER_ATOMIC);
    var value_y = Blockly.Arduino.valueToCode(block, 'y', Blockly.Arduino.ORDER_ATOMIC);
    var value_fc = Blockly.Arduino.valueToCode(block, 'fc', Blockly.Arduino.ORDER_ATOMIC);
    var value_bc = Blockly.Arduino.valueToCode(block, 'bc', Blockly.Arduino.ORDER_ATOMIC);
    var dropdown_size = block.getFieldValue('size');
    var dropdown_mode = block.getFieldValue('mode');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['define_' + 'ST7789_SHOW_FONT' + dropdown_size] = '#define ' + 'ST7789_SHOW_FONT' + dropdown_size
    Blockly.Arduino.definitions_['include_st7789'] = '#include "myLib/ST7789.h"';
    var code = 'ST7789_show_font'+dropdown_size+'('+value_font+','+value_x+','+value_y+','+value_fc+','+value_bc+','+dropdown_mode+');\n';
    return code;
};
Blockly.Arduino['wst7789_direction'] = function(block) {
    var dropdown_dir = block.getFieldValue('dir');
    // TODO: Assemble Arduino into code variable.
    var code = 'ST7789_direction('+dropdown_dir+');\n';
    return code;
};
Blockly.Arduino['wst7789_draw_point'] = function(block) {
    var value_x = Blockly.Arduino.valueToCode(block, 'x', Blockly.Arduino.ORDER_ATOMIC);
    var value_y = Blockly.Arduino.valueToCode(block, 'y', Blockly.Arduino.ORDER_ATOMIC);
    var value_color = Blockly.Arduino.valueToCode(block, 'color', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = 'ST7789_draw_point('+value_x+','+value_y+','+value_color+');\n';
    return code;
};
Blockly.Arduino['wst7789_draw_img16'] = function(block) {
    var value_x = Blockly.Arduino.valueToCode(block, 'x', Blockly.Arduino.ORDER_ATOMIC);
    var value_y = Blockly.Arduino.valueToCode(block, 'y', Blockly.Arduino.ORDER_ATOMIC);
    var value_w = Blockly.Arduino.valueToCode(block, 'w', Blockly.Arduino.ORDER_ATOMIC);
    var value_h = Blockly.Arduino.valueToCode(block, 'h', Blockly.Arduino.ORDER_ATOMIC);
    var text_buf = block.getFieldValue('buf');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['define_' + 'ST7789_DRAW_IMG'] = '#define ' + 'ST7789_DRAW_IMG'
    Blockly.Arduino.definitions_['include_st7789'] = '#include "myLib/ST7789.h"';
    var code = 'ST7789_draw_img16('+value_x+','+value_y+','+value_w+','+value_h+','+text_buf+');\n';
    return code;
};
Blockly.Arduino['wst7789_color_block'] = function(block) {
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
Blockly.Arduino['wst7789_show_char'] = function(block) {
    var value_char = Blockly.Arduino.valueToCode(block, 'char', Blockly.Arduino.ORDER_ATOMIC);
    var value_x = Blockly.Arduino.valueToCode(block, 'x', Blockly.Arduino.ORDER_ATOMIC);
    var value_y = Blockly.Arduino.valueToCode(block, 'y', Blockly.Arduino.ORDER_ATOMIC);
    var value_fc = Blockly.Arduino.valueToCode(block, 'fc', Blockly.Arduino.ORDER_ATOMIC);
    var value_bc = Blockly.Arduino.valueToCode(block, 'bc', Blockly.Arduino.ORDER_ATOMIC);
    var dropdown_size = block.getFieldValue('size');
    var dropdown_mode = block.getFieldValue('mode');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['define_' + 'ASC2_' + dropdown_size] = '#define ' + 'ASC2_' + dropdown_size
    Blockly.Arduino.definitions_['include_st7789'] = '#include "myLib/ST7789.h"';
    var code = 'ST7789_show_char('+value_x+','+value_y+','+value_char+','+value_fc+','+value_bc+','+dropdown_size+','+dropdown_mode+');\n';
    return code;
};
Blockly.Arduino['wst7789_show_string'] = function(block) {
    var value_string = Blockly.Arduino.valueToCode(block, 'string', Blockly.Arduino.ORDER_ATOMIC);
    var value_x = Blockly.Arduino.valueToCode(block, 'x', Blockly.Arduino.ORDER_ATOMIC);
    var value_y = Blockly.Arduino.valueToCode(block, 'y', Blockly.Arduino.ORDER_ATOMIC);
    var value_fc = Blockly.Arduino.valueToCode(block, 'fc', Blockly.Arduino.ORDER_ATOMIC);
    var value_bc = Blockly.Arduino.valueToCode(block, 'bc', Blockly.Arduino.ORDER_ATOMIC);
    var dropdown_size = block.getFieldValue('size');
    var dropdown_mode = block.getFieldValue('mode');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['define_' + 'ASC2_' + dropdown_size] = '#define ' + 'ASC2_' + dropdown_size
    Blockly.Arduino.definitions_['include_st7789'] = '#include "myLib/ST7789.h"';
    var code = 'ST7789_show_string('+value_x+','+value_y+','+value_string+','+value_fc+','+value_bc+','+dropdown_size+','+dropdown_mode+');\n';
    return code;
};
Blockly.Arduino['wst7789_show_num'] = function(block) {
    var value_num = Blockly.Arduino.valueToCode(block, 'num', Blockly.Arduino.ORDER_ATOMIC);
    var value_x = Blockly.Arduino.valueToCode(block, 'x', Blockly.Arduino.ORDER_ATOMIC);
    var value_y = Blockly.Arduino.valueToCode(block, 'y', Blockly.Arduino.ORDER_ATOMIC);
    var value_fc = Blockly.Arduino.valueToCode(block, 'fc', Blockly.Arduino.ORDER_ATOMIC);
    var value_bc = Blockly.Arduino.valueToCode(block, 'bc', Blockly.Arduino.ORDER_ATOMIC);
    var dropdown_size = block.getFieldValue('size');
    var dropdown_mode = block.getFieldValue('mode');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['define_' + 'ST7789_SHOW_NUM'] = '#define ' + 'ST7789_SHOW_NUM'
    Blockly.Arduino.definitions_['define_' + 'ASC2_' + dropdown_size] = '#define ' + 'ASC2_' + dropdown_size
    Blockly.Arduino.definitions_['include_st7789'] = '#include "myLib/ST7789.h"';
    var code = 'ST7789_show_num('+value_x+','+value_y+','+value_num+','+value_fc+','+value_bc+','+dropdown_size+','+dropdown_mode+');\n';
    return code;
};
Blockly.Arduino['wst7789_show_float'] = function(block) {
    var value_num = Blockly.Arduino.valueToCode(block, 'num', Blockly.Arduino.ORDER_ATOMIC);
    var value_pre = Blockly.Arduino.valueToCode(block, 'pre', Blockly.Arduino.ORDER_ATOMIC);
    var value_x = Blockly.Arduino.valueToCode(block, 'x', Blockly.Arduino.ORDER_ATOMIC);
    var value_y = Blockly.Arduino.valueToCode(block, 'y', Blockly.Arduino.ORDER_ATOMIC);
    var value_fc = Blockly.Arduino.valueToCode(block, 'fc', Blockly.Arduino.ORDER_ATOMIC);
    var value_bc = Blockly.Arduino.valueToCode(block, 'bc', Blockly.Arduino.ORDER_ATOMIC);
    var dropdown_size = block.getFieldValue('size');
    var dropdown_mode = block.getFieldValue('mode');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['define_' + 'ST7789_SHOW_NUM'] = '#define ' + 'ST7789_SHOW_NUM'
    Blockly.Arduino.definitions_['define_' + 'ASC2_' + dropdown_size] = '#define ' + 'ASC2_' + dropdown_size
    Blockly.Arduino.definitions_['include_st7789'] = '#include "myLib/ST7789.h"';
    var code = 'ST7789_show_float('+value_x+','+value_y+','+value_num+','+value_pre+','+value_fc+','+value_bc+','+dropdown_size+','+dropdown_mode+');\n';
    return code;
};
Blockly.Arduino['wst7789_color_mode'] = function(block) {
    var dropdown_mode = block.getFieldValue('mode');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_st7789_color_mode'] = '#define	ST7789_RGB_ORDER	'+dropdown_mode
    return '';
};
Blockly.Arduino['wst7789_clear_16'] = function(block) {
    var value_x0 = Blockly.Arduino.valueToCode(block, 'x0', Blockly.Arduino.ORDER_ATOMIC);
    var value_y0 = Blockly.Arduino.valueToCode(block, 'y0', Blockly.Arduino.ORDER_ATOMIC);
    var value_x1 = Blockly.Arduino.valueToCode(block, 'x1', Blockly.Arduino.ORDER_ATOMIC);
    var value_y1 = Blockly.Arduino.valueToCode(block, 'y1', Blockly.Arduino.ORDER_ATOMIC);
    var value_color = Blockly.Arduino.valueToCode(block, 'color', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = 'ST7789_clear_16d(' + value_x0 + ',' + value_y0 + ',' + value_x1 + ',' + value_y1 + ',' + value_color + ');' + '\n';
    return code;
};

Blockly.Arduino['set_direction_n'] = function(block) {
    var dropdown_dir = block.getFieldValue('dir');
    var value_offset_1 = Blockly.Arduino.valueToCode(block, 'OFFSET_1', Blockly.Arduino.ORDER_ATOMIC);
    var value_offset_2 = Blockly.Arduino.valueToCode(block, 'OFFSET_2', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_ASPPRO_ST7789'] = '#include "' + 'myLib/ASPPRO_ST7789.h' + '"'
    var code = 'tftlcd_ST7789.set_direction('+dropdown_dir+',' + value_offset_1 +','+ value_offset_2 +');\n';
    return code;
};
Blockly.Arduino['st7789_80_init'] = function(block) {
    var value_w = Blockly.Arduino.valueToCode(block, 'W', Blockly.Arduino.ORDER_ATOMIC);
    var value_h = Blockly.Arduino.valueToCode(block, 'H', Blockly.Arduino.ORDER_ATOMIC);
    var value_rd = Blockly.Arduino.valueToCode(block, 'RD', Blockly.Arduino.ORDER_ATOMIC);
    var value_wr = Blockly.Arduino.valueToCode(block, 'WR', Blockly.Arduino.ORDER_ATOMIC);
    var value_rs = Blockly.Arduino.valueToCode(block, 'RS', Blockly.Arduino.ORDER_ATOMIC);
    var value_cs = Blockly.Arduino.valueToCode(block, 'CS', Blockly.Arduino.ORDER_ATOMIC);
    var value_rst = Blockly.Arduino.valueToCode(block, 'RST', Blockly.Arduino.ORDER_ATOMIC);
    var dropdown_data = block.getFieldValue('DATA');
    var dropdown_h_l = block.getFieldValue('H_l');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_ASPPRO_ST7789'] = '#include "' + 'myLib/ASPPRO_ST7789.h' + '"'
    Blockly.Arduino.definitions_['define_' + 'ST7789_DATA_PORT_TYPE '+ dropdown_h_l] = '#define ' + 'ST7789_DATA_PORT_TYPE '+ dropdown_h_l
    Blockly.Arduino.definitions_['define_' + 'ST7789_USE_SPI_80_MODE 0'] = '#define ' + 'ST7789_USE_SPI_80_MODE 0'
    Blockly.Arduino.definitions_['define_' + 'ASC2_12'] = '#define ' + 'ASC2_12'
    Blockly.Arduino.definitions_['var_declare_' + 'ST7789 tftlcd_ST7789_'+ value_w +'_'+value_h+'_'+dropdown_data+'_'+value_rd+'_'+value_wr+'_'+value_rs+'_'+value_cs+'_'+value_rst+');\n'] = 'ST7789 tftlcd_ST7789('+ value_w +','+value_h+','+dropdown_data+','+value_rd+','+value_wr+','+value_rs+','+value_cs+','+value_rst+');\n'
    var code = 'tftlcd_ST7789.init();\n';
    return code;
};
Blockly.Arduino['st7789_color'] = function(block) {
    var dropdown_color = block.getFieldValue('color');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_ASPPRO_ST7789'] = '#include "' + 'myLib/ASPPRO_ST7789.h' + '"'
    var code = dropdown_color;
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['st7789_clear'] = function(block) {
    var value_color = Blockly.Arduino.valueToCode(block, 'color', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_ASPPRO_ST7789'] = '#include "' + 'myLib/ASPPRO_ST7789.h' + '"'
    var code = 'tftlcd_ST7789.clear(' + value_color+');\n';
    return code;
};
Blockly.Arduino['st7789_drawline'] = function(block) {
    var value_x1 = Blockly.Arduino.valueToCode(block, 'x1', Blockly.Arduino.ORDER_ATOMIC);
    var value_y1 = Blockly.Arduino.valueToCode(block, 'y1', Blockly.Arduino.ORDER_ATOMIC);
    var value_x2 = Blockly.Arduino.valueToCode(block, 'x2', Blockly.Arduino.ORDER_ATOMIC);
    var value_y2 = Blockly.Arduino.valueToCode(block, 'y2', Blockly.Arduino.ORDER_ATOMIC);
    var value_color = Blockly.Arduino.valueToCode(block, 'color', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_ASPPRO_ST7789'] = '#include "' + 'myLib/ASPPRO_ST7789.h' + '"'
    var code = 'tftlcd_ST7789.draw_line('+value_x1+','+value_y1+','+value_x2+','+value_y2+','+value_color+');\n';
    return code;
};
Blockly.Arduino['st7789_drawrect'] = function(block) {
    var dropdown_rect_type = block.getFieldValue('rect_type');
    var value_x1 = Blockly.Arduino.valueToCode(block, 'x1', Blockly.Arduino.ORDER_ATOMIC);
    var value_y1 = Blockly.Arduino.valueToCode(block, 'y1', Blockly.Arduino.ORDER_ATOMIC);
    var value_x2 = Blockly.Arduino.valueToCode(block, 'x2', Blockly.Arduino.ORDER_ATOMIC);
    var value_y2 = Blockly.Arduino.valueToCode(block, 'y2', Blockly.Arduino.ORDER_ATOMIC);
    var value_color = Blockly.Arduino.valueToCode(block, 'color', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_ASPPRO_ST7789'] = '#include "' + 'myLib/ASPPRO_ST7789.h' + '"'
    var code = 'tftlcd_ST7789.'+dropdown_rect_type+'_rectangle('+value_x1+','+value_y1+','+value_x2+','+value_y2+','+value_color+');\n';
    return code;
};
Blockly.Arduino['st7789_drawcircle'] = function(block) {
    var dropdown_circle_type = block.getFieldValue('circle_type');
    var value_x = Blockly.Arduino.valueToCode(block, 'x', Blockly.Arduino.ORDER_ATOMIC);
    var value_y = Blockly.Arduino.valueToCode(block, 'y', Blockly.Arduino.ORDER_ATOMIC);
    var value_r = Blockly.Arduino.valueToCode(block, 'r', Blockly.Arduino.ORDER_ATOMIC);
    var value_color = Blockly.Arduino.valueToCode(block, 'color', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_ASPPRO_ST7789'] = '#include "' + 'myLib/ASPPRO_ST7789.h' + '"'
    var code = 'tftlcd_ST7789.'+dropdown_circle_type+'_circle('+value_x+','+value_y+','+value_r+','+value_color+');\n';
    return code;
};
Blockly.Arduino['st7789_triangle'] = function(block) {
    var dropdown_triangle_type = block.getFieldValue('triangle_type');
    var value_x1 = Blockly.Arduino.valueToCode(block, 'x1', Blockly.Arduino.ORDER_ATOMIC);
    var value_y1 = Blockly.Arduino.valueToCode(block, 'y1', Blockly.Arduino.ORDER_ATOMIC);
    var value_x2 = Blockly.Arduino.valueToCode(block, 'x2', Blockly.Arduino.ORDER_ATOMIC);
    var value_y2 = Blockly.Arduino.valueToCode(block, 'y2', Blockly.Arduino.ORDER_ATOMIC);
    var value_x3 = Blockly.Arduino.valueToCode(block, 'x3', Blockly.Arduino.ORDER_ATOMIC);
    var value_y3 = Blockly.Arduino.valueToCode(block, 'y3', Blockly.Arduino.ORDER_ATOMIC);
    var value_color = Blockly.Arduino.valueToCode(block, 'color', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_ASPPRO_ST7789'] = '#include "' + 'myLib/ASPPRO_ST7789.h' + '"'
    var code = 'tftlcd_ST7789.'+dropdown_triangle_type+'_triangle('+value_x1+','+value_y1+','+value_x2+','+value_y2+','+value_x3+','+value_y3+','+value_color+');\n';
    return code;
};
Blockly.Arduino['st7789_roundrect'] = function(block) {
    var dropdown_roundrect_type = block.getFieldValue('roundrect_type');
    var value_x = Blockly.Arduino.valueToCode(block, 'x', Blockly.Arduino.ORDER_ATOMIC);
    var value_y = Blockly.Arduino.valueToCode(block, 'y', Blockly.Arduino.ORDER_ATOMIC);
    var value_w = Blockly.Arduino.valueToCode(block, 'w', Blockly.Arduino.ORDER_ATOMIC);
    var value_h = Blockly.Arduino.valueToCode(block, 'h', Blockly.Arduino.ORDER_ATOMIC);
    var value_r = Blockly.Arduino.valueToCode(block, 'r', Blockly.Arduino.ORDER_ATOMIC);
    var value_color = Blockly.Arduino.valueToCode(block, 'color', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_ASPPRO_ST7789'] = '#include "' + 'myLib/ASPPRO_ST7789.h' + '"'
    var code = 'tftlcd_ST7789.'+dropdown_roundrect_type+'_round_rect('+value_x+','+value_y+','+value_w+','+value_h+','+value_r+','+value_color+');\n';
    return code;
};
Blockly.Arduino['st7789_setcursor'] = function(block) {
    var value_x = Blockly.Arduino.valueToCode(block, 'x', Blockly.Arduino.ORDER_ATOMIC);
    var value_y = Blockly.Arduino.valueToCode(block, 'y', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_ASPPRO_ST7789'] = '#include "' + 'myLib/ASPPRO_ST7789.h' + '"'
    var code = 'tftlcd_ST7789.set_cursor('+value_x+','+value_y+');\n';
    return code;
};
Blockly.Arduino['st7789_settextcolor'] = function(block) {
    var value_textcolor = Blockly.Arduino.valueToCode(block, 'textcolor', Blockly.Arduino.ORDER_ATOMIC);
    var value_textbgcolor = Blockly.Arduino.valueToCode(block, 'textbgcolor', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_ASPPRO_ST7789'] = '#include "' + 'myLib/ASPPRO_ST7789.h' + '"'
    var code = 'tftlcd_ST7789.set_text_color('+value_textcolor+','+value_textbgcolor+');\n';
    return code;
};
Blockly.Arduino['st7789_settextsize'] = function(block) {
    var dropdown_size = block.getFieldValue('size');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['define_' + 'ASC2_' + dropdown_size] = '#define ' + 'ASC2_' + dropdown_size;
    var code = 'tftlcd_ST7789.set_text_size('+dropdown_size+');\n';
    return code;
};
Blockly.Arduino['st7789_print'] = function(block) {
    var dropdown_print_type = block.getFieldValue('print_type');
    var value_text = Blockly.Arduino.valueToCode(block, 'text', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_ASPPRO_ST7789'] = '#include "' + 'myLib/ASPPRO_ST7789.h' + '"'
    var code = 'tftlcd_ST7789.'+dropdown_print_type+'('+value_text+');\n';
    return code;
};
Blockly.Arduino['st7789_soft_init'] = function(block) {
    var value_w = Blockly.Arduino.valueToCode(block, 'W', Blockly.Arduino.ORDER_ATOMIC);
    var value_h = Blockly.Arduino.valueToCode(block, 'H', Blockly.Arduino.ORDER_ATOMIC);
    var value_scl = Blockly.Arduino.valueToCode(block, 'SCL', Blockly.Arduino.ORDER_ATOMIC);
    var value_sda = Blockly.Arduino.valueToCode(block, 'SDA', Blockly.Arduino.ORDER_ATOMIC);
    var value_rst = Blockly.Arduino.valueToCode(block, 'RST', Blockly.Arduino.ORDER_ATOMIC);
    var value_dc = Blockly.Arduino.valueToCode(block, 'DC', Blockly.Arduino.ORDER_ATOMIC);
    var value_cs = Blockly.Arduino.valueToCode(block, 'CS', Blockly.Arduino.ORDER_ATOMIC);
    var value_blk = Blockly.Arduino.valueToCode(block, 'BLK', Blockly.Arduino.ORDER_ATOMIC);
    var dropdown_v = block.getFieldValue('v');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['define_' + 'ST7789_USE_SPI_80_MODE 1'] = '#define ' + 'ST7789_USE_SPI_80_MODE 1'
    Blockly.Arduino.definitions_['define_' + dropdown_v] = '#define ' + dropdown_v
    Blockly.Arduino.definitions_['include_' + 'myLib_ASPPRO_ST7789'] = '#include "' + 'myLib/ASPPRO_ST7789.h' + '"'
    Blockly.Arduino.definitions_['var_declare_' + 'ST7789 tftlcd_ST7789_'+value_w+'_'+value_h+'_'+value_scl+'_'+value_sda+'_'+value_rst+'_'+value_dc+'_'+value_cs+'_'+value_blk+');\n'] = 'ST7789 tftlcd_ST7789('+value_w+','+value_h+','+value_scl+','+value_sda+','+value_rst+','+value_dc+','+value_cs+','+value_blk+');\n'
    Blockly.Arduino.definitions_['define_' + 'ASC2_12'] = '#define ' + 'ASC2_12'
    var code = 'tftlcd_ST7789.init();\n';
    return code;
};
Blockly.Arduino['st7789_showfont'] = function(block) {
    var value_font = Blockly.Arduino.valueToCode(block, 'font', Blockly.Arduino.ORDER_ATOMIC);
    var dropdown_size = block.getFieldValue('size');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_ASPPRO_ST7789'] = '#include "' + 'myLib/ASPPRO_ST7789.h' + '"'
    Blockly.Arduino.definitions_['define_' + 'ASC2_'+dropdown_size] = '#define ' + 'ASC2_'+dropdown_size
    var code = 'tftlcd_ST7789.draw_hanzi_'+dropdown_size+'('+value_font+');';
    return code;
};
Blockly.Arduino['st7789_setwrap'] = function(block) {
    var dropdown_bool = block.getFieldValue('bool');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_ASPPRO_ST7789'] = '#include "' + 'myLib/ASPPRO_ST7789.h' + '"'
    var code = 'tftlcd_ST7789.set_text_wrap('+dropdown_bool+');\n';
    return code;
};
Blockly.Arduino['st7789_setbgmode'] = function(block) {
    var dropdown_bool = block.getFieldValue('bool');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_ASPPRO_ST7789'] = '#include "' + 'myLib/ASPPRO_ST7789.h' + '"'
    var code = 'tftlcd_ST7789.set_bg_mode('+dropdown_bool+');\n';
    return code;
};
Blockly.Arduino['st7789_set_direction'] = function(block) {
    var dropdown_dir = block.getFieldValue('dir');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_ASPPRO_ST7789'] = '#include "' + 'myLib/ASPPRO_ST7789.h' + '"'
    var code = 'tftlcd_ST7789.set_direction('+dropdown_dir+');\n';
    return code;
};
Blockly.Arduino['st7789_drawpoint'] = function(block) {
    var value_x = Blockly.Arduino.valueToCode(block, 'x', Blockly.Arduino.ORDER_ATOMIC);
    var value_y = Blockly.Arduino.valueToCode(block, 'y', Blockly.Arduino.ORDER_ATOMIC);
    var value_color = Blockly.Arduino.valueToCode(block, 'color', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_ASPPRO_ST7789'] = '#include "' + 'myLib/ASPPRO_ST7789.h' + '"'
    var code = 'tftlcd_ST7789.draw_point('+value_x+','+value_y+','+value_color+');\n';
    return code;
};
Blockly.Arduino['st7789_showpicture'] = function(block) {
    var value_x = Blockly.Arduino.valueToCode(block, 'x', Blockly.Arduino.ORDER_ATOMIC);
    var value_y = Blockly.Arduino.valueToCode(block, 'y', Blockly.Arduino.ORDER_ATOMIC);
    var value_length = Blockly.Arduino.valueToCode(block, 'length', Blockly.Arduino.ORDER_ATOMIC);
    var value_width = Blockly.Arduino.valueToCode(block, 'width', Blockly.Arduino.ORDER_ATOMIC);
    var text_buf = block.getFieldValue('buf');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_ASPPRO_ST7789'] = '#include "' + 'myLib/ASPPRO_ST7789.h' + '"'
    var code = 'tftlcd_ST7789.show_picture('+value_x+','+value_y+','+value_length+','+value_width+','+text_buf+');\n';
    return code;
};
Blockly.Arduino['st7789_color_block'] = function(block) {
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
Blockly.Arduino['st7789_showqrcode'] = function(block) {
    var value_x = Blockly.Arduino.valueToCode(block, 'x', Blockly.Arduino.ORDER_ATOMIC);
    var value_y = Blockly.Arduino.valueToCode(block, 'y', Blockly.Arduino.ORDER_ATOMIC);
    var dropdown_size = block.getFieldValue('size');
    var dropdown_ecc = block.getFieldValue('ecc');
    var text_buf = block.getFieldValue('buf');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['define_' + 'QRCodeEnable'] = '#define ' + 'QRCodeEnable'
    var code = 'tftlcd_ST7789.show_qrcode('+value_x+','+value_y+','+dropdown_size+','+dropdown_ecc+','+text_buf +');\n';
    return code;
};
Blockly.Arduino['st7789_color'] = function(block) {
    var dropdown_color = block.getFieldValue('color');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_ASPPRO_ST7789'] = '#include "' + 'myLib/ASPPRO_ST7789.h' + '"'
    var code = dropdown_color;
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};

Blockly.Arduino['tft_st7735_direction'] = function(block) {
    var dropdown_name = block.getFieldValue('NAME');
    var number_dizix = block.getFieldValue('DIZIX');
    var number_diziy = block.getFieldValue('DIZIY');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['define_ST7735S_TFT_LCD_DIZI_X'] = '#define TFT_LCD_DIZI_X  ' + number_dizix;
    Blockly.Arduino.definitions_['define_ST7735S_TFT_LCD_DIZI_Y'] = '#define TFT_LCD_DIZI_Y  ' + number_diziy;
    var code = 'tft_ST7735S_direction('+dropdown_name+'); //设置屏幕方向\n';
    return code;
};
Blockly.Arduino['st7735_tft_yanse'] = function(block) {
    var dropdown_yanse = block.getFieldValue('yanse');
    // TODO: Assemble Arduino into code variable.
    var code = dropdown_yanse;
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['st7735_tft_bmp'] = function(block) {
    var text_name = block.getFieldValue('NAME');
    // TODO: Assemble Arduino into code variable.
    var code = text_name;
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['st7735_tft_init'] = function(block) {
    var number_name = block.getFieldValue('NAME');
    var number_name1 = block.getFieldValue('NAME1');
    var value_rst = Blockly.Arduino.valueToCode(block, 'RST', Blockly.Arduino.ORDER_ATOMIC);
    var value_cs = Blockly.Arduino.valueToCode(block, 'CS', Blockly.Arduino.ORDER_ATOMIC);
    var value_a0 = Blockly.Arduino.valueToCode(block, 'A0', Blockly.Arduino.ORDER_ATOMIC);
    var value_sda = Blockly.Arduino.valueToCode(block, 'SDA', Blockly.Arduino.ORDER_ATOMIC);
    var value_scl = Blockly.Arduino.valueToCode(block, 'SCL', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var RST_port = value_rst.slice(0, 2);
        var RST_pin = 0x01 << value_rst.slice(3);
        if (RST_pin < 0x10) {
          RST_pin = "0x0" + RST_pin.toString(16);
        } else {
          RST_pin = "0x" + RST_pin.toString(16);
        }
    
        var CS_port = value_cs.slice(0, 2);
        var CS_pin = 0x01 << value_cs.slice(3);
        if (CS_pin < 0x10) {
          CS_pin = "0x0" + CS_pin.toString(16);
        } else {
          CS_pin = "0x" + CS_pin.toString(16);
        }  
    
        var A0_port = value_a0.slice(0, 2);
        var A0_pin = 0x01 << value_a0.slice(3);
        if (A0_pin < 0x10) {
          A0_pin = "0x0" + A0_pin.toString(16);
        } else {
          A0_pin = "0x" + A0_pin.toString(16);
        }
    
        var SCL_port = value_scl.slice(0, 2);
        var SCL_pin = 0x01 << value_scl.slice(3);
        if (SCL_pin < 0x10) {
          SCL_pin = "0x0" + SCL_pin.toString(16);
        } else {
          SCL_pin = "0x" + SCL_pin.toString(16);
        }
    
        var SDA_port = value_sda.slice(0, 2);
        var SDA_pin = 0x01 << value_sda.slice(3);
        if (SDA_pin < 0x10) {
          SDA_pin = "0x0" + SDA_pin.toString(16);
        } else {
          SDA_pin = "0x" + SDA_pin.toString(16);
        }
    
        Blockly.Arduino.definitions_['define_ST7735S_RST'] = '#define ST7735S_TFT_LCD_RESET  ' + value_rst;
        Blockly.Arduino.definitions_['define_ST7735S_RST_OUT'] = '#define ST7735S_TFT_LCD_RESET_OUT  {' + RST_port + 'M1&=~' + RST_pin + ';' + RST_port + 'M0|=' + RST_pin + ';}//' + value_rst + '推挽输出';
    
        Blockly.Arduino.definitions_['define_ST7735S_CS'] = '#define ST7735S_TFT_LCD_CS  ' + value_cs;
        Blockly.Arduino.definitions_['define_ST7735S_CS_MODE'] = '#define ST7735S_TFT_LCD_CS_OUT  {' + CS_port + 'M1&=~' + CS_pin + ';' + CS_port + 'M0|=' + CS_pin + ';}//' + value_cs + '推挽输出';
    
        Blockly.Arduino.definitions_['define_ST7735S_A0'] = '#define ST7735S_TFT_LCD_A0  ' + value_a0;
        Blockly.Arduino.definitions_['define_ST7735S_A0_MODE'] = '#define ST7735S_TFT_LCD_A0_OUT  {' + A0_port + 'M1&=~' + A0_pin + ';' + A0_port + 'M0|=' + A0_pin + ';}//' + value_a0 + '推挽输出';
    
        Blockly.Arduino.definitions_['define_ST7735S_SDA'] = '#define ST7735S_TFT_LCD_SDA  ' + value_sda;
        Blockly.Arduino.definitions_['define_ST7735S_SDA_MODE'] = '#define ST7735S_TFT_LCD_SDA_OUT  {' + SDA_port + 'M1&=~' + SDA_pin + ';' + SDA_port + 'M0|=' + SDA_pin + ';}//' + value_sda + '推挽输出';
    
        Blockly.Arduino.definitions_['define_ST7735S_SCL'] = '#define ST7735S_TFT_LCD_SCL  ' + value_scl;
        Blockly.Arduino.definitions_['define_ST7735S_SCL_MODE'] = '#define ST7735S_TFT_LCD_SCL_OUT  {' +SCL_port + 'M1&=~' + SCL_pin + ';' + SCL_port + 'M0|=' + SCL_pin + ';}//' + value_scl + '推挽输出';
    
    
        Blockly.Arduino.definitions_['include_ST7735S_12864'] = '#include "mylib/ST7735_tftlcd.h"';
    
            Blockly.Arduino.definitions_['define_ST7735S_MAX_COLUMN'] = '#define TFT_LCD_LCD_W  ' + number_name;
    
        Blockly.Arduino.definitions_['define_ST7735S_MAX_ROW'] = '#define TFT_LCD_LCD_H  ' + number_name1;
    
    
        Blockly.Arduino.definitions_['define_ST7735S_draw_line'] = '#define ST7735S_draw_line  ' ;
        Blockly.Arduino.definitions_['define_ST7735S_draw_circle'] = '#define ST7735S_draw_circle  ';
        Blockly.Arduino.definitions_['define_ST7735S_draw_triangel'] = '#define ST7735S_draw_triangel  ';
        Blockly.Arduino.definitions_['define_ST7735S_show_char'] = '#define ST7735S_show_char  ';
        Blockly.Arduino.definitions_['define_ST7735S_show_font'] = '#define ST7735S_show_font  ';
        Blockly.Arduino.definitions_['define_ST7735S_draw_bmp16'] = '#define ST7735S_draw_bmp16  ';
    var code = 'tft_ST7735S_init();//TFT初始化\n';
    return code;
};
Blockly.Arduino['st7735_tft_clear'] = function(block) {
    var value_name = Blockly.Arduino.valueToCode(block, 'NAME', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_ST7735S_12864'] = '#include "mylib/ST7735_tftlcd.h"';
    var code = 'tft_ST7735S_clear('+value_name+');//ST7735S_TFT清屏\n';
    return code;
};
Blockly.Arduino['st7735_tft_show_char'] = function(block) {
    var value_char = Blockly.Arduino.valueToCode(block, 'char', Blockly.Arduino.ORDER_ATOMIC);
    var value_x = Blockly.Arduino.valueToCode(block, 'x', Blockly.Arduino.ORDER_ATOMIC);
    var value_y = Blockly.Arduino.valueToCode(block, 'y', Blockly.Arduino.ORDER_ATOMIC);
    var value_fse = Blockly.Arduino.valueToCode(block, 'fse', Blockly.Arduino.ORDER_ATOMIC);
    var value_bse = Blockly.Arduino.valueToCode(block, 'bse', Blockly.Arduino.ORDER_ATOMIC);
    var dropdown_ziti = block.getFieldValue('ziti');
    var dropdown_die = block.getFieldValue('die');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['define_ST7735S_show_char'] = ' ';
    var code = 'tft_ST7735S_show_char(' + value_x + ',' + value_y + ',' + value_char + ','+value_fse+','+value_bse+','+dropdown_ziti+','+dropdown_die+');\n';
    return code;
};
Blockly.Arduino['st7735_tft_show_string'] = function(block) {
    var value_char = Blockly.Arduino.valueToCode(block, 'char', Blockly.Arduino.ORDER_ATOMIC);
    var value_x = Blockly.Arduino.valueToCode(block, 'x', Blockly.Arduino.ORDER_ATOMIC);
    var value_y = Blockly.Arduino.valueToCode(block, 'y', Blockly.Arduino.ORDER_ATOMIC);
    var value_fse = Blockly.Arduino.valueToCode(block, 'fse', Blockly.Arduino.ORDER_ATOMIC);
    var value_bse = Blockly.Arduino.valueToCode(block, 'bse', Blockly.Arduino.ORDER_ATOMIC);
    var dropdown_ziti = block.getFieldValue('ziti');
    var dropdown_die = block.getFieldValue('die');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['define_ST7735S_show_char'] = ' ';
    var code = 'tft_ST7735S_show_string(' + value_x + ',' + value_y + ',' + value_char + ','+value_fse+','+value_bse+','+dropdown_ziti+','+dropdown_die+');\n';
    return code;
};
Blockly.Arduino['st7735_tft_show_num'] = function(block) {
    var value_num = Blockly.Arduino.valueToCode(block, 'num', Blockly.Arduino.ORDER_ATOMIC);
    var value_x = Blockly.Arduino.valueToCode(block, 'x', Blockly.Arduino.ORDER_ATOMIC);
    var value_y = Blockly.Arduino.valueToCode(block, 'y', Blockly.Arduino.ORDER_ATOMIC);
    var value_fse = Blockly.Arduino.valueToCode(block, 'fse', Blockly.Arduino.ORDER_ATOMIC);
    var value_bse = Blockly.Arduino.valueToCode(block, 'bse', Blockly.Arduino.ORDER_ATOMIC);
    var dropdown_ziti = block.getFieldValue('ziti');
    var dropdown_die = block.getFieldValue('die');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['define_ST7735S_show_char'] = ' ';
    var code = 'tft_ST7735S_show_num(' + value_x + ',' + value_y + ',' + value_num + ','+value_fse+','+value_bse+','+dropdown_ziti+','+dropdown_die+');\n';
    return code;
};
Blockly.Arduino['st7735_tft_show_float'] = function(block) {
    var value_num = Blockly.Arduino.valueToCode(block, 'num', Blockly.Arduino.ORDER_ATOMIC);
    var value_x = Blockly.Arduino.valueToCode(block, 'x', Blockly.Arduino.ORDER_ATOMIC);
    var value_y = Blockly.Arduino.valueToCode(block, 'y', Blockly.Arduino.ORDER_ATOMIC);
    var value_fse = Blockly.Arduino.valueToCode(block, 'fse', Blockly.Arduino.ORDER_ATOMIC);
    var value_bse = Blockly.Arduino.valueToCode(block, 'bse', Blockly.Arduino.ORDER_ATOMIC);
    var dropdown_jdu = block.getFieldValue('jdu');
    var dropdown_ziti = block.getFieldValue('ziti');
    var dropdown_die = block.getFieldValue('die');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['define_ST7735S_show_char'] = ' ';
    var code = 'tft_ST7735S_show_float(' + value_x + ',' + value_y + ',' + value_num+','+dropdown_jdu+','+value_fse+','+value_bse+','+dropdown_ziti+','+dropdown_die+');\n';
    return code;
};
Blockly.Arduino['st7735_tft_show_font'] = function(block) {
    var value_hzi = Blockly.Arduino.valueToCode(block, 'hzi', Blockly.Arduino.ORDER_ATOMIC);
    var value_x = Blockly.Arduino.valueToCode(block, 'x', Blockly.Arduino.ORDER_ATOMIC);
    var value_y = Blockly.Arduino.valueToCode(block, 'y', Blockly.Arduino.ORDER_ATOMIC);
    var value_fse = Blockly.Arduino.valueToCode(block, 'fse', Blockly.Arduino.ORDER_ATOMIC);
    var value_bse = Blockly.Arduino.valueToCode(block, 'bse', Blockly.Arduino.ORDER_ATOMIC);
    var dropdown_ziti = block.getFieldValue('ziti');
    var dropdown_die = block.getFieldValue('die');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['define_ST7735S_show_font'] = ' ';
    var code = 'tft_ST7735S_show_font'+dropdown_ziti+'('+value_hzi+',' + value_x + ',' + value_y + ','+value_fse+','+value_bse+','+dropdown_die+');\n';
    return code;
};
Blockly.Arduino['st7735_tft_gui_drawpoint'] = function(block) {
    var value_x0 = Blockly.Arduino.valueToCode(block, 'x0', Blockly.Arduino.ORDER_ATOMIC);
    var value_y0 = Blockly.Arduino.valueToCode(block, 'y0', Blockly.Arduino.ORDER_ATOMIC);
    var value_yse = Blockly.Arduino.valueToCode(block, 'yse', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_ST7735S_12864'] = '#include "mylib/ST7735S_tftlcd.h"';
    var code = 'tft_ST7735S_gui_drawpoint(' + value_x0 + ',' + value_y0 + ',' + value_yse + ');// 描述: 在指定位置画一个点。\n';
    return code;
};
Blockly.Arduino['st7735_tft_draw_triangel'] = function(block) {
    var dropdown_name = block.getFieldValue('NAME');
    var value_x0 = Blockly.Arduino.valueToCode(block, 'x0', Blockly.Arduino.ORDER_ATOMIC);
    var value_y0 = Blockly.Arduino.valueToCode(block, 'y0', Blockly.Arduino.ORDER_ATOMIC);
    var value_x1 = Blockly.Arduino.valueToCode(block, 'x1', Blockly.Arduino.ORDER_ATOMIC);
    var value_y1 = Blockly.Arduino.valueToCode(block, 'y1', Blockly.Arduino.ORDER_ATOMIC);
    var value_x2 = Blockly.Arduino.valueToCode(block, 'x2', Blockly.Arduino.ORDER_ATOMIC);
    var value_y2 = Blockly.Arduino.valueToCode(block, 'y2', Blockly.Arduino.ORDER_ATOMIC);
    var value_yse = Blockly.Arduino.valueToCode(block, 'yse', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['define_ST7735S_draw_triangel'] = ' ' ;
    var code = 'tft_ST7735' + dropdown_name + '(' + value_x0 + ',' + value_y0 + ',' + value_x1 + ',' + value_y1 + ',' + value_x2 + ',' + value_y2 + ',' + value_yse + ');\n';
    return code;
};
Blockly.Arduino['st7735_tft_show_line'] = function(block) {
    var dropdown_name = block.getFieldValue('NAME');
    var value_x0 = Blockly.Arduino.valueToCode(block, 'x0', Blockly.Arduino.ORDER_ATOMIC);
    var value_y0 = Blockly.Arduino.valueToCode(block, 'y0', Blockly.Arduino.ORDER_ATOMIC);
    var value_x1 = Blockly.Arduino.valueToCode(block, 'x1', Blockly.Arduino.ORDER_ATOMIC);
    var value_y1 = Blockly.Arduino.valueToCode(block, 'y1', Blockly.Arduino.ORDER_ATOMIC);
    var value_yse = Blockly.Arduino.valueToCode(block, 'yse', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['define_ST7735S_draw_line'] = ' ' ;
    var code = 'tft_ST7735'+dropdown_name+'(' + value_x0 + ',' + value_y0 + ',' + value_x1 + ',' + value_y1 + ',' + value_yse + ');\n';
    return code;
};
Blockly.Arduino['st7735_tft_show_circle'] = function(block) {
    var dropdown_fill = block.getFieldValue('FILL');
    var value_x0 = Blockly.Arduino.valueToCode(block, 'x0', Blockly.Arduino.ORDER_ATOMIC);
    var value_y0 = Blockly.Arduino.valueToCode(block, 'y0', Blockly.Arduino.ORDER_ATOMIC);
    var value_r = Blockly.Arduino.valueToCode(block, 'r', Blockly.Arduino.ORDER_ATOMIC);
    var value_yse = Blockly.Arduino.valueToCode(block, 'yse', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['define_ST7735S_draw_circle'] = ' ';
    var code = 'tft_ST7735S_draw_circle(' + value_x0 + ',' + value_y0 + ',' + value_r + ',' + value_yse + ',' + dropdown_fill + ');\n';
    return code;
};
Blockly.Arduino['st7735_tft_show_bmp'] = function(block) {
    var value_bmp = Blockly.Arduino.valueToCode(block, 'bmp', Blockly.Arduino.ORDER_ATOMIC);
    var value_x0 = Blockly.Arduino.valueToCode(block, 'x0', Blockly.Arduino.ORDER_ATOMIC);
    var value_y0 = Blockly.Arduino.valueToCode(block, 'y0', Blockly.Arduino.ORDER_ATOMIC);
    var value_x1 = Blockly.Arduino.valueToCode(block, 'x1', Blockly.Arduino.ORDER_ATOMIC);
    var value_y1 = Blockly.Arduino.valueToCode(block, 'y1', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['define_ST7735S_draw_bmp16'] = ' ';
    var code = 'tft_ST7735S_draw_bmp16(' + value_x0 + ',' + value_y0 + ',' + value_x1 + ',' + value_y1 + ',' + value_bmp + ');// 描述: 显示16位的BMP图像\n';
    return code;
};
Blockly.Arduino['st7735_draw_line'] = function(block) {
    var value_x0 = Blockly.Arduino.valueToCode(block, 'x0', Blockly.Arduino.ORDER_ATOMIC);
    var value_y0 = Blockly.Arduino.valueToCode(block, 'y0', Blockly.Arduino.ORDER_ATOMIC);
    var value_x1 = Blockly.Arduino.valueToCode(block, 'x1', Blockly.Arduino.ORDER_ATOMIC);
    var value_y1 = Blockly.Arduino.valueToCode(block, 'y1', Blockly.Arduino.ORDER_ATOMIC);
    var number_name = block.getFieldValue('NAME');
    var value_yse = Blockly.Arduino.valueToCode(block, 'yse', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['define_ST7735S_draw_line'] = ' ' ;
    var code = 'tft_ST7735S_draw_line1(' + value_x0 + ',' + value_y0 + ',' + value_x1 + ',' + value_y1 + ',' + number_name + ',' + value_yse + ');\n';
    return code;
};
Blockly.Arduino['st7735_tft_yanse1'] = function(block) {
    var dropdown_yanse = block.getFieldValue('yanse');
    // TODO: Assemble Arduino into code variable.
    var code = dropdown_yanse;
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};

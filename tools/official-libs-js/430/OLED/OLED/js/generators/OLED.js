Blockly.Arduino['ssd1306_color'] = function(block) {
    var dropdown_color = block.getFieldValue('color');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_ssd1306'] = '#include "myLib/SSD1306.h"';
    var code = dropdown_color;
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['ssd1306_init'] = function(block) {
    var value_width = Blockly.Arduino.valueToCode(block, 'WIDTH', Blockly.Arduino.ORDER_ATOMIC);
    var value_height = Blockly.Arduino.valueToCode(block, 'HEIGHT', Blockly.Arduino.ORDER_ATOMIC);
    var value_sda = Blockly.Arduino.valueToCode(block, 'SDA', Blockly.Arduino.ORDER_ATOMIC);
    var value_scl = Blockly.Arduino.valueToCode(block, 'SCL', Blockly.Arduino.ORDER_ATOMIC);
    var value_addr = Blockly.Arduino.valueToCode(block, 'ADDR', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino['ssd1306_init'] = function(block) {
        var value_width = Blockly.Arduino.valueToCode(block, 'WIDTH', Blockly.Arduino.ORDER_ATOMIC);
        var value_height = Blockly.Arduino.valueToCode(block, 'HEIGHT', Blockly.Arduino.ORDER_ATOMIC);
        var value_sda = Blockly.Arduino.valueToCode(block, 'SDA', Blockly.Arduino.ORDER_ATOMIC);
        var value_scl = Blockly.Arduino.valueToCode(block, 'SCL', Blockly.Arduino.ORDER_ATOMIC);
        var value_addr = Blockly.Arduino.valueToCode(block, 'ADDR', Blockly.Arduino.ORDER_ATOMIC);
        // TODO: Assemble Arduino into code variable.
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
        Blockly.Arduino.definitions_['include_ASC2_12'] = '#define ASC2_12';
        Blockly.Arduino.definitions_['include_ssd1306_addr'] = '#define SSD1306_ADDR '+ value_addr;
        Blockly.Arduino.definitions_['include_ssd1306_width'] = '#define SSD1306_MAX_COLUMN '+ value_width;
        Blockly.Arduino.definitions_['include_ssd1306_height'] = '#define SSD1306_MAX_ROW '+ value_height;
        Blockly.Arduino.definitions_['define_SOFTIIC_SCL'] = '#define SOFTIIC_SCL ' + value_scl;
        Blockly.Arduino.definitions_['define_SOFTIIC_SCL_OUT'] = '#define SOFTIIC_SCL_OUT {' + SCL_port + 'M1|=' + SCL_pin + ';' + SCL_port + 'M0|=' + SCL_pin + ';}//' + value_scl + '开漏输出';
        Blockly.Arduino.definitions_['define_SOFTIIC_SDA'] = '#define SOFTIIC_SDA ' + value_sda;
        Blockly.Arduino.definitions_['define_SOFTIIC_SDA_IN'] = '#define SOFTIIC_SDA_IN {' + SDA_port + 'M1|=' + SDA_pin + ';' + SDA_port + 'M0&=~' + SDA_pin + ';}//' + value_sda + '高阻输入';
        Blockly.Arduino.definitions_['define_SOFTIIC_SDA_OUT'] = '#define SOFTIIC_SDA_OUT {' + SDA_port + 'M1|=' + SDA_pin + ';' + SDA_port + 'M0|=' + SDA_pin + ';}//' + value_sda + '开漏输出';
        Blockly.Arduino.definitions_['include_ssd1306'] = '#include "myLib/SSD1306.h"';
        var code = 'ssd1306_init();\n';
        return code;
    };
    var code = 'ssd1306_init();\n';
    return code;
};
Blockly.Arduino['ssd1306_clear'] = function(block) {
    var value_color = Blockly.Arduino.valueToCode(block, 'color', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_ssd1306'] = '#include "myLib/SSD1306.h"';
    var code = 'ssd1306_clear('+value_color+');\n';
    return code;
};
Blockly.Arduino['ssd1306_draw_line'] = function(block) {
    var value_x1 = Blockly.Arduino.valueToCode(block, 'x1', Blockly.Arduino.ORDER_ATOMIC);
    var value_y1 = Blockly.Arduino.valueToCode(block, 'y1', Blockly.Arduino.ORDER_ATOMIC);
    var value_x2 = Blockly.Arduino.valueToCode(block, 'x2', Blockly.Arduino.ORDER_ATOMIC);
    var value_y2 = Blockly.Arduino.valueToCode(block, 'y2', Blockly.Arduino.ORDER_ATOMIC);
    var value_color = Blockly.Arduino.valueToCode(block, 'color', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_ssd1306'] = '#include "myLib/SSD1306.h"';
    var code = 'ssd1306_draw_line('+value_x1+','+value_y1+','+value_x2+','+value_y2+','+value_color+');\n';
    return code;
};
Blockly.Arduino['ssd1306_draw_rectangle'] = function(block) {
    var dropdown_rect_type = block.getFieldValue('rect_type');
    var value_x1 = Blockly.Arduino.valueToCode(block, 'x1', Blockly.Arduino.ORDER_ATOMIC);
    var value_y1 = Blockly.Arduino.valueToCode(block, 'y1', Blockly.Arduino.ORDER_ATOMIC);
    var value_x2 = Blockly.Arduino.valueToCode(block, 'x2', Blockly.Arduino.ORDER_ATOMIC);
    var value_y2 = Blockly.Arduino.valueToCode(block, 'y2', Blockly.Arduino.ORDER_ATOMIC);
    var value_color = Blockly.Arduino.valueToCode(block, 'color', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_SSD1306_'+dropdown_rect_type.toUpperCase()+'_RECTANGLE'] = '#define SSD1306_'+dropdown_rect_type.toUpperCase()+'_RECTANGLE'
    Blockly.Arduino.definitions_['include_ssd1306'] = '#include "myLib/SSD1306.h"';
    var code = 'ssd1306_'+dropdown_rect_type+'_rectangle('+value_x1+','+value_y1+','+value_x2+','+value_y2+','+value_color+');\n';
    return code;
};
Blockly.Arduino['ssd1306_draw_circle'] = function(block) {
    var dropdown_circle_type = block.getFieldValue('circle_type');
    var value_x = Blockly.Arduino.valueToCode(block, 'x', Blockly.Arduino.ORDER_ATOMIC);
    var value_y = Blockly.Arduino.valueToCode(block, 'y', Blockly.Arduino.ORDER_ATOMIC);
    var value_r = Blockly.Arduino.valueToCode(block, 'r', Blockly.Arduino.ORDER_ATOMIC);
    var value_color = Blockly.Arduino.valueToCode(block, 'color', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_SSD1306_'+dropdown_circle_type.toUpperCase()+'_CIRCLE'] = '#define SSD1306_'+dropdown_circle_type.toUpperCase() +'_CIRCLE'
    Blockly.Arduino.definitions_['include_ssd1306'] = '#include "myLib/SSD1306.h"';
    var code = 'ssd1306_'+dropdown_circle_type+'_circle('+value_x+','+value_y+','+value_r+','+value_color+');\n';
    return code;
};
Blockly.Arduino['ssd1306_draw_triangel'] = function(block) {
    var dropdown_triangle_type = block.getFieldValue('triangle_type');
    var value_x1 = Blockly.Arduino.valueToCode(block, 'x1', Blockly.Arduino.ORDER_ATOMIC);
    var value_y1 = Blockly.Arduino.valueToCode(block, 'y1', Blockly.Arduino.ORDER_ATOMIC);
    var value_x2 = Blockly.Arduino.valueToCode(block, 'x2', Blockly.Arduino.ORDER_ATOMIC);
    var value_y2 = Blockly.Arduino.valueToCode(block, 'y2', Blockly.Arduino.ORDER_ATOMIC);
    var value_x3 = Blockly.Arduino.valueToCode(block, 'x3', Blockly.Arduino.ORDER_ATOMIC);
    var value_y3 = Blockly.Arduino.valueToCode(block, 'y3', Blockly.Arduino.ORDER_ATOMIC);
    var value_color = Blockly.Arduino.valueToCode(block, 'color', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_SSD1306_'+dropdown_triangle_type.toUpperCase()+'_TRIANGEL'] = '#define SSD1306_'+dropdown_triangle_type.toUpperCase()  +'_TRIANGEL'
    Blockly.Arduino.definitions_['include_ssd1306'] = '#include "myLib/SSD1306.h"';
    var code = 'ssd1306_'+dropdown_triangle_type+'_triangle('+value_x1+','+value_y1+','+value_x2+','+value_y2+','+value_x3+','+value_y3+','+value_color+');\n';
    return code;
};
Blockly.Arduino['ssd1306_draw_round_rect'] = function(block) {
    var dropdown_roundrect_type = block.getFieldValue('roundrect_type');
    var value_x = Blockly.Arduino.valueToCode(block, 'x', Blockly.Arduino.ORDER_ATOMIC);
    var value_y = Blockly.Arduino.valueToCode(block, 'y', Blockly.Arduino.ORDER_ATOMIC);
    var value_w = Blockly.Arduino.valueToCode(block, 'w', Blockly.Arduino.ORDER_ATOMIC);
    var value_h = Blockly.Arduino.valueToCode(block, 'h', Blockly.Arduino.ORDER_ATOMIC);
    var value_r = Blockly.Arduino.valueToCode(block, 'r', Blockly.Arduino.ORDER_ATOMIC);
    var value_color = Blockly.Arduino.valueToCode(block, 'color', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_SSD1306_'+dropdown_roundrect_type.toUpperCase()+'_ROUND_RECT'] = '#define SSD1306_'+dropdown_roundrect_type.toUpperCase()   +'_ROUND_RECT'
    Blockly.Arduino.definitions_['include_ssd1306'] = '#include "myLib/SSD1306.h"';
    var code = 'ssd1306_'+dropdown_roundrect_type+'_round_rect('+value_x+','+value_y+','+value_w+','+value_h+','+value_r+','+value_color+');\n';
    return code;
};
Blockly.Arduino['ssd1306_show_char'] = function(block) {
    var value_chr = Blockly.Arduino.valueToCode(block, 'chr', Blockly.Arduino.ORDER_ATOMIC);
    var value_x = Blockly.Arduino.valueToCode(block, 'x', Blockly.Arduino.ORDER_ATOMIC);
    var value_y = Blockly.Arduino.valueToCode(block, 'y', Blockly.Arduino.ORDER_ATOMIC);
    var dropdown_size = block.getFieldValue('size');
    var value_color = Blockly.Arduino.valueToCode(block, 'color', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_ASC2_'+dropdown_size] = '#define ASC2_'+dropdown_size;
    Blockly.Arduino.definitions_['include_ssd1306'] = '#include "myLib/SSD1306.h"';
    var code = 'ssd1306_show_char('+value_x+','+value_y+','+value_chr+','+value_color+','+dropdown_size +');\n';
    return code;
};
Blockly.Arduino['ssd1306_show_font'] = function(block) {
    var value_font = Blockly.Arduino.valueToCode(block, 'font', Blockly.Arduino.ORDER_ATOMIC);
    var value_x = Blockly.Arduino.valueToCode(block, 'x', Blockly.Arduino.ORDER_ATOMIC);
    var value_y = Blockly.Arduino.valueToCode(block, 'y', Blockly.Arduino.ORDER_ATOMIC);
    var value_color = Blockly.Arduino.valueToCode(block, 'color', Blockly.Arduino.ORDER_ATOMIC);
    var dropdown_size = block.getFieldValue('size');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_SSD1306_SHOW_FONT'+dropdown_size] = '#define SSD1306_SHOW_FONT'+dropdown_size
    Blockly.Arduino.definitions_['include_ssd1306'] = '#include "myLib/SSD1306.h"';
    var code = 'ssd1306_show_font'+dropdown_size+'('+value_font+','+value_x+','+value_y+','+value_color+');\n';
    return code;
};
Blockly.Arduino['ssd1306_show_picture'] = function(block) {
    var value_x1 = Blockly.Arduino.valueToCode(block, 'x1', Blockly.Arduino.ORDER_ATOMIC);
    var value_y1 = Blockly.Arduino.valueToCode(block, 'y1', Blockly.Arduino.ORDER_ATOMIC);
    var value_x2 = Blockly.Arduino.valueToCode(block, 'x2', Blockly.Arduino.ORDER_ATOMIC);
    var value_y2 = Blockly.Arduino.valueToCode(block, 'y2', Blockly.Arduino.ORDER_ATOMIC);
    var text_buf = block.getFieldValue('buf');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_SSD1306_DRAW_IMG'] = '#define SSD1306_DRAW_IMG'
    Blockly.Arduino.definitions_['include_ssd1306'] = '#include "myLib/SSD1306.h"';
    var code = 'ssd1306_show_picture('+value_x1+','+value_y1+','+value_x2+','+value_y2+','+text_buf+');\n';
    return code;
};
Blockly.Arduino['ssd1306_display'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_ssd1306'] = '#include "myLib/SSD1306.h"';
    var code = 'ssd1306_display();\n';
    return code;
};
Blockly.Arduino['ssd1306_draw_pixel'] = function(block) {
    var value_x = Blockly.Arduino.valueToCode(block, 'x', Blockly.Arduino.ORDER_ATOMIC);
    var value_y = Blockly.Arduino.valueToCode(block, 'y', Blockly.Arduino.ORDER_ATOMIC);
    var value_color = Blockly.Arduino.valueToCode(block, 'color', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_ssd1306'] = '#include "myLib/SSD1306.h"';
    var code = 'ssd1306_draw_pixel('+value_x+','+value_y+','+value_color+');\n';
    return code;
};
Blockly.Arduino['ssd1306_show_string'] = function(block) {
    var value_str = Blockly.Arduino.valueToCode(block, 'str', Blockly.Arduino.ORDER_ATOMIC);
    var value_x = Blockly.Arduino.valueToCode(block, 'x', Blockly.Arduino.ORDER_ATOMIC);
    var value_y = Blockly.Arduino.valueToCode(block, 'y', Blockly.Arduino.ORDER_ATOMIC);
    var dropdown_size = block.getFieldValue('size');
    var value_color = Blockly.Arduino.valueToCode(block, 'color', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_ASC2_'+dropdown_size] = '#define ASC2_'+dropdown_size;
    var code = 'ssd1306_show_string('+value_x+','+value_y+','+value_str+','+value_color+','+dropdown_size+');\n';
    return code;
};
Blockly.Arduino['ssd1306_show_num'] = function(block) {
    var value_num = Blockly.Arduino.valueToCode(block, 'num', Blockly.Arduino.ORDER_ATOMIC);
    var value_x = Blockly.Arduino.valueToCode(block, 'x', Blockly.Arduino.ORDER_ATOMIC);
    var value_y = Blockly.Arduino.valueToCode(block, 'y', Blockly.Arduino.ORDER_ATOMIC);
    var dropdown_size = block.getFieldValue('size');
    var value_color = Blockly.Arduino.valueToCode(block, 'color', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_ASC2_'+dropdown_size] = '#define ASC2_'+dropdown_size;
    Blockly.Arduino.definitions_['include_SSD1306_SHOW_NUM'] = '#define SSD1306_SHOW_NUM'
    Blockly.Arduino.definitions_['include_ssd1306'] = '#include "myLib/SSD1306.h"';
    var code = 'ssd1306_show_num('+value_x+','+value_y+','+value_num+','+value_color+','+dropdown_size+');\n';
    return code;
};
Blockly.Arduino['ssd1306_show_float'] = function(block) {
    var value_num = Blockly.Arduino.valueToCode(block, 'num', Blockly.Arduino.ORDER_ATOMIC);
    var value_precision = Blockly.Arduino.valueToCode(block, 'precision', Blockly.Arduino.ORDER_ATOMIC);
    var value_x = Blockly.Arduino.valueToCode(block, 'x', Blockly.Arduino.ORDER_ATOMIC);
    var value_y = Blockly.Arduino.valueToCode(block, 'y', Blockly.Arduino.ORDER_ATOMIC);
    var dropdown_size = block.getFieldValue('size');
    var value_color = Blockly.Arduino.valueToCode(block, 'color', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_ASC2_'+dropdown_size] = '#define ASC2_'+dropdown_size;
    Blockly.Arduino.definitions_['include_SSD1306_SHOW_NUM'] = '#define SSD1306_SHOW_NUM'
    Blockly.Arduino.definitions_['include_ssd1306'] = '#include "myLib/SSD1306.h"';
    var code = 'ssd1306_show_float('+value_x+','+value_y+','+value_num+','+value_precision+','+value_color+','+dropdown_size+');\n';
    return code;
};

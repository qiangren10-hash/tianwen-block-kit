Blockly.Arduino['st7567_12864_bmp'] = function(block) {
    var text_name = block.getFieldValue('NAME');
    // TODO: Assemble Arduino into code variable.
    var code = text_name;
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['st7567_lcd_init'] = function(block) {
    var number_name = block.getFieldValue('NAME');
    var number_name1 = block.getFieldValue('NAME1');
    var value_rst = Blockly.Arduino.valueToCode(block, 'RST', Blockly.Arduino.ORDER_ATOMIC);
    var value_cs = Blockly.Arduino.valueToCode(block, 'CS', Blockly.Arduino.ORDER_ATOMIC);
    var value_a0 = Blockly.Arduino.valueToCode(block, 'A0', Blockly.Arduino.ORDER_ATOMIC);
    var value_si = Blockly.Arduino.valueToCode(block, 'SI', Blockly.Arduino.ORDER_ATOMIC);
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

    var SI_port = value_si.slice(0, 2);
    var SI_pin = 0x01 << value_si.slice(3);
    if (SI_pin < 0x10) {
      SI_pin = "0x0" + SI_pin.toString(16);
    } else {
      SI_pin = "0x" + SI_pin.toString(16);
    }

    Blockly.Arduino.definitions_['define_ST7567_RST'] = '#define ST7567_RST ' + value_rst;
    Blockly.Arduino.definitions_['define_ST7567_RST_OUT'] = '#define ST7567_RST_MODE {' + RST_port + 'M1&=~' + RST_pin + ';' + RST_port + 'M0|=' + RST_pin + ';}//' + value_rst + '推挽输出';

    Blockly.Arduino.definitions_['define_ST7567_CS'] = '#define ST7567_CS ' + value_cs;
    Blockly.Arduino.definitions_['define_ST7567_CS_MODE'] = '#define ST7567_CS_MODE {' + CS_port + 'M1&=~' + CS_pin + ';' + CS_port + 'M0|=' + CS_pin + ';}//' + value_cs + '推挽输出';

    Blockly.Arduino.definitions_['define_ST7567_A0'] = '#define ST7567_A0 ' + value_a0;
    Blockly.Arduino.definitions_['define_ST7567_A0_MODE'] = '#define ST7567_A0_MODE {' + A0_port + 'M1&=~' + A0_pin + ';' + A0_port + 'M0|=' + A0_pin + ';}//' + value_a0 + '推挽输出';

    Blockly.Arduino.definitions_['define_ST7567_SI'] = '#define ST7567_SI ' + value_si;
    Blockly.Arduino.definitions_['define_ST7567_SI_MODE'] = '#define ST7567_SI_MODE {' + SI_port + 'M1&=~' + SI_pin + ';' + SI_port + 'M0|=' + SI_pin + ';}//' + value_si + '推挽输出';

    Blockly.Arduino.definitions_['define_ST7567_SCL'] = '#define ST7567_SCL ' + value_scl;
    Blockly.Arduino.definitions_['define_ST7567_SCL_MODE'] = '#define ST7567_SCL_MODE {' +SCL_port + 'M1&=~' + SCL_pin + ';' + SCL_port + 'M0|=' + SCL_pin + ';}//' + value_scl + '推挽输出';


    Blockly.Arduino.definitions_['include_ST7567_12864'] = '#include "mylib/ST7567_12864.h"';

        Blockly.Arduino.definitions_['define_ST7567_MAX_COLUMN'] = '#define ST7567_MAX_COLUMN ' + number_name;

    Blockly.Arduino.definitions_['define_ST7567_MAX_ROW'] = '#define ST7567_MAX_ROW ' + number_name1;
    var code = 'ST7567_Init();//LCD初始化\n';
    return code;
};
Blockly.Arduino['st7567_lcd_display'] = function(block) {
    // TODO: Assemble Arduino into code variable.
        Blockly.Arduino.definitions_['include_ST7567_12864'] = '#include "mylib/ST7567_12864.h"';
    var code = 'ST7567_display();//LCD更新显示\n';
    return code;
};
Blockly.Arduino['st7567_lcd_clear'] = function(block) {
    // TODO: Assemble Arduino into code variable.
        Blockly.Arduino.definitions_['include_ST7567_12864'] = '#include "mylib/ST7567_12864.h"';
    var code = 'ST7567_clear();//ST7567_LCD清空缓存\n';
    return code;
};
Blockly.Arduino['st7567_lcd_show_char'] = function(block) {
    var value_char = Blockly.Arduino.valueToCode(block, 'char', Blockly.Arduino.ORDER_ATOMIC);
    var value_x = Blockly.Arduino.valueToCode(block, 'x', Blockly.Arduino.ORDER_ATOMIC);
    var value_y = Blockly.Arduino.valueToCode(block, 'y', Blockly.Arduino.ORDER_ATOMIC);
    var dropdown_name = block.getFieldValue('NAME');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_ST7567_12864'] = '#include "mylib/ST7567_12864.h"';
    Blockly.Arduino.definitions_['define_mylib_B_ZHITI'+dropdown_name] = '#define   B_ZHITI'+dropdown_name;
    var code = 'ST7567_show_char(' + value_x + ',' + value_y + ',' + value_char +','+ dropdown_name +');\n';
    return code;
};
Blockly.Arduino['st7567_lcd_show_string'] = function(block) {
    var value_string = Blockly.Arduino.valueToCode(block, 'string', Blockly.Arduino.ORDER_ATOMIC);
    var value_x = Blockly.Arduino.valueToCode(block, 'x', Blockly.Arduino.ORDER_ATOMIC);
    var value_y = Blockly.Arduino.valueToCode(block, 'y', Blockly.Arduino.ORDER_ATOMIC);
    var dropdown_name = block.getFieldValue('NAME');
    // TODO: Assemble Arduino into code variable.
        Blockly.Arduino.definitions_['include_ST7567_12864'] = '#include "mylib/ST7567_12864.h"';
    Blockly.Arduino.definitions_['define_mylib_B_ZHITI'+dropdown_name] = '#define   B_ZHITI'+dropdown_name;
    var code = 'ST7567_show_string(' + value_x + ',' + value_y + ',' + value_string + ',' + dropdown_name + ');\n';
    return code;
};
Blockly.Arduino['st7567_lcd_show_num'] = function(block) {
    var value_num = Blockly.Arduino.valueToCode(block, 'num', Blockly.Arduino.ORDER_ATOMIC);
    var value_x = Blockly.Arduino.valueToCode(block, 'x', Blockly.Arduino.ORDER_ATOMIC);
    var value_y = Blockly.Arduino.valueToCode(block, 'y', Blockly.Arduino.ORDER_ATOMIC);
    var dropdown_name = block.getFieldValue('NAME');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_ST7567_12864'] = '#include "mylib/ST7567_12864.h"';
    Blockly.Arduino.definitions_['define_mylib_B_ZHITI'+dropdown_name] = '#define   B_ZHITI'+dropdown_name;
    var code = 'ST7567_show_num(' + value_x + ',' + value_y + ',' + value_num + ',' + dropdown_name + ');\n';
    return code;
};
Blockly.Arduino['st7567_lcd_show_float'] = function(block) {
    var value_num = Blockly.Arduino.valueToCode(block, 'num', Blockly.Arduino.ORDER_ATOMIC);
    var value_precision = Blockly.Arduino.valueToCode(block, 'precision', Blockly.Arduino.ORDER_ATOMIC);
    var value_x = Blockly.Arduino.valueToCode(block, 'x', Blockly.Arduino.ORDER_ATOMIC);
    var value_y = Blockly.Arduino.valueToCode(block, 'y', Blockly.Arduino.ORDER_ATOMIC);
    var dropdown_name = block.getFieldValue('NAME');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_ST7567_12864'] = '#include "mylib/ST7567_12864.h"';
    Blockly.Arduino.definitions_['define_mylib_B_ZHITI'+dropdown_name] = '#define   B_ZHITI'+dropdown_name;
    Blockly.Arduino.definitions_['define_mylib_B_XIAOSHU'] = '#define   B_XIAOSHU';
    var code = 'ST7567_show_float(' + value_x + ',' + value_y + ',' + value_num + ',' + value_precision + ',' + dropdown_name + ');\n';;
    return code;
};
Blockly.Arduino['st7567_lcd_show_font'] = function(block) {
    var value_string = Blockly.Arduino.valueToCode(block, 'string', Blockly.Arduino.ORDER_ATOMIC);
    var value_x = Blockly.Arduino.valueToCode(block, 'x', Blockly.Arduino.ORDER_ATOMIC);
    var value_y = Blockly.Arduino.valueToCode(block, 'y', Blockly.Arduino.ORDER_ATOMIC);
    var dropdown_size = block.getFieldValue('size');
    // TODO: Assemble Arduino into code variable.
        Blockly.Arduino.definitions_['include_ST7567_12864'] = '#include "mylib/ST7567_12864.h"';
    Blockly.Arduino.definitions_['define_mylib_B_HANZHI'+ dropdown_size] = '#define   B_HANZHI'+ dropdown_size;
    var code = 'ST7567_show_font' + dropdown_size + '(' + value_string + ',' + value_x + ',' + value_y + ');\n';
    return code;
};
Blockly.Arduino['st7567_lcd_show_line'] = function(block) {
    var dropdown_name = block.getFieldValue('NAME');
    var value_x0 = Blockly.Arduino.valueToCode(block, 'x0', Blockly.Arduino.ORDER_ATOMIC);
    var value_y0 = Blockly.Arduino.valueToCode(block, 'y0', Blockly.Arduino.ORDER_ATOMIC);
    var value_x1 = Blockly.Arduino.valueToCode(block, 'x1', Blockly.Arduino.ORDER_ATOMIC);
    var value_y1 = Blockly.Arduino.valueToCode(block, 'y1', Blockly.Arduino.ORDER_ATOMIC);
    var dropdown_name1 = block.getFieldValue('NAME1');
    // TODO: Assemble Arduino into code variable.
        Blockly.Arduino.definitions_['include_ST7567_12864'] = '#include "mylib/ST7567_12864.h"';
    Blockly.Arduino.definitions_['define_mylib_B_UI1'] = '#define   B_UI1';
    var code = 'ST756' + dropdown_name + '(' + value_x0 + ',' + value_y0 + ',' + value_x1 + ',' + value_y1 + ',' + dropdown_name1 + ');\n';
    return code;
};
Blockly.Arduino['st7567_lcd_show_circle'] = function(block) {
    var dropdown_fill = block.getFieldValue('FILL');
    var value_x0 = Blockly.Arduino.valueToCode(block, 'x0', Blockly.Arduino.ORDER_ATOMIC);
    var value_y0 = Blockly.Arduino.valueToCode(block, 'y0', Blockly.Arduino.ORDER_ATOMIC);
    var value_r = Blockly.Arduino.valueToCode(block, 'r', Blockly.Arduino.ORDER_ATOMIC);
    var dropdown_pixel = block.getFieldValue('PIXEL');
    // TODO: Assemble Arduino into code variable.
        Blockly.Arduino.definitions_['include_ST7567_12864'] = '#include "mylib/ST7567_12864.h"';
    Blockly.Arduino.definitions_['define_mylib_B_UI2'] = '#define   B_UI2';
    var code = 'ST7567_show_circle(' + value_x0 + ',' + value_y0 + ',' + value_r + ',' + dropdown_pixel + ',' + dropdown_fill + ');\n';
    return code;
};
Blockly.Arduino['st7567_lcd_show_triangel'] = function(block) {
    var dropdown_name = block.getFieldValue('NAME');
    var value_x0 = Blockly.Arduino.valueToCode(block, 'x0', Blockly.Arduino.ORDER_ATOMIC);
    var value_y0 = Blockly.Arduino.valueToCode(block, 'y0', Blockly.Arduino.ORDER_ATOMIC);
    var value_x1 = Blockly.Arduino.valueToCode(block, 'x1', Blockly.Arduino.ORDER_ATOMIC);
    var value_y1 = Blockly.Arduino.valueToCode(block, 'y1', Blockly.Arduino.ORDER_ATOMIC);
    var value_x2 = Blockly.Arduino.valueToCode(block, 'x2', Blockly.Arduino.ORDER_ATOMIC);
    var value_y2 = Blockly.Arduino.valueToCode(block, 'y2', Blockly.Arduino.ORDER_ATOMIC);
    var dropdown_name1 = block.getFieldValue('NAME1');
    // TODO: Assemble Arduino into code variable.
        Blockly.Arduino.definitions_['include_ST7567_12864'] = '#include "mylib/ST7567_12864.h"';
    Blockly.Arduino.definitions_['define_mylib_B_UI3'] = '#define   B_UI3';
    var code = 'ST756' + dropdown_name + '(' + value_x0 + ',' + value_y0 + ',' + value_x1 + ',' + value_y1 + ',' + value_x2 + ',' + value_y2 + ',' + dropdown_name1 + ');\n';
    return code;
};
Blockly.Arduino['st7567_lcd_show_bmp'] = function(block) {
    var value_bmp = Blockly.Arduino.valueToCode(block, 'bmp', Blockly.Arduino.ORDER_ATOMIC);
    var value_x0 = Blockly.Arduino.valueToCode(block, 'x0', Blockly.Arduino.ORDER_ATOMIC);
    var value_y0 = Blockly.Arduino.valueToCode(block, 'y0', Blockly.Arduino.ORDER_ATOMIC);
    var value_x1 = Blockly.Arduino.valueToCode(block, 'x1', Blockly.Arduino.ORDER_ATOMIC);
    var value_y1 = Blockly.Arduino.valueToCode(block, 'y1', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
        Blockly.Arduino.definitions_['include_ST7567_12864'] = '#include "mylib/ST7567_12864.h"';
    Blockly.Arduino.definitions_['define_mylib_B_UI4'] = '#define   B_UI4';
    var code = 'ST7567_show_bmp(' + value_x0 + ',' + value_y0 + ',' + value_x1 + ',' + value_y1 + ',' + value_bmp + ');\n';
    return code;
};

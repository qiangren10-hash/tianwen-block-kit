Blockly.Arduino['oled12864_bmp'] = function(block) {
    var text_name = block.getFieldValue('NAME');
    // TODO: Assemble Arduino into code variable.
    var code = text_name;
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['oled12864_init'] = function(block) {
    var value_scl = Blockly.Arduino.valueToCode(block, 'SCL', Blockly.Arduino.ORDER_ATOMIC);
    var value_sda = Blockly.Arduino.valueToCode(block, 'SDA', Blockly.Arduino.ORDER_ATOMIC);
    var value_addr = Blockly.Arduino.valueToCode(block, 'ADDR', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    value_addr = Blockly.Arduino.valueToCode(block, 'ADDR', Blockly.Arduino.ORDER_ATOMIC) || '0x3C';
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
        Blockly.Arduino.definitions_['define_SOFTIIC_SCL'] = '#define SOFTIIC_SCL ' + value_scl;
        Blockly.Arduino.definitions_['define_SOFTIIC_SCL_OUT'] = '#define SOFTIIC_SCL_OUT {' + SCL_port + 'M1|=' + SCL_pin + ';' + SCL_port + 'M0|=' + SCL_pin + ';}//' + value_scl + '开漏输出';
        Blockly.Arduino.definitions_['define_SOFTIIC_SDA'] = '#define SOFTIIC_SDA ' + value_sda;
        Blockly.Arduino.definitions_['define_SOFTIIC_SDA_IN'] = '#define SOFTIIC_SDA_IN {' + SDA_port + 'M1|=' + SDA_pin + ';' + SDA_port + 'M0&=~' + SDA_pin + ';}//' + value_sda + '高阻输入';
        Blockly.Arduino.definitions_['define_SOFTIIC_SDA_OUT'] = '#define SOFTIIC_SDA_OUT {' + SDA_port + 'M1|=' + SDA_pin + ';' + SDA_port + 'M0|=' + SDA_pin + ';}//' + value_sda + '开漏输出';
        Blockly.Arduino.definitions_['include_oled12864_addr'] = '#define OLED_ADDR ' + value_addr;
        Blockly.Arduino.definitions_['include_oled12864'] = '#include "mylib/oled12864.h"';
    var code = 'oled_init();//OLED初始化\n';
    return code;
};
Blockly.Arduino['oled12864_display_off'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_oled12864'] = '#include "mylib/oled12864.h"';
    var code = 'oled_display_off();//OLED关闭显示\n';
    return code;
};
Blockly.Arduino['oled12864_display_on'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_oled12864'] = '#include "mylib/oled12864.h"';
    var code = 'oled_display_on();//OLED开启显示\n';
    return code;
};
Blockly.Arduino['oled12864_display'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_oled12864'] = '#include "mylib/oled12864.h"';
    var code = 'oled_display();//OLED更新显示\n';
    return code;
};
Blockly.Arduino['oled12864_clear'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_oled12864'] = '#include "mylib/oled12864.h"';
    var code = 'oled_clear();//OLED清屏\n';
    return code;
};
Blockly.Arduino['oled12864_show_char'] = function(block) {
    var value_char = Blockly.Arduino.valueToCode(block, 'char', Blockly.Arduino.ORDER_ATOMIC);
    var value_x = Blockly.Arduino.valueToCode(block, 'x', Blockly.Arduino.ORDER_ATOMIC);
    var value_y = Blockly.Arduino.valueToCode(block, 'y', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_oled12864'] = '#include "mylib/oled12864.h"';
    var code = 'oled_show_char(' + value_x + ',' + value_y + ',' + value_char + ');\n';
    return code;
};
Blockly.Arduino['oled12864_show_string'] = function(block) {
    var value_string = Blockly.Arduino.valueToCode(block, 'string', Blockly.Arduino.ORDER_ATOMIC);
    var value_x = Blockly.Arduino.valueToCode(block, 'x', Blockly.Arduino.ORDER_ATOMIC);
    var value_y = Blockly.Arduino.valueToCode(block, 'y', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_oled12864'] = '#include "mylib/oled12864.h"';
    var code = 'oled_show_string(' + value_x + ',' + value_y + ',' + value_string + ');\n';
    return code;
};
Blockly.Arduino['oled12864_show_num'] = function(block) {
    var value_num = Blockly.Arduino.valueToCode(block, 'num', Blockly.Arduino.ORDER_ATOMIC);
    var value_x = Blockly.Arduino.valueToCode(block, 'x', Blockly.Arduino.ORDER_ATOMIC);
    var value_y = Blockly.Arduino.valueToCode(block, 'y', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_oled12864'] = '#include "mylib/oled12864.h"';
    var code = 'oled_show_num(' + value_x + ',' + value_y + ',' + value_num + ');\n';
    return code;
};
Blockly.Arduino['oled12864_show_float'] = function(block) {
    var value_num = Blockly.Arduino.valueToCode(block, 'num', Blockly.Arduino.ORDER_ATOMIC);
    var value_precision = Blockly.Arduino.valueToCode(block, 'precision', Blockly.Arduino.ORDER_ATOMIC);
    var value_x = Blockly.Arduino.valueToCode(block, 'x', Blockly.Arduino.ORDER_ATOMIC);
    var value_y = Blockly.Arduino.valueToCode(block, 'y', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_oled12864'] = '#include "mylib/oled12864.h"';
    var code = 'oled_show_float(' + value_x + ',' + value_y + ',' + value_num + ',' + value_precision + ');\n';;
    return code;
};
Blockly.Arduino['oled12864_show_font'] = function(block) {
    var value_string = Blockly.Arduino.valueToCode(block, 'string', Blockly.Arduino.ORDER_ATOMIC);
    var value_x = Blockly.Arduino.valueToCode(block, 'x', Blockly.Arduino.ORDER_ATOMIC);
    var value_y = Blockly.Arduino.valueToCode(block, 'y', Blockly.Arduino.ORDER_ATOMIC);
    var dropdown_size = block.getFieldValue('size');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_oled12864'] = '#include "mylib/oled12864.h"';
    var code = 'oled_show_font' + dropdown_size + '(' + value_string + ',' + value_x + ',' + value_y + ');\n';
    return code;
};
Blockly.Arduino['oled12864_show_line'] = function(block) {
    var dropdown_name = block.getFieldValue('NAME');
    var value_x0 = Blockly.Arduino.valueToCode(block, 'x0', Blockly.Arduino.ORDER_ATOMIC);
    var value_y0 = Blockly.Arduino.valueToCode(block, 'y0', Blockly.Arduino.ORDER_ATOMIC);
    var value_x1 = Blockly.Arduino.valueToCode(block, 'x1', Blockly.Arduino.ORDER_ATOMIC);
    var value_y1 = Blockly.Arduino.valueToCode(block, 'y1', Blockly.Arduino.ORDER_ATOMIC);
    var dropdown_name1 = block.getFieldValue('NAME1');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_oled12864'] = '#include "mylib/oled12864.h"';
    var code = 'ole' + dropdown_name + '(' + value_x0 + ',' + value_y0 + ',' + value_x1 + ',' + value_y1 + ',' + dropdown_name1 + ');\n';
    return code;
};
Blockly.Arduino['oled12864_show_circle'] = function(block) {
    var dropdown_fill = block.getFieldValue('FILL');
    var value_x0 = Blockly.Arduino.valueToCode(block, 'x0', Blockly.Arduino.ORDER_ATOMIC);
    var value_y0 = Blockly.Arduino.valueToCode(block, 'y0', Blockly.Arduino.ORDER_ATOMIC);
    var value_r = Blockly.Arduino.valueToCode(block, 'r', Blockly.Arduino.ORDER_ATOMIC);
    var dropdown_pixel = block.getFieldValue('PIXEL');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_oled12864'] = '#include "mylib/oled12864.h"';
    var code = 'oled_show_circle(' + value_x0 + ',' + value_y0 + ',' + value_r + ',' + dropdown_pixel + ',' + dropdown_fill + ');\n';
    return code;
};
Blockly.Arduino['oled12864_show_triangel'] = function(block) {
    var dropdown_name = block.getFieldValue('NAME');
    var value_x0 = Blockly.Arduino.valueToCode(block, 'x0', Blockly.Arduino.ORDER_ATOMIC);
    var value_y0 = Blockly.Arduino.valueToCode(block, 'y0', Blockly.Arduino.ORDER_ATOMIC);
    var value_x1 = Blockly.Arduino.valueToCode(block, 'x1', Blockly.Arduino.ORDER_ATOMIC);
    var value_y1 = Blockly.Arduino.valueToCode(block, 'y1', Blockly.Arduino.ORDER_ATOMIC);
    var value_x2 = Blockly.Arduino.valueToCode(block, 'x2', Blockly.Arduino.ORDER_ATOMIC);
    var value_y2 = Blockly.Arduino.valueToCode(block, 'y2', Blockly.Arduino.ORDER_ATOMIC);
    var dropdown_name1 = block.getFieldValue('NAME1');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_oled12864'] = '#include "mylib/oled12864.h"';
    var code = 'ole' + dropdown_name + '(' + value_x0 + ',' + value_y0 + ',' + value_x1 + ',' + value_y1 + ',' + value_x2 + ',' + value_y2 + ',' + dropdown_name1 + ');\n';
    return code;
};
Blockly.Arduino['oled12864_show_bmp'] = function(block) {
    var value_bmp = Blockly.Arduino.valueToCode(block, 'bmp', Blockly.Arduino.ORDER_ATOMIC);
    var value_x0 = Blockly.Arduino.valueToCode(block, 'x0', Blockly.Arduino.ORDER_ATOMIC);
    var value_y0 = Blockly.Arduino.valueToCode(block, 'y0', Blockly.Arduino.ORDER_ATOMIC);
    var value_x1 = Blockly.Arduino.valueToCode(block, 'x1', Blockly.Arduino.ORDER_ATOMIC);
    var value_y1 = Blockly.Arduino.valueToCode(block, 'y1', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_oled12864'] = '#include "mylib/oled12864.h"';
    var code = 'oled_show_bmp(' + value_x0 + ',' + value_y0 + ',' + value_x1 + ',' + value_y1 + ',' + value_bmp + ');\n';
    return code;
};

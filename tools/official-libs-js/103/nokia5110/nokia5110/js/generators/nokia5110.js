Blockly.Arduino['nokia5110_init'] = function(block) {
    var value_rst = Blockly.Arduino.valueToCode(block, 'RST', Blockly.Arduino.ORDER_ATOMIC);
    var value_ce = Blockly.Arduino.valueToCode(block, 'CE', Blockly.Arduino.ORDER_ATOMIC);
    var value_dc = Blockly.Arduino.valueToCode(block, 'DC', Blockly.Arduino.ORDER_ATOMIC);
    var value_light = Blockly.Arduino.valueToCode(block, 'LIGHT', Blockly.Arduino.ORDER_ATOMIC);
    var value_sck = Blockly.Arduino.valueToCode(block, 'SCK', Blockly.Arduino.ORDER_ATOMIC);
    var value_miso = Blockly.Arduino.valueToCode(block, 'MISO', Blockly.Arduino.ORDER_ATOMIC);
    var value_mosi = Blockly.Arduino.valueToCode(block, 'MOSI', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
        Blockly.Arduino.definitions_['define_SOFTSPI_SCK_PIN'] = '#define SOFTSPI_SCK_PIN  ' + value_sck;
    Blockly.Arduino.definitions_['define_SOFTSPI_MISO_PIN'] = '#define SOFTSPI_MISO_PIN ' + value_miso;
    Blockly.Arduino.definitions_['define_SOFTSPI_MOSI_PIN'] = '#define SOFTSPI_MOSI_PIN ' + value_mosi;
    var RST_port = value_rst.slice(0, 2);
    var RST_pin = 0x01 << value_rst.slice(3);
    if (RST_pin < 0x10) {
        RST_pin = "0x0" + RST_pin.toString(16);
    } else {
        RST_pin = "0x" + RST_pin.toString(16);
    }
    var CE_port = value_ce.slice(0, 2);
    var CE_pin = 0x01 << value_ce.slice(3);
    if (CE_pin < 0x10) {
        CE_pin = "0x0" + CE_pin.toString(16);
    } else {
        CE_pin = "0x" + CE_pin.toString(16);
    }
    var DC_port = value_dc.slice(0, 2);
    var DC_pin = 0x01 << value_dc.slice(3);
    if (DC_pin < 0x10) {
        DC_pin = "0x0" + DC_pin.toString(16);
    } else {
        DC_pin = "0x" + DC_pin.toString(16);
    }
    var LIGHT_port = value_light.slice(0, 2);
    var LIGHT_pin = 0x01 << value_light.slice(3);
    if (LIGHT_pin < 0x10) {
        LIGHT_pin = "0x0" + LIGHT_pin.toString(16);
    } else {
        LIGHT_pin = "0x" + LIGHT_pin.toString(16);
    }
    Blockly.Arduino.definitions_['define_NOKIA5110_RST'] = '#define NOKIA5110_RST ' + value_rst;
    Blockly.Arduino.definitions_['define_NOKIA5110_RST_MODE'] = '#define NOKIA5110_RST_MODE {' + RST_port + 'M1&=~' + RST_pin + ';' + RST_port + 'M0&=~' + RST_pin + ';} //双向IO口';
    Blockly.Arduino.definitions_['define_NOKIA5110_CE'] = '#define NOKIA5110_CE ' + value_ce;
    Blockly.Arduino.definitions_['define_NOKIA5110_CE_MODE'] = '#define NOKIA5110_CE_MODE {' + CE_port + 'M1&=~' + CE_pin + ';' + CE_port + 'M0&=~' + CE_pin + ';} //双向IO口';
    Blockly.Arduino.definitions_['define_NOKIA5110_DC'] = '#define NOKIA5110_DC ' + value_dc;
    Blockly.Arduino.definitions_['define_NOKIA5110_DC_MODE'] = '#define NOKIA5110_DC_MODE {' + DC_port + 'M1&=~' + DC_pin + ';' + DC_port + 'M0&=~' + DC_pin + ';} //双向IO口';
    Blockly.Arduino.definitions_['define_NOKIA5110_LIGHT'] = '#define NOKIA5110_LIGHT ' + value_light;
    Blockly.Arduino.definitions_['define_NOKIA5110_LIGHT_MODE'] = '#define NOKIA5110_LIGHT_MODE {' + LIGHT_port + 'M1&=~' + LIGHT_pin + ';' + LIGHT_port + 'M0&=~' + LIGHT_pin + ';} //双向IO口';
    Blockly.Arduino.definitions_['include_nokia5110'] = '#include "mylib/nokia5110.h"';
    var code = 'nokia5110_init();//NOKIA5110初始化\n';
    return code;
};
Blockly.Arduino['nokia5110_clear'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_nokia5110'] = '#include "mylib/nokia5110.h"';
    var code = 'nokia5110_clear();//NOKIA5110清屏\n';
    return code;
};
Blockly.Arduino['nokia5110_display'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_nokia5110'] = '#include "mylib/nokia5110.h"';
    var code = 'nokia5110_display();//NOKIA5110更新显示\n';
    return code;
};
Blockly.Arduino['nokia5110_show_char'] = function(block) {
    var value_char = Blockly.Arduino.valueToCode(block, 'char', Blockly.Arduino.ORDER_ATOMIC);
    var value_x = Blockly.Arduino.valueToCode(block, 'x', Blockly.Arduino.ORDER_ATOMIC);
    var value_y = Blockly.Arduino.valueToCode(block, 'y', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_nokia5110'] = '#include "mylib/nokia5110.h"';
    var code = 'nokia5110_show_char(' + value_x + ',' + value_y + ',' + value_char + ');//显示一个字符\n';
    return code;
};
Blockly.Arduino['nokia5110_show_string'] = function(block) {
    var value_string = Blockly.Arduino.valueToCode(block, 'string', Blockly.Arduino.ORDER_ATOMIC);
    var value_x = Blockly.Arduino.valueToCode(block, 'x', Blockly.Arduino.ORDER_ATOMIC);
    var value_y = Blockly.Arduino.valueToCode(block, 'y', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_nokia5110'] = '#include "mylib/nokia5110.h"';
    var code = 'nokia5110_show_string(' + value_x + ',' + value_y + ',' + value_string + ');//显示一串字符串\n';
    return code;
};
Blockly.Arduino['nokia5110_show_num'] = function(block) {
    var value_num = Blockly.Arduino.valueToCode(block, 'num', Blockly.Arduino.ORDER_ATOMIC);
    var value_x = Blockly.Arduino.valueToCode(block, 'x', Blockly.Arduino.ORDER_ATOMIC);
    var value_y = Blockly.Arduino.valueToCode(block, 'y', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_nokia5110'] = '#include "mylib/nokia5110.h"';
    var code = 'nokia5110_show_num(' + value_x + ',' + value_y + ',' + value_num + ');//在指定位置显示数字\n';
    return code;
};
Blockly.Arduino['nokia5110_show_float'] = function(block) {
    var value_num = Blockly.Arduino.valueToCode(block, 'num', Blockly.Arduino.ORDER_ATOMIC);
    var value_precision = Blockly.Arduino.valueToCode(block, 'precision', Blockly.Arduino.ORDER_ATOMIC);
    var value_x = Blockly.Arduino.valueToCode(block, 'x', Blockly.Arduino.ORDER_ATOMIC);
    var value_y = Blockly.Arduino.valueToCode(block, 'y', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_nokia5110'] = '#include "mylib/nokia5110.h"';
    var code = 'nokia5110_show_float(' + value_x + ',' + value_y + ',' + value_num + ',' + value_precision + ');//显示小数\n';;
    return code;
};
Blockly.Arduino['nokia5110_show_font'] = function(block) {
    var value_string = Blockly.Arduino.valueToCode(block, 'string', Blockly.Arduino.ORDER_ATOMIC);
    var value_x = Blockly.Arduino.valueToCode(block, 'x', Blockly.Arduino.ORDER_ATOMIC);
    var value_y = Blockly.Arduino.valueToCode(block, 'y', Blockly.Arduino.ORDER_ATOMIC);
    var dropdown_size = block.getFieldValue('size');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_nokia5110'] = '#include "mylib/nokia5110.h"';
    var code = 'nokia5110_show_font' + dropdown_size + '(' + value_string + ',' + value_x + ',' + value_y + ');\n';
    return code;
};
Blockly.Arduino['nokia5110_show_line'] = function(block) {
    var value_x0 = Blockly.Arduino.valueToCode(block, 'x0', Blockly.Arduino.ORDER_ATOMIC);
    var value_y0 = Blockly.Arduino.valueToCode(block, 'y0', Blockly.Arduino.ORDER_ATOMIC);
    var value_x1 = Blockly.Arduino.valueToCode(block, 'x1', Blockly.Arduino.ORDER_ATOMIC);
    var value_y1 = Blockly.Arduino.valueToCode(block, 'y1', Blockly.Arduino.ORDER_ATOMIC);
    var value_pixel = Blockly.Arduino.valueToCode(block, 'pixel', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_nokia5110'] = '#include "mylib/nokia5110.h"';
    var code = 'nokia5110_show_line(' + value_x0 + ',' + value_y0 + ',' + value_x1 + ',' + value_y1 + ',' + value_pixel + ');\n';
    return code;
};
Blockly.Arduino['nokia5110_fill'] = function(block) {
    var value_x0 = Blockly.Arduino.valueToCode(block, 'x0', Blockly.Arduino.ORDER_ATOMIC);
    var value_y0 = Blockly.Arduino.valueToCode(block, 'y0', Blockly.Arduino.ORDER_ATOMIC);
    var value_x1 = Blockly.Arduino.valueToCode(block, 'x1', Blockly.Arduino.ORDER_ATOMIC);
    var value_y1 = Blockly.Arduino.valueToCode(block, 'y1', Blockly.Arduino.ORDER_ATOMIC);
    var value_pixel = Blockly.Arduino.valueToCode(block, 'pixel', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_nokia5110'] = '#include "mylib/nokia5110.h"';
    var code = 'nokia5110_fill(' + value_x0 + ',' + value_y0 + ',' + value_x1 + ',' + value_y1 + ',' + value_pixel + ');\n';
    return code;
};
Blockly.Arduino['nokia5110_show_rectangle'] = function(block) {
    var dropdown_state = block.getFieldValue('state');
    var value_x0 = Blockly.Arduino.valueToCode(block, 'x0', Blockly.Arduino.ORDER_ATOMIC);
    var value_y0 = Blockly.Arduino.valueToCode(block, 'y0', Blockly.Arduino.ORDER_ATOMIC);
    var value_x1 = Blockly.Arduino.valueToCode(block, 'x1', Blockly.Arduino.ORDER_ATOMIC);
    var value_y1 = Blockly.Arduino.valueToCode(block, 'y1', Blockly.Arduino.ORDER_ATOMIC);
    var value_pixel = Blockly.Arduino.valueToCode(block, 'pixel', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_nokia5110'] = '#include "mylib/nokia5110.h"';
    var code = 'nokia5110_' + dropdown_state + '_rectangle(' + value_x0 + ',' + value_y0 + ',' + value_x1 + ',' + value_y1 + ',' + value_pixel + ');\n';
    return code;
};
Blockly.Arduino['nokia5110_show_circle'] = function(block) {
    var dropdown_state = block.getFieldValue('state');
    var value_x = Blockly.Arduino.valueToCode(block, 'x', Blockly.Arduino.ORDER_ATOMIC);
    var value_y = Blockly.Arduino.valueToCode(block, 'y', Blockly.Arduino.ORDER_ATOMIC);
    var value_r = Blockly.Arduino.valueToCode(block, 'r', Blockly.Arduino.ORDER_ATOMIC);
    var value_pixel = Blockly.Arduino.valueToCode(block, 'pixel', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_nokia5110'] = '#include "mylib/nokia5110.h"';
    var code = 'nokia5110_show_circle(' + value_x + ',' + value_y + ',' + value_r + ',' + value_pixel + ',' + dropdown_state + ');\n';
    return code;
};
Blockly.Arduino['nokia5110_show_triangel'] = function(block) {
    var dropdown_state = block.getFieldValue('state');
    var value_x0 = Blockly.Arduino.valueToCode(block, 'x0', Blockly.Arduino.ORDER_ATOMIC);
    var value_y0 = Blockly.Arduino.valueToCode(block, 'y0', Blockly.Arduino.ORDER_ATOMIC);
    var value_x1 = Blockly.Arduino.valueToCode(block, 'x1', Blockly.Arduino.ORDER_ATOMIC);
    var value_y1 = Blockly.Arduino.valueToCode(block, 'y1', Blockly.Arduino.ORDER_ATOMIC);
    var value_x2 = Blockly.Arduino.valueToCode(block, 'x2', Blockly.Arduino.ORDER_ATOMIC);
    var value_y2 = Blockly.Arduino.valueToCode(block, 'y2', Blockly.Arduino.ORDER_ATOMIC);
    var value_pixel = Blockly.Arduino.valueToCode(block, 'pixel', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_nokia5110'] = '#include "mylib/nokia5110.h"';
    var code = 'nokia5110_' + dropdown_state + '_triangel(' + value_x0 + ',' + value_y0 + ',' + value_x1 + ',' + value_y1 + ',' + value_x2 + ',' + value_y2 + ','+ value_pixel + ');\n';
    return code;
};
Blockly.Arduino['nokia5110_show_bmp'] = function(block) {
    var text_bmp = block.getFieldValue('BMP');
    var value_x0 = Blockly.Arduino.valueToCode(block, 'x0', Blockly.Arduino.ORDER_ATOMIC);
    var value_y0 = Blockly.Arduino.valueToCode(block, 'y0', Blockly.Arduino.ORDER_ATOMIC);
    var value_x1 = Blockly.Arduino.valueToCode(block, 'x1', Blockly.Arduino.ORDER_ATOMIC);
    var value_y1 = Blockly.Arduino.valueToCode(block, 'y1', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_nokia5110'] = '#include "mylib/nokia5110.h"';
    var code = 'nokia5110_show_bmp(' + value_x0 + ',' + value_y0 + ',' + value_x1 + ',' + value_y1 + ',' + text_bmp + ');\n';
    return code;
};

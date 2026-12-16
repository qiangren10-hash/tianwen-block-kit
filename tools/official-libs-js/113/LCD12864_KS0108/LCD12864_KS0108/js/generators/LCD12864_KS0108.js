Blockly.Arduino['lcd12864_show_font_ks0108'] = function(block) {
    var value_lenth = Blockly.Arduino.valueToCode(block, 'lenth', Blockly.Arduino.ORDER_ATOMIC);
    var value_x = Blockly.Arduino.valueToCode(block, 'x', Blockly.Arduino.ORDER_ATOMIC);
    var value_y = Blockly.Arduino.valueToCode(block, 'y', Blockly.Arduino.ORDER_ATOMIC);
    var dropdown_size = block.getFieldValue('size');
    var dropdown_pixel = block.getFieldValue('pixel');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_lcd12864_ks0108'] = '#include "mylib/lcd12864_ks0108.h"'
    var code = 'lcd12864_show_font' + dropdown_size + '(' + value_lenth + ',' + value_x + ',' + value_y + ',' + dropdown_pixel + ');\n';
    return code;
};
Blockly.Arduino['lcd12864_display_ks0108'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_lcd12864_ks0108'] = '#include "mylib/lcd12864_ks0108.h"'
    var code = 'lcd12864_display_ks0108();//lcd12864_ks0108更新显示\n';
    return code;
};
Blockly.Arduino['lcd12864_show_float_ks0108'] = function(block) {
    var value_num = Blockly.Arduino.valueToCode(block, 'num', Blockly.Arduino.ORDER_ATOMIC);
    var value_x = Blockly.Arduino.valueToCode(block, 'x', Blockly.Arduino.ORDER_ATOMIC);
    var value_y = Blockly.Arduino.valueToCode(block, 'y', Blockly.Arduino.ORDER_ATOMIC);
    var value_precision = Blockly.Arduino.valueToCode(block, 'precision', Blockly.Arduino.ORDER_ATOMIC);
    var dropdown_size = block.getFieldValue('size');
    var dropdown_pixel = block.getFieldValue('pixel');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_lcd12864_ks0108'] = '#include "mylib/lcd12864_ks0108.h"'
    var code = 'lcd12864_show_float_ks0108(' + value_x + ',' + value_y + ',' + value_num + ',' + value_precision + ',' + dropdown_size + ',' + dropdown_pixel + ');\n';
    return code;
};
Blockly.Arduino['lcd12864_show_num_ks0108'] = function(block) {
    var value_num = Blockly.Arduino.valueToCode(block, 'num', Blockly.Arduino.ORDER_ATOMIC);
    var value_x = Blockly.Arduino.valueToCode(block, 'x', Blockly.Arduino.ORDER_ATOMIC);
    var value_y = Blockly.Arduino.valueToCode(block, 'y', Blockly.Arduino.ORDER_ATOMIC);
    var dropdown_size = block.getFieldValue('size');
    var dropdown_pixel = block.getFieldValue('pixel');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_lcd12864_ks0108'] = '#include "mylib/lcd12864_ks0108.h"'
    var code = 'lcd12864_show_num_ks0108(' + value_x + ',' + value_y + ',' + value_num+ ',' + dropdown_size + ',' + dropdown_pixel + ');\n';
    return code;
};
Blockly.Arduino['lcd12864_show_string_ks0108'] = function(block) {
    var value_chr2 = Blockly.Arduino.valueToCode(block, 'chr2', Blockly.Arduino.ORDER_ATOMIC);
    var value_x2 = Blockly.Arduino.valueToCode(block, 'x2', Blockly.Arduino.ORDER_ATOMIC);
    var value_y2 = Blockly.Arduino.valueToCode(block, 'y2', Blockly.Arduino.ORDER_ATOMIC);
    var dropdown_size2 = block.getFieldValue('size2');
    var dropdown_pixel2 = block.getFieldValue('pixel2');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_lcd12864_ks0108'] = '#include "mylib/lcd12864_ks0108.h"'
    var code = 'lcd12864_show_string_ks0108(' + value_x2 + ',' + value_y2 + ',' + value_chr2 + ',' + dropdown_size2 + ',' + dropdown_pixel2 + ');\n';
    return code;
};
Blockly.Arduino['lcd12864_show_char_ks0108'] = function(block) {
    var value_chr = Blockly.Arduino.valueToCode(block, 'chr', Blockly.Arduino.ORDER_ATOMIC);
    var value_x = Blockly.Arduino.valueToCode(block, 'x', Blockly.Arduino.ORDER_ATOMIC);
    var value_y = Blockly.Arduino.valueToCode(block, 'y', Blockly.Arduino.ORDER_ATOMIC);
    var dropdown_size = block.getFieldValue('size');
    var dropdown_pixel = block.getFieldValue('pixel');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_lcd12864_ks0108'] = '#include "mylib/lcd12864_ks0108.h"'
    var code = 'lcd12864_show_char_ks0108(' + value_x + ',' + value_y + ',' + value_chr + ',' + dropdown_size + ',' + dropdown_pixel + ');\n';
    return code;
};
Blockly.Arduino['lcd12864_clear_ks0108'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_lcd12864_ks0108'] = '#include "mylib/lcd12864_ks0108.h"'
    var code = 'lcd12864_clear_ks0108();//lcd12864_KS0108清屏\n';
    return code;
};
Blockly.Arduino['lcd12864_init_ks0108'] = function(block) {
    var value_rs = Blockly.Arduino.valueToCode(block, 'RS', Blockly.Arduino.ORDER_ATOMIC);
    var value_rw = Blockly.Arduino.valueToCode(block, 'RW', Blockly.Arduino.ORDER_ATOMIC);
    var value_e = Blockly.Arduino.valueToCode(block, 'E', Blockly.Arduino.ORDER_ATOMIC);
    var value_rst = Blockly.Arduino.valueToCode(block, 'RST', Blockly.Arduino.ORDER_ATOMIC);
    var value_cs1 = Blockly.Arduino.valueToCode(block, 'CS1', Blockly.Arduino.ORDER_ATOMIC);
    var value_cs2 = Blockly.Arduino.valueToCode(block, 'CS2', Blockly.Arduino.ORDER_ATOMIC);
    var value_data = Blockly.Arduino.valueToCode(block, 'DATA', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
      Blockly.Arduino.definitions_['include_lcd12864_ks0108'] = '#include "mylib/lcd12864_ks0108.h"'  

 Blockly.Arduino.definitions_['define_LCD12864_RS'] = '#define LCD12864_RS  ' + value_rs;

 var RS_port = value_rs.slice(0, 2);
 var RS_pin = 0x01 << value_rs.slice(3);
 if (RS_pin < 0x10) {
     RS_pin = "0x0" + RS_pin.toString(16);
  } else {
         RS_pin = "0x" + RS_pin.toString(16);
         }

    Blockly.Arduino.definitions_['define_LCD12864_RS_OUT'] = '#define LCD12864_RS_OUT {' + RS_port + 'M1&=~' + RS_pin + ';' + RS_port + 'M0&=~' + RS_pin + ';} //双向IO口';


 Blockly.Arduino.definitions_['define_LCD12864_RW'] = '#define LCD12864_RW  ' + value_rw;

 var RW_port = value_rw.slice(0, 2);
 var RW_pin = 0x01 << value_rw.slice(3);
 if (RW_pin < 0x10) {
     RW_pin = "0x0" + RW_pin.toString(16);
  } else {
         RW_pin = "0x" + RW_pin.toString(16);
         }

    Blockly.Arduino.definitions_['define_LCD12864_RW_OUT'] = '#define LCD12864_RW_OUT {' + RW_port + 'M1&=~' + RW_pin + ';' + RW_port + 'M0&=~' + RW_pin + ';} //双向IO口';

Blockly.Arduino.definitions_['define_LCD12864_EN'] = '#define LCD12864_EN  ' + value_e;

 var E_port = value_e.slice(0, 2);
 var E_pin = 0x01 << value_e.slice(3);
 if (E_pin < 0x10) {
     E_pin = "0x0" + E_pin.toString(16);
  } else {
         E_pin = "0x" + E_pin.toString(16);
         }

    Blockly.Arduino.definitions_['define_LCD12864_E_OUT'] = '#define LCD12864_E_OUT {' + E_port + 'M1&=~' + E_pin + ';' + E_port + 'M0&=~' + E_pin + ';} //双向IO口';
Blockly.Arduino.definitions_['define_LCD12864_RST'] = '#define LCD12864_RST  ' + value_rst;
 var RST_port = value_rst.slice(0, 2);
 var RST_pin = 0x01 << value_rst.slice(3);
 if (RST_pin < 0x10) {
     RST_pin = "0x0" + RST_pin.toString(16);
  } else {
         RST_pin = "0x" + RST_pin.toString(16);
         }
    Blockly.Arduino.definitions_['define_LCD12864_RST_OUT'] = '#define LCD12864_RST_OUT {' + RST_port + 'M1&=~' + RST_pin + ';' + RST_port + 'M0&=~' + RST_pin + ';} //双向IO口';
Blockly.Arduino.definitions_['define_LCD12864_CS1'] = '#define LCD12864_CS1  ' + value_cs1;
 var CS1_port = value_cs1.slice(0, 2);
 var CS1_pin = 0x01 << value_cs1.slice(3);
 if (CS1_pin < 0x10) {
     CS1_pin = "0x0" + CS1_pin.toString(16);
  } else {
         CS1_pin = "0x" + CS1_pin.toString(16);
         }
    Blockly.Arduino.definitions_['define_LCD12864_CS1_OUT'] = '#define LCD12864_CS1_OUT {' + CS1_port + 'M1&=~' + CS1_pin + ';' + CS1_port + 'M0&=~' + CS1_pin + ';} //双向IO口';
Blockly.Arduino.definitions_['define_LCD12864_CS2'] = '#define LCD12864_CS2  ' + value_cs2;

 var CS2_port = value_cs2.slice(0, 2);
 var CS2_pin = 0x01 << value_cs2.slice(3);
 if (CS2_pin < 0x10) {
     CS2_pin = "0x0" + CS2_pin.toString(16);
  } else {
         CS2_pin = "0x" + CS2_pin.toString(16);
         }
    Blockly.Arduino.definitions_['define_LCD12864_CS2_OUT'] = '#define LCD12864_CS2_OUT {' + CS2_port + 'M1&=~' + CS2_pin + ';' + CS2_port + 'M0&=~' + CS2_pin + ';} //双向IO口';
Blockly.Arduino.definitions_['define_LCD12864_DATA'] = '#define LCD12864_DATA  ' + value_data;
Blockly.Arduino.definitions_['define_LCD12864_DATA_OUT'] = '#define LCD12864_DATA_OUT {' + value_data + 'M1=0x00;' + value_data + 'M0=0x00;} //双向IO口';
    var code = 'lcd12864_init_ks0108();//lcd12864_ks0108初始化\n';
    return code;
};

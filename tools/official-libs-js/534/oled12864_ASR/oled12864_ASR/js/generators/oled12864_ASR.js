Blockly.Arduino['oled12864_bmp_hd'] = function(block) {
    var text_name = block.getFieldValue('NAME');
    // TODO: Assemble Arduino into code variable.
    var code = text_name;
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['oled12864_init_hd'] = function(block) {
    var value_sda = Blockly.Arduino.valueToCode(block, 'SDA', Blockly.Arduino.ORDER_ATOMIC);
    var value_scl = Blockly.Arduino.valueToCode(block, 'SCL', Blockly.Arduino.ORDER_ATOMIC);
    var value_addr = Blockly.Arduino.valueToCode(block, 'ADDR', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_SSD1306_OLED12864'] = '#include "' + 'myLib/SSD1306_OLED12864.h' + '"'
    Blockly.Arduino.definitions_['var_declare_' + 'SSD_OLED12864 '+'OLED12864' +'_' + value_sda +'_' + value_scl + ');\n'] = 'SSD_OLED12864 '+'OLED12864' +'(' + value_sda +',' + value_scl + ');\n'
    Blockly.Arduino.setups_['OLED12864_begin_' + value_addr  +''] = 'OLED12864.begin(' + value_addr  +');'
    return '';
};
Blockly.Arduino['oled12864_display_hd'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_SSD1306_OLED12864'] = '#include "' + 'myLib/SSD1306_OLED12864.h' + '"'
    var code = 'OLED12864.oled_display();//OLED更新显示\n';
    return code;
};
Blockly.Arduino['oled12864_clear_hd'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_SSD1306_OLED12864'] = '#include "' + 'myLib/SSD1306_OLED12864.h' + '"'
    var code = 'OLED12864.oled_clear();//OLED清屏\n';
    return code;
};
Blockly.Arduino['oled12864_show_char_hd'] = function(block) {
    var value_char = Blockly.Arduino.valueToCode(block, 'char', Blockly.Arduino.ORDER_ATOMIC);
    var value_x = Blockly.Arduino.valueToCode(block, 'x', Blockly.Arduino.ORDER_ATOMIC);
    var value_y = Blockly.Arduino.valueToCode(block, 'y', Blockly.Arduino.ORDER_ATOMIC);
    var dropdown_size = block.getFieldValue('size');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_SSD1306_OLED12864'] = '#include "' + 'myLib/SSD1306_OLED12864.h' + '"'
    Blockly.Arduino.definitions_['define_' + 'ASC2_' + dropdown_size] = '#define ' + 'ASC2_' + dropdown_size
    var code = 'OLED12864.oled_show_char(' + value_x + ',' + value_y + ',' + value_char + ',' + dropdown_size + ');\n';
    return code;
};
Blockly.Arduino['oled12864_show_string_hd'] = function(block) {
    var value_string = Blockly.Arduino.valueToCode(block, 'string', Blockly.Arduino.ORDER_ATOMIC);
    var value_x = Blockly.Arduino.valueToCode(block, 'x', Blockly.Arduino.ORDER_ATOMIC);
    var value_y = Blockly.Arduino.valueToCode(block, 'y', Blockly.Arduino.ORDER_ATOMIC);
    var dropdown_size = block.getFieldValue('size');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_SSD1306_OLED12864'] = '#include "' + 'myLib/SSD1306_OLED12864.h' + '"'
    Blockly.Arduino.definitions_['define_' + 'ASC2_' + dropdown_size] = '#define ' + 'ASC2_' + dropdown_size
    var code = 'OLED12864.oled_show_string(' + value_x + ',' + value_y + ',' + value_string  + ',' +dropdown_size + ');\n';
    return code;
};
Blockly.Arduino['oled12864_show_num_hd'] = function(block) {
    var value_num = Blockly.Arduino.valueToCode(block, 'num', Blockly.Arduino.ORDER_ATOMIC);
    var value_x = Blockly.Arduino.valueToCode(block, 'x', Blockly.Arduino.ORDER_ATOMIC);
    var value_y = Blockly.Arduino.valueToCode(block, 'y', Blockly.Arduino.ORDER_ATOMIC);
    var dropdown_size = block.getFieldValue('size');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_SSD1306_OLED12864'] = '#include "' + 'myLib/SSD1306_OLED12864.h' + '"'
    Blockly.Arduino.definitions_['define_' + 'ASC2_' + dropdown_size] = '#define ' + 'ASC2_' + dropdown_size
    var code = 'OLED12864.oled_show_num(' + value_x + ',' + value_y + ',' + value_num + ',' + dropdown_size + ');\n';
    return code;
};
Blockly.Arduino['oled12864_show_float_hd'] = function(block) {
    var value_num = Blockly.Arduino.valueToCode(block, 'num', Blockly.Arduino.ORDER_ATOMIC);
    var dropdown_precision = block.getFieldValue('precision');
    var value_x = Blockly.Arduino.valueToCode(block, 'x', Blockly.Arduino.ORDER_ATOMIC);
    var value_y = Blockly.Arduino.valueToCode(block, 'y', Blockly.Arduino.ORDER_ATOMIC);
    var dropdown_size = block.getFieldValue('size');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_SSD1306_OLED12864'] = '#include "' + 'myLib/SSD1306_OLED12864.h' + '"'
    Blockly.Arduino.definitions_['define_' + 'ASC2_' + dropdown_size] = '#define ' + 'ASC2_' + dropdown_size
    var code = 'OLED12864.oled_show_float(' + value_x + ',' + value_y + ',' + value_num + ',' + dropdown_precision  + ',' + dropdown_size + ');\n';
    return code;
};
Blockly.Arduino['oled12864_show_font_hd'] = function(block) {
    var value_string = Blockly.Arduino.valueToCode(block, 'string', Blockly.Arduino.ORDER_ATOMIC);
    var value_x = Blockly.Arduino.valueToCode(block, 'x', Blockly.Arduino.ORDER_ATOMIC);
    var value_y = Blockly.Arduino.valueToCode(block, 'y', Blockly.Arduino.ORDER_ATOMIC);
    var dropdown_size = block.getFieldValue('size');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_SSD1306_OLED12864'] = '#include "' + 'myLib/SSD1306_OLED12864.h' + '"'
    Blockly.Arduino.definitions_['define_' + 'ASC2_' + dropdown_size] = '#define ' + 'ASC2_' + dropdown_size
    var code = 'OLED12864.OLED12864_draw_hanzi_' + dropdown_size + '(' + value_string + ','+ value_x + ','+ value_y +');\n';
    return code;
};
Blockly.Arduino['oled12864_show_line_hd'] = function(block) {
    var dropdown_name = block.getFieldValue('NAME');
    var value_x0 = Blockly.Arduino.valueToCode(block, 'x0', Blockly.Arduino.ORDER_ATOMIC);
    var value_y0 = Blockly.Arduino.valueToCode(block, 'y0', Blockly.Arduino.ORDER_ATOMIC);
    var value_x1 = Blockly.Arduino.valueToCode(block, 'x1', Blockly.Arduino.ORDER_ATOMIC);
    var value_y1 = Blockly.Arduino.valueToCode(block, 'y1', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_SSD1306_OLED12864'] = '#include "' + 'myLib/SSD1306_OLED12864.h' + '"'
    var code = 'OLED12864.' + dropdown_name + '(' + value_x0 + ',' +  value_y0 + ',' + value_x1  + ',' + value_y1 + ','  +'1);\n';
    return code;
};
Blockly.Arduino['oled12864_show_circle_hd'] = function(block) {
    var dropdown_fill = block.getFieldValue('FILL');
    var value_x0 = Blockly.Arduino.valueToCode(block, 'x0', Blockly.Arduino.ORDER_ATOMIC);
    var value_y0 = Blockly.Arduino.valueToCode(block, 'y0', Blockly.Arduino.ORDER_ATOMIC);
    var value_r = Blockly.Arduino.valueToCode(block, 'r', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_SSD1306_OLED12864'] = '#include "' + 'myLib/SSD1306_OLED12864.h' + '"'
    var code = 'OLED12864.' + dropdown_fill + '(' + value_x0 + ',' +  value_y0 +','+ value_r +','+ '1);\n';
    return code;
};
Blockly.Arduino['oled12864_show_triangel_hd'] = function(block) {
    var dropdown_name = block.getFieldValue('NAME');
    var value_x0 = Blockly.Arduino.valueToCode(block, 'x0', Blockly.Arduino.ORDER_ATOMIC);
    var value_y0 = Blockly.Arduino.valueToCode(block, 'y0', Blockly.Arduino.ORDER_ATOMIC);
    var value_x1 = Blockly.Arduino.valueToCode(block, 'x1', Blockly.Arduino.ORDER_ATOMIC);
    var value_y1 = Blockly.Arduino.valueToCode(block, 'y1', Blockly.Arduino.ORDER_ATOMIC);
    var value_x2 = Blockly.Arduino.valueToCode(block, 'x2', Blockly.Arduino.ORDER_ATOMIC);
    var value_y2 = Blockly.Arduino.valueToCode(block, 'y2', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_SSD1306_OLED12864'] = '#include "' + 'myLib/SSD1306_OLED12864.h' + '"'
    var code = 'OLED12864.' + dropdown_name + '(' + value_x0 + ',' +  value_y0 + ',' + value_x1  + ',' + value_y1 + ',' + value_x2 + ',' +  value_y2  +','+'1);\n';
    return code;
};
Blockly.Arduino['oled12864_show_bmp_hd'] = function(block) {
    var value_bmp = Blockly.Arduino.valueToCode(block, 'bmp', Blockly.Arduino.ORDER_ATOMIC);
    var value_x0 = Blockly.Arduino.valueToCode(block, 'x0', Blockly.Arduino.ORDER_ATOMIC);
    var value_y0 = Blockly.Arduino.valueToCode(block, 'y0', Blockly.Arduino.ORDER_ATOMIC);
    var value_x1 = Blockly.Arduino.valueToCode(block, 'x1', Blockly.Arduino.ORDER_ATOMIC);
    var value_y1 = Blockly.Arduino.valueToCode(block, 'y1', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_SSD1306_OLED12864'] = '#include "' + 'myLib/SSD1306_OLED12864.h' + '"'
    var code = 'OLED12864.show_picture(' + value_x0 + ',' +  value_y0 + ',' + value_x1  + ',' + value_y1 +',' +value_bmp  +');\n';
    return code;
};

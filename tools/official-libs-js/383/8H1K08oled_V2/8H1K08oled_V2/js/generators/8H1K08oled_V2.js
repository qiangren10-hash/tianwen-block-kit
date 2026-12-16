Blockly.Arduino['stc8h1k08oled_init'] = function(block) {
    var value_scl = Blockly.Arduino.valueToCode(block, 'scl', Blockly.Arduino.ORDER_ATOMIC);
    var value_sda = Blockly.Arduino.valueToCode(block, 'sda', Blockly.Arduino.ORDER_ATOMIC);
    var value_arrd = Blockly.Arduino.valueToCode(block, 'arrd', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'mylib_SZSOLED_V2'] = '#include "' + 'mylib/SZSOLED_V2.h' + '"'
    Blockly.Arduino.definitions_['define_' + 'SOFTIIC_SCL ' + value_scl] = '#define ' + 'SOFTIIC_SCL ' + value_scl
    var value_scl_port = value_scl.slice(0, 2);
    var value_scl_pin = 0x01 << value_scl.slice(3);
    if (value_scl_pin < 0x10) {
        value_scl_pin = '0x0' + value_scl_pin.toString(16);
    } else {
        value_scl_pin = '0x' + value_scl_pin.toString(16);
    }
    Blockly.Arduino.definitions_['define_SOFTIIC_SCL_OUT'] = '#define SOFTIIC_SCL_OUT {' + value_scl_port + 'M1|=' + value_scl_pin + ';' + value_scl_port + 'M0|=' + value_scl_pin + ';} //' + value_scl + '开漏输出'
    Blockly.Arduino.definitions_['define_' + 'SOFTIIC_SDA ' + value_sda] = '#define ' + 'SOFTIIC_SDA ' + value_sda
    var value_sda_port = value_sda.slice(0, 2);
    var value_sda_pin = 0x01 << value_sda.slice(3);
    if (value_sda_pin < 0x10) {
        value_sda_pin = '0x0' + value_sda_pin.toString(16);
    } else {
        value_sda_pin = '0x' + value_sda_pin.toString(16);
    }
    Blockly.Arduino.definitions_['define_SOFTIIC_SDA_IN'] = '#define SOFTIIC_SDA_IN {' + value_sda_port + 'M1|=' + value_sda_pin + ';' + value_sda_port + 'M0&=~' + value_sda_pin + ';} //' + value_sda + '高阻输入'
    Blockly.Arduino.definitions_['define_SOFTIIC_SDA_OUT'] = '#define SOFTIIC_SDA_OUT {' + value_sda_port + 'M1|=' + value_sda_pin + ';' + value_sda_port + 'M0|=' + value_sda_pin + ';} //' + value_sda + '开漏输出'
    Blockly.Arduino.definitions_['define_' + 'OLED_ADDR ' + value_arrd] = '#define ' + 'OLED_ADDR ' + value_arrd
    var code = 'oled_init();//OLED初始化\n';
    return code;
};
Blockly.Arduino['stc8h1k08oled_display'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'mylib_SZSOLED_V2'] = '#include "' + 'mylib/SZSOLED_V2.h' + '"'
    var code = 'oled_display();//OLED更新显示\n';
    return code;
};
Blockly.Arduino['stc8h1k08oled_clear'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'mylib_SZSOLED_V2'] = '#include "' + 'mylib/SZSOLED_V2.h' + '"'
    var code = 'oled_clear();//OLED清屏\n';
    return code;
};
Blockly.Arduino['stc8h1k08oled_show_char'] = function(block) {
    var value_char = Blockly.Arduino.valueToCode(block, 'char', Blockly.Arduino.ORDER_ATOMIC);
    var value_x = Blockly.Arduino.valueToCode(block, 'x', Blockly.Arduino.ORDER_ATOMIC);
    var value_y = Blockly.Arduino.valueToCode(block, 'y', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'mylib_SZSOLED_V2'] = '#include "' + 'mylib/SZSOLED_V2.h' + '"'
    var code = 'oled_show_char(' + value_x + ',' + value_y + ',' + value_char + ');//显示字符\n';
    return code;
};
Blockly.Arduino['stc8h1k08oled_show_string'] = function(block) {
    var value_string = Blockly.Arduino.valueToCode(block, 'string', Blockly.Arduino.ORDER_ATOMIC);
    var value_x = Blockly.Arduino.valueToCode(block, 'x', Blockly.Arduino.ORDER_ATOMIC);
    var value_y = Blockly.Arduino.valueToCode(block, 'y', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'mylib_SZSOLED_V2'] = '#include "' + 'mylib/SZSOLED_V2.h' + '"'
    var code = 'oled_show_string(' + value_x + ',' + value_y + ',' + value_string + ');//显示字符串\n';
    return code;
};
Blockly.Arduino['stc8h1k08oled_show_num'] = function(block) {
    var value_num = Blockly.Arduino.valueToCode(block, 'num', Blockly.Arduino.ORDER_ATOMIC);
    var value_x = Blockly.Arduino.valueToCode(block, 'x', Blockly.Arduino.ORDER_ATOMIC);
    var value_y = Blockly.Arduino.valueToCode(block, 'y', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'mylib_SZSOLED_V2'] = '#include "' + 'mylib/SZSOLED_V2.h' + '"'
    var code = 'oled_show_num(' + value_x + ',' + value_y + ',' + value_num + ');//显示数字\n';
    return code;
};
Blockly.Arduino['stc8h1k08oled_show_hz'] = function(block) {
    var value_str = Blockly.Arduino.valueToCode(block, 'str', Blockly.Arduino.ORDER_ATOMIC);
    var value_x = Blockly.Arduino.valueToCode(block, 'x', Blockly.Arduino.ORDER_ATOMIC);
    var value_y = Blockly.Arduino.valueToCode(block, 'y', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'mylib_SZSOLED_V2'] = '#include "' + 'mylib/SZSOLED_V2.h' + '"'
    var code = 'oled_show_font12(' + value_str + ',' + value_x + ',' + value_y + ');//显示汉字\n';
    return code;
};
Blockly.Arduino['stc8h1k08oled_show_xd'] = function(block) {
    var value_x1 = Blockly.Arduino.valueToCode(block, 'x1', Blockly.Arduino.ORDER_ATOMIC);
    var value_y1 = Blockly.Arduino.valueToCode(block, 'y1', Blockly.Arduino.ORDER_ATOMIC);
    var value_x2 = Blockly.Arduino.valueToCode(block, 'x2', Blockly.Arduino.ORDER_ATOMIC);
    var value_y2 = Blockly.Arduino.valueToCode(block, 'y2', Blockly.Arduino.ORDER_ATOMIC);
    var dropdown_lm = block.getFieldValue('lm');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'mylib_SZSOLED_V2'] = '#include "' + 'mylib/SZSOLED_V2.h' + '"'
    var code = 'oled_show_line(' + value_x1 + ',' + value_y1 + ',' + value_x2 + ',' + value_y2 + ',' + dropdown_lm + ');//绘制线段\n';
    return code;
};
Blockly.Arduino['stc8h1k08oled_show_jx'] = function(block) {
    var value_x1 = Blockly.Arduino.valueToCode(block, 'x1', Blockly.Arduino.ORDER_ATOMIC);
    var value_y1 = Blockly.Arduino.valueToCode(block, 'y1', Blockly.Arduino.ORDER_ATOMIC);
    var value_x2 = Blockly.Arduino.valueToCode(block, 'x2', Blockly.Arduino.ORDER_ATOMIC);
    var value_y2 = Blockly.Arduino.valueToCode(block, 'y2', Blockly.Arduino.ORDER_ATOMIC);
    var dropdown_name = block.getFieldValue('name');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'mylib_SZSOLED_V2'] = '#include "' + 'mylib/SZSOLED_V2.h' + '"'
    var code = 'oled_show_rectangle(' + value_x1 + ',' + value_y1 + ',' + value_x2 + ',' + value_y2 + ',' + dropdown_name + ');//绘制矩形\n';
    return code;
};

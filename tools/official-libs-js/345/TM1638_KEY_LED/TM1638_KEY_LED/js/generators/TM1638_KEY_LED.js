Blockly.Arduino['stc8_tm1638brightness'] = function(block) {
    var value_brightness = Blockly.Arduino.valueToCode(block, 'brightness', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = 'TM1638brightness(' + value_brightness + ');' + '\n';
    return code;
};
Blockly.Arduino['stc8_tm1638write_all_led'] = function(block) {
    var value_flag = Blockly.Arduino.valueToCode(block, 'flag', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = "TM1638write_all_LED(" + value_flag + ");" + "\n";
    return code;
};
Blockly.Arduino['stc8_tm1638read_key'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    var code = 'TM1638read_key()';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['stc8_tm1638display_time'] = function(block) {
    var value_hour = Blockly.Arduino.valueToCode(block, 'hour', Blockly.Arduino.ORDER_ATOMIC);
    var value_inutem = Blockly.Arduino.valueToCode(block, 'inutem', Blockly.Arduino.ORDER_ATOMIC);
    var value_second = Blockly.Arduino.valueToCode(block, 'second', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = "TM1638display_time(" + value_hour + "," + value_inutem + "," + value_second + ");" + "\n";
    return code;
};
Blockly.Arduino['stc8_tm1638display_float'] = function(block) {
    var value_mun = Blockly.Arduino.valueToCode(block, 'mun', Blockly.Arduino.ORDER_ATOMIC);
    var value_precision = Blockly.Arduino.valueToCode(block, 'precision', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = "TM1638display_float(" + value_mun + "," + value_precision + ");" + "\n";
    return code;
};
Blockly.Arduino['stc8_tm1638display_num'] = function(block) {
    var value_num = Blockly.Arduino.valueToCode(block, 'num', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = "TM1638display_num(" + value_num + ");" + "\n";
    return code;
};
Blockly.Arduino['stc8_tm1638display_bit'] = function(block) {
    var value_digits = Blockly.Arduino.valueToCode(block, 'digits', Blockly.Arduino.ORDER_ATOMIC);
    var value_num = Blockly.Arduino.valueToCode(block, 'num', Blockly.Arduino.ORDER_ATOMIC);
    var value_point1 = Blockly.Arduino.valueToCode(block, 'point1', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = "TM1638display_bit(" + value_num + "," + value_digits + "-1," + value_point1 + ");//在指定位显示数字" + "\n";
    return code;
};
Blockly.Arduino['stc8_tm1638clear'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    var code = "TM1638clear();" + "\n";
    return code;
};
Blockly.Arduino['stc8_tm1638begin'] = function(block) {
    var value_stb = Blockly.Arduino.valueToCode(block, 'STB', Blockly.Arduino.ORDER_ATOMIC);
    var value_clk = Blockly.Arduino.valueToCode(block, 'CLK', Blockly.Arduino.ORDER_ATOMIC);
    var value_dio = Blockly.Arduino.valueToCode(block, 'DIO', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['define_' + "TM1638_STB  " + value_stb] = '#define ' + "TM1638_STB  " + value_stb
    var value_stb_port = value_stb.slice(0, 2);
    var value_stb_pin = 0x01 << value_stb.slice(3);
    if (value_stb_pin < 0x10) {
        value_stb_pin = "0x0" + value_stb_pin.toString(16);
    } else {
        value_stb_pin = "0x" + value_stb_pin.toString(16);
    }
    Blockly.Arduino.definitions_['define_TM1638_STB_OUT '] = '#define TM1638_STB_OUT  {' + value_stb_port + 'M1&=~' + value_stb_pin + ';' + value_stb_port + 'M0|=' + value_stb_pin + ';} //value_stb推挽输出'
    Blockly.Arduino.definitions_['define_' + "TM1638_CLK  " + value_clk] = '#define ' + "TM1638_CLK  " + value_clk
    var value_clk_port = value_clk.slice(0, 2);
    var value_clk_pin = 0x01 << value_clk.slice(3);
    if (value_clk_pin < 0x10) {
        value_clk_pin = "0x0" + value_clk_pin.toString(16);
    } else {
        value_clk_pin = "0x" + value_clk_pin.toString(16);
    }
    Blockly.Arduino.definitions_['define_TM1638_CLK_OUT'] = '#define TM1638_CLK_OUT {' + value_clk_port + 'M1&=~' + value_clk_pin + ';' + value_clk_port + 'M0|=' + value_clk_pin + ';} //value_clk推挽输出'
    Blockly.Arduino.definitions_['define_' + "TM1638_DIO  " + value_dio] = '#define ' + "TM1638_DIO  " + value_dio
    var value_dio_port = value_dio.slice(0, 2);
    var value_dio_pin = 0x01 << value_dio.slice(3);
    if (value_dio_pin < 0x10) {
        value_dio_pin = "0x0" + value_dio_pin.toString(16);
    } else {
        value_dio_pin = "0x" + value_dio_pin.toString(16);
    }
    Blockly.Arduino.definitions_['define_TM1638_DIO_IN'] = '#define TM1638_DIO_IN {' + value_dio_port + 'M1|=' + value_dio_pin + ';' + value_dio_port + 'M0&=~' + value_dio_pin + ';} //value_dio高阻输入'
    Blockly.Arduino.definitions_['define_TM1638_DIO_OUT'] = '#define TM1638_DIO_OUT {' + value_dio_port + 'M1|=' + value_dio_pin + ';' + value_dio_port + 'M0|=' + value_dio_pin + ';} //value_dio开漏输出'
    Blockly.Arduino.definitions_['include_' + "mylib/STC8H_TM1638.h"] = '#include "' + "mylib/STC8H_TM1638.h" + '"'
    Blockly.Arduino.setups_["TM1638begin();"] = "TM1638begin();"
    return '';
};
Blockly.Arduino['stc8_tm1638_red_key'] = function(block) {
    var value_key = Blockly.Arduino.valueToCode(block, 'key', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = 'read_zuhe_key(' + value_key + '-1)';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['stc8_tm1638_mun'] = function(block) {
    var dropdown_name = block.getFieldValue('NAME');
    // TODO: Assemble Arduino into code variable.
    var code = dropdown_name;
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};

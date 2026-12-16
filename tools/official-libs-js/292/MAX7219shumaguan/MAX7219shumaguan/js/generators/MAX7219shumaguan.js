Blockly.Arduino['max7219_time2'] = function(block) {
    var value_hour = Blockly.Arduino.valueToCode(block, 'hour', Blockly.Arduino.ORDER_ATOMIC);
    var value_minute = Blockly.Arduino.valueToCode(block, 'minute', Blockly.Arduino.ORDER_ATOMIC);
    var value_second = Blockly.Arduino.valueToCode(block, 'second', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = "MAX7219_time2(" + value_hour + "," + value_minute + "," + value_second + ");" + "\n";
    return code;
};
Blockly.Arduino['max7219_float'] = function(block) {
    var value_num = Blockly.Arduino.valueToCode(block, 'num', Blockly.Arduino.ORDER_ATOMIC);
    var dropdown_precision = block.getFieldValue('precision');
    // TODO: Assemble Arduino into code variable.
    var code = "MAX7219_float(" + value_num + "," + dropdown_precision + ");" + "\n";
    return code;
};
Blockly.Arduino['qingchu'] = function(block) {
    var value_qing = Blockly.Arduino.valueToCode(block, 'qing', Blockly.Arduino.ORDER_ATOMIC);
    var value_chu = Blockly.Arduino.valueToCode(block, 'chu', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = "qingchu(" + value_chu + "," + value_qing + ");" + "\n";
    return code;
};
Blockly.Arduino['smg_display_num'] = function(block) {
    var value_num = Blockly.Arduino.valueToCode(block, 'num', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = "smg_display_num(" + value_num + ");" + "\n";
    return code;
};
Blockly.Arduino['liangdu'] = function(block) {
    var dropdown_liangdu = block.getFieldValue('liangdu');
    // TODO: Assemble Arduino into code variable.
    var code = "liangdu(" + dropdown_liangdu + ");" + "\n";
    return code;
};
Blockly.Arduino['write_max7219'] = function(block) {
    var value_address = Blockly.Arduino.valueToCode(block, 'address', Blockly.Arduino.ORDER_ATOMIC);
    var value_dat = Blockly.Arduino.valueToCode(block, 'dat', Blockly.Arduino.ORDER_ATOMIC);
    var value_point = Blockly.Arduino.valueToCode(block, 'point', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = "Write_wei_Max7219(" + value_address + "," + value_dat + "," + value_point + ");" + "\n";
    return code;
};
Blockly.Arduino['init_max7219'] = function(block) {
    var value_clk = Blockly.Arduino.valueToCode(block, 'CLK', Blockly.Arduino.ORDER_ATOMIC);
    var value_cs = Blockly.Arduino.valueToCode(block, 'CS', Blockly.Arduino.ORDER_ATOMIC);
    var value_din = Blockly.Arduino.valueToCode(block, 'DIN', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['define_' + "Max7219_pinCLK  " + value_clk] = '#define ' + "Max7219_pinCLK  " + value_clk
    var value_clk_port = value_clk.slice(0, 2);
    var value_clk_pin = 0x01 << value_clk.slice(3);
    if (value_clk_pin < 0x10) {
        value_clk_pin = "0x0" + value_clk_pin.toString(16);
    } else {
        value_clk_pin = "0x" + value_clk_pin.toString(16);
    }
    Blockly.Arduino.definitions_['define_Max7219_pinCLK_MODE'] = '#define Max7219_pinCLK_MODE {' + value_clk_port + 'M1&=~' + value_clk_pin + ';' + value_clk_port + 'M0|=' + value_clk_pin + ';} //value_clk推挽输出'
    Blockly.Arduino.definitions_['define_' + "Max7219_pinCS  " + value_cs] = '#define ' + "Max7219_pinCS  " + value_cs
    var value_cs_port = value_cs.slice(0, 2);
    var value_cs_pin = 0x01 << value_cs.slice(3);
    if (value_cs_pin < 0x10) {
        value_cs_pin = "0x0" + value_cs_pin.toString(16);
    } else {
        value_cs_pin = "0x" + value_cs_pin.toString(16);
    }
    Blockly.Arduino.definitions_['define_Max7219_pinCS_MODE'] = '#define Max7219_pinCS_MODE {' + value_cs_port + 'M1&=~' + value_cs_pin + ';' + value_cs_port + 'M0|=' + value_cs_pin + ';} //value_cs推挽输出'
    Blockly.Arduino.definitions_['define_' + "Max7219_pinDIN  " + value_din] = '#define ' + "Max7219_pinDIN  " + value_din
    var value_din_port = value_din.slice(0, 2);
    var value_din_pin = 0x01 << value_din.slice(3);
    if (value_din_pin < 0x10) {
        value_din_pin = "0x0" + value_din_pin.toString(16);
    } else {
        value_din_pin = "0x" + value_din_pin.toString(16);
    }
    Blockly.Arduino.definitions_['define_Max7219_pinDIN_MODE'] = '#define Max7219_pinDIN_MODE {' + value_din_port + 'M1&=~' + value_din_pin + ';' + value_din_port + 'M0|=' + value_din_pin + ';} //value_din推挽输出'
    Blockly.Arduino.setups_["Init_MAX7219();"] = "Init_MAX7219();"
    Blockly.Arduino.definitions_['include_' + "mylib/max7219.h"] = '#include "' + "mylib/max7219.h" + '"'
    return '';
};
Blockly.Arduino['max7219_time1'] = function(block) {
    var value_hour = Blockly.Arduino.valueToCode(block, 'hour', Blockly.Arduino.ORDER_ATOMIC);
    var value_minute = Blockly.Arduino.valueToCode(block, 'minute', Blockly.Arduino.ORDER_ATOMIC);
    var value_second = Blockly.Arduino.valueToCode(block, 'second', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = "MAX7219_time2(" + value_hour + "," + value_minute + "," + value_second + ");" + "\n";
    return code;
};

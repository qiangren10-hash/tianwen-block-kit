Blockly.Arduino['hc595smgint'] = function(block) {
    var value_dio = Blockly.Arduino.valueToCode(block, 'DIO', Blockly.Arduino.ORDER_ATOMIC);
    var value_rck = Blockly.Arduino.valueToCode(block, 'RCK', Blockly.Arduino.ORDER_ATOMIC);
    var value_sck = Blockly.Arduino.valueToCode(block, 'SCK', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['define_' + "WEI595_DS " + value_dio] = '#define ' + "WEI595_DS " + value_dio
    var value_dio_port = value_dio.slice(0, 2);
    var value_dio_pin = 0x01 << value_dio.slice(3);
    if (value_dio_pin < 0x10) {
        value_dio_pin = "0x0" + value_dio_pin.toString(16);
    } else {
        value_dio_pin = "0x" + value_dio_pin.toString(16);
    }
    Blockly.Arduino.definitions_['define_WEI595_DS_MODE '] = '#define WEI595_DS_MODE  {' + value_dio_port + 'M1&=~' + value_dio_pin + ';' + value_dio_port + 'M0|=' + value_dio_pin + ';} //' + value_dio + '推挽输出'
    Blockly.Arduino.definitions_['define_' + "WEI595_STCP " + value_rck] = '#define ' + "WEI595_STCP " + value_rck
    var value_rck_port = value_rck.slice(0, 2);
    var value_rck_pin = 0x01 << value_rck.slice(3);
    if (value_rck_pin < 0x10) {
        value_rck_pin = "0x0" + value_rck_pin.toString(16);
    } else {
        value_rck_pin = "0x" + value_rck_pin.toString(16);
    }
    Blockly.Arduino.definitions_['define_WEI595_STCP_MODE '] = '#define WEI595_STCP_MODE  {' + value_rck_port + 'M1&=~' + value_rck_pin + ';' + value_rck_port + 'M0|=' + value_rck_pin + ';} //' + value_rck + '推挽输出'
    Blockly.Arduino.definitions_['define_' + "WEI595_SHCP " + value_sck] = '#define ' + "WEI595_SHCP " + value_sck
    var value_sck_port = value_sck.slice(0, 2);
    var value_sck_pin = 0x01 << value_sck.slice(3);
    if (value_sck_pin < 0x10) {
        value_sck_pin = "0x0" + value_sck_pin.toString(16);
    } else {
        value_sck_pin = "0x" + value_sck_pin.toString(16);
    }
    Blockly.Arduino.definitions_['define_WEI595_SHCP_MODE '] = '#define WEI595_SHCP_MODE  {' + value_sck_port + 'M1&=~' + value_sck_pin + ';' + value_sck_port + 'M0|=' + value_sck_pin + ';} //' + value_sck + '推挽输出'
    Blockly.Arduino.definitions_['include_' + "mylib/hc595_shumaguan.h"] = '#include "' + "mylib/hc595_shumaguan.h" + '"'
    Blockly.Arduino.setups_["WEI595_init(); //595初始化"] = "WEI595_init(); //595初始化"
    return '';
};
Blockly.Arduino['hc595_nix_scan_callback'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    var code = "nix_scan_callback();" + "\n";
    return code;
};
Blockly.Arduino['hc595_nix_display_num'] = function(block) {
    var value_num = Blockly.Arduino.valueToCode(block, 'num', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = "nix_display_num(" + value_num + ");//显示整数" + "\n";
    return code;
};
Blockly.Arduino['hc595_nix_display_float'] = function(block) {
    var value_num = Blockly.Arduino.valueToCode(block, 'num', Blockly.Arduino.ORDER_ATOMIC);
    var value_precision = Blockly.Arduino.valueToCode(block, 'precision', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = "nix_display_float(" + value_num + "," + value_precision + "); //数码管显示浮点数." + "\n";
    return code;
};
Blockly.Arduino['hc595_time2'] = function(block) {
    var value_hour = Blockly.Arduino.valueToCode(block, 'hour', Blockly.Arduino.ORDER_ATOMIC);
    var value_minute = Blockly.Arduino.valueToCode(block, 'minute', Blockly.Arduino.ORDER_ATOMIC);
    var value_second = Blockly.Arduino.valueToCode(block, 'second', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = " nix_display_time2(" + value_hour + "," + value_minute + "," + value_second + "); //HC595数码管显示时间" + "\n";
    return code;
};
Blockly.Arduino['hc595_time1'] = function(block) {
    var value_hour = Blockly.Arduino.valueToCode(block, 'hour', Blockly.Arduino.ORDER_ATOMIC);
    var value_minute = Blockly.Arduino.valueToCode(block, 'minute', Blockly.Arduino.ORDER_ATOMIC);
    var value_second = Blockly.Arduino.valueToCode(block, 'second', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = " nix_display_time2(" + value_hour + "," + value_minute + "," + value_second + "); //HC595数码管显示时间" + "\n";
    return code;
};
Blockly.Arduino['hc595_clear'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    var code = "nix_display_clear(); //HC595数码管数码管清屏" + "\n";
    return code;
};
Blockly.Arduino['hc595_display_bit'] = function(block) {
    var value_nbit = Blockly.Arduino.valueToCode(block, 'nbit', Blockly.Arduino.ORDER_ATOMIC);
    var value_dat = Blockly.Arduino.valueToCode(block, 'dat', Blockly.Arduino.ORDER_ATOMIC);
    var dropdown_point = block.getFieldValue('point');
    // TODO: Assemble Arduino into code variable.
    var code = "nix_display_bit(" + value_nbit + "," + value_dat + "," + dropdown_point + ");" + "\n";
    return code;
};
Blockly.Arduino['hc595_clear_bit'] = function(block) {
    var value_nbit = Blockly.Arduino.valueToCode(block, 'nbit', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = "nix_display_clear_bit(" + value_nbit + ");" + "\n";
    return code;
};

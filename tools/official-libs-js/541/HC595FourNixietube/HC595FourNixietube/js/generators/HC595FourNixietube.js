Blockly.Arduino['led4_display'] = function(block) {
    var value_one = Blockly.Arduino.valueToCode(block, 'one', Blockly.Arduino.ORDER_ATOMIC);
    var value_tow = Blockly.Arduino.valueToCode(block, 'tow', Blockly.Arduino.ORDER_ATOMIC);
    var value_three = Blockly.Arduino.valueToCode(block, 'three', Blockly.Arduino.ORDER_ATOMIC);
    var value_four = Blockly.Arduino.valueToCode(block, 'four', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = 'LED4_Display (' + value_one + ',' + value_tow + ',' + value_three + ',' + value_four + ');' + '\n';
    return code;
};
Blockly.Arduino['init_hc595'] = function(block) {
    var value_dio = Blockly.Arduino.valueToCode(block, 'DIO', Blockly.Arduino.ORDER_ATOMIC);
    var value_rck = Blockly.Arduino.valueToCode(block, 'RCK', Blockly.Arduino.ORDER_ATOMIC);
    var value_sck = Blockly.Arduino.valueToCode(block, 'SCK', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['define_' + 'DIO' + value_dio] = '#define ' + 'DIO' + value_dio
    var value_dio_port = value_dio.slice(0, 2);
    var value_dio_pin = 0x01 << value_dio.slice(3);
    if (value_dio_pin < 0x10) {
        value_dio_pin = '0x0' + value_dio_pin.toString(16);
    } else {
        value_dio_pin = '0x' + value_dio_pin.toString(16);
    }
    Blockly.Arduino.definitions_['define_DIO_MODE'] = '#define DIO_MODE {' + value_dio_port + 'M1&=~' + value_dio_pin + ';' + value_dio_port + 'M0|=' + value_dio_pin + ';} //' + value_dio + '推挽输出'
    Blockly.Arduino.definitions_['define_' + 'RCK' + value_rck] = '#define ' + 'RCK' + value_rck
    var value_rck_port = value_rck.slice(0, 2);
    var value_rck_pin = 0x01 << value_rck.slice(3);
    if (value_rck_pin < 0x10) {
        value_rck_pin = '0x0' + value_rck_pin.toString(16);
    } else {
        value_rck_pin = '0x' + value_rck_pin.toString(16);
    }
    Blockly.Arduino.definitions_['define_RCK_MODE'] = '#define RCK_MODE {' + value_rck_port + 'M1&=~' + value_rck_pin + ';' + value_rck_port + 'M0|=' + value_rck_pin + ';} //' + value_rck + '推挽输出'
    Blockly.Arduino.definitions_['define_' + 'SCK' + value_sck] = '#define ' + 'SCK' + value_sck
    var value_sck_port = value_sck.slice(0, 2);
    var value_sck_pin = 0x01 << value_sck.slice(3);
    if (value_sck_pin < 0x10) {
        value_sck_pin = '0x0' + value_sck_pin.toString(16);
    } else {
        value_sck_pin = '0x' + value_sck_pin.toString(16);
    }
    Blockly.Arduino.definitions_['define_SCK_MODE'] = '#define SCK_MODE {' + value_sck_port + 'M1&=~' + value_sck_pin + ';' + value_sck_port + 'M0|=' + value_sck_pin + ';} //' + value_sck + '推挽输出'
    Blockly.Arduino.setups_['Init_HC595'] = 'Init_HC595();'
    Blockly.Arduino.definitions_['include_' + 'mylib_HC595'] = '#include "' + 'mylib/HC595.h' + '"'
    return '';
};
Blockly.Arduino['led4_display2'] = function(block) {
    var value_data = Blockly.Arduino.valueToCode(block, 'data', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = 'LED4_Display2 (' + value_data + ');' + '\n';
    return code;
};

Blockly.Arduino['init_max7219_ym'] = function(block) {
    var dropdown_ym = block.getFieldValue('YM');
    // TODO: Assemble Arduino into code variable.
    var code = 'Init_MAX7219_YM(' + dropdown_ym + ');' + '\n';
    return code;
};
Blockly.Arduino['write_max7219_control'] = function(block) {
    var value_address1 = Blockly.Arduino.valueToCode(block, 'address1', Blockly.Arduino.ORDER_ATOMIC);
    var value_dat1 = Blockly.Arduino.valueToCode(block, 'dat1', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = 'Write_Max7219_Control(' + value_address1 + ',' + value_dat1 + ');' + '\n';
    return code;
};
Blockly.Arduino['write_max7219_start'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    var code = 'Write_Max7219_Start();' + '\n';
    return code;
};
Blockly.Arduino['init_max7219_dzx'] = function(block) {
    var value_max7219_pinclk = Blockly.Arduino.valueToCode(block, 'Max7219_pinCLK', Blockly.Arduino.ORDER_ATOMIC);
    var value_max7219_pincs = Blockly.Arduino.valueToCode(block, 'Max7219_pinCS', Blockly.Arduino.ORDER_ATOMIC);
    var value_max7219_pindin = Blockly.Arduino.valueToCode(block, 'Max7219_pinDIN', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['define_' + 'Max7219_pinCLK ' + value_max7219_pinclk] = '#define ' + 'Max7219_pinCLK ' + value_max7219_pinclk
    var value_max7219_pinclk_port = value_max7219_pinclk.slice(0, 2);
    var value_max7219_pinclk_pin = 0x01 << value_max7219_pinclk.slice(3);
    if (value_max7219_pinclk_pin < 0x10) {
        value_max7219_pinclk_pin = '0x0' + value_max7219_pinclk_pin.toString(16);
    } else {
        value_max7219_pinclk_pin = '0x' + value_max7219_pinclk_pin.toString(16);
    }
    Blockly.Arduino.definitions_['define_Max7219_pinCLK_MODE'] = '#define Max7219_pinCLK_MODE {' + value_max7219_pinclk_port + 'M1&=~' + value_max7219_pinclk_pin + ';' + value_max7219_pinclk_port + 'M0&=~' + value_max7219_pinclk_pin + ';} //' + value_max7219_pinclk + '双向IO口'
    Blockly.Arduino.definitions_['define_' + 'Max7219_pinCS ' + value_max7219_pincs] = '#define ' + 'Max7219_pinCS ' + value_max7219_pincs
    var value_max7219_pincs_port = value_max7219_pincs.slice(0, 2);
    var value_max7219_pincs_pin = 0x01 << value_max7219_pincs.slice(3);
    if (value_max7219_pincs_pin < 0x10) {
        value_max7219_pincs_pin = '0x0' + value_max7219_pincs_pin.toString(16);
    } else {
        value_max7219_pincs_pin = '0x' + value_max7219_pincs_pin.toString(16);
    }
    Blockly.Arduino.definitions_['define_Max7219_pinCS_MODE'] = '#define Max7219_pinCS_MODE {' + value_max7219_pincs_port + 'M1&=~' + value_max7219_pincs_pin + ';' + value_max7219_pincs_port + 'M0&=~' + value_max7219_pincs_pin + ';} //' + value_max7219_pincs + '双向IO口'
    Blockly.Arduino.definitions_['define_' + 'Max7219_pinDIN ' + value_max7219_pindin] = '#define ' + 'Max7219_pinDIN ' + value_max7219_pindin
    var value_max7219_pindin_port = value_max7219_pindin.slice(0, 2);
    var value_max7219_pindin_pin = 0x01 << value_max7219_pindin.slice(3);
    if (value_max7219_pindin_pin < 0x10) {
        value_max7219_pindin_pin = '0x0' + value_max7219_pindin_pin.toString(16);
    } else {
        value_max7219_pindin_pin = '0x' + value_max7219_pindin_pin.toString(16);
    }
    Blockly.Arduino.definitions_['define_Max7219_pinDIN_MODE'] = '#define Max7219_pinDIN_MODE {' + value_max7219_pindin_port + 'M1&=~' + value_max7219_pindin_pin + ';' + value_max7219_pindin_port + 'M0&=~' + value_max7219_pindin_pin + ';} //' + value_max7219_pindin + '双向IO口'
    Blockly.Arduino.definitions_['include_' + 'mylib_MAX7219_DZ.H'] = '#include "' + 'mylib/MAX7219_DZ.H' + '"'
    return '';
};
Blockly.Arduino['init_max7219_light'] = function(block) {
    var dropdown_light = block.getFieldValue('Light');
    // TODO: Assemble Arduino into code variable.
    var code = 'Init_MAX7219_Light(' + dropdown_light + ');' + '\n';
    return code;
};
Blockly.Arduino['init_max7219_scanlimit'] = function(block) {
    var dropdown_scanlimit = block.getFieldValue('ScanLimit');
    // TODO: Assemble Arduino into code variable.
    var code = 'Init_MAX7219_ScanLimit(' + dropdown_scanlimit + ');' + '\n';
    return code;
};
Blockly.Arduino['init_max7219_scanlimit2'] = function(block) {
    var dropdown_scanlimit = block.getFieldValue('ScanLimit');
    // TODO: Assemble Arduino into code variable.
    var code = 'Init_MAX7219_ScanLimit(' + dropdown_scanlimit + ');' + '\n';
    return code;
};
Blockly.Arduino['init_max7219_display'] = function(block) {
    var dropdown_display = block.getFieldValue('Display');
    // TODO: Assemble Arduino into code variable.
    var code = 'Init_MAX7219_Display(' + dropdown_display + ');' + '\n';
    return code;
};
Blockly.Arduino['write_max7219_end'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    var code = 'Write_Max7219_End();' + '\n';
    return code;
};

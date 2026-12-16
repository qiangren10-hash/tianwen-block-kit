Blockly.Arduino['joyrf_init'] = function(block) {
    var value_pin = Blockly.Arduino.valueToCode(block, 'PIN', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['define_BLUERF_SEND_PIN'] = '#define BLUERF_SEND_PIN ' + value_pin
    var value_pin_port = value_pin.slice(0, 2);
    var value_pin_pin = 0x01 << value_pin.slice(3);
    if (value_pin_pin < 0x10) {
        value_pin_pin = '0x0' + value_pin_pin.toString(16);
    } else {
        value_pin_pin = '0x' + value_pin_pin.toString(16);
    }
    Blockly.Arduino.definitions_['define_BLUERF_SEND_PIN_OUT'] = '#define BLUERF_SEND_PIN_OUT {' + value_pin_port + 'M1&=~' + value_pin_pin + ';' + value_pin_port + 'M0&=~' + value_pin_pin + ';} //' + value_pin + '双向IO口'
    Blockly.Arduino.definitions_['include_' + 'myLib_joyRF_timer0'] = '#include "' + 'myLib/joyRF_timer0.h' + '"'
    return '';
};
Blockly.Arduino['joyrf_1527_send'] = function(block) {
    var dropdown_nprotocol = block.getFieldValue('nProtocol');
    var value_address = Blockly.Arduino.valueToCode(block, 'address', Blockly.Arduino.ORDER_ATOMIC);
    var value_dat = Blockly.Arduino.valueToCode(block, 'dat', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_joyRF_timer0'] = '#include "' + 'myLib/joyRF_timer0.h' + '"'
    var code = 'rf1527_send('+dropdown_nprotocol+','+value_address+','+value_dat+');\n';
    return code;
};
Blockly.Arduino['joyrf_2262_send'] = function(block) {
    var dropdown_nprotocol = block.getFieldValue('nProtocol');
    var value_scodeword = Blockly.Arduino.valueToCode(block, 'sCodeWord', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_joyRF_timer0'] = '#include "' + 'myLib/joyRF_timer0.h' + '"'
    var code = 'rf2262_sendTriState('+dropdown_nprotocol+','+value_scodeword+');\n';
    return code;
};
Blockly.Arduino['joyrf_dooya_cmd'] = function(block) {
    var dropdown_cmd = block.getFieldValue('cmd');
    var value_address = Blockly.Arduino.valueToCode(block, 'address', Blockly.Arduino.ORDER_ATOMIC);
    var value_ch = Blockly.Arduino.valueToCode(block, 'ch', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_joyRF_timer0'] = '#include "' + 'myLib/joyRF_timer0.h' + '"'
    var code = 'dooya_'+dropdown_cmd+'('+value_address+','+value_ch+');\n';
    return code;
};
Blockly.Arduino['joyrf_matchcode'] = function(block) {
    var value_address = Blockly.Arduino.valueToCode(block, 'address', Blockly.Arduino.ORDER_ATOMIC);
    var value_ch = Blockly.Arduino.valueToCode(block, 'ch', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_joyRF_timer0'] = '#include "' + 'myLib/joyRF_timer0.h' + '"'
    var code = 'dooya_matchCode('+value_address+','+value_ch+');\n';
    return code;
};
Blockly.Arduino['joyrf_send_number'] = function(block) {
    var value_num = Blockly.Arduino.valueToCode(block, 'num', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['define_BLUERF_SEND_NUMBER'] = '#define BLUERF_SEND_NUMBER ' + value_num
    return '';
};

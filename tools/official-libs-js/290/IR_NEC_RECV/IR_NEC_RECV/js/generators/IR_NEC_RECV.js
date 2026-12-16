Blockly.Arduino['ir_recv_begin'] = function(block) {
    var value_pin = Blockly.Arduino.valueToCode(block, 'PIN', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var value_pin_port = value_pin.slice(0, 2);
    var value_pin_pin = 0x01 << value_pin.slice(3);
    if (value_pin_pin < 0x10) {
        value_pin_pin = "0x0" + value_pin_pin.toString(16);
    } else {
        value_pin_pin = "0x" + value_pin_pin.toString(16);
    }
    Blockly.Arduino.definitions_['define_IR_REC_PIN_MODE'] = '#define IR_REC_PIN_MODE {' + value_pin_port + 'M1&=~' + value_pin_pin + ';' + value_pin_port + 'M0&=~' + value_pin_pin + ';} //value_pin双向IO口'
    Blockly.Arduino.definitions_['define_' + "IR_REC_PIN  " + value_pin] = '#define ' + "IR_REC_PIN  " + value_pin
    Blockly.Arduino.definitions_['include_' + "ir_rx.h"] = '#include "' + "ir_rx.h" + '"'
    var code = "ir_rx_init();" + "\n";
    return code;
};
Blockly.Arduino['ir_recv_addr'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + "ir_rx.h"] = '#include "' + "ir_rx.h" + '"'
    var code = 'ir_rx_user_code()';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['ir_recv'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + "ir_rx.h"] = '#include "' + "ir_rx.h" + '"'
    var code = 'ir_rx_ircode()';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['ir_available'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + "ir_rx.h"] = '#include "' + "ir_rx.h" + '"'
    var code = 'ir_rx_available()';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['ir_recv_callback'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + "ir_rx.h"] = '#include "' + "ir_rx.h" + '"'
    var code = 'ir_rec_callback();\n';
    return code;
};

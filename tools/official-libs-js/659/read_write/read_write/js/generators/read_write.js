Blockly.Arduino['read'] = function(block) {
    var value_pin = Blockly.Arduino.valueToCode(block, 'pin', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var value_pin_port = value_pin.slice(0, 2);
    var value_pin_pin = 0x01 << value_pin.slice(3);
    if (value_pin_pin < 0x10) {
        value_pin_pin = '0x0' + value_pin_pin.toString(16);
    } else {
        value_pin_pin = '0x' + value_pin_pin.toString(16);
    }
    Blockly.Arduino.definitions_['define_pin'] = '#define pin {' + value_pin_port + 'M1|=' + value_pin_pin + ';' + value_pin_port + 'M0&=~' + value_pin_pin + ';} //' + value_pin + '高阻输入'
    var code = value_pin;
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['write'] = function(block) {
    var value_pin = Blockly.Arduino.valueToCode(block, 'pin', Blockly.Arduino.ORDER_ATOMIC);
    var value_val = Blockly.Arduino.valueToCode(block, 'val', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var value_val_port = value_val.slice(0, 2);
    var value_val_pin = 0x01 << value_val.slice(3);
    if (value_val_pin < 0x10) {
        value_val_pin = '0x0' + value_val_pin.toString(16);
    } else {
        value_val_pin = '0x' + value_val_pin.toString(16);
    }
    Blockly.Arduino.definitions_['define_pin'] = '#define pin {' + value_val_port + 'M1&=~' + value_val_pin + ';' + value_val_port + 'M0|=' + value_val_pin + ';} //' + value_val + '推挽输出'
    var code = value_pin + '=' + value_val + ';' + '\n';
    return code;
};

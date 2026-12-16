Blockly.Arduino['dmx512_init'] = function(block) {
    var value_rxd = Blockly.Arduino.valueToCode(block, 'rxd', Blockly.Arduino.ORDER_ATOMIC);
    var value_txd = Blockly.Arduino.valueToCode(block, 'txd', Blockly.Arduino.ORDER_ATOMIC);
    var value_band = Blockly.Arduino.valueToCode(block, 'band', Blockly.Arduino.ORDER_ATOMIC);
    var value_timer = Blockly.Arduino.valueToCode(block, 'timer', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['define_' + 'RXDPin'] = '#define ' + 'RXDPin'
    Blockly.Arduino.definitions_['define_' + 'TXDPin'] = '#define ' + 'TXDPin'
    Blockly.Arduino.definitions_['include_' + 'myLib_xxx'] = '#include "' + 'myLib/xxx.h' + '"'
    Blockly.Arduino.definitions_['var_declare_' + 'uint8_t global_value;'] = 'uint8_t global_value;'
    Blockly.Arduino.definitions_['var_declare_' + 'class_name myclass_' + value_rxd + '_' + value_rxd + ''] = 'class_name myclass_' + value_rxd + '(' + value_rxd + ');'
    Blockly.Arduino.setups_['myclass_' + value_rxd + '_init'] = 'myclass_' + value_rxd + '.init();'
    var code = 'myclass_' + value_rxd + '.write();' + '\n';
    return code;
};
Blockly.Arduino['fdde'] = function(block) {
    var value_pin = Blockly.Arduino.valueToCode(block, 'PIN', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['define_' + 'LED PA0'] = '#define ' + 'LED PA0'
    Blockly.Arduino.definitions_['include_' + 'myLib_xxx'] = '#include "' + 'myLib/xxx.h' + '"'
    Blockly.Arduino.definitions_['var_declare_' + 'uint8_t global_value;'] = 'uint8_t global_value;'
    Blockly.Arduino.definitions_['var_declare_' + 'class_name myclass_' + value_pin + '_' + value_pin + ''] = 'class_name myclass_' + value_pin + '(' + value_pin + ');'
    Blockly.Arduino.setups_['myclass_' + value_pin + '_init'] = 'myclass_' + value_pin + '.init();'
    var code = 'myclass_' + value_pin + '.write();' + '\n';
    return code;
};

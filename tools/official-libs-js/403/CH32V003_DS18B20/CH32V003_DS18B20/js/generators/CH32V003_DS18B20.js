Blockly.Arduino['ds18b20_read'] = function(block) {
    var value_pin = Blockly.Arduino.valueToCode(block, 'PIN', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_DS18B20'] = '#include "' + 'myLib/DS18B20.h' + '"'
    Blockly.Arduino.definitions_['var_declare_' + 'DS18B20 DS18B20_' + value_pin + '_' + value_pin + ''] = 'DS18B20 DS18B20_' + value_pin + '(' + value_pin + ');'
    var code = 'DS18B20_' + value_pin + '.read()';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};

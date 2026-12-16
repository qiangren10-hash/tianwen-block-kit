Blockly.Arduino['asr_ds18b20_init'] = function(block) {
    var value_pin = Blockly.Arduino.valueToCode(block, 'PIN', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib/asr_ds18b20'] = '#include "' + 'myLib/asr_ds18b20.h' + '"'
    Blockly.Arduino.definitions_['var_declare_' + 'DS18B20 DS18B20_' + value_pin + '_' + value_pin + ''] = 'DS18B20 DS18B20_' + value_pin + '(' + value_pin + ');'
    var code = 'DS18B20_' + value_pin + '.init();\n';
    return code;
};
Blockly.Arduino['asr_ds18b20_readtemperature'] = function(block) {
    var value_pin = Blockly.Arduino.valueToCode(block, 'PIN', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib/asr_ds18b20'] = '#include "' + 'myLib/asr_ds18b20.h' + '"'
    Blockly.Arduino.definitions_['var_declare_' + 'DS18B20 DS18B20_' + value_pin + '_' + value_pin + ''] = 'DS18B20 DS18B20_' + value_pin + '(' + value_pin + ');'
    var code = 'DS18B20_' + value_pin + '.read_temperature()';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};

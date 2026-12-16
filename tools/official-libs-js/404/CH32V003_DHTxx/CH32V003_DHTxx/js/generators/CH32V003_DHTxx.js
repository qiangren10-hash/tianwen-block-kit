Blockly.Arduino['dhtxx_init'] = function(block) {
    var dropdown_type = block.getFieldValue('type');
    var value_pin = Blockly.Arduino.valueToCode(block, 'PIN', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_DHTxx'] = '#include "' + 'myLib/DHTxx.h' + '"'
    Blockly.Arduino.definitions_['var_declare_' + 'DHTxx dht_' + value_pin + '_' + value_pin + '_ ' + dropdown_type + ''] = 'DHTxx dht_' + value_pin + '(' + value_pin + ', ' + dropdown_type + ');'
    return '';
};
Blockly.Arduino['dhtxx_readtemperature'] = function(block) {
    var dropdown_scale = block.getFieldValue('Scale');
    var value_pin = Blockly.Arduino.valueToCode(block, 'PIN', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_DHTxx'] = '#include "' + 'myLib/DHTxx.h' + '"'
    var code = 'dht_' + value_pin + '.readTemperature(' + dropdown_scale + ')';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['dhtxx_readhumidity'] = function(block) {
    var value_pin = Blockly.Arduino.valueToCode(block, 'PIN', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_DHTxx'] = '#include "' + 'myLib/DHTxx.h' + '"'
    var code = 'dht_' + value_pin + '.readHumidity()';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};

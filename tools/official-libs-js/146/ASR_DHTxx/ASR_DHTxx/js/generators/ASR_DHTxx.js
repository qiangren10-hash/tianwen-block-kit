Blockly.Arduino['asr_dhtxx_init'] = function(block) {
    var dropdown_type = block.getFieldValue('type');
    var value_pin = Blockly.Arduino.valueToCode(block, 'PIN', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_ASR_DHTxx'] = '#include "myLib/asr_dhtxx.h"';
    Blockly.Arduino.definitions_['declare_ASR_DHTxx'] = 'DHTxx asr_dht_' + value_pin + '(' + value_pin + ', ' + dropdown_type + ');'
    var code = 'asr_dht_'+value_pin+'.init();\n';
    return code;
};
Blockly.Arduino['asr_dhtxx_readtemperature'] = function(block) {
    var dropdown_scale = block.getFieldValue('Scale');
    var value_pin = Blockly.Arduino.valueToCode(block, 'PIN', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_ASR_DHTxx'] = '#include "myLib/asr_dhtxx.h"';
    var code = 'asr_dht_' + value_pin + '.read_temperature(' + dropdown_scale + ')';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['asr_dhtxx_readhumidity'] = function(block) {
    var value_pin = Blockly.Arduino.valueToCode(block, 'PIN', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_ASR_DHTxx'] = '#include "myLib/asr_dhtxx.h"';
    var code = 'asr_dht_' + value_pin + '.readHumidity()';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};

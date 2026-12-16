Blockly.Arduino['asr_hc595_init'] = function(block) {
    var value_si_pin = Blockly.Arduino.valueToCode(block, 'SI_PIN', Blockly.Arduino.ORDER_ATOMIC);
    var value_rck_pin = Blockly.Arduino.valueToCode(block, 'RCK_PIN', Blockly.Arduino.ORDER_ATOMIC);
    var value_sck_pin = Blockly.Arduino.valueToCode(block, 'SCK_PIN', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib/asr_hc595'] = '#include "' + 'myLib/asr_hc595.h' + '"'
    Blockly.Arduino.definitions_['var_declare_' + 'HC595' + ' hc595_' + value_si_pin + '_' + value_rck_pin + '_' + value_si_pin + '_' + value_rck_pin + '_' + value_sck_pin + ''] = 'HC595' + ' hc595_' + value_si_pin + '_' + value_rck_pin + '(' + value_si_pin + ',' + value_rck_pin + ',' + value_sck_pin + ');'
    var code = 'hc595_' + value_si_pin + '_' + value_rck_pin + '.begin();' + '\n';
    return code;
};
Blockly.Arduino['asr_hc595_send'] = function(block) {
    var value_si_pin = Blockly.Arduino.valueToCode(block, 'SI_PIN', Blockly.Arduino.ORDER_ATOMIC);
    var value_rck_pin = Blockly.Arduino.valueToCode(block, 'RCK_PIN', Blockly.Arduino.ORDER_ATOMIC);
    var value_sck_pin = Blockly.Arduino.valueToCode(block, 'SCK_PIN', Blockly.Arduino.ORDER_ATOMIC);
    var text_name = block.getFieldValue('NAME');
    var value_len = Blockly.Arduino.valueToCode(block, 'LEN', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib/asr_hc595'] = '#include "' + 'myLib/asr_hc595.h' + '"'
    Blockly.Arduino.definitions_['var_declare_' + 'HC595' + ' hc595_' + value_si_pin + '_' + value_rck_pin + '_' + value_si_pin + '_' + value_rck_pin + '_' + value_sck_pin + ''] = 'HC595' + ' hc595_' + value_si_pin + '_' + value_rck_pin + '(' + value_si_pin + ',' + value_rck_pin + ',' + value_sck_pin + ');'
    var code = 'hc595_' + value_si_pin + '_' + value_rck_pin + '.send_multi_byte(' + text_name + ',' + value_len + ');' + '\n';
    return code;
};

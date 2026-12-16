Blockly.Arduino['chv_hx711_read_count'] = function(block) {
    var value_sck = Blockly.Arduino.valueToCode(block, 'SCK', Blockly.Arduino.ORDER_ATOMIC);
    var value_dt = Blockly.Arduino.valueToCode(block, 'DT', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_CH32V_HX711'] = '#include "' + 'myLib/CH32V_HX711.h' + '"'
    Blockly.Arduino.definitions_['var_declare_' + 'HX711 hx711_' + value_sck + '_' + value_dt + '_' + value_sck + '_ ' + value_dt + ''] = 'HX711 hx711_' + value_sck + '_' + value_dt + '(' + value_sck + ', ' + value_dt + ');'
    Blockly.Arduino.setups_['hx711_' + value_sck + '_' + value_dt + '_begin'] = 'hx711_' + value_sck + '_' + value_dt + '.begin();'
    var code = 'hx711_' + value_sck + '_' + value_dt + '.read_count()';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};

Blockly.Arduino['bmp280_begin'] = function(block) {
    var dropdown_state = block.getFieldValue('state');
    var value_sda = Blockly.Arduino.valueToCode(block, 'SDA', Blockly.Arduino.ORDER_ATOMIC);
    var value_scl = Blockly.Arduino.valueToCode(block, 'SCL', Blockly.Arduino.ORDER_ATOMIC);
    var value_addr = Blockly.Arduino.valueToCode(block, 'ADDR', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_asr_bmp280'] = '#include "' + 'myLib/asr_bmp280.h' + '"'
    Blockly.Arduino.definitions_['var_declare_' + 'BMP280 bmp280_' + value_scl + value_sda + ';'] = 'BMP280 bmp280_' + value_scl + value_sda + ';'
    Blockly.Arduino.definitions_['define_' + 'bmp280_' + dropdown_state] = '#define ' + 'bmp280_' + dropdown_state
    Blockly.Arduino.setups_['bmp280_' + value_scl + value_sda + '_begin_' + value_sda + '_' + value_scl + '_' + value_addr + ''] = 'bmp280_' + value_scl + value_sda + '.begin(' + value_sda + ',' + value_scl + ',' + value_addr + ');'
    var code = 'bmp280_' + value_scl + value_sda + '.read' + dropdown_state + '()';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};

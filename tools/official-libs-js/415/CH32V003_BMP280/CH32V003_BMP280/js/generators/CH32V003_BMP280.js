Blockly.Arduino['bmp280_read'] = function(block) {
    var dropdown_state = block.getFieldValue('state');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_CH32V_BMP280'] = '#include "' + 'myLib/CH32V_BMP280.h' + '"'
    Blockly.Arduino.definitions_['var_declare_' + 'BMP280 bmp280;'] = 'BMP280 bmp280;'
    var code = 'bmp280.read' + dropdown_state + '()';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['bmp280_begin'] = function(block) {
    var value_sda = Blockly.Arduino.valueToCode(block, 'SDA', Blockly.Arduino.ORDER_ATOMIC);
    var value_scl = Blockly.Arduino.valueToCode(block, 'SCL', Blockly.Arduino.ORDER_ATOMIC);
    var value_addr = Blockly.Arduino.valueToCode(block, 'ADDR', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_CH32V_BMP280'] = '#include "' + 'myLib/CH32V_BMP280.h' + '"'
    Blockly.Arduino.definitions_['var_declare_' + 'BMP280 bmp280;'] = 'BMP280 bmp280;'
    var code = 'bmp280.begin(' + value_sda + ',' + value_scl + ',' + value_addr + ');' + '\n';
    return code;
};

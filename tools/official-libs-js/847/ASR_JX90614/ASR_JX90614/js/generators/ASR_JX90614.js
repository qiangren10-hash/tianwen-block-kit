Blockly.Arduino['jx90614_init'] = function(block) {
    var value_sda = Blockly.Arduino.valueToCode(block, 'SDA', Blockly.Arduino.ORDER_ATOMIC);
    var value_scl = Blockly.Arduino.valueToCode(block, 'SCL', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'JX90614'] = '#include ' + '<JX90614.h>'
    Blockly.Arduino.definitions_['var_declare_' + 'JX90614 JX = JX90614_' + value_sda + '_' + value_scl] = 'JX90614 JX = JX90614(' + value_sda + ',' + value_scl + ');'
    Blockly.Arduino.setups_['JX_begin'] = 'JX.begin();'
    return '';
};
Blockly.Arduino['jx90614_get_temp'] = function(block) {
    var dropdown_temp = block.getFieldValue('temp');
    // TODO: Assemble Arduino into code variable.
    var code = 'JX.' + dropdown_temp;
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};

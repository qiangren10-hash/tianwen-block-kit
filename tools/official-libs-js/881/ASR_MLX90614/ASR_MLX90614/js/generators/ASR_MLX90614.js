Blockly.Arduino['mlx90614_init'] = function(block) {
    var value_sda = Blockly.Arduino.valueToCode(block, 'SDA', Blockly.Arduino.ORDER_ATOMIC);
    var value_scl = Blockly.Arduino.valueToCode(block, 'SCL', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'mlx90614'] = '#include ' + '<mlx90614.h>'
    Blockly.Arduino.definitions_['var_declare_' + 'MLX90614 mlx;'] = 'MLX90614 mlx;'
    Blockly.Arduino.setups_['mlx_begin_' + value_sda + '_' + value_scl + ''] = 'mlx.begin(' + value_sda + ',' + value_scl + ');'
    return '';
};
Blockly.Arduino['mlx90614_get_temp'] = function(block) {
    var dropdown_temp = block.getFieldValue('temp');
    // TODO: Assemble Arduino into code variable.
    var code = 'mlx.' + dropdown_temp;
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};

Blockly.Arduino['vl53l0x_readrangesinglemillimeters'] = function(block) {
    var value_sda = Blockly.Arduino.valueToCode(block, 'SDA', Blockly.Arduino.ORDER_ATOMIC);
    var value_scl = Blockly.Arduino.valueToCode(block, 'SCL', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_CH32V_VL53L0X'] = '#include "' + 'myLib/CH32V_VL53L0X.h' + '"'
    Blockly.Arduino.definitions_['var_declare_' + 'VL53L0X vl53l0x_' + value_sda + '_' + value_scl + '_' + value_sda + '_ ' + value_scl + ''] = 'VL53L0X vl53l0x_' + value_sda + '_' + value_scl + '(' + value_sda + ', ' + value_scl + ');'
    Blockly.Arduino.setups_['vl53l0x_' + value_sda + '_' + value_scl + '_begin'] = 'vl53l0x_' + value_sda + '_' + value_scl + '.begin();'
    var code = 'vl53l0x_' + value_sda + '_' + value_scl + '.readRangeSingleMillimeters()';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};

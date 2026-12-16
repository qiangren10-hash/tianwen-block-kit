Blockly.Arduino['pca9554_init'] = function(block) {
    var value_sda = Blockly.Arduino.valueToCode(block, 'sda', Blockly.Arduino.ORDER_ATOMIC);
    var value_scl = Blockly.Arduino.valueToCode(block, 'scl', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_asr_pca9554'] = '#include "' + 'myLib/asr_pca9554.h' + '"'
    Blockly.Arduino.definitions_['var_declare_' + 'PCA9554 ' + 'pca9554_' + value_sda + '_' + value_scl + '_' + value_sda + '_' + value_scl + ''] = 'PCA9554 ' + 'pca9554_' + value_sda + '_' + value_scl + '(' + value_sda + ',' + value_scl + ');'
    var code = 'pca9554' + '_' + value_sda + '_' + value_scl + '.begin();' + '\n';
    return code;
};
Blockly.Arduino['pca9554_digitalwrite'] = function(block) {
    var value_sda = Blockly.Arduino.valueToCode(block, 'sda', Blockly.Arduino.ORDER_ATOMIC);
    var value_scl = Blockly.Arduino.valueToCode(block, 'scl', Blockly.Arduino.ORDER_ATOMIC);
    var dropdown_pin = block.getFieldValue('pin');
    var dropdown_value = block.getFieldValue('value');
    // TODO: Assemble Arduino into code variable.
    var code = 'pca9554' + '_' + value_sda + '_' + value_scl + '.digitalwrite(' + dropdown_pin + ',' + dropdown_value + ');' + '\n';
    return code;
};
Blockly.Arduino['pca9554_digitalread'] = function(block) {
    var value_sda = Blockly.Arduino.valueToCode(block, 'sda', Blockly.Arduino.ORDER_ATOMIC);
    var value_scl = Blockly.Arduino.valueToCode(block, 'scl', Blockly.Arduino.ORDER_ATOMIC);
    var dropdown_pin = block.getFieldValue('pin');
    // TODO: Assemble Arduino into code variable.
    var code = 'pca9554' + '_' + value_sda + '_' + value_scl + '.digitalread(' + dropdown_pin + ')';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['pca9554_pinmode'] = function(block) {
    var value_sda = Blockly.Arduino.valueToCode(block, 'sda', Blockly.Arduino.ORDER_ATOMIC);
    var value_scl = Blockly.Arduino.valueToCode(block, 'scl', Blockly.Arduino.ORDER_ATOMIC);
    var checkbox_0 = block.getFieldValue('0') == 'TRUE';
    var checkbox_1 = block.getFieldValue('1') == 'TRUE';
    var checkbox_2 = block.getFieldValue('2') == 'TRUE';
    var checkbox_3 = block.getFieldValue('3') == 'TRUE';
    var checkbox_4 = block.getFieldValue('4') == 'TRUE';
    var checkbox_5 = block.getFieldValue('5') == 'TRUE';
    var checkbox_6 = block.getFieldValue('6') == 'TRUE';
    var checkbox_7 = block.getFieldValue('7') == 'TRUE';
    // TODO: Assemble Arduino into code variable.
    var code = 'pca9554' + '_' + value_sda + '_' + value_scl + '.setPinMode(' + checkbox_0 + ',' + checkbox_1 + ',' + checkbox_2 + ',' + checkbox_3 + ',' + checkbox_4 + ',' + checkbox_5 + ',' + checkbox_6 + ',' + checkbox_7 + ');' + '\n';
    return code;
};

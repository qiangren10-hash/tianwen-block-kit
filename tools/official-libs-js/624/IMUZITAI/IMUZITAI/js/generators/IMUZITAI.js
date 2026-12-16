Blockly.Arduino['math_imu_yesim'] = function(block) {
    var dropdown_math_imu_y = block.getFieldValue('math_imu_y');
    // TODO: Assemble Arduino into code variable.
    var code = ' ' + dropdown_math_imu_y + ' ';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['imu_zitai'] = function(block) {
    var value_gyr_x = Blockly.Arduino.valueToCode(block, 'gyr_x', Blockly.Arduino.ORDER_ATOMIC);
    var value_gyr_y = Blockly.Arduino.valueToCode(block, 'gyr_y', Blockly.Arduino.ORDER_ATOMIC);
    var value_gyr_z = Blockly.Arduino.valueToCode(block, 'gyr_z', Blockly.Arduino.ORDER_ATOMIC);
    var value_acc_x = Blockly.Arduino.valueToCode(block, 'acc_x', Blockly.Arduino.ORDER_ATOMIC);
    var value_acc_y = Blockly.Arduino.valueToCode(block, 'acc_y', Blockly.Arduino.ORDER_ATOMIC);
    var value_acc_z = Blockly.Arduino.valueToCode(block, 'acc_z', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_IMU_ZITAI'] = '#include "' + 'myLib/IMU_ZITAI.h' + '"'
    var code = 'math_imu_dat(' + value_gyr_x + ' , ' + value_gyr_y + ' , ' + value_gyr_z + ' , ' + value_acc_x + ' , ' + value_gyr_y + ' , ' + value_gyr_z + '); \n' + '\n';
    return code;
};

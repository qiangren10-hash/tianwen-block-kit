Blockly.Arduino['ina226_int'] = function(block) {
    var dropdown_configuration_avg = block.getFieldValue('Configuration_AVG');
    var dropdown_configuration_vbusct = block.getFieldValue('Configuration_VBUSCT');
    var dropdown_configuration_vshct = block.getFieldValue('Configuration_VSHCT');
    var dropdown_configuration_mode = block.getFieldValue('Configuration_Mode');
    var dropdown_calibration_data = block.getFieldValue('Calibration_data');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_INA226_hardiic'] = '#include "' + 'myLib/INA226_hardiic.h' + '"'
    var code = 'INA226_writedata(INA226_ADDRESS,0x00,0x4000+' + dropdown_configuration_avg + '+' + dropdown_configuration_vbusct + '+' + dropdown_configuration_vshct + '+' + dropdown_configuration_mode + ');\n' + 'INA226_writedata(' + value_ina226_addr + ',0x05,' + dropdown_calibration_data + ');' + '\n';
    return code;
};
Blockly.Arduino['ina226_writedata'] = function(block) {
    var dropdown_regaddr = block.getFieldValue('Regaddr');
    var value_regdata = Blockly.Arduino.valueToCode(block, 'RegData', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = 'INA226_writedata(INA226_ADDRESS,' + dropdown_regaddr + ',' + value_regdata + ');' + '\n';
    return code;
};
Blockly.Arduino['ina226_readdata'] = function(block) {
    var dropdown_regaddr = block.getFieldValue('Regaddr');
    // TODO: Assemble Arduino into code variable.
    var code = 'INA226_readdata(INA226_ADDRESS,' + dropdown_regaddr + ')';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['ina226_mode'] = function(block) {
    var dropdown_configuration_mode = block.getFieldValue('Configuration_Mode');
    // TODO: Assemble Arduino into code variable.
    var code = 'INA226_writedata(INA226_ADDRESS,' + '0x00,' + '(INA226_readdata(' + value_ina226_addr + ',0x00)&0xfff8)' + '+' + dropdown_configuration_mode + ');' + '\n';
    return code;
};
Blockly.Arduino['ina226_address_set'] = function(block) {
    var text_addr = block.getFieldValue('addr');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['define_' + 'INA226_ADDRESS ' + text_addr] = '#define ' + 'INA226_ADDRESS ' + text_addr
    return '';
};

Blockly.Arduino['max31865_softspi_init'] = function(block) {
    var value_cs = Blockly.Arduino.valueToCode(block, 'CS', Blockly.Arduino.ORDER_ATOMIC);
    var value_si = Blockly.Arduino.valueToCode(block, 'SI', Blockly.Arduino.ORDER_ATOMIC);
    var value_so = Blockly.Arduino.valueToCode(block, 'SO', Blockly.Arduino.ORDER_ATOMIC);
    var value_clk = Blockly.Arduino.valueToCode(block, 'CLK', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib\\asr_MAX31865'] = '#include "' + 'myLib\\asr_MAX31865.h' + '"'
    Blockly.Arduino.definitions_['var_declare_' + 'MAX31865 max31865_' + value_cs + '_ ' + value_si + '_ ' + value_so + '_ ' + value_clk + ''] = 'MAX31865 max31865(' + value_cs + ', ' + value_si + ', ' + value_so + ', ' + value_clk + ');'
    var code = 'max31865.begin();' + '\n';
    return code;
};
Blockly.Arduino['max31865_readfault'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib\\asr_MAX31865'] = '#include "' + 'myLib\\asr_MAX31865.h' + '"'
    var code = 'max31865.readFault()';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['max31865_clearfault'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib\\asr_MAX31865'] = '#include "' + 'myLib\\asr_MAX31865.h' + '"'
    var code = 'max31865.clearFault();' + '\n';
    return code;
};
Blockly.Arduino['max31865_readrtd'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib\\asr_MAX31865'] = '#include "' + 'myLib\\asr_MAX31865.h' + '"'
    var code = 'max31865.readRTD()';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['max31865_setwires'] = function(block) {
    var dropdown_wires = block.getFieldValue('wires');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib\\asr_MAX31865'] = '#include "' + 'myLib\\asr_MAX31865.h' + '"'
    var code = 'max31865.setWires(' + dropdown_wires + ');' + '\n';
    return code;
};
Blockly.Arduino['max31865_autoconvert'] = function(block) {
    var dropdown_b = block.getFieldValue('b');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib\\asr_MAX31865'] = '#include "' + 'myLib\\asr_MAX31865.h' + '"'
    var code = 'max31865.autoConvert(' + dropdown_b + ');' + '\n';
    return code;
};
Blockly.Arduino['max31865_enable50hz'] = function(block) {
    var dropdown_b = block.getFieldValue('b');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib\\asr_MAX31865'] = '#include "' + 'myLib\\asr_MAX31865.h' + '"'
    var code = 'max31865.enable50Hz(' + dropdown_b + ');' + '\n';
    return code;
};
Blockly.Arduino['max31865_enablebias'] = function(block) {
    var dropdown_b = block.getFieldValue('b');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib\\asr_MAX31865'] = '#include "' + 'myLib\\asr_MAX31865.h' + '"'
    var code = 'max31865.enableBias(' + dropdown_b + ');' + '\n';
    return code;
};
Blockly.Arduino['max31865_temperature'] = function(block) {
    var value_rtdnominal = Blockly.Arduino.valueToCode(block, 'RTDnominal', Blockly.Arduino.ORDER_ATOMIC);
    var value_refresistor = Blockly.Arduino.valueToCode(block, 'refResistor', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib\\asr_MAX31865'] = '#include "' + 'myLib\\asr_MAX31865.h' + '"'
    var code = 'max31865.temperature(' + value_rtdnominal + ', ' + value_refresistor + ')';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};

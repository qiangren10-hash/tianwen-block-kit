Blockly.Arduino['ntcxx_init'] = function(block) {
    var dropdown_ntc_pin = block.getFieldValue('ntc_pin');
    var value_res = Blockly.Arduino.valueToCode(block, 'res', Blockly.Arduino.ORDER_ATOMIC);
    var dropdown_res_defult = block.getFieldValue('res_defult');
    var value_b = Blockly.Arduino.valueToCode(block, 'b', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib\\CH32V_NTC'] = '#include "' + 'myLib\\CH32V_NTC.h' + '"'
    Blockly.Arduino.definitions_['var_declare_' + 'Thermistor* thermistor;'] = 'Thermistor* thermistor;'
    Blockly.Arduino.setups_['thermistor = new NTC_Thermistor_' + dropdown_ntc_pin + '_' + value_res + '_' + dropdown_res_defult + '_25_' + value_b + '_1023'] = 'thermistor = new NTC_Thermistor(' + dropdown_ntc_pin + ',' + value_res + ',' + dropdown_res_defult + ',25,' + value_b + ',1023);'
    return '';
};
Blockly.Arduino['readtemper'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    var code = 'thermistor->readCelsius()';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['readkelvin'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    var code = 'thermistor->readKelvin()';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['readfahrenheit'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    var code = 'thermistor->readFahrenheit()';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};

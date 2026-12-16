Blockly.Arduino['yx69017_int'] = function(block) {
    var value_pin = Blockly.Arduino.valueToCode(block, 'PIN', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['var_declare_' + "float " + value_pin + "YX69017();"] = "float " + value_pin + "YX69017();"
    Blockly.Arduino.definitions_['include_' + "lib/ADC.h"] = '#include "' + "lib/ADC.h" + '"'
    Blockly.Arduino.setups_["adc_init(" + value_pin + ", ADC_SYSclk_DIV_4, ADC_8BIT);"] = "adc_init(" + value_pin + ", ADC_SYSclk_DIV_4, ADC_8BIT);"
    return '';
};
Blockly.Arduino['yx69017_juli'] = function(block) {
    var value_pin = Blockly.Arduino.valueToCode(block, 'PIN', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['var_declare_' + '\n' + "/*******************计算" + value_pin + "YX69017角度传感器数据*******************/" + '\n' + "float " + value_pin + "YX69017(){" + '\n' + "  float jiaodu = 0;" + '\n' + "  jiaodu = (adc_read(" + value_pin + ") / 255.0) * 360.0;" + '\n' + "  return jiaodu;" + '\n' + "}"] = '\n' + "/*******************计算" + value_pin + "YX69017角度传感器数据*******************/" + '\n' + "float " + value_pin + "YX69017(){" + '\n' + "  float jiaodu = 0;" + '\n' + "  jiaodu = (adc_read(" + value_pin + ") / 255.0) * 360.0;" + '\n' + "  return jiaodu;" + '\n' + "}"
    var code = value_pin + "YX69017()";
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};

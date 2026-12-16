Blockly.Arduino['sht40'] = function(block) {
    var value_pin = Blockly.Arduino.valueToCode(block, 'PIN', Blockly.Arduino.ORDER_ATOMIC);
    var value_pin1 = Blockly.Arduino.valueToCode(block, 'PIN1', Blockly.Arduino.ORDER_ATOMIC);
    var value_wd = Blockly.Arduino.valueToCode(block, 'wd', Blockly.Arduino.ORDER_ATOMIC);
    var value_sd = Blockly.Arduino.valueToCode(block, 'sd', Blockly.Arduino.ORDER_ATOMIC);
    var value_sj = Blockly.Arduino.valueToCode(block, 'sj', Blockly.Arduino.ORDER_ATOMIC);
    var statements_name = Blockly.Arduino.statementToCode(block, 'NAME');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_asr_sht40'] = '#include "' + 'myLib/asr_sht40.h' + '"'
    Blockly.Arduino.definitions_['var_declare_' + 'float ' + value_wd + ' = 0_0;'] = 'float ' + value_wd + ' = 0.0;'
    Blockly.Arduino.definitions_['var_declare_' + 'float ' + value_sd + ' = 0_0;'] = 'float ' + value_sd + ' = 0.0;'
    Blockly.Arduino.definitions_['var_declare_' + 'SHT40 ' + 'SHT40_' + value_pin + '_' + value_pin1 + ')'] = 'SHT40 ' + 'SHT40(' + value_pin + ',' + value_pin1 + ')'
    Blockly.Arduino.setups_['sht40_begin_);\n'] = 'sht40.begin();\n'
    var code = '  while(1) {\n' + 'if(sht40.readTemperatureHumidity(' + value_wd + ' ,' + value_sd + ' )) {\n' + statements_name + ' } else {\n' + 'Serial.println("读取SHT40传感器失败");\n' + '  }\n' + '   delay(' + value_sj + ');\n' + '  }\n' + '\n';
    return code;
};

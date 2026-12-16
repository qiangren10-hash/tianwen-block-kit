Blockly.Arduino['zxcv'] = function(block) {
    var value_sdfg = Blockly.Arduino.valueToCode(block, 'sdfg', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_pcf8575'] = '#include "' + 'myLib/pcf8575.h' + '"'
    var code = ' PCF8575_GetDevAddrByIndex(' + value_sdfg + ')';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['zswqe'] = function(block) {
    var value_aqsz = Blockly.Arduino.valueToCode(block, 'aqsz', Blockly.Arduino.ORDER_ATOMIC);
    var dropdown_137 = block.getFieldValue('137');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_pcf8575'] = '#include "' + 'myLib/pcf8575.h' + '"'
    var code = ' PCF8575_SetAllPin(' + value_aqsz + ',' + dropdown_137 + ');' + '\n';
    return code;
};
Blockly.Arduino['saeh'] = function(block) {
    var value_gu = Blockly.Arduino.valueToCode(block, 'gu', Blockly.Arduino.ORDER_ATOMIC);
    var dropdown_1 = block.getFieldValue('1');
    var dropdown_123 = block.getFieldValue('123');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_pcf8575'] = '#include "' + 'myLib/pcf8575.h' + '"'
    var code = 'PCF8575_Input(' + value_gu + ',' + dropdown_1 + ',' + dropdown_123 + ')';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['derwn'] = function(block) {
    var value_sda = Blockly.Arduino.valueToCode(block, 'SDA', Blockly.Arduino.ORDER_ATOMIC);
    var value_scl = Blockly.Arduino.valueToCode(block, 'SCL', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_pcf8575'] = '#include "' + 'myLib/pcf8575.h' + '"'
    var code = 'PCF8575_Scan(' + value_sda + ',' + value_scl + ');' + '\n';
    return code;
};
Blockly.Arduino['jsya'] = function(block) {
    var value_jg = Blockly.Arduino.valueToCode(block, 'jg', Blockly.Arduino.ORDER_ATOMIC);
    var dropdown_13 = block.getFieldValue('13');
    var dropdown_2 = block.getFieldValue('2');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_pcf8575'] = '#include "' + 'myLib/pcf8575.h' + '"'
    var code = 'PCF8575_Output(' + value_jg + ',' + dropdown_13 + ',' + dropdown_2 + ');' + '\n';
    return code;
};

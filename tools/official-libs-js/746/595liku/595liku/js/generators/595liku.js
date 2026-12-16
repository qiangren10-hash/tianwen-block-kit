Blockly.Arduino['hc595li'] = function(block) {
    var value_hc595_sd14 = Blockly.Arduino.valueToCode(block, 'HC595_SD14', Blockly.Arduino.ORDER_ATOMIC);
    var value_hc595_rc12 = Blockly.Arduino.valueToCode(block, 'HC595_RC12', Blockly.Arduino.ORDER_ATOMIC);
    var value_hc595_sc11 = Blockly.Arduino.valueToCode(block, 'HC595_SC11', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['define_' + 'HC595_SD14 ' + value_hc595_sd14] = '#define ' + 'HC595_SD14 ' + value_hc595_sd14
    Blockly.Arduino.definitions_['define_' + 'HC595_RC12 ' + value_hc595_rc12] = '#define ' + 'HC595_RC12 ' + value_hc595_rc12
    Blockly.Arduino.definitions_['define_' + 'HC595_SC11 ' + value_hc595_sc11] = '#define ' + 'HC595_SC11 ' + value_hc595_sc11
    Blockly.Arduino.definitions_['include_' + 'lib_hc595liku'] = '#include "' + 'lib/hc595liku.h' + '"'
    return '';
};
Blockly.Arduino['hckaishi'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    var code = 'HC595_RC12=0;\n';
    return code;
};
Blockly.Arduino['hc5fsli'] = function(block) {
    var value_sdat = Blockly.Arduino.valueToCode(block, 'SDAT', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = 'Send(' + value_sdat + ');\n';
    return code;
};
Blockly.Arduino['hcjiesu'] = function(block) {
    var value_ys = Blockly.Arduino.valueToCode(block, 'YS', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = 'guan595(' + value_ys + ');\n';
    return code;
};

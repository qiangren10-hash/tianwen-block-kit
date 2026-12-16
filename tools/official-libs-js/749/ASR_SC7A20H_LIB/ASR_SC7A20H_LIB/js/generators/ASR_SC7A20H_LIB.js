Blockly.Arduino['get_z'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    var code = 'sc7a20h.data_z';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['get_y'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    var code = 'sc7a20h.data_y';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['get_x'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    var code = 'sc7a20h.data_x';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['sc7a20h_readxyz'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_asr_sc7a20h'] = '#include "' + 'myLib/asr_sc7a20h.h' + '"'
    var code = 'sc7a20h.SC7A20H_Get_XYZ();' + '\n';
    return code;
};
Blockly.Arduino['sc7a20h_id'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_asr_sc7a20h'] = '#include "' + 'myLib/asr_sc7a20h.h' + '"'
    var code = 'sc7a20h.SC7A20H_ReadID()';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['sc7a20h_init'] = function(block) {
    var value_sda = Blockly.Arduino.valueToCode(block, 'sda', Blockly.Arduino.ORDER_ATOMIC);
    var value_scl = Blockly.Arduino.valueToCode(block, 'scl', Blockly.Arduino.ORDER_ATOMIC);
    var value_addr = Blockly.Arduino.valueToCode(block, 'addr', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_asr_sc7a20h'] = '#include "' + 'myLib/asr_sc7a20h.h' + '"'
    Blockly.Arduino.definitions_['var_declare_' + 'SC7A20H  sc7a20h_' + value_sda + '_' + value_scl + '_' + value_addr + ''] = 'SC7A20H  sc7a20h(' + value_sda + ',' + value_scl + ',' + value_addr + ');'
    var code = 'sc7a20h.SC7A20H_Driver_Init();' + '\n';
    return code;
};

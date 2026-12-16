Blockly.Arduino['asr_iicsaomiao_iic'] = function(block) {
    var value_sda = Blockly.Arduino.valueToCode(block, 'SDA', Blockly.Arduino.ORDER_ATOMIC);
    var value_scl = Blockly.Arduino.valueToCode(block, 'SCL', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + "myLib/asr_iicscm.h"] = '#include "' + "myLib/asr_iicscm.h" + '"'
    Blockly.Arduino.setups_["asr_iic_init(" + value_sda + "," + value_scl + ");"] = "asr_iic_init(" + value_sda + "," + value_scl + ");"
    return '';
};
Blockly.Arduino['asr_my_saomiao'] = function(block) {
    var value_name = Blockly.Arduino.valueToCode(block, 'NAME', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = "asr_softiic_scan(" + value_name + ")";
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};

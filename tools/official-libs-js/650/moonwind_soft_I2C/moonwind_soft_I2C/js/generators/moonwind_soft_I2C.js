Blockly.Arduino['moonwind_ksoftiic_restart'] = function(block) {
    var value_sda = Blockly.Arduino.valueToCode(block, 'SDA', Blockly.Arduino.ORDER_ATOMIC);
    var value_scl = Blockly.Arduino.valueToCode(block, 'SCL', Blockly.Arduino.ORDER_ATOMIC);
    var value_addr = Blockly.Arduino.valueToCode(block, 'addr', Blockly.Arduino.ORDER_ATOMIC);
    var dropdown_read_or_write = block.getFieldValue('read_or_write');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_asr_softiic'] = '#include "' + 'myLib/asr_softiic.h' + '"'
    var code = 'KSoftIIC_' + value_sda + '_' + value_scl + '.restart(( ' + value_addr + ' << 1) | ' + dropdown_read_or_write + ');' + '\n';
    return code;
};
Blockly.Arduino['moonwind_ksoftiic_start'] = function(block) {
    var value_sda = Blockly.Arduino.valueToCode(block, 'SDA', Blockly.Arduino.ORDER_ATOMIC);
    var value_scl = Blockly.Arduino.valueToCode(block, 'SCL', Blockly.Arduino.ORDER_ATOMIC);
    var value_addr = Blockly.Arduino.valueToCode(block, 'addr', Blockly.Arduino.ORDER_ATOMIC);
    var dropdown_read_or_write = block.getFieldValue('read_or_write');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_asr_softiic'] = '#include "' + 'myLib/asr_softiic.h' + '"'
    var code = 'KSoftIIC_' + value_sda + '_' + value_scl + '.start((' + value_addr + ' << 1) | ' + dropdown_read_or_write + ');' + '\n';
    return code;
};
Blockly.Arduino['moonwind_ksoftiic_init'] = function(block) {
    var value_sda = Blockly.Arduino.valueToCode(block, 'SDA', Blockly.Arduino.ORDER_ATOMIC);
    var value_scl = Blockly.Arduino.valueToCode(block, 'SCL', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_asr_softiic'] = '#include "' + 'myLib/asr_softiic.h' + '"'
    Blockly.Arduino.definitions_['var_declare_' + 'KSoftIIC KSoftIIC_' + value_sda + '_' + value_scl + ';'] = 'KSoftIIC KSoftIIC_' + value_sda + '_' + value_scl + ';'
    var code = 'KSoftIIC_' + value_sda + '_' + value_scl + '.begin(' + value_sda + ',' + value_scl + ');' + '\n';
    return code;
};
Blockly.Arduino['moonwind_ksoftiic_stop'] = function(block) {
    var value_sda = Blockly.Arduino.valueToCode(block, 'SDA', Blockly.Arduino.ORDER_ATOMIC);
    var value_scl = Blockly.Arduino.valueToCode(block, 'SCL', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_asr_softiic'] = '#include "' + 'myLib/asr_softiic.h' + '"'
    var code = 'KSoftIIC_' + value_sda + '_' + value_scl + '.stop();' + '\n';
    return code;
};
Blockly.Arduino['moonwind_ksoftiic_read'] = function(block) {
    var value_sda = Blockly.Arduino.valueToCode(block, 'SDA', Blockly.Arduino.ORDER_ATOMIC);
    var value_scl = Blockly.Arduino.valueToCode(block, 'SCL', Blockly.Arduino.ORDER_ATOMIC);
    var dropdown_last = block.getFieldValue('last');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_asr_softiic'] = '#include "' + 'myLib/asr_softiic.h' + '"'
    var code = 'KSoftIIC_' + value_sda + '_' + value_scl + '.read(' + dropdown_last + ')';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['moonwind_ksoftiic_write'] = function(block) {
    var value_sda = Blockly.Arduino.valueToCode(block, 'SDA', Blockly.Arduino.ORDER_ATOMIC);
    var value_scl = Blockly.Arduino.valueToCode(block, 'SCL', Blockly.Arduino.ORDER_ATOMIC);
    var value_value = Blockly.Arduino.valueToCode(block, 'value', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_asr_softiic'] = '#include "' + 'myLib/asr_softiic.h' + '"'
    var code = 'KSoftIIC_' + value_sda + '_' + value_scl + '.write(' + value_value + ');' + '\n';
    return code;
};

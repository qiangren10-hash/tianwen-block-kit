Blockly.Arduino['smmshu'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    return null;
};
Blockly.Arduino['runwhil'] = function(block) {
    var dropdown_ckzdxz = block.getFieldValue('ckzdxz');
    // TODO: Assemble Arduino into code variable.
    var code = dropdown_ckzdxz + '\n';
    return code;
};
Blockly.Arduino['uarinit'] = function(block) {
    var dropdown_name = block.getFieldValue('NAME');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'lib_UART'] = '#include ' + '"lib/UART.h"'
    Blockly.Arduino.setups_[dropdown_name] = dropdown_name
    return '';
};

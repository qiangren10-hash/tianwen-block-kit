Blockly.Arduino['asr_jq8900_init'] = function(block) {
    var dropdown_chuankou = block.getFieldValue('chuankou');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.setups_[dropdown_chuankou] = dropdown_chuankou
    Blockly.Arduino.definitions_['include_' + 'setup'] = '#include "' + 'setup.h' + '"'
    return '';
};
Blockly.Arduino['asr_jq8900_cmd'] = function(block) {
    var dropdown_cmd = block.getFieldValue('CMD');
    // TODO: Assemble Arduino into code variable.
    var code = dropdown_cmd + "\n";
    return code;
};

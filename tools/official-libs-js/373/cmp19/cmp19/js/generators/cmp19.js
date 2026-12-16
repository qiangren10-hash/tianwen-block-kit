Blockly.Arduino['cmp9youhua'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_CMP9'] = '#include "' + 'myLib/CMP9.h' + '"'
    var code = 'CMP_youhua();' + '\n';
    return code;
};
Blockly.Arduino['cmp9config'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_CMP9'] = '#include "' + 'myLib/CMP9.h' + '"'
    var code = 'CMP_config();' + '\n';
    return code;
};

Blockly.Arduino['sy210_shuju'] = function(block) {
    var dropdown_name = block.getFieldValue('NAME');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['define_' + 'SY210RXD' + '  ' + dropdown_name] = '#define ' + 'SY210RXD' + '  ' + dropdown_name
    var code = 'sy210_shuju()';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['sy210_init'] = function(block) {
    var dropdown_uart = block.getFieldValue('uart');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'mylib/stc8_sy210'] = '#include "' + 'mylib/stc8_sy210.h' + '"'
    var code = 'sy210_init(' + dropdown_uart + ');' + '\n';
    return code;
};

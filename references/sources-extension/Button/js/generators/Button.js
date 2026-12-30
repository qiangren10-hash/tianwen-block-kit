Blockly.Arduino['button_value'] = function(block) {
    var value_pin = Blockly.Arduino.valueToCode(block, 'PIN', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_button_h'] = '#include "button.h"'
    var code = 'g_KeyActionFlag' + '=' + value_pin + ';' + '\n';
    return code;
};
Blockly.Arduino['button_read'] = function(block) {
    var dropdown_state = block.getFieldValue('state');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_button_h'] = '#include "button.h"'
    var code = dropdown_state;
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['button_sacn'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'button'] = '#include ' + '"button.h"'
    var code = 'Key_Scan();' + '\n';
    return code;
};
Blockly.Arduino['button_init'] = function(block) {
    var value_pin = Blockly.Arduino.valueToCode(block, 'PIN', Blockly.Arduino.ORDER_ATOMIC);
    var dropdown_mode = block.getFieldValue('MODE');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'button'] = '#include ' + '"button.h"'
    var code = 'pinMode(' + value_pin + ',' + dropdown_mode + ');' + '\n';
    return code;
};
Blockly.Arduino['button_plus'] = function(block) {
    var value_var = Blockly.Arduino.valueToCode(block, 'var', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = '++' + value_var;
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};

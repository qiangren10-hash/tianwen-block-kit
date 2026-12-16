Blockly.Arduino['hard_w'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_aht20h'] = '#include "mylib/aht20h.h"'
    var code = 'hard_while();';
    return code;
};
Blockly.Arduino['init_h'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_aht20h'] = '#include "mylib/aht20h.h"';
    var code = 'hard_main();//初始化\n';
    return code;
};
Blockly.Arduino['hard_r'] = function(block) {
    var dropdown_name = block.getFieldValue('NAME');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_aht20h'] = '#include "mylib/aht20h.h"'
    var code = dropdown_name;
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};

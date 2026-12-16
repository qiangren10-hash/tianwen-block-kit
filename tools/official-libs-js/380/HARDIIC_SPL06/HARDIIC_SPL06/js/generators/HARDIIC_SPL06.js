Blockly.Arduino['spl_shuoming'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    return null;
};
Blockly.Arduino['har_spl06_while'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    var code = 'spl0601_get_raw_temp();  \n' + 'spl0601_get_raw_pressure();  \n ' + '\n';
    return code;
};
Blockly.Arduino['har_spl06_init'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_spl06_hardiic'] = '#include ' + '"myLib/spl06_hardiic.h"'
    var code = 'spl06_init();delay(10);//初始化\n';
    return code;
};
Blockly.Arduino['har_spl06_read'] = function(block) {
    var dropdown_readwdqy = block.getFieldValue('readwdqy');
    // TODO: Assemble Arduino into code variable.
    var code = dropdown_readwdqy;
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};

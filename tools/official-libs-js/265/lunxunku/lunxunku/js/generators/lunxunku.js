Blockly.Arduino['lunxun_dingshi'] = function(block) {
    var number_name = block.getFieldValue('NAME');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_mylib_LUNXUN'] = '#include "myLib/LUNXUN.h"'
    Blockly.Arduino.definitions_['define_' + 'TASKS_MAX  ' + number_name] = '#define ' + 'TASKS_MAX  ' + number_name
    var code = 'TaskReMarks(); // 调度器核心：更新任务计时器\n';
    return code;
};
Blockly.Arduino['lunxun_renwu'] = function(block) {
    var text_name = block.getFieldValue('NAME');
    var value_name = Blockly.Arduino.valueToCode(block, 'NAME', Blockly.Arduino.ORDER_ATOMIC);
    var dropdown_name2 = block.getFieldValue('NAME2');
    var statements_do = Blockly.Arduino.statementToCode(block, 'DO');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_mylib_LUNXUN'] = '#include "myLib/LUNXUN.h"' 
    
        var code2 = 'void' + ' rw_' + text_name  + '() {\n' + statements_do + '\n}';
       Blockly.Arduino.definitions_[' rw_' + text_name ] = code2;
    
    Blockly.Arduino.setups_['var_declare_' + 'tm' + text_name ] = 'TaskRegister(rw_' + text_name +','+ value_name +','+ 
    dropdown_name2 +');'
    var code = 'TaskProcess();';
    return code;
};
Blockly.Arduino['lunxun_on'] = function(block) {
    var text_name = block.getFieldValue('NAME');
    var dropdown_name2 = block.getFieldValue('NAME2');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_mylib_LUNXUN'] = '#include "myLib/LUNXUN.h"'
    var code = 'TaskEnableDisable(rw_' + text_name  +','+ dropdown_name2+'); // 启用或禁用一个任务 \n';
    return code;
};
Blockly.Arduino['lunxun_interval'] = function(block) {
    var text_name = block.getFieldValue('NAME');
    var value_name = Blockly.Arduino.valueToCode(block, 'NAME', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_mylib_LUNXUN'] = '#include "myLib/LUNXUN.h"'
    var code = 'TaskSetInterval(rw_' + text_name  +','+ value_name +'); //调整任务的执行间隔\n';
    return code;
};
Blockly.Arduino['lunxun_du'] = function(block) {
    var text_name = block.getFieldValue('NAME');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_mylib_LUNXUN'] = '#include "myLib/LUNXUN.h"'
    var code = 'IsTaskEnabled(rw_' + text_name  +')';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};

Blockly.Arduino['tw32_lunxun_dingshi'] = function(block) {
    var number_name = block.getFieldValue('NAME');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_TW32_LUNXUN'] = '#include "myLib/TW32_LUNXUN.h"'
      Blockly.Arduino.definitions_['define_' + 'TASKS_MAX  ' + number_name] = '#define ' + 'TW32_TASKS_MAX  ' + number_name
    var code = 'TaskReMarks(); //此函数在中断中调用\n';
    return code;
};
Blockly.Arduino['tw32_lunxun_renwu'] = function(block) {
    var text_name = block.getFieldValue('NAME');
    var value_name = Blockly.Arduino.valueToCode(block, 'NAME', Blockly.Arduino.ORDER_ATOMIC);
    var dropdown_name2 = block.getFieldValue('NAME2');
    var statements_do = Blockly.Arduino.statementToCode(block, 'DO');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_TW32_LUNXUN'] = '#include "myLib/TW32_LUNXUN.h"'
        var code2 = 'void' + ' rw_' + text_name  + '() {\n' + statements_do + '\n}';
       Blockly.Arduino.definitions_[' rw_' + text_name ] = code2;
    
       Blockly.Arduino.setups_[' TW32_TaskRegister' + text_name ] = 'TW32_TaskRegister(rw_'+text_name+','+value_name+','+dropdown_name2+'); // 注册任务\n';
    var code = 'TaskProcess();';
    return code;
};
Blockly.Arduino['tw32_taskenabledisable'] = function(block) {
    var text_name = block.getFieldValue('NAME');
    var dropdown_name2 = block.getFieldValue('NAME2');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_TW32_LUNXUN'] = '#include "myLib/TW32_LUNXUN.h"'
    var code = 'TW32_TaskEnableDisable(rw_'+text_name+','+dropdown_name2+');// 启用/禁用任务\n';
    return code;
};
Blockly.Arduino['tw32_istaskenabled'] = function(block) {
    var text_name = block.getFieldValue('NAME');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_TW32_LUNXUN'] = '#include "myLib/TW32_LUNXUN.h"'
    var code = 'TW32_IsTaskEnabled(rw_'+text_name+')';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['tw32_tasksetinterval'] = function(block) {
    var text_name = block.getFieldValue('NAME');
    var value_name = Blockly.Arduino.valueToCode(block, 'NAME', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_TW32_LUNXUN'] = '#include "myLib/TW32_LUNXUN.h"'
    var code = 'TW32_TaskSetInterval(rw_'+text_name+','+value_name+');// 设置任务间隔\n';
    return code;
};

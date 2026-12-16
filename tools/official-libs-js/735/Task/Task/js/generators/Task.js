Blockly.Arduino['os_init'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'mylib_Frame'] = '#include "' + 'mylib/Frame.h' + '"'
    Blockly.Arduino.setups_['os_init'] = 'os_init();'
    var code = 'os_loop();' + '\n';
    return code;
};
Blockly.Arduino['tick_hook'] = function(block) {
    var text_t1 = block.getFieldValue('T1');
    var statements_do = Blockly.Arduino.statementToCode(block, 'DO');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['var_declare_' + 'void ' + text_t1 + '_){' + '\n' + '  TaskStart_);' + '\n' + '  while_1)' + '\n' + '  {' + '\n' + statements_do + '  }' + '\n' + '}'] = 'void ' + text_t1 + '(){' + '\n' + '  TaskStart();' + '\n' + '  while(1)' + '\n' + '  {' + '\n' + statements_do + '  }' + '\n' + '}'
    // 声明 TICK_hook 函数
          Blockly.Arduino.definitions_['var_declare_TICK_hook'] = 'void TICK_hook();'
          // 如果还未定义 TICK_hook 函数，则进行定义
          if (!Blockly.Arduino.definitions_['var_appTICK_hook']) {
            Blockly.Arduino.definitions_['var_appTICK_hook'] = 'void TICK_hook() {\n  ' + Blockly.Arduino.scrub_(block, text_t1 + '();\n') + '}\n';
          } else if (Blockly.Arduino.definitions_['var_appTICK_hook'].indexOf(text_t1 + '();\n') == -1) {
            // 如果 TICK_hook 函数已定义但未包含当前按钮的 tick() 调用，则添加
            Blockly.Arduino.definitions_['var_appTICK_hook'] = Blockly.Arduino.definitions_['var_appTICK_hook'].replace(/}\n$/, Blockly.Arduino.scrub_(block, '  ' + text_t1 + '();\n') +
            '}\n')
          }
    return null;
};
Blockly.Arduino['tasktickdly'] = function(block) {
    var value_dely = Blockly.Arduino.valueToCode(block, 'DELY', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = '  TaskTickDly(' + value_dely + ');' + '\n';
    return code;
};
Blockly.Arduino['red_cpuusage'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    var code = 'Red_CPUUsage()';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['red_systick_count'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    var code = 'Red_systick_count()';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['task_tim'] = function(block) {
    var statements_do = Blockly.Arduino.statementToCode(block, 'DO');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['def_' + 'void Task_tim0'] = 'void Task_tim0();'
    Blockly.Arduino.definitions_['var_declare_' + 'void Task_tim0_){' + '\n' + statements_do + '  }'] = 'void Task_tim0(){' + '\n' + statements_do + '  }'
    return null;
};

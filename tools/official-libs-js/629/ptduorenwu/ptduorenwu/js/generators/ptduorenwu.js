Blockly.Arduino['pt_dingshi'] = function(block) {
    var number_name = block.getFieldValue('NAME');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_mylib_pt'] = '#include "myLib/ptduorenwu/pt.h"'
    
      Blockly.Arduino.definitions_['definit_pt_hc[]'] = 'static pt xdata pt_hc['+ number_name +'];//声明任务参数结构体' 
    
      Blockly.Arduino.definitions_['definit_pt_jishi'] = 'void pt_jishi(void)\n{\n  unsigned char i = 0;\n  for(i = 0;i < '+number_name +'; i++)\n  {\n    if(pt_hc[i].Timer)\n    {\n      pt_hc[i].Timer--;\n    }\n  }\n}//计时函数'
    var code = 'pt_jishi();\n';
    return code;
};
Blockly.Arduino['pt_chezi'] = function(block) {
    var text_name = block.getFieldValue('NAME');
    var value_name = Blockly.Arduino.valueToCode(block, 'NAME', Blockly.Arduino.ORDER_ATOMIC);
    var dropdown_name3 = block.getFieldValue('NAME3');
    var dropdown_name2 = block.getFieldValue('NAME2');
    // TODO: Assemble Arduino into code variable.
    var code = 'pt_hc[ptrw_'+text_name+'].ItvTimer = '+value_name +dropdown_name3+';\npt_hc[ptrw_'+text_name+'].Yun= '+dropdown_name2 +';\n';
    return code;
};
Blockly.Arduino['pt_chaxun'] = function(block) {
    var text_name = block.getFieldValue('NAME');
    // TODO: Assemble Arduino into code variable.
    var code = 'pt_hc[ptrw_'+text_name+'].Yun';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['pt_renwu'] = function(block) {
    var text_name = block.getFieldValue('NAME');
    var dropdown_name2 = block.getFieldValue('NAME2');
    var statements_do0 = Blockly.Arduino.statementToCode(block, 'DO0');
    var statements_do = Blockly.Arduino.statementToCode(block, 'DO');
    var value_name = Blockly.Arduino.valueToCode(block, 'NAME', Blockly.Arduino.ORDER_ATOMIC);
    var dropdown_name3 = block.getFieldValue('NAME3');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_mylib_pt'] = '#include "myLib/ptduorenwu/pt.h"//包含头文件' 
    
      Blockly.Arduino.definitions_['var_declare_uint8  PT_MAX=0'] = 'uint8 xdata  PT_int=0;//任务编号变量'
    
      Blockly.Arduino.definitions_['var_declare_uint8  ptrw_' + text_name + 'TS_int'] = 'uint8 xdata  ptrw_' + text_name + ' = 0;//任务名变量'
    
      Blockly.Arduino.definitions_['definit_pt_'+text_name] = 'static int ptr_'+text_name+'(unsigned char pt)\n{\n  PT_BEGIN(pt);\n'+statements_do0+'\n  while(1) {\n    '+statements_do+'\n  pt_hc[pt].Timer = pt_hc[pt].ItvTimer;//设置计时时间\n  PT_WAIT_UNTIL(pt, !(pt_hc[pt].Timer));\n  }\n  PT_END(pt);\n}//注册任务函数\n'
    
    Blockly.Arduino.setups_['var_declare_ptrw_' + text_name + ' TS_int'] = 'ptrw_' + text_name + ' = PT_int;//任务名变量赋值编号'
    Blockly.Arduino.setups_['var_declare_pt' + text_name ] = 'PT_int++;//编号自增'
    
    
      Blockly.Arduino.setups_['PT_INIT_' + text_name] = 'PT_INIT(ptrw_'+text_name+');//初始化任务'
     Blockly.Arduino.setups_['pt_hcptrw_' + text_name] = 'pt_hc[ptrw_' + text_name + '].Yun = ' + dropdown_name2 + ';//初始设置任务运行状态'
      Blockly.Arduino.setups_['definit_pt_ItvTimer'+text_name] = 'pt_hc[ptrw_'+text_name+'].ItvTimer = '+value_name +dropdown_name3+';//初始化运行间隔'
    var code = 'if(pt_hc[ptrw_'+text_name+'].Yun)ptr_'+text_name+'(ptrw_'+text_name+');\n';
    return code;
};
Blockly.Arduino['pt_guaqij'] = function(block) {
    var value_name = Blockly.Arduino.valueToCode(block, 'NAME', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = 'PT_WAIT_UNTIL(pt, !('+value_name +'));//等待条件不成立\n';
    return code;
};
Blockly.Arduino['pt_guaqi'] = function(block) {
    var value_name = Blockly.Arduino.valueToCode(block, 'NAME', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = 'PT_WAIT_UNTIL(pt, ('+value_name +'));//等待条件成立\n';
    return code;
};
Blockly.Arduino['pt_guaqijs'] = function(block) {
    var value_name = Blockly.Arduino.valueToCode(block, 'NAME', Blockly.Arduino.ORDER_ATOMIC);
    var dropdown_name = block.getFieldValue('NAME');
    // TODO: Assemble Arduino into code variable.
    var code = 'pt_hc[pt].Timer = '+value_name +'*'+dropdown_name+';\nPT_WAIT_UNTIL(pt, !(pt_hc[pt].Timer));//等待计时时间到\n';
    return code;
};
Blockly.Arduino['pt_xinhaoliangf'] = function(block) {
    var text_xinhao = block.getFieldValue('XINHAO');
    var number_zhi = block.getFieldValue('ZHI');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['var_declare_' + 'static struct pt_sem xdata ptsem_' + text_xinhao + ';__声明信号量变量。'] = 'static struct pt_sem xdata ptsem_' + text_xinhao + ';//声明信号量变量。'
    Blockly.Arduino.setups_['PT_SEM_INIT_&ptsem_' + text_xinhao ] = 'PT_SEM_INIT(&ptsem_' + text_xinhao + ',' + number_zhi + ');//初始化信号量。'
      Blockly.Arduino.definitions_['include_mylib_ptsem'] = '#include "myLib/ptduorenwu/pt-sem.h"//包含头文件'
    var code = 'PT_SEM_SIGNAL(pt, &ptsem_' + text_xinhao + ');' + '\n';
    return code;
};
Blockly.Arduino['pt_xinhaoliangx'] = function(block) {
    var text_xinhao = block.getFieldValue('XINHAO');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_mylib_ptsem'] = '#include "myLib/ptduorenwu/pt-sem.h"//包含头文件'
    var code = 'PT_SEM_WAIT(pt, &ptsem_' + text_xinhao + ');' + '\n';
    return code;
};

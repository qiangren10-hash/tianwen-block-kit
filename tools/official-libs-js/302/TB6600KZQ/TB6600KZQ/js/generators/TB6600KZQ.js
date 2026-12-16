Blockly.Arduino['bujin_dingshi_chuli'] = function(block) {
    var text_djming = block.getFieldValue('djming');
    var value_xiang_a = Blockly.Arduino.valueToCode(block, 'xiang_a', Blockly.Arduino.ORDER_ATOMIC);
    var value_xiang_b = Blockly.Arduino.valueToCode(block, 'xiang_b', Blockly.Arduino.ORDER_ATOMIC);
    var value_xiang_c = Blockly.Arduino.valueToCode(block, 'xiang_c', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_BUJIN_DIANJI'] = '#include "myLib/bujin_qudong.h"//声明库头文件';
    
    Blockly.Arduino.definitions_['defin_BJDHC_'+ text_djming] = 'xdata bujin_HC BJDHC_'+ text_djming +' = {0,0,1,0,10,0,0};//声明'+ text_djming +'步进电机控制寄存器缓存';
    var code = ' dingshiz_chuli(&BJDHC_'+ text_djming+');//1MS中断处理函数\n '+ value_xiang_c +' =BJDHC_'+text_djming+'.bujin_shace;\n '+ value_xiang_b +' =BJDHC_'+text_djming+'.bujin_sem;\n '+ value_xiang_a +' = BJDHC_'+text_djming+'.bujin_shuchu;\n BJDHC_'+text_djming+'.bujin_shuchu = 1;\n delay1us();\n '+ value_xiang_a +' = BJDHC_'+text_djming+'.bujin_shuchu;\n ';
    return code;
};
Blockly.Arduino['bujin_shez_lianzhuan'] = function(block) {
    var text_djming = block.getFieldValue('djming');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_BUJIN_DIANJI'] = '#include "myLib/bujin_qudong.h"//声明库头文件';
    
    Blockly.Arduino.definitions_['defin_BJDHC_'+ text_djming] = 'xdata bujin_HC BJDHC_'+ text_djming +' = {0,0,1,0,10,0,0};//声明'+ text_djming +'步进电机控制寄存器缓存';
    var code = 'BJDHC_'+ text_djming +'.bujin_sam=1;//功能：步进电机连续运转\nBJDHC_'+ text_djming +'.bujin_jishu=0;\n ';
    return code;
};
Blockly.Arduino['bujin_shez_tingzhi'] = function(block) {
    var text_djming = block.getFieldValue('djming');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_BUJIN_DIANJI'] = '#include "myLib/bujin_qudong.h"//声明库头文件';
    
    Blockly.Arduino.definitions_['defin_BJDHC_'+ text_djming] = 'xdata bujin_HC BJDHC_'+ text_djming +' = {0,0,1,0,10,0,0};//声明'+ text_djming +'步进电机控制寄存器缓存';
    var code = 'BJDHC_'+ text_djming +'.bujin_sam= 0;//功能：步进电机停止运作\nBJDHC_'+ text_djming +'.bujin_jishu=0;\n ';
    return code;
};
Blockly.Arduino['bujin_shez_buzhuan'] = function(block) {
    var text_djming = block.getFieldValue('djming');
    var dropdown_shezhi = block.getFieldValue('shezhi');
    var number_bushu = block.getFieldValue('bushu');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_BUJIN_DIANJI'] = '#include "myLib/bujin_qudong.h"//声明库头文件';
    
    Blockly.Arduino.definitions_['defin_BJDHC_'+ text_djming] = 'xdata bujin_HC BJDHC_'+ text_djming +' = {0,0,1,0,10,0,0};//声明'+ text_djming +'步进电机控制寄存器缓存';
    if(dropdown_shezhi==1)
    {
      dropdown_shezhi = 'BJHC_'+ text_djming+'.bujin_jishu';
    }
    var code = 'shezz_buzhuan(&BJDHC_'+ text_djming+','+dropdown_shezhi+'+'+number_bushu+');\n';
    return code;
};
Blockly.Arduino['bujin_shez_zhuansu'] = function(block) {
    var text_djming = block.getFieldValue('djming');
    var dropdown_pai = block.getFieldValue('pai');
    var dropdown_name = block.getFieldValue('NAME');
    var number_bushu = block.getFieldValue('bushu');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_BUJIN_DIANJI'] = '#include "myLib/bujin_qudong.h"//声明库头文件';
    
    Blockly.Arduino.definitions_['defin_BJDHC_'+ text_djming] = 'xdata bujin_HC BJDHC_'+ text_djming +' = {0,0,1,0,10,0,0};//声明'+ text_djming +'步进电机控制寄存器缓存';
    var code = 'BJDHC_'+ text_djming +'.bujin_zhuansu ='+number_bushu +';//功能：指定步进电机状态设置\nBJDHC_'+ text_djming +'.bujin_sem ='+dropdown_name+';\nBJDHC_'+ text_djming +'.bujin_shace = '+ dropdown_pai +';\n';
    return code;
};
Blockly.Arduino['bujin_chax_pai'] = function(block) {
    var text_djming = block.getFieldValue('djming');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_BUJIN_DIANJI'] = '#include "myLib/bujin_qudong.h"//声明库头文件';
    
    Blockly.Arduino.definitions_['defin_BJDHC_'+ text_djming] = 'xdata bujin_HC BJDHC_'+ text_djming +' = {0,0,1,0,10,0,0};//声明'+ text_djming +'步进电机控制寄存器缓存';
    var code = 'BJDHC_'+ text_djming +'.bujin_shace';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['bujin_chax_buzhuan'] = function(block) {
    var text_djming = block.getFieldValue('djming');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_BUJIN_DIANJI'] = '#include "myLib/bujin_qudong.h"//声明库头文件';
    
    Blockly.Arduino.definitions_['defin_BJDHC_'+ text_djming] = 'xdata bujin_HC BJDHC_'+ text_djming +' = {0,0,1,0,10,0,0};//声明'+ text_djming +'步进电机控制寄存器缓存';
    var code = 'BJDHC_'+ text_djming +'.bujin_jishu';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['bujin_chax_zhuansu'] = function(block) {
    var text_djming = block.getFieldValue('djming');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_BUJIN_DIANJI'] = '#include "myLib/bujin_qudong.h"//声明库头文件';
    
    Blockly.Arduino.definitions_['defin_BJDHC_'+ text_djming] = 'xdata bujin_HC BJDHC_'+ text_djming +' = {0,0,1,0,10,0,0};//声明'+ text_djming +'步进电机控制寄存器缓存';
    var code = 'BJDHC_'+ text_djming +'.bujin_zhuansu';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['bujin_chax_zhuangt'] = function(block) {
    var text_djming = block.getFieldValue('djming');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_BUJIN_DIANJI'] = '#include "myLib/bujin_qudong.h"//声明库头文件';
    
    Blockly.Arduino.definitions_['defin_BJDHC_'+ text_djming] = 'xdata bujin_HC BJDHC_'+ text_djming +' = {0,0,1,0,10,0,0};//声明'+ text_djming +'步进电机控制寄存器缓存';
    var code = 'chaxx_zhuangt(&BJDHC_'+ text_djming +')';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['bujin_chax_zhuanxiang'] = function(block) {
    var text_djming = block.getFieldValue('djming');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_BUJIN_DIANJI'] = '#include "myLib/bujin_qudong.h"//声明库头文件';
    
    Blockly.Arduino.definitions_['defin_BJDHC_'+ text_djming] = 'xdata bujin_HC BJDHC_'+ text_djming +' = {0,0,1,0,10,0,0};//声明'+ text_djming +'步进电机控制寄存器缓存';
    var code = 'BJDHC_'+ text_djming +'.bujin_sem';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};

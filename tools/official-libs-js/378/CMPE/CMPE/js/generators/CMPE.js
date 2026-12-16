Blockly.Arduino['cmp_interrupt'] = function(block) {
    var statements_do = Blockly.Arduino.statementToCode(block, 'do');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_CMPE'] = '#include "myLib/CMPE.h"//声明库头文件';
    Blockly.Arduino.definitions_['defin_HC_CMPE'] = 'xdata CMP_InitDefine CMP_InitStructure = {0,0,0,0,0,0,0,0,0,0,0};//声明全局结构体缓存';
       
        var code2 = 'void CMP_int (void) interrupt 21\n{\n  CMPCR1 &= ~0x40;			//清除中断标志\n' + statements_do + '\n}';
        Blockly.Arduino.definitions_['funcName'] = code2;
    return null;
};
Blockly.Arduino['cmp_shezhi'] = function(block) {
    var dropdown_en = block.getFieldValue('EN');
    var dropdown_riseinte = block.getFieldValue('RiseInte');
    var dropdown_fallinte = block.getFieldValue('FallInte');
    var dropdown_priority = block.getFieldValue('Priority');
    var number_outdelayduty = block.getFieldValue('OutDelayDuty');
    var dropdown_p_select = block.getFieldValue('P_Select');
    var dropdown_n_select = block.getFieldValue('N_Select');
    var dropdown_p_sw = block.getFieldValue('P_SW');
    var dropdown_outpt_en = block.getFieldValue('Outpt_En');
    var dropdown_invcmpo = block.getFieldValue('InvCMPO');
    var dropdown_100nsfilter = block.getFieldValue('100nsFilter');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_CMPE'] = '#include "myLib/CMPE.h"//声明库头文件';
    Blockly.Arduino.definitions_['defin_HC_CMPE'] = 'xdata CMP_InitDefine CMP_InitStructure = {0,0,0,0,0,0,0,0,0,0,0};//声明全局结构体缓存';
    var code = 'CMP_InitStructure.CMP_EN = '+dropdown_en+';\nCMP_InitStructure.CMP_RiseInterruptEn = ' +dropdown_riseinte+ ';\nCMP_InitStructure.CMP_FallInterruptEn = '+dropdown_fallinte+';\nCMP_InitStructure.CMP_P_Select = '+dropdown_p_select+';\nCMP_InitStructure.CMP_N_Select = '+dropdown_n_select+';\nCMP_InitStructure.CMP_InvCMPO = '+dropdown_invcmpo+';\nCMP_InitStructure.CMP_100nsFilter = '+dropdown_100nsfilter +';\nCMP_InitStructure.CMP_Outpt_En = '+dropdown_outpt_en+';\nCMP_InitStructure.CMP_P_SW = '+dropdown_p_sw+';\nCMP_InitStructure.CMP_OutDelayDuty = '+number_outdelayduty+';\nCMP_InitStructure.CMP_Priority = '+dropdown_priority+';\nCMP_Inilize(&CMP_InitStructure); //比较器参数写入\n';
    return code;
};
Blockly.Arduino['cmp_du'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_CMPE'] = '#include "myLib/CMPE.h"//声明库头文件';
    Blockly.Arduino.definitions_['defin_HC_CMPE'] = 'xdata CMP_InitDefine CMP_InitStructure = {0,0,0,0,0,0,0,0,0,0,0};//声明全局结构体缓存';
    var code = 'CMP_du()';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['cmp_read'] = function(block) {
    var value_name = Blockly.Arduino.valueToCode(block, 'NAME', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_CMPE'] = '#include "myLib/CMPE.h"//声明库头文件';
    Blockly.Arduino.definitions_['defin_HC_CMPE'] = 'xdata CMP_InitDefine CMP_InitStructure = {0,0,0,0,0,0,0,0,0,0,0};//声明全局结构体缓存';
    var code = 'CMP_read('+value_name+');//配置ADC模拟通道\n';
    return code;
};

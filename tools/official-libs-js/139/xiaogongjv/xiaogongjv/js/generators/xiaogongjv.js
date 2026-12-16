Blockly.Arduino['jiegouti_1'] = function(block) {
    var variable_jgm = Blockly.Arduino.variableDB_.getName(block.getFieldValue('JGM'), Blockly.Variables.NAME_TYPE);
    var text_jgl = block.getFieldValue('JGL');
    var text_zhi = block.getFieldValue('ZHI');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['var_declare_' + 'xdata  ' + text_jgl + '  ' + variable_jgm + '={' + text_zhi + '};__声明结构体并赋初值。'] = 'xdata  ' + text_jgl + '  ' + variable_jgm + '={' + text_zhi + '};//声明结构体并赋初值。'
    return '';
};
Blockly.Arduino['return'] = function(block) {
    var value_name = Blockly.Arduino.valueToCode(block, 'NAME', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = 'return '+value_name+';//放在函数结构里作为函数的结束接口，返回值可以为空。\n';
    return code;
};
Blockly.Arduino['shuzuming'] = function(block) {
    var text_name = block.getFieldValue('NAME');
    // TODO: Assemble Arduino into code variable.
    var code = text_name;
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['include_1'] = function(block) {
    var text_name = block.getFieldValue('NAME');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_t'+text_name] = '#include   "'+text_name+'.h"'
    return '';
};
Blockly.Arduino['include_2'] = function(block) {
    var text_name = block.getFieldValue('NAME');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_t'+text_name] = '#include   <'+text_name+'.h>'
    return '';
};
Blockly.Arduino['includ_6'] = function(block) {
    var text_name = block.getFieldValue('NAME');
    var text_name1 = block.getFieldValue('NAME1');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_'+text_name] = '#define   '+text_name+'   '+text_name1+ ''
    return '';
};
Blockly.Arduino['wanneng_1'] = function(block) {
    var text_name = block.getFieldValue('NAME');
    // TODO: Assemble Arduino into code variable.
    var code = ''+ text_name +'\n';
    return code;
};
Blockly.Arduino['wanneng_2'] = function(block) {
    var text_name = block.getFieldValue('NAME');
    // TODO: Assemble Arduino into code variable.
    var code = ''+ text_name;
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['wanneng_3'] = function(block) {
    var text_name = block.getFieldValue('NAME');
    var value_name = Blockly.Arduino.valueToCode(block, 'NAME', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = text_name + ' = ' + value_name + ';\n';
    return code;
};
Blockly.Arduino['mingling'] = function(block) {
    var text_name = block.getFieldValue('NAME');
    // TODO: Assemble Arduino into code variable.
    var code = ''+text_name+';\n';
    return code;
};
Blockly.Arduino['minglinc'] = function(block) {
    var text_name = block.getFieldValue('NAME');
    var text_name1 = block.getFieldValue('NAME1');
    // TODO: Assemble Arduino into code variable.
    var code = ''+text_name+'('+text_name1+')';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['minglin'] = function(block) {
    var text_name = block.getFieldValue('NAME');
    var text_name1 = block.getFieldValue('NAME1');
    // TODO: Assemble Arduino into code variable.
    var code = ''+text_name+'('+text_name1+');\n';
    return code;
};
Blockly.Arduino['zijia_1'] = function(block) {
    var dropdown_bian = block.getFieldValue('BIAN');
    var variable_lian = Blockly.Arduino.variableDB_.getName(block.getFieldValue('LIAN'), Blockly.Variables.NAME_TYPE);
    // TODO: Assemble Arduino into code variable.
    var code = dropdown_bian + variable_lian;
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['zijia_2'] = function(block) {
    var variable_bian = Blockly.Arduino.variableDB_.getName(block.getFieldValue('BIAN'), Blockly.Variables.NAME_TYPE);
    var dropdown_lian = block.getFieldValue('LIAN');
    // TODO: Assemble Arduino into code variable.
    var code = variable_bian + dropdown_lian;
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['zijia_3'] = function(block) {
    var variable_bian = Blockly.Arduino.variableDB_.getName(block.getFieldValue('BIAN'), Blockly.Variables.NAME_TYPE);
    var dropdown_lian = block.getFieldValue('LIAN');
    // TODO: Assemble Arduino into code variable.
    var code = variable_bian + dropdown_lian + ';\n';
    return code;
};
Blockly.Arduino['zhushi_1'] = function(block) {
    var text_name = block.getFieldValue('NAME');
    // TODO: Assemble Arduino into code variable.
    var code = '//⬇⬇⬇'+text_name+'\n';
    return code;
};
Blockly.Arduino['zhushi_2'] = function(block) {
    var text_name = block.getFieldValue('NAME');
    // TODO: Assemble Arduino into code variable.
    var code = '//==========================='+text_name+'===========================\n';
    return code;
};
Blockly.Arduino['insertionsort_int'] = function(block) {
    var value_arg1 = Blockly.Arduino.valueToCode(block, 'ARG1', Blockly.Arduino.ORDER_ATOMIC);
    var value_arg2 = Blockly.Arduino.valueToCode(block, 'ARG2', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_insertionsort_int'] = '#include "xiaogju.h"';
    Blockly.Arduino.definitions_['define_' + 'gj_px'] = '#define ' + 'gj_px'
    var code = 'insertionsort(' +value_arg1+ ',' +value_arg2+ ');//整数数组插入排序\n';
    return code;
};
Blockly.Arduino['qudianya'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_insertionsort_int'] = '#include "mylib/xiaogju.h"';
    Blockly.Arduino.setups_['adc_init_ADC_REF'] = 'adc_init(ADC_REF , ADC_SYSclk_DIV_2, ADC_12BIT); //ADC初始化';
    
    Blockly.Arduino.definitions_['define_' + 'gj_dgd'] = '#define gj_dgd'
    var code = 'gongdian()';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['adp_js'] = function(block) {
    var value_yingjiao = Blockly.Arduino.valueToCode(block, 'yingjiao', Blockly.Arduino.ORDER_ATOMIC);
    var number_cishu = block.getFieldValue('cishu');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_insertionsort_int'] = '#include "mylib/xiaogju.h"';
    Blockly.Arduino.setups_['adc_init_' + value_yingjiao] = 'adc_init(' + value_yingjiao + ', ADC_SYSclk_DIV_2, ADC_12BIT); //ADC初始化';
    
    
    Blockly.Arduino.definitions_['define_' + 'gj_dadc'] = '#define ' + 'gj_dadc'
    var code = 'adc_read_average('+value_yingjiao +','+number_cishu +')';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['adc_js1'] = function(block) {
    var value_yingjiao = Blockly.Arduino.valueToCode(block, 'yingjiao', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_insertionsort_int'] = '#include "mylib/xiaogju.h"';
    Blockly.Arduino.setups_['adc_init_' + value_yingjiao] = 'adc_init(' + value_yingjiao + ', ADC_SYSclk_DIV_2, ADC_12BIT); //ADC初始化';
    
    
    
    Blockly.Arduino.definitions_['define_' + 'gj_djd'] = '#define gj_djd ';
    var code = 'ADCdian('+value_yingjiao +')';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['kanmengou'] = function(block) {
    var dropdown_name1 = block.getFieldValue('NAME1');
    // TODO: Assemble Arduino into code variable.
    var code = 'WDT_CONTR = '+dropdown_name1 +';//在溢出设定时间到前调用\n';
    return code;
};
Blockly.Arduino['diaodian_huanxin'] = function(block) {
    var number_name = block.getFieldValue('NAME');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_insertionsort_int'] = '#include "xiaogju.h"';
    Blockly.Arduino.definitions_['define_' + 'gj_dd'] = '#define ' + 'gj_dd'
    var code = 'DIAODIAN_HUANXIN('+ number_name  +');//取值范围1~16000MS.\n';
    return code;
};
Blockly.Arduino['uintwei_du'] = function(block) {
    var value_name = Blockly.Arduino.valueToCode(block, 'NAME', Blockly.Arduino.ORDER_ATOMIC);
    var value_name1 = Blockly.Arduino.valueToCode(block, 'NAME1', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = '('+value_name+'>>'+value_name1+ ')&0x0001';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['uintwei_xie'] = function(block) {
    var value_name = Blockly.Arduino.valueToCode(block, 'NAME', Blockly.Arduino.ORDER_ATOMIC);
    var value_name1 = Blockly.Arduino.valueToCode(block, 'NAME1', Blockly.Arduino.ORDER_ATOMIC);
    var dropdown_name2 = block.getFieldValue('NAME2');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_insertionsort_int'] = '#include "xiaogju.h"';
    Blockly.Arduino.definitions_['define_' + 'gj_xs'] = '#define ' + 'gj_xs'
    var code = 'uintwei_xie(' + value_name + ',' + value_name1 + ',' + dropdown_name2 + ')';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['bian_liang'] = function(block) {
    var variable_name = Blockly.Arduino.variableDB_.getName(block.getFieldValue('NAME'), Blockly.Variables.NAME_TYPE);
    // TODO: Assemble Arduino into code variable.
    var code = variable_name;
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['uintwei_bxie1'] = function(block) {
    var value_name = Blockly.Arduino.valueToCode(block, 'NAME', Blockly.Arduino.ORDER_ATOMIC);
    var value_name1 = Blockly.Arduino.valueToCode(block, 'NAME1', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = value_name+' |= (0x0001<<'+value_name1+');';
    return code;
};
Blockly.Arduino['uintwei_bxie0'] = function(block) {
    var value_name = Blockly.Arduino.valueToCode(block, 'NAME', Blockly.Arduino.ORDER_ATOMIC);
    var value_name1 = Blockly.Arduino.valueToCode(block, 'NAME1', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = value_name+' &= (~(0x0001<<'+value_name1+'));';
    return code;
};
Blockly.Arduino['bianliang'] = function(block) {
    var number_name = block.getFieldValue('NAME');
    // TODO: Assemble Arduino into code variable.
    var code = number_name;
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['float_char'] = function(block) {
    var value_shu = Blockly.Arduino.valueToCode(block, 'SHU', Blockly.Arduino.ORDER_ATOMIC);
    var value_xiao = Blockly.Arduino.valueToCode(block, 'XIAO', Blockly.Arduino.ORDER_ATOMIC);
    var text_szu = block.getFieldValue('SZU');
    var dropdown_hhang = block.getFieldValue('HHANG');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_insertionsort_int'] = '#include "xiaogju.h"';
    Blockly.Arduino.definitions_['define_' + 'gj_foca'] = '#define ' + 'gj_foca'
    var code = 'Float_Char('+value_shu+','+text_szu+','+value_xiao+','+dropdown_hhang +')';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};

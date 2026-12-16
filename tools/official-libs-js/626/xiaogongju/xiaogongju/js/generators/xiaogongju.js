Blockly.Arduino['wt_bian_liang'] = function(block) {
    var variable_name = Blockly.Arduino.variableDB_.getName(block.getFieldValue('NAME'), Blockly.Variables.NAME_TYPE);
    // TODO: Assemble Arduino into code variable.
    var code = variable_name;
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['wt_jiegouti_1'] = function(block) {
    var variable_jgm = Blockly.Arduino.variableDB_.getName(block.getFieldValue('JGM'), Blockly.Variables.NAME_TYPE);
    var text_jgl = block.getFieldValue('JGL');
    var text_zhi = block.getFieldValue('ZHI');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['var_declare_' + text_jgl + '  ' + variable_jgm + '={' + text_zhi + '};__声明结构体并赋初值。'] = text_jgl + '  ' + variable_jgm + '={' + text_zhi + '};//声明结构体并赋初值。'
    return '';
};
Blockly.Arduino['wt_return'] = function(block) {
    var value_name = Blockly.Arduino.valueToCode(block, 'NAME', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = 'return '+value_name+';//放在函数结构里作为函数的结束接口，返回值可以为空。\n';
    return code;
};
Blockly.Arduino['wt_include_1'] = function(block) {
    var text_name = block.getFieldValue('NAME');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_t'+text_name] = '#include   "'+text_name+'.h"'
    return null;
};
Blockly.Arduino['wt_include_2'] = function(block) {
    var text_name = block.getFieldValue('NAME');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_t'+text_name] = '#include   <'+text_name+'.h>'
    return null;
};
Blockly.Arduino['wt_includ_6'] = function(block) {
    var text_name = block.getFieldValue('NAME');
    var text_name1 = block.getFieldValue('NAME1');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_'+text_name] = '#define   '+text_name+'   '+text_name1+ ''
    return null;
};
Blockly.Arduino['wt_wanneng'] = function(block) {
    var text_name = block.getFieldValue('NAME');
    // TODO: Assemble Arduino into code variable.
    var code = ''+ text_name +'\n';
    return code;
};
Blockly.Arduino['wt_wanneng1'] = function(block) {
    var text_name = block.getFieldValue('NAME');
    // TODO: Assemble Arduino into code variable.
    var code = ''+ text_name;
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['wt_wanneng2'] = function(block) {
    var text_name = block.getFieldValue('NAME');
    var value_name = Blockly.Arduino.valueToCode(block, 'NAME', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = text_name + ' = ' + value_name + ';\n';
    return code;
};
Blockly.Arduino['wt_minglinc'] = function(block) {
    var text_name = block.getFieldValue('NAME');
    var text_name1 = block.getFieldValue('NAME1');
    // TODO: Assemble Arduino into code variable.
    var code = ''+text_name+'('+text_name1+')';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['wt_minglin'] = function(block) {
    var text_name = block.getFieldValue('NAME');
    var text_name1 = block.getFieldValue('NAME1');
    // TODO: Assemble Arduino into code variable.
    var code = ''+text_name+'('+text_name1+');\n';
    return code;
};
Blockly.Arduino['wt_zijia_a'] = function(block) {
    var dropdown_bian = block.getFieldValue('BIAN');
    var variable_lian = Blockly.Arduino.variableDB_.getName(block.getFieldValue('LIAN'), Blockly.Variables.NAME_TYPE);
    // TODO: Assemble Arduino into code variable.
    var code = dropdown_bian + variable_lian+ ';\n';
    return code;
};
Blockly.Arduino['wt_zijia_c'] = function(block) {
    var variable_bian = Blockly.Arduino.variableDB_.getName(block.getFieldValue('BIAN'), Blockly.Variables.NAME_TYPE);
    var dropdown_lian = block.getFieldValue('LIAN');
    // TODO: Assemble Arduino into code variable.
    var code = variable_bian + dropdown_lian;
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['wt_zijia_b'] = function(block) {
    var variable_bian = Blockly.Arduino.variableDB_.getName(block.getFieldValue('BIAN'), Blockly.Variables.NAME_TYPE);
    var dropdown_lian = block.getFieldValue('LIAN');
    // TODO: Assemble Arduino into code variable.
    var code = variable_bian + dropdown_lian + ';\n';
    return code;
};
Blockly.Arduino['wt_zhushi_1'] = function(block) {
    var text_name = block.getFieldValue('NAME');
    // TODO: Assemble Arduino into code variable.
    var code = '//'+text_name+'\n';
    return code;
};
Blockly.Arduino['wt_zhushi_2'] = function(block) {
    var text_name = block.getFieldValue('NAME');
    // TODO: Assemble Arduino into code variable.
    var code = '//==========================='+text_name+'===========================\n';
    return code;
};
Blockly.Arduino['wt_uintwei_du'] = function(block) {
    var value_name = Blockly.Arduino.valueToCode(block, 'NAME', Blockly.Arduino.ORDER_ATOMIC);
    var value_name1 = Blockly.Arduino.valueToCode(block, 'NAME1', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = '('+value_name+'>>'+value_name1+ ')&0x0001';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['wt_uintwei_xie'] = function(block) {
    var value_shu = Blockly.Arduino.valueToCode(block, 'SHU', Blockly.Arduino.ORDER_ATOMIC);
    var value_wei = Blockly.Arduino.valueToCode(block, 'WEI', Blockly.Arduino.ORDER_ATOMIC);
    var dropdown_fu = block.getFieldValue('FU');
    // TODO: Assemble Arduino into code variable.
    var code = value_shu + dropdown_fu + value_wei + '))';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['wt_uintwei_bxie'] = function(block) {
    var value_name = Blockly.Arduino.valueToCode(block, 'NAME', Blockly.Arduino.ORDER_ATOMIC);
    var value_name1 = Blockly.Arduino.valueToCode(block, 'NAME1', Blockly.Arduino.ORDER_ATOMIC);
    var dropdown_fu = block.getFieldValue('FU');
    // TODO: Assemble Arduino into code variable.
    var code = value_name+ dropdown_fu +value_name1+'));';
    return code;
};
Blockly.Arduino['wt_zijia_d'] = function(block) {
    var value_name = Blockly.Arduino.valueToCode(block, 'NAME', Blockly.Arduino.ORDER_ATOMIC);
    var dropdown_lian = block.getFieldValue('LIAN');
    var value_can = Blockly.Arduino.valueToCode(block, 'CAN', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = value_name + dropdown_lian + value_can + ';' + '\n';
    return code;
};

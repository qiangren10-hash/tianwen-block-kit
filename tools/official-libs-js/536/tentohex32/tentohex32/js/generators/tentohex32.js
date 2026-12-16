Blockly.Arduino['shou_fa_fa'] = function(block) {
    var dropdown_shoufa_fuhao = block.getFieldValue('shoufa_fuhao');
    var value_shoufa_zhi = Blockly.Arduino.valueToCode(block, 'shoufa_zhi', Blockly.Arduino.ORDER_ATOMIC);
    var dropdown_shoufa_fuhao2 = block.getFieldValue('shoufa_fuhao2');
    var value_shoufa_zhi2 = Blockly.Arduino.valueToCode(block, 'shoufa_zhi2', Blockly.Arduino.ORDER_ATOMIC);
    var value_shuzu_cd = Blockly.Arduino.valueToCode(block, 'shuzu_cd', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = 'is_fa_bl = (fa_num' + dropdown_shoufa_fuhao + value_shoufa_zhi + dropdown_shoufa_fuhao2 + value_shoufa_zhi2 + ');   is_fa_sz[' + value_shuzu_cd + '] = is_fa_bl;\n' + '\n';
    return code;
};
Blockly.Arduino['shou_fa_init'] = function(block) {
    var dropdown_imfaxiala = block.getFieldValue('imfaxiala');
    var value_imfashuzu = Blockly.Arduino.valueToCode(block, 'imfashuzu', Blockly.Arduino.ORDER_ATOMIC);
    var dropdown_imshouxiala = block.getFieldValue('imshouxiala');
    var value_imshoushuzu = Blockly.Arduino.valueToCode(block, 'imshoushuzu', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['var_declare_' + dropdown_imfaxiala + ' fa_num ' + '=0;'] = dropdown_imfaxiala + ' fa_num ' + '=0;'
    Blockly.Arduino.definitions_['var_declare_' + dropdown_imfaxiala + ' is_fa_bl  ' + '=0;'] = dropdown_imfaxiala + ' is_fa_bl  ' + '=0;'
    Blockly.Arduino.definitions_['var_declare_' + dropdown_imshouxiala + ' is_shou_bl ' + '=0;'] = dropdown_imshouxiala + ' is_shou_bl ' + '=0;'
    Blockly.Arduino.definitions_['var_declare_' + dropdown_imshouxiala + ' shou_num ' + '=0;'] = dropdown_imshouxiala + ' shou_num ' + '=0;'
    Blockly.Arduino.definitions_['var_declare_' + dropdown_imfaxiala + '  is_fa_sz[' + value_imfashuzu + '];'] = dropdown_imfaxiala + '  is_fa_sz[' + value_imfashuzu + '];'
    Blockly.Arduino.definitions_['var_declare_' + dropdown_imshouxiala + '   is_shou_sz[' + value_imshoushuzu + '];'] = dropdown_imshouxiala + '   is_shou_sz[' + value_imshoushuzu + '];'
    var code = '\n';
    return code;
};
Blockly.Arduino['shou_fa_fasz'] = function(block) {
    var value_nweifasongsz = Blockly.Arduino.valueToCode(block, 'nweifasongsz', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = 'is_fa_sz[' + value_nweifasongsz + ']';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['shou_fa_num'] = function(block) {
    var value_nweifajia = Blockly.Arduino.valueToCode(block, 'nweifajia', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = 'fa_num=' + value_nweifajia + ';' + '\n';
    return code;
};
Blockly.Arduino['shou_fa_shou'] = function(block) {
    var dropdown_shoufa_fuhao = block.getFieldValue('shoufa_fuhao');
    var value_shoufa_zhi = Blockly.Arduino.valueToCode(block, 'shoufa_zhi', Blockly.Arduino.ORDER_ATOMIC);
    var value_shuzu_cd = Blockly.Arduino.valueToCode(block, 'shuzu_cd', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = ' is_shou_bl = is_shou_sz[' + value_shuzu_cd + '];   shou_num |= is_shou_bl' + dropdown_shoufa_fuhao + value_shoufa_zhi + ';\n' + '\n';
    return code;
};
Blockly.Arduino['shou_fa_shuoming'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    var code = '\n';
    return code;
};
Blockly.Arduino['shou_fa_jieshou'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    var code = 'shou_num';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['shou_fa_xtoa'] = function(block) {
    var text_name = block.getFieldValue('NAME');
    var text_cd = block.getFieldValue('CD');
    var value_isnum = Blockly.Arduino.valueToCode(block, 'isnum', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['var_declare_' + 'char  ' + text_name + '[' + text_cd + '];'] = 'char  ' + text_name + '[' + text_cd + '];'
    Blockly.Arduino.definitions_['include_' + 'mylib_i_l_toa'] = '#include ' + '"mylib/i_l_toa.h"'
    var code = '_itoa(' + value_isnum + ',' + text_name + ',' + '10' + ');' + '\n';
    return code;
};
Blockly.Arduino['shou_fa_xtoasz'] = function(block) {
    var text_name = block.getFieldValue('NAME');
    // TODO: Assemble Arduino into code variable.
    var code = text_name;
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};

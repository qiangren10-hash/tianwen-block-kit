Blockly.Arduino['annotating_code_hdy02'] = function(block) {
    var text_hdy02_name = block.getFieldValue('hdy02_NAME');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['define_' + '__' + text_hdy02_name] = '#define ' + '//' + text_hdy02_name
    return '';
};
Blockly.Arduino['annotating_code_hdy01'] = function(block) {
    var text_hdy01_name01 = block.getFieldValue('HDY01_NAME01');
    var text_hdy01_name02 = block.getFieldValue('HDY01_NAME02');
    var text_hdy01_name03 = block.getFieldValue('HDY01_NAME03');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['define_' + text_hdy01_name01 + ' ' + text_hdy01_name02 + '__' + text_hdy01_name03] = '#define ' + text_hdy01_name01 + ' ' + text_hdy01_name02 + '//' + text_hdy01_name03
    return '';
};
Blockly.Arduino['comment_picture_change'] = function(block) {
    var text_picture_width = block.getFieldValue('picture_width');
    var text_picture_height = block.getFieldValue('picture_height');
    var text_picture_data = block.getFieldValue('picture_data');
    // TODO: Assemble Arduino into code variable.
    return '';
};
Blockly.Arduino['annotating_code_zx'] = function(block) {
    var text_zx_name = block.getFieldValue('ZX_NAME');
    var statements_zx_name = Blockly.Arduino.statementToCode(block, 'ZX_NAME');
    // TODO: Assemble Arduino into code variable.
    var code = '/*' + text_zx_name + '*/\n' + statements_zx_name + '\n' + '\n';
    return code;
};
Blockly.Arduino['annotating_code_hdy'] = function(block) {
    var text_hdy_name = block.getFieldValue('HDY_NAME');
    var text_hdy_name1 = block.getFieldValue('HDY_NAME1');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['define_' + text_hdy_name + '__' + text_hdy_name1] = '#define ' + text_hdy_name + '//' + text_hdy_name1
    return '';
};
Blockly.Arduino['annotating_code_tyj'] = function(block) {
    var text_tyj_name = block.getFieldValue('TYJ_NAME');
    var statements_tyj_name = Blockly.Arduino.statementToCode(block, 'TYJ_NAME');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + statements_tyj_name + '__' + text_tyj_name + '\n'] = '#include "' + statements_tyj_name + '//' + text_tyj_name + '\n' + '"'
    return '';
};
Blockly.Arduino['annotating_code_bl'] = function(block) {
    var text_bl_name = block.getFieldValue('BL_NAME');
    var statements_bl_name = Blockly.Arduino.statementToCode(block, 'BL_NAME');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['var_declare_' + '_*' + text_bl_name + '*_\n' + statements_bl_name + '\n'] = '/*' + text_bl_name + '*/\n' + statements_bl_name + '\n'
    return '';
};
Blockly.Arduino['annotating_code_lsm'] = function(block) {
    var text_lsm_name = block.getFieldValue('LSM_NAME');
    var statements_lsm_name = Blockly.Arduino.statementToCode(block, 'LSM_NAME');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['var_declare_' + '_*' + text_lsm_name + '*_\n' + statements_lsm_name + '\n'] = '/*' + text_lsm_name + '*/\n' + statements_lsm_name + '\n'
    return '';
};
Blockly.Arduino['annotating_code_ccp'] = function(block) {
    var text_cch_name = block.getFieldValue('CCH_NAME');
    var statements_cch_name1 = Blockly.Arduino.statementToCode(block, 'CCH_NAME1');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.setups_['_*' + text_cch_name + '*_\n' + statements_cch_name1 + '\n'] = '/*' + text_cch_name + '*/\n' + statements_cch_name1 + '\n'
    return '';
};
Blockly.Arduino['annotating_code'] = function(block) {
    var text_name = block.getFieldValue('NAME');
    var statements_name1 = Blockly.Arduino.statementToCode(block, 'NAME1');
    // TODO: Assemble Arduino into code variable.
    var code = "/*" + text_name + "*/\n" + statements_name1 + "\n";;
    return code;
};

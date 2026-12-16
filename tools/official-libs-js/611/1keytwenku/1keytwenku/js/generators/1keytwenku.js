Blockly.Arduino['ku_yu_chuli_daima'] = function(block) {
    var value_ku_pin = Blockly.Arduino.valueToCode(block, 'KU_PIN', Blockly.Arduino.ORDER_ATOMIC);
    var statements_pin_and_types = Blockly.Arduino.statementToCode(block, 'pin_and_types');
    // TODO: Assemble Arduino into code variable.
    var code = 'var ' + value_ku_pin + '_port = value_' + value_ku_pin + '.slice(0, 2);  \n' + 'var ' + value_ku_pin + '_pin = 0x01 << value_' + value_ku_pin + '.slice(3);  \n' + 'if (' + value_ku_pin + '_pin < 0x10) {  \n' + value_ku_pin + '_pin = \'0x0\' + ' + value_ku_pin + '_pin.toString(16);  \n     } else {  \n' + value_ku_pin + '_pin = \'0x\' + ' + value_ku_pin + '_pin.toString(16);  \n     }  \n' + statements_pin_and_types + '\n';
    return code;
};
Blockly.Arduino['ku_shadowtype'] = function(block) {
    var dropdown_ku_kj_tys = block.getFieldValue('ku_kj_tys');
    var statements_ku_shadow = Blockly.Arduino.statementToCode(block, 'ku_shadow');
    // TODO: Assemble Arduino into code variable.
    var code = '<shadow type="' + dropdown_ku_kj_tys + '"> \n' + statements_ku_shadow + '</shadow>' + '\n';
    return code;
};
Blockly.Arduino['ku_kongjiang'] = function(block) {
    var dropdown_ku_kong = block.getFieldValue('ku_kong');
    var value_ku_types_names = Blockly.Arduino.valueToCode(block, 'ku_types_names', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = '<field name="' + dropdown_ku_kong + '">' + value_ku_types_names + '</field>' + '\n';
    return code;
};
Blockly.Arduino['ku_baohan'] = function(block) {
    var text_ku_kuangname = block.getFieldValue('ku_kuangname');
    var statements_baohan = Blockly.Arduino.statementToCode(block, 'baohan');
    // TODO: Assemble Arduino into code variable.
    var code = '<block type="' + text_ku_kuangname + '"> \n' + statements_baohan + '</block>' + '\n';
    return code;
};
Blockly.Arduino['ku_values'] = function(block) {
    var text_ku_val = block.getFieldValue('ku_val');
    var statements_ku_t_val = Blockly.Arduino.statementToCode(block, 'ku_t_val');
    // TODO: Assemble Arduino into code variable.
    var code = '<value name="' + text_ku_val + '"> \n' + statements_ku_t_val + '</value>' + '\n';
    return code;
};
Blockly.Arduino['ku_yuju'] = function(block) {
    var text_yujuname = block.getFieldValue('yujuname');
    var statements_ku_yj_val = Blockly.Arduino.statementToCode(block, 'ku_yj_val');
    // TODO: Assemble Arduino into code variable.
    var code = '<statements name="' + text_yujuname + '"> \n' + statements_ku_yj_val + '</statements>' + '\n';
    return code;
};
Blockly.Arduino['ku_pintypeisme_define'] = function(block) {
    var value_pin = Blockly.Arduino.valueToCode(block, 'PIN', Blockly.Arduino.ORDER_ATOMIC);
    var text_qian_biao_zhi = block.getFieldValue('qian_biao_zhi');
    var text_define_ = block.getFieldValue('define ');
    var text_hou_biao_zhi = block.getFieldValue('hou_biao_zhi');
    var dropdown_pin_types1 = block.getFieldValue('pin_types1');
    var dropdown_pin_types2 = block.getFieldValue('pin_types2');
    var dropdown_pin_types3 = block.getFieldValue('pin_types3');
    // TODO: Assemble Arduino into code variable.
    var code = 'Blockly.Arduino.definitions_[\'define_' + text_qian_biao_zhi + text_define_ + text_hou_biao_zhi + '\'] = \'#define ' + text_qian_biao_zhi + text_define_ + text_hou_biao_zhi + ' {\' + ' + value_pin + '_port + \'' + dropdown_pin_types1 + '\' + ' + value_pin + '_pin + \';\' + ' + value_pin + '_port + \'' + dropdown_pin_types2 + '\' + ' + value_pin + '_pin + \';}//\' + value_' + value_pin + ' + \'' + dropdown_pin_types3 + '\';' + '\n';
    return code;
};
Blockly.Arduino['ku_pintypeisme_hongss'] = function(block) {
    var text_hongiss = block.getFieldValue('HONGISS');
    var value_hhzhix = Blockly.Arduino.valueToCode(block, 'hhzhix', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = 'Blockly.Arduino.definitions_[\'define_' + text_hongiss + '] = \'#define  \' + \'' + text_hongiss + '   \' + \'' + value_hhzhix + '\'' + '\n';
    return code;
};
Blockly.Arduino['ku_pintypeisme_include'] = function(block) {
    var dropdown_llbzi = block.getFieldValue('llbzi');
    var text_wenjianmiing = block.getFieldValue('wenjianmiing');
    var text_typeis = block.getFieldValue('typeis');
    // TODO: Assemble Arduino into code variable.
    var code = 'Blockly.Arduino.definitions_[\'include_' + text_wenjianmiing + '\'] = \'#include "' + dropdown_llbzi + text_wenjianmiing + '.' + text_typeis + '"\';' + '\n';
    return code;
};

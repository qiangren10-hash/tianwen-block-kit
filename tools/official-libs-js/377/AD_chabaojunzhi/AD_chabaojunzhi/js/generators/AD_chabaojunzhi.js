Blockly.Arduino['biao_ming'] = function(block) {
    var text_ming = block.getFieldValue('ming');
    // TODO: Assemble Arduino into code variable.
    var code = text_ming;
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['chabiao_tybiao'] = function(block) {
    var text_lei = block.getFieldValue('lei');
    var text_biaoming = block.getFieldValue('biaoming');
    var text_biao = block.getFieldValue('biao');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_'+ text_biaoming ] =text_lei+ '  ' + text_biaoming + ' [][2]={'+text_biao+'};'
    return '';
};
Blockly.Arduino['chabiao_lvbo'] = function(block) {
    var value_zuming = Blockly.Arduino.valueToCode(block, 'zuming', Blockly.Arduino.ORDER_ATOMIC);
    var number_ji = block.getFieldValue('JI');
    var number_fu = block.getFieldValue('FU');
    var text_td = block.getFieldValue('TD');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_CHABIAO_CZ'] = '#include "mylib/chabiao_chazhi.h"';
    Blockly.Arduino.definitions_['definit_chabiao_'+text_td ] = 'lvbo_HC xdata CHABIAO_HC'+text_td+' = {0,0,0}; //声明A1通道全局结构体缓存'
    Blockly.Arduino.definitions_['define_' + 'cb_lb'] = '#define ' + 'cb_lb'
    var code = 'chabiao_lvbo('+ value_zuming +','+number_ji+','+number_fu +',&CHABIAO_HC'+text_td+')';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['chabiao_temp'] = function(block) {
    var value_zhi = Blockly.Arduino.valueToCode(block, 'zhi', Blockly.Arduino.ORDER_ATOMIC);
    var value_mingz = Blockly.Arduino.valueToCode(block, 'mingz', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_CHABIAO_CZ'] = '#include "mylib/chabiao_chazhi.h"';
    Blockly.Arduino.definitions_['define_' + 'cb_js'] = '#define ' + 'cb_js'
    var code = 'chabiao_chazhi('+ value_zhi +','+value_mingz +',sizeof'+ value_mingz + ' / sizeof'+ value_mingz + '[0])';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};

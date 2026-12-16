Blockly.Arduino['tw32_biaoming'] = function(block) {
    var text_ming = block.getFieldValue('ming');
    // TODO: Assemble Arduino into code variable.
    var code = text_ming;
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['tw32_erweibiao'] = function(block) {
    var text_biaoming = block.getFieldValue('biaoming');
    var text_biao = block.getFieldValue('biao');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_TW32_CHABIAO'] = '#include "mylib/TW32_chabiao.h"';
    Blockly.Arduino.definitions_['include_'+ text_biaoming ] = 'const  ' + text_biaoming + '[][2]={'+text_biao+'};'
    return '';
};
Blockly.Arduino['tw32_chabiao'] = function(block) {
    var value_zhi = Blockly.Arduino.valueToCode(block, 'zhi', Blockly.Arduino.ORDER_ATOMIC);
    var value_mingz = Blockly.Arduino.valueToCode(block, 'mingz', Blockly.Arduino.ORDER_ATOMIC);
    var text_td = block.getFieldValue('TD');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_TW32_CHABIAO'] = '#include "mylib/TW32_chabiao.h"';
    Blockly.Arduino.definitions_['TW32_CHABIAO_'+text_td+'_TD'] = 'TW32_CHABIAO tw32_chabiao_'+text_td+'td;'
    var code = 'tw32_chabiao_'+text_td+'td.jisuan(' + value_zhi + ','+ value_mingz + ',sizeof'+ value_mingz + ' / sizeof'+ value_mingz + '[0])';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['tw32__lvbo'] = function(block) {
    var value_zuming = Blockly.Arduino.valueToCode(block, 'zuming', Blockly.Arduino.ORDER_ATOMIC);
    var number_ji = block.getFieldValue('JI');
    var number_fu = block.getFieldValue('FU');
    var text_td = block.getFieldValue('TD');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_TW32_CHABIAO'] = '#include "mylib/TW32_chabiao.h"';
    Blockly.Arduino.definitions_['TW32_CHABIAO_'+text_td+'_TD'] = 'TW32_CHABIAO tw32_chabiao_'+text_td+'td;'
    var code = 'tw32_chabiao_'+text_td+'td.lvbo_hd('+value_zuming + ',' + number_ji  + ',' + number_fu +')';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};

Blockly.Arduino['key_scan'] = function(block) {
    var value_pin = Blockly.Arduino.valueToCode(block, 'pin', Blockly.Arduino.ORDER_ATOMIC);
    var statements_danji = Blockly.Arduino.statementToCode(block, 'danji');
    var statements_shuangji = Blockly.Arduino.statementToCode(block, 'shuangji');
    var statements_sanji = Blockly.Arduino.statementToCode(block, 'sanji');
    var statements_changan = Blockly.Arduino.statementToCode(block, 'changan');
    var statements_changankai = Blockly.Arduino.statementToCode(block, 'changankai');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_CH32V_Key'] = '#include "' + 'myLib/CH32V_Key.h' + '"'
    Blockly.Arduino.definitions_['var_declare_' + 'Key Key_' + value_pin + '_' + value_pin + ''] = 'Key Key_' + value_pin + '(' + value_pin + ');'
    Blockly.Arduino.setups_['pinMode_' + value_pin + '_ GPIO_Mode_IPU'] = 'pinMode(' + value_pin + ', GPIO_Mode_IPU);'
    var code = 'switch (Key_' + value_pin + '.Key_Scan(digitalRead(' + value_pin + '))) {' + '\n' + 'case 1:' + '\n' + statements_danji + 'break;' + '\n' + 'case 2:' + '\n' + statements_shuangji + 'break;' + '\n' + 'case 3:' + '\n' + statements_sanji + 'break;' + '\n' + 'case 4:' + '\n' + statements_changan + 'break;' + '\n' + 'case 5:' + '\n' + statements_changankai + 'break;' + '\n' + '}' + '\n';
    return code;
};
Blockly.Arduino['key_shezhi'] = function(block) {
    var number_xiaodou = block.getFieldValue('XIAODOU');
    var number_shuangji = block.getFieldValue('SHUANGJI');
    var number_changan = block.getFieldValue('CHANGAN');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['define_' + 'Key_Delay_Time   ' + number_xiaodou + ' __按键消抖时间'] = '#define ' + 'Key_Delay_Time   ' + number_xiaodou + ' //按键消抖时间'
    Blockly.Arduino.definitions_['define_' + 'Key_Double_Time  ' + number_shuangji + ' __双击有效间隔时间'] = '#define ' + 'Key_Double_Time  ' + number_shuangji + ' //双击有效间隔时间'
    Blockly.Arduino.definitions_['define_' + 'Key_Long_Time  ' + number_changan + ' __长按回报时间'] = '#define ' + 'Key_Long_Time  ' + number_changan + ' //长按回报时间'
    return '';
};

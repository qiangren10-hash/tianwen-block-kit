Blockly.Arduino['tw32_ec11_kuaiman'] = function(block) {
    var number_name1 = block.getFieldValue('NAME1');
    var value_ka = Blockly.Arduino.valueToCode(block, 'ka', Blockly.Arduino.ORDER_ATOMIC);
    var value_kb = Blockly.Arduino.valueToCode(block, 'kb', Blockly.Arduino.ORDER_ATOMIC);
    var value_kd = Blockly.Arduino.valueToCode(block, 'kd', Blockly.Arduino.ORDER_ATOMIC);
    var statements_if0 = Blockly.Arduino.statementToCode(block, 'IF0');
    var statements_if1 = Blockly.Arduino.statementToCode(block, 'IF1');
    // TODO: Assemble Arduino into code variable.
    var code = 'if(EC11_' + value_ka + value_kb + value_kd+') {\n    '+ statements_if1 +'\n    }\n    else{\n  '+ statements_if0 +'\n    }\n    EC11_' + value_ka + value_kb + value_kd+'='+number_name1+';\n';
    return code;
};
Blockly.Arduino['tw32_ec11_jisuan'] = function(block) {
    var value_ka = Blockly.Arduino.valueToCode(block, 'ka', Blockly.Arduino.ORDER_ATOMIC);
    var value_kb = Blockly.Arduino.valueToCode(block, 'kb', Blockly.Arduino.ORDER_ATOMIC);
    var value_kd = Blockly.Arduino.valueToCode(block, 'kd', Blockly.Arduino.ORDER_ATOMIC);
    var statements_zhenzhuan = Blockly.Arduino.statementToCode(block, 'zhenzhuan');
    var statements_fanzhuan = Blockly.Arduino.statementToCode(block, 'fanzhuan');
    var statements_anzhenzhuan = Blockly.Arduino.statementToCode(block, 'anzhenzhuan');
    var statements_anfanzhuan = Blockly.Arduino.statementToCode(block, 'anfanzhuan');
    var statements_danji = Blockly.Arduino.statementToCode(block, 'danji');
    var statements_shuangji = Blockly.Arduino.statementToCode(block, 'shuangji');
    var statements_changan = Blockly.Arduino.statementToCode(block, 'changan');
    var statements_changankai = Blockly.Arduino.statementToCode(block, 'changankai');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_TW32EC11'] = '#include "myLib/TW32_EC11.h"//声明库头文件';
    
    Blockly.Arduino.definitions_['TW32_EC11'+value_ka+value_kb +value_kd] = 'TW32_EC11 TW32_EC11_'+value_ka+value_kb+value_kd+';//实例化对象'
     Blockly.Arduino.definitions_['var_declare_' + 'uint8_t  EC11_' + value_ka + value_kb + value_kd + '=0;'] = 'uint8_t  EC11_' + value_ka + value_kb + value_kd + '=0;'
    var code = 'if(EC11_' + value_ka + value_kb + value_kd+')EC11_' + value_ka + value_kb + value_kd+'--;\nswitch(TW32_EC11_'+value_ka+value_kb+value_kd+'.Encoder_EC11_Scan(digitalRead('+value_ka+'),digitalRead('+value_kb+'),digitalRead('+value_kd+')))\n  {\n    case 1:\n     '+ statements_zhenzhuan +'     break;\n    case 2:\n     '+ statements_fanzhuan +'     break;\n    case 3:\n     '+ statements_anzhenzhuan +'     break;\n    case 4:\n     '+ statements_anfanzhuan +'     break;\n    case 5:\n     '+ statements_danji +'     break;\n    case 6:\n     '+ statements_shuangji +'     break;\n    case 7:\n     '+ statements_changan +'     break;\n    case 8:\n     '+ statements_changankai +'     break;\n  }\n';
    return code;
};
Blockly.Arduino['tw32_ec11_shezhi'] = function(block) {
    var number_xiaodou = block.getFieldValue('XIAODOU');
    var number_shuangji = block.getFieldValue('SHUANGJI');
    var number_changan = block.getFieldValue('CHANGAN');
    var number_changlian = block.getFieldValue('CHANGLIAN');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['defineKEY_COUNT_DESHAKING'] = '#define KEY_COUNT_DESHAKING '+number_xiaodou+ '//按键消抖时间' + number_xiaodou+ 'MS';
    Blockly.Arduino.definitions_['defineKEY_COUNT_LONGT'] = '#define KEY_COUNT_LONGT '+number_changan + '//长按按键判断时间' + number_changan + 'MS';
    Blockly.Arduino.definitions_['defineKEY_COUNT_DUAL'] = '#define KEY_COUNT_DUAL '+number_shuangji + '//双击按键判断时间' + number_shuangji + 'MS';
    Blockly.Arduino.definitions_['defineKEY_LONG_REPEAT'] = '#define KEY_LONG_REPEAT '+number_changlian + '//长按按键时响应的时间间隔' + number_changlian + 'MS';
    return '';
};

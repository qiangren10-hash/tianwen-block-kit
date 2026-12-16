Blockly.Arduino['key_x_jisuan'] = function(block) {
    var value_kd = Blockly.Arduino.valueToCode(block, 'kd', Blockly.Arduino.ORDER_ATOMIC);
    var statements_danji = Blockly.Arduino.statementToCode(block, 'danji');
    var statements_shuangji = Blockly.Arduino.statementToCode(block, 'shuangji');
    var statements_sanji = Blockly.Arduino.statementToCode(block, 'sanji');
    var statements_changan = Blockly.Arduino.statementToCode(block, 'changan');
    var statements_changankai = Blockly.Arduino.statementToCode(block, 'changankai');
    // TODO: Assemble Arduino into code variable.
    var D_port = value_kd.slice(0, 2);
        var D_pin = 0x01 << value_kd.slice(3);
        if (D_pin < 0x10) {
          D_pin = "0x0" + D_pin.toString(16);
        } else {
          D_pin = "0x" + D_pin.toString(16);
        }
    Blockly.Arduino.definitions_['include_key'] = '#include "mylib/stc_Key.h"//声明库头文件';
    
    Blockly.Arduino.setups_['key_D'] = D_port + 'M1|=' + D_pin + ';' + D_port + 'M0&=~' + D_pin + ';//' + value_kd + '高阻输入';
    Blockly.Arduino.definitions_['var_declare_' + 'xdata key key_' + value_kd + ';'] = 'xdata key key_' + value_kd + ';'
    var code = 'switch (Key_Scan(&key_' + value_kd + ',' + value_kd + ')) {' + '\n' + ' case 1:' + '\n' + statements_danji + '  break;' + '\n' + ' case 2:' + '\n' + statements_shuangji + '  break;' + '\n' + ' case 3:' + '\n' + statements_sanji + '  break;' + '\n' + ' case 4:' + '\n' + statements_changan + '  break;' + '\n' + ' case 5:' + '\n' + statements_changankai + '  break;' + '\n' + '}' + '\n';
    return code;
};
Blockly.Arduino['key_x_shezhi'] = function(block) {
    var number_xiaodou = block.getFieldValue('XIAODOU');
    var number_shuangji = block.getFieldValue('SHUANGJI');
    var number_changlian = block.getFieldValue('CHANGLIAN');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['defineKEY_COUNT_DESHAKING'] = '#define Key_Delay_Time '+number_xiaodou+ '//按键消抖时间' + number_xiaodou+ 'MS';
    Blockly.Arduino.definitions_['defineKEY_COUNT_DUAL'] = '#define Key_Double_Time '+number_shuangji + '//双击按键判断时间' + number_shuangji + 'MS';
    Blockly.Arduino.definitions_['defineKEY_LONG_REPEAT'] = '#define Key_Long_Time '+number_changlian + '//长按按键时响应的时间间隔' + number_changlian + 'MS';
    return '';
};

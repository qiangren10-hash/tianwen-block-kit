Blockly.Arduino['ec11__kuaiman'] = function(block) {
    var text_name = block.getFieldValue('NAME');
    var number_name1 = block.getFieldValue('NAME1');
    var statements_if0 = Blockly.Arduino.statementToCode(block, 'IF0');
    var statements_if1 = Blockly.Arduino.statementToCode(block, 'IF1');
    // TODO: Assemble Arduino into code variable.
    var code = 'if(HC_'+ text_name +'.EC11_j_km) {\n    '+ statements_if1 +'\n    }\n    else{\n  '+ statements_if0 +'\n    }\n    HC_'+ text_name +'.EC11_j_km = '+ number_name1 +';\n';
    return code;
};
Blockly.Arduino['ec11__jisuan'] = function(block) {
    var text_name = block.getFieldValue('NAME');
    var value_ka = Blockly.Arduino.valueToCode(block, 'ka', Blockly.Arduino.ORDER_ATOMIC);
    var value_kb = Blockly.Arduino.valueToCode(block, 'kb', Blockly.Arduino.ORDER_ATOMIC);
    var value_kd = Blockly.Arduino.valueToCode(block, 'kd', Blockly.Arduino.ORDER_ATOMIC);
    var checkbox_name51 = block.getFieldValue('NAME51') == 'TRUE';
    var statements_zhenzhuan = Blockly.Arduino.statementToCode(block, 'zhenzhuan');
    var statements_fanzhuan = Blockly.Arduino.statementToCode(block, 'fanzhuan');
    var statements_anzhenzhuan = Blockly.Arduino.statementToCode(block, 'anzhenzhuan');
    var statements_anfanzhuan = Blockly.Arduino.statementToCode(block, 'anfanzhuan');
    var statements_danji = Blockly.Arduino.statementToCode(block, 'danji');
    var statements_shuangji = Blockly.Arduino.statementToCode(block, 'shuangji');
    var statements_changan = Blockly.Arduino.statementToCode(block, 'changan');
    var statements_changankai = Blockly.Arduino.statementToCode(block, 'changankai');
    var statements_anxia = Blockly.Arduino.statementToCode(block, 'anxia');
    // TODO: Assemble Arduino into code variable.
    var A_port = value_ka.slice(0, 2);
        var A_pin = 0x01 << value_ka.slice(3);
        if (A_pin < 0x10) {
          A_pin = "0x0" + A_pin.toString(16);
        } else {
          A_pin = "0x" + A_pin.toString(16);
        }
        var B_port = value_kb.slice(0, 2);
        var B_pin = 0x01 << value_kb.slice(3);
        if (B_pin < 0x10) {
          B_pin = "0x0" + B_pin.toString(16);
        } else {
          B_pin = "0x" + B_pin.toString(16);
        }
        var D_port = value_kd.slice(0, 2);
        var D_pin = 0x01 << value_kd.slice(3);
        if (D_pin < 0x10) {
          D_pin = "0x0" + D_pin.toString(16);
        } else {
          D_pin = "0x" + D_pin.toString(16);
        }
    var hc_A = '';
    var hc_B = '';
    var hc_D = '';
    if (checkbox_name51 ==0){
      hc_D = D_port + 'M1|=' + D_pin + ';' + D_port + 
      'M0&=~' + D_pin + ';//' + value_kd + '高阻输入';
      hc_B = B_port + 'M1|=' + B_pin + ';' + B_port + 
      'M0&=~' + B_pin + ';//' + value_kb + '高阻输入';
      hc_A = A_port + 'M1|=' + A_pin + ';' + A_port + 
      'M0&=~' + A_pin + ';//' + value_ka + '高阻输入';
    }
    Blockly.Arduino.definitions_['include_EC11'] = '#include "myLib/EC11_51.h"//声明库头文件';
    
    Blockly.Arduino.definitions_['defin_HC_'+ text_name] = 'xdata tongdaoHC HC_'+ text_name +' = {0};//声明'+ text_name +'通道全局结构体缓存';
    Blockly.Arduino.setups_['EC11_Startup_Delay '+ text_name] = 'HC_'+ text_name +'.EC11_Startup_Delay = 10;//初始化HC_'+ text_name +'.EC11_Startup_Delay 的值';
    Blockly.Arduino.setups_['EC11_IN_Click'+ text_name] = 'HC_'+ text_name +'.EC11_IN_Click= 0;//初始化HC_'+ text_name +'.EC11_IN_Click的值';
    Blockly.Arduino.setups_['EC11_j_COUNT '+ text_name] = 'HC_'+ text_name +'.EC11_j_COUNT = 0;//初始化HC_'+ text_name +'.EC11_j_COUNT 的值';
    Blockly.Arduino.setups_['EC11_D'+ text_name] = hc_D;
    
    Blockly.Arduino.setups_['EC11_B'+ text_name] = hc_B;
    
    Blockly.Arduino.setups_['EC11_A'+ text_name] = hc_A;
    Blockly.Arduino.definitions_['var_declare_' + 'uint8 jianhc_' + text_name + ';'] = 'uint8 jianhc_' + text_name + ';'
    var code = ' HC_'+ text_name +'.EC11_A_dq = '+ value_ka +';\n HC_'+ text_name +'.EC11_B_dq = '+ value_kb +';\n HC_'+ text_name +'.EC11_D_dq = '+ value_kd +';\n jianhc_' + text_name + ' = Encoder_EC11_Scan(&HC_'+ text_name +');\n switch ( jianhc_' + text_name +')\n  {\n    case 1:\n     '+ statements_zhenzhuan +'     break;\n    case 2:\n     '+ statements_fanzhuan +'     break;\n    case 3:\n     '+ statements_anzhenzhuan +'     break;\n    case 4:\n     '+ statements_anfanzhuan +'     break;\n    case 5:\n     '+ statements_danji +'     break;\n    case 6:\n     '+ statements_shuangji +'     break;\n    case 7:\n     '+ statements_changan +'     break;\n    case 8:\n     '+ statements_changankai +'     break;\n    case 9:\n     '+ statements_anxia +'     break;\n  }\n';
    return code;
};
Blockly.Arduino['ec11__shezhi'] = function(block) {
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

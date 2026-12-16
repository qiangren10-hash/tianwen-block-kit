Blockly.Arduino['dingshi_chuli'] = function(block) {
    var text_djming = block.getFieldValue('djming');
    var value_xiang_a = Blockly.Arduino.valueToCode(block, 'xiang_a', Blockly.Arduino.ORDER_ATOMIC);
    var value_xiang_b = Blockly.Arduino.valueToCode(block, 'xiang_b', Blockly.Arduino.ORDER_ATOMIC);
    var value_xiang_c = Blockly.Arduino.valueToCode(block, 'xiang_c', Blockly.Arduino.ORDER_ATOMIC);
    var value_xiang_d = Blockly.Arduino.valueToCode(block, 'xiang_d', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_BUJIN_DIANJI'] = '#include "myLib/bujin_dianji.h"//声明库头文件';
    var varName = 'BJHC_' + text_djming;
    var definitionKey = 'defin_BJHC_' + text_djming; 
    
    // 注册全局定义
    // 使用 definitionKey 确保同名电机只声明一次
    Blockly.Arduino.definitions_[definitionKey] = 
        'xdata bujin_HC ' + varName + ' = {0, 1, 0, 0, 0, 1, 0}; // 声明 ' + text_djming + ' 步进电机控制寄存器缓存';
    var code = // 优化版：在等号两侧和运算符周围增加空格
        'dingshi_chuli(&BJHC_' + text_djming + '); // 中断处理函数\n' + 
        value_xiang_a + ' = (BJHC_' + text_djming + '.output_val >> 0) & 0x01;\n' + 
        value_xiang_b + ' = (BJHC_' + text_djming + '.output_val >> 1) & 0x01;\n' + 
        value_xiang_c + ' = (BJHC_' + text_djming + '.output_val >> 2) & 0x01;\n' + 
        value_xiang_d + ' = (BJHC_' + text_djming + '.output_val >> 3) & 0x01;\n';
    return code;
};
Blockly.Arduino['shez_buzhuan'] = function(block) {
    var text_djming = block.getFieldValue('djming');
    var dropdown_shezhi = block.getFieldValue('shezhi');
    var number_bushu = block.getFieldValue('bushu');
    var dropdown_qidong = block.getFieldValue('qidong');
    // TODO: Assemble Arduino into code variable.
    var code = 'bujin_steps(&BJHC_'
        + text_djming
        + ', '
        + number_bushu      // 步数
        + ', '
        + dropdown_shezhi   // <--- 这里必须包含设置模式（增加/覆盖）
        + ', '
        + dropdown_qidong   // 启动方式
        + ');\n//设置目标步数及启动方式\n';
    return code;
};
Blockly.Arduino['shez_zhuansu'] = function(block) {
    var text_djming = block.getFieldValue('djming');
    var dropdown_name = block.getFieldValue('NAME');
    var number_bushu = block.getFieldValue('bushu');
    // TODO: Assemble Arduino into code variable.
    var code = 'bujin_set(&BJHC_' + text_djming + ', ' + dropdown_name + ', ' + number_bushu + '); // 功能：指定步进电机状态设置\n';
    return code;
};
Blockly.Arduino['chax_buzhuan'] = function(block) {
    var text_djming = block.getFieldValue('djming');
    // TODO: Assemble Arduino into code variable.
    var code = 'get_remaining_steps(&BJHC_'+ text_djming +')';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['chax_zhuansu'] = function(block) {
    var text_djming = block.getFieldValue('djming');
    // TODO: Assemble Arduino into code variable.
    var code = 'get_current_speed(&BJHC_'+ text_djming +')';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['chax_zhuangt'] = function(block) {
    var text_djming = block.getFieldValue('djming');
    // TODO: Assemble Arduino into code variable.
    var code = 'get_status(&BJHC_'+ text_djming +')';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['chax_zhuanxiang'] = function(block) {
    var text_djming = block.getFieldValue('djming');
    // TODO: Assemble Arduino into code variable.
    var code = 'get_direction(&BJHC_'+ text_djming +')';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['shez_kongzhi'] = function(block) {
    var text_djming = block.getFieldValue('djming');
    var dropdown_name = block.getFieldValue('NAME');
    // TODO: Assemble Arduino into code variable.
    var code = 'bujin_ctrl(&BJHC_' + text_djming + ', ' + dropdown_name + ');\n';
    return code;
};

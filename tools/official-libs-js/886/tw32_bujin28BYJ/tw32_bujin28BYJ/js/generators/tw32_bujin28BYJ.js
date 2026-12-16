Blockly.Arduino['tw32_dingshi_chuli'] = function(block) {
    var text_djming = block.getFieldValue('djming');
    var value_xiang_a = Blockly.Arduino.valueToCode(block, 'xiang_a', Blockly.Arduino.ORDER_ATOMIC);
    var value_xiang_b = Blockly.Arduino.valueToCode(block, 'xiang_b', Blockly.Arduino.ORDER_ATOMIC);
    var value_xiang_c = Blockly.Arduino.valueToCode(block, 'xiang_c', Blockly.Arduino.ORDER_ATOMIC);
    var value_xiang_d = Blockly.Arduino.valueToCode(block, 'xiang_d', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = 'TW32_BJ_' + text_djming +'.process_interrupt();\n' +
        'digitalWrite(' + value_xiang_a + ', (TW32_BJ_' + text_djming + '.get_output_value() >> 0) & 0x01);\n' +
        'digitalWrite(' + value_xiang_b + ', (TW32_BJ_' + text_djming + '.get_output_value() >> 1) & 0x01);\n' +
        'digitalWrite(' + value_xiang_c + ', (TW32_BJ_' + text_djming + '.get_output_value() >> 2) & 0x01);\n' +
        'digitalWrite(' + value_xiang_d + ', (TW32_BJ_' + text_djming + '.get_output_value() >> 3) & 0x01);\n';
    return code;
};
Blockly.Arduino['tw32_shez_buzhuan'] = function(block) {
    var text_djming = block.getFieldValue('djming');
    var dropdown_shezhi = block.getFieldValue('shezhi');
    var number_bushu = block.getFieldValue('bushu');
    var dropdown_qidong = block.getFieldValue('qidong');
    // TODO: Assemble Arduino into code variable.
    var code = 'TW32_BJ_' 
        + text_djming
        + '.set_steps('
        + number_bushu      // 步数
        + ', '
        + dropdown_shezhi   // <--- 这里必须包含设置模式（增加/覆盖）
        + ', '
        + dropdown_qidong   // 启动方式
        + ');//设置目标步数及启动方式\n';
    return code;
};
Blockly.Arduino['tw32_shez_zhuansu'] = function(block) {
    var text_djming = block.getFieldValue('djming');
    var dropdown_name = block.getFieldValue('NAME');
    var number_bushu = block.getFieldValue('bushu');
    // TODO: Assemble Arduino into code variable.
    var code = 'TW32_BJ_' 
        + text_djming
        + '.set_params('
        + dropdown_name   // <--- 这里应该是参数类型或索引
        + ', '
        + number_bushu    // 数值
        + ');//功能：指定步进电机状态设置\n';
    return code;
};
Blockly.Arduino['tw32_chax_buzhuan'] = function(block) {
    var text_djming = block.getFieldValue('djming');
    // TODO: Assemble Arduino into code variable.
    var code = 'TW32_BJ_' 
        + text_djming
        + '.get_remaining_steps()';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['tw32_chax_zhuansu'] = function(block) {
    var text_djming = block.getFieldValue('djming');
    // TODO: Assemble Arduino into code variable.
    var code = 'TW32_BJ_' 
        + text_djming
        + '.get_current_speed()';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['tw32_chax_zhuangt'] = function(block) {
    var text_djming = block.getFieldValue('djming');
    // TODO: Assemble Arduino into code variable.
    var code = 'TW32_BJ_' 
        + text_djming
        + '.get_status()';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['tw32_chax_zhuanxiang'] = function(block) {
    var text_djming = block.getFieldValue('djming');
    // TODO: Assemble Arduino into code variable.
    var code = 'TW32_BJ_' 
        + text_djming
        + '.get_direction()';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['tw32_shez_kongzhi'] = function(block) {
    var text_djming = block.getFieldValue('djming');
    var dropdown_name = block.getFieldValue('NAME');
    // TODO: Assemble Arduino into code variable.
    var code = 'TW32_BJ_' 
        + text_djming
        + '.control('
        + dropdown_name
        + ');// 控制命令\n';
    return code;
};
Blockly.Arduino['tw32_init'] = function(block) {
    var text_djming = block.getFieldValue('djming');
    var value_xiang_a = Blockly.Arduino.valueToCode(block, 'xiang_a', Blockly.Arduino.ORDER_ATOMIC);
    var value_xiang_b = Blockly.Arduino.valueToCode(block, 'xiang_b', Blockly.Arduino.ORDER_ATOMIC);
    var value_xiang_c = Blockly.Arduino.valueToCode(block, 'xiang_c', Blockly.Arduino.ORDER_ATOMIC);
    var value_xiang_d = Blockly.Arduino.valueToCode(block, 'xiang_d', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_BUJIN_DIANJI'] = '#include "myLib/tw32_bujin.h"//声明库头文件';
    
    Blockly.Arduino.definitions_['TW32_BUJIN_BJ32HC_'+text_djming] = 
    'TW32_BUJIN TW32_BJ_' + text_djming + '; // 创建对象实例\n'
    var code = 'pinMode(' + value_xiang_a + ', GPIO_Mode_Out_PP); //设置电机引脚A\n' +
        'pinMode(' + value_xiang_b + ', GPIO_Mode_Out_PP); //设置电机引脚B\n' +
        'pinMode(' + value_xiang_c + ', GPIO_Mode_Out_PP); //设置电机引脚C\n' +
        'pinMode(' + value_xiang_d + ', GPIO_Mode_Out_PP); //设置电机引脚D\n';
    return code;
};

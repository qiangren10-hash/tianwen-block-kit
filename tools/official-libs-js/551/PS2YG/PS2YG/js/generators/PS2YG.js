Blockly.Arduino['ps2_x_jisuan001'] = function(block) {
    var text_name = block.getFieldValue('NAME');
    var value_adc1 = Blockly.Arduino.valueToCode(block, 'ADC1', Blockly.Arduino.ORDER_ATOMIC);
    var value_adc2 = Blockly.Arduino.valueToCode(block, 'ADC2', Blockly.Arduino.ORDER_ATOMIC);
    var dropdown_ads = block.getFieldValue('ADS');
    var dropdown_jing = block.getFieldValue('JING');
    // TODO: Assemble Arduino into code variable.
    var ADC11 = dropdown_ads/2;
    var ADC12 = dropdown_ads/16;
    Blockly.Arduino.definitions_['include_PS21'] = '#include "myLib/PS21_xx.h"//声明库头文件';
    Blockly.Arduino.definitions_['defin_PS2HC_'+ text_name] = 'xdata PS2_HC PS2HC_'+ text_name +' = {0,0,'+ADC11+','+ADC12+','+dropdown_jing+'};//声明PS2'+ text_name +'通道全局结构体缓存';
    var code = 'PS2_weijishuan('+value_adc1 +' , '+value_adc2+' , &PS2HC_'+ text_name +')';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['ps2_x_lidu001'] = function(block) {
    var text_name = block.getFieldValue('NAME');
    var dropdown_name1 = block.getFieldValue('NAME1');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_PS21'] = '#include "myLib/PS2_xx1.h"//声明库头文件';
    var code = 'PS2HC_'+ text_name +dropdown_name1;
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};

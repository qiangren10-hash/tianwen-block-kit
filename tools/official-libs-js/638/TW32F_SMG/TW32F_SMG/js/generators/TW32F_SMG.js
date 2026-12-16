Blockly.Arduino['tw32_smg_init'] = function(block) {
    var dropdown_type = block.getFieldValue('type');
    var dropdown_duan = block.getFieldValue('duan');
    var dropdown_gpio = block.getFieldValue('GpIO');
    var dropdown_shuchuwie = block.getFieldValue('shuchuwie');
    var checkbox_name_sr8 = block.getFieldValue('NAME_sr8') == 'TRUE';
    var value_sr8 = Blockly.Arduino.valueToCode(block, 'sr8', Blockly.Arduino.ORDER_ATOMIC);
    var checkbox_name_sr7 = block.getFieldValue('NAME_sr7') == 'TRUE';
    var value_sr7 = Blockly.Arduino.valueToCode(block, 'sr7', Blockly.Arduino.ORDER_ATOMIC);
    var checkbox_name_sr6 = block.getFieldValue('NAME_sr6') == 'TRUE';
    var value_sr6 = Blockly.Arduino.valueToCode(block, 'sr6', Blockly.Arduino.ORDER_ATOMIC);
    var checkbox_name_sr5 = block.getFieldValue('NAME_sr5') == 'TRUE';
    var value_sr5 = Blockly.Arduino.valueToCode(block, 'sr5', Blockly.Arduino.ORDER_ATOMIC);
    var checkbox_name_sr4 = block.getFieldValue('NAME_sr4') == 'TRUE';
    var value_sr4 = Blockly.Arduino.valueToCode(block, 'sr4', Blockly.Arduino.ORDER_ATOMIC);
    var checkbox_name_sr3 = block.getFieldValue('NAME_sr3') == 'TRUE';
    var value_sr3 = Blockly.Arduino.valueToCode(block, 'sr3', Blockly.Arduino.ORDER_ATOMIC);
    var checkbox_name_sr2 = block.getFieldValue('NAME_sr2') == 'TRUE';
    var value_sr2 = Blockly.Arduino.valueToCode(block, 'sr2', Blockly.Arduino.ORDER_ATOMIC);
    var checkbox_name_sr1 = block.getFieldValue('NAME_sr1') == 'TRUE';
    var value_sr1 = Blockly.Arduino.valueToCode(block, 'sr1', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_TW32_shumaguan'] = '#include "' + 'myLib/TW32_shumaguan.h' + '"'
    Blockly.Arduino.definitions_['define_' + dropdown_duan] = '#define ' + dropdown_duan
    Blockly.Arduino.definitions_['define_' + dropdown_type] = '#define ' + dropdown_type
    Blockly.Arduino.definitions_['define_' + 'SMG_PORT_HIGH_LOW ' + dropdown_shuchuwie] = '#define ' + 'SMG_PORT_HIGH_LOW ' + dropdown_shuchuwie
    Blockly.Arduino.definitions_['define_' + 'SMG_PORT ' + dropdown_gpio] = '#define ' + 'SMG_PORT ' + dropdown_gpio
    if (checkbox_name_sr8){
      Blockly.Arduino.definitions_['define_NAME_sr8'] = '#define ' + 'SMG_WEI8 ' + value_sr8
    }
    if (checkbox_name_sr7){
      Blockly.Arduino.definitions_['define_NAME_sr7'] = '#define ' + 'SMG_WEI7 ' + value_sr7
    }
    if (checkbox_name_sr6){
      Blockly.Arduino.definitions_['define_NAME_sr6'] = '#define ' + 'SMG_WEI6 ' + value_sr6
    }
    if (checkbox_name_sr5){
      Blockly.Arduino.definitions_['define_NAME_sr5'] = '#define ' + 'SMG_WEI5 ' + value_sr5
    }
    if (checkbox_name_sr4){
      Blockly.Arduino.definitions_['define_NAME_sr4'] = '#define ' + 'SMG_WEI4 ' + value_sr4
    }
    if (checkbox_name_sr3){
      Blockly.Arduino.definitions_['define_NAME_sr3'] = '#define ' + 'SMG_WEI3 ' + value_sr3
    }
    if (checkbox_name_sr2){
      Blockly.Arduino.definitions_['define_NAME_sr2'] = '#define ' + 'SMG_WEI2 ' + value_sr2
    }
    if (checkbox_name_sr1){
      Blockly.Arduino.definitions_['define_NAME_sr1'] = '#define ' + 'SMG_WEI1 ' + value_sr1
    }
    var code = 'smg_init();//数码管初始化\n';
    return code;
};
Blockly.Arduino['tw32_smg_clear'] = function(block) {
    var dropdown_name = block.getFieldValue('NAME');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['definitions_smg_display_clear_bit'] = '#define smg_clear_bit'
    var code = 'smg_display_clear_bit(' + dropdown_name + ');//数码管清指定位\n';
    return code;
};
Blockly.Arduino['tw32_smg_displayzhengshu'] = function(block) {
    var value_wei = Blockly.Arduino.valueToCode(block, 'WEI', Blockly.Arduino.ORDER_ATOMIC);
    var dropdown_name = block.getFieldValue('NAME');
    var value_num = Blockly.Arduino.valueToCode(block, 'num', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['definitions_smg_display_'+dropdown_name ] = '#define smg_'+dropdown_name
    var code = 'smg_display_'+dropdown_name +'('+ value_wei +'-1,'+value_num +');// 描述: 数码管指定位开始显示数值\n';
    return code;
};
Blockly.Arduino['tw32_smg_displaybit'] = function(block) {
    var value_wei = Blockly.Arduino.valueToCode(block, 'WEI', Blockly.Arduino.ORDER_ATOMIC);
    var dropdown_name1 = block.getFieldValue('NAME1');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['definitions_smg_buft'] = '#define smg_buf'
    var code = 'smg_display_update_buf('+ value_wei +'-1,'+ dropdown_name1 +');//数码管指定位显示字符\n';
    return code;
};
Blockly.Arduino['tw32_smg_shaomiao'] = function(block) {
    var number_name = block.getFieldValue('NAME');
    // TODO: Assemble Arduino into code variable.
    var code = 'smg_scan_callback('+number_name +'+7);//数码管扫描回调\n';
    return code;
};
Blockly.Arduino['tw32_smg_dian'] = function(block) {
    var value_wei = Blockly.Arduino.valueToCode(block, 'WEI', Blockly.Arduino.ORDER_ATOMIC);
    var dropdown_name1 = block.getFieldValue('NAME1');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['definitions_ssmg_dian'] = '#define smg_dian'
    var code = 'smg_display_dian('+ value_wei +'-1,'+ dropdown_name1 +');//数码管指定位控制小数点\n';
    return code;
};
Blockly.Arduino['tw32_smg_blink'] = function(block) {
    var value_wei = Blockly.Arduino.valueToCode(block, 'WEI', Blockly.Arduino.ORDER_ATOMIC);
    var dropdown_name = block.getFieldValue('NAME');
    var number_pl = block.getFieldValue('pl');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['definitions_ssmg_blink'] = '#define smg_blink'
    var code = 'smg_set_blink('+ value_wei +'-1,'+ dropdown_name +','+number_pl +');//数码管指定位闪烁\n';
    return code;
};

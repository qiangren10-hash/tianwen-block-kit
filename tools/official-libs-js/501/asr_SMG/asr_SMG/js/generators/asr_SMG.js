Blockly.Arduino['display_xiaoshu'] = function(block) {
    var number_name = block.getFieldValue('NAME');
    var value_num = Blockly.Arduino.valueToCode(block, 'num', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = 'smg_display_float(' + number_name + '-1,' + value_num + ');' + '\n';
    return code;
};
Blockly.Arduino['shumaguan_init'] = function(block) {
    var dropdown_type = block.getFieldValue('type');
    var dropdown_gpio = block.getFieldValue('GpIO');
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
    var dropdown_saomiao = block.getFieldValue('saomiao');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_asr_shumaguan'] = '#include "' + 'myLib/asr_shumaguan.h' + '"'
    Blockly.Arduino.definitions_['define_' + dropdown_type] = '#define ' + dropdown_type
    Blockly.Arduino.definitions_['define_' + 'SAOMIAO_WEISHU ' + dropdown_saomiao] = '#define ' + 'SAOMIAO_WEISHU ' + dropdown_saomiao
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
Blockly.Arduino['shumaguan_clear'] = function(block) {
    var dropdown_name = block.getFieldValue('NAME');
    // TODO: Assemble Arduino into code variable.
    var code = 'smg_display_clear_bit(' + dropdown_name + ');//数码管清指定位\n';
    return code;
};
Blockly.Arduino['shumaguan_displayzhengshu'] = function(block) {
    var number_name = block.getFieldValue('NAME');
    var value_num = Blockly.Arduino.valueToCode(block, 'num', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = 'smg_display_num(' + number_name + '-1,' + value_num + ');' + '\n';
    return code;
};
Blockly.Arduino['shumaguan_displaybit'] = function(block) {
    var number_name = block.getFieldValue('NAME');
    var dropdown_name1 = block.getFieldValue('NAME1');
    // TODO: Assemble Arduino into code variable.
    var code = 'smg_display_update_buf('+ number_name +'-1,'+ dropdown_name1 +');//数码管指定位显示字符\n';
    return code;
};
Blockly.Arduino['shumaguan_shaomiao'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    var code = 'smg_scan_callback();//数码管扫描回调\n';
    return code;
};
Blockly.Arduino['shumaguan_dian'] = function(block) {
    var number_name = block.getFieldValue('NAME');
    var dropdown_name1 = block.getFieldValue('NAME1');
    // TODO: Assemble Arduino into code variable.
    var code = 'smg_display_dian('+ number_name +'-1,'+ dropdown_name1 +');//数码管指定位控制小数点\n';
    return code;
};

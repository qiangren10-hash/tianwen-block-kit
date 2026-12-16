Blockly.Arduino['shumag_init'] = function(block) {
    var dropdown_name = block.getFieldValue('NAME');
    var dropdown_duan = block.getFieldValue('duan');
    var value_sr0 = Blockly.Arduino.valueToCode(block, 'sr0', Blockly.Arduino.ORDER_ATOMIC);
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
    var SR1_port = value_sr1.slice(0, 2);
        var SR1_pin = 0x01 << value_sr1.slice(3);
        if (SR1_pin < 0x10) {
          SR1_pin = "0x0" + SR1_pin.toString(16);
        } else {
          SR1_pin = "0x" + SR1_pin.toString(16);
        }
    
        var SR2_port = value_sr2.slice(0, 2);
        var SR2_pin = 0x01 << value_sr2.slice(3);
        if (SR2_pin < 0x10) {
          SR2_pin = "0x0" + SR2_pin.toString(16);
        } else {
          SR2_pin = "0x" + SR2_pin.toString(16);
        }
    
        var SR3_port = value_sr3.slice(0, 2);
        var SR3_pin = 0x01 << value_sr3.slice(3);
        if (SR3_pin < 0x10) {
          SR3_pin = "0x0" + SR3_pin.toString(16);
        } else {
          SR3_pin = "0x" + SR3_pin.toString(16);
        }
    
        var SR4_port = value_sr4.slice(0, 2);
        var SR4_pin = 0x01 << value_sr4.slice(3);
        if (SR4_pin < 0x10) {
          SR4_pin = "0x0" + SR4_pin.toString(16);
        } else {
          SR4_pin = "0x" + SR4_pin.toString(16);
        }
        var SR5_port = value_sr5.slice(0, 2);
        var SR5_pin = 0x01 << value_sr5.slice(3);
        if (SR5_pin < 0x10) {
          SR5_pin = "0x0" + SR5_pin.toString(16);
        } else {
          SR5_pin = "0x" + SR5_pin.toString(16);
        }
    
        var SR6_port = value_sr6.slice(0, 2);
        var SR6_pin = 0x01 << value_sr6.slice(3);
        if (SR6_pin < 0x10) {
          SR6_pin = "0x0" + SR6_pin.toString(16);
        } else {
          SR6_pin = "0x" + SR6_pin.toString(16);
        }
    
        var SR7_port = value_sr7.slice(0, 2);
        var SR7_pin = 0x01 << value_sr7.slice(3);
        if (SR7_pin < 0x10) {
          SR7_pin = "0x0" + SR7_pin.toString(16);
        } else {
          SR7_pin = "0x" + SR7_pin.toString(16);
        }
    
        var SR8_port = value_sr8.slice(0, 2);
        var SR8_pin = 0x01 << value_sr8.slice(3);
        if (SR8_pin < 0x10) {
          SR8_pin = "0x0" + SR8_pin.toString(16);
        } else {
          SR8_pin = "0x" + SR8_pin.toString(16);
        }
      
        Blockly.Arduino.definitions_['define_SR0'] = '#define SMG_PORT ' + value_sr0;
        Blockly.Arduino.definitions_['define_SR0_OUT'] = '#define SMG_PORT_MODE {' + value_sr0 + 'M1=0x00;' + value_sr0 + 'M0=0xff;}//' + value_sr0 + '推挽输出';
        if(checkbox_name_sr1)
        {
        Blockly.Arduino.definitions_['define_SR1'] = '#define SMG_WEI1 ' + value_sr1;
        Blockly.Arduino.definitions_['define_SR1OUT'] = '#define SMG_WEI1_OUT {' + SR1_port + 'M1&=~' + SR1_pin + ';' + SR1_port + 'M0|=' + SR1_pin + ';}//' + value_sr1 + '推挽输出';
        }
        if(checkbox_name_sr2)
        {
        Blockly.Arduino.definitions_['define_SR2'] = '#define SMG_WEI2 ' + value_sr2;
        Blockly.Arduino.definitions_['define_SR2OUT'] = '#define SMG_WEI2_OUT {' + SR2_port + 'M1&=~' + SR2_pin + ';' + SR2_port + 'M0|=' + SR2_pin + ';}//' + value_sr2 + '推挽输出';
        }
        if(checkbox_name_sr3)
        {
        Blockly.Arduino.definitions_['define_SR3'] = '#define SMG_WEI3 ' + value_sr3;
        Blockly.Arduino.definitions_['define_SR3OUT'] = '#define SMG_WEI3_OUT {' + SR3_port + 'M1&=~' + SR3_pin + ';' + SR3_port + 'M0|=' + SR3_pin + ';}//' + value_sr3 + '推挽输出';   
        }
        if(checkbox_name_sr4)
        {
        Blockly.Arduino.definitions_['define_SR4'] = '#define SMG_WEI4 ' + value_sr4;
        Blockly.Arduino.definitions_['define_SR4OUT'] = '#define SMG_WEI4_OUT {' + SR4_port + 'M1&=~' + SR4_pin + ';' + SR4_port + 'M0|=' + SR4_pin + ';}//' + value_sr4 + '推挽输出';
        }
    if(checkbox_name_sr5)
        {
        Blockly.Arduino.definitions_['define_SR5'] = '#define SMG_WEI5 ' + value_sr5;
        Blockly.Arduino.definitions_['define_SR5OUT'] = '#define SMG_WEI5_OUT {' + SR5_port + 'M1&=~' + SR5_pin + ';' + SR5_port + 'M0|=' + SR5_pin + ';}//' + value_sr5 + '推挽输出';
        }
        if(checkbox_name_sr6)
        {
        Blockly.Arduino.definitions_['define_SR6'] = '#define SMG_WEI6 ' + value_sr6;
        Blockly.Arduino.definitions_['define_SR6OUT'] = '#define SMG_WEI6_OUT {' + SR6_port + 'M1&=~' + SR6_pin + ';' + SR6_port + 'M0|=' + SR6_pin + ';}//' + value_sr6 + '推挽输出';
        }
        if(checkbox_name_sr7)
        {
        Blockly.Arduino.definitions_['define_SR7'] = '#define SMG_WEI7 ' + value_sr7;
        Blockly.Arduino.definitions_['define_SR7OUT'] = '#define SMG_WEI7_OUT {' + SR7_port + 'M1&=~' + SR7_pin + ';' + SR7_port + 'M0|=' + SR7_pin + ';}//' + value_sr7 + '推挽输出';   
        }
        if(checkbox_name_sr8)
        {
        Blockly.Arduino.definitions_['define_SR8'] = '#define SMG_WEI8 ' + value_sr8;
        Blockly.Arduino.definitions_['define_SR8OUT'] = '#define SMG_WEI8_OUT {' + SR8_port + 'M1&=~' + SR8_pin + ';' + SR8_port + 'M0|=' + SR8_pin + ';}//' + value_sr8 + '推挽输出';
        }
    Blockly.Arduino.definitions_['define_smg_lx'+dropdown_name] = '#define smg_lx'+dropdown_name;
    Blockly.Arduino.definitions_['define_duan_'+dropdown_duan] = '#define duan_'+dropdown_duan;
        Blockly.Arduino.definitions_['include_shumaguan'] = '#include "mylib/shumaguan.h"';
    var code = 'smg_init();//数码管初始化\n';
    return code;
};
Blockly.Arduino['shumag_clear'] = function(block) {
    var dropdown_name = block.getFieldValue('NAME');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['define_smg_clear'] = '#define smg_clear';
    var code = 'smg_display_clear_bit(' + dropdown_name + ');//数码管清指定位\n';
    return code;
};
Blockly.Arduino['shumag_display'] = function(block) {
    var value_name = Blockly.Arduino.valueToCode(block, 'NAME', Blockly.Arduino.ORDER_ATOMIC);
    var dropdown_state = block.getFieldValue('state');
    var value_num = Blockly.Arduino.valueToCode(block, 'num', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['define_smg_shu'+dropdown_state] = '#define smg_shu'+dropdown_state;
    var code = 'smg_display_'+ dropdown_state +'('+value_name +','+ value_num +');//数码管显示数字\n';
    return code;
};
Blockly.Arduino['shumag_displaybit'] = function(block) {
    var value_name = Blockly.Arduino.valueToCode(block, 'NAME', Blockly.Arduino.ORDER_ATOMIC);
    var dropdown_name1 = block.getFieldValue('NAME1');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['define_smg_update_buf'] = '#define smg_update_buf';
    var code = 'smg_display_update_buf('+ value_name +','+ dropdown_name1 +');//数码管指定位显示字符\n';
    return code;
};
Blockly.Arduino['shumag_shaomiao'] = function(block) {
    var number_name1 = block.getFieldValue('NAME1');
    // TODO: Assemble Arduino into code variable.
    var val = parseInt(number_name1);
    var aa1 = val +7;
    var code = 'smg_scan_callback(' + aa1 + ');//数码管扫描回调\n';
    return code;
};
Blockly.Arduino['shumag_dian'] = function(block) {
    var value_name = Blockly.Arduino.valueToCode(block, 'NAME', Blockly.Arduino.ORDER_ATOMIC);
    var dropdown_name1 = block.getFieldValue('NAME1');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['define_smg_displa_dian'] = '#define smg_displa_dian';
    var code = 'smg_display_dian('+ value_name +','+ dropdown_name1 +');//数码管指定位控制小数点\n';
    return code;
};
Blockly.Arduino['shumag_zhi'] = function(block) {
    var number_name = block.getFieldValue('NAME');
    // TODO: Assemble Arduino into code variable.
    var val = parseInt(number_name );
    val  = val -1;
    var code = val;
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['smg_blink'] = function(block) {
    var value_name = Blockly.Arduino.valueToCode(block, 'NAME', Blockly.Arduino.ORDER_ATOMIC);
    var dropdown_name1 = block.getFieldValue('NAME1');
    var number_name2 = block.getFieldValue('NAME2');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['define_smgsmg_blink'] = '#define smg_blink';
    var code = 'smg_set_blink('+ value_name +','+ dropdown_name1 +','+ number_name2 +');//数码管闪烁控制函数\n';
    return code;
};

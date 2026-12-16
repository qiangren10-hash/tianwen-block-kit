Blockly.Arduino['hc595_int'] = function(block) {
    var value_name = Blockly.Arduino.valueToCode(block, 'NAME', Blockly.Arduino.ORDER_ATOMIC);
    var value_sda = Blockly.Arduino.valueToCode(block, 'SDA', Blockly.Arduino.ORDER_ATOMIC);
    var value_rck = Blockly.Arduino.valueToCode(block, 'RCK', Blockly.Arduino.ORDER_ATOMIC);
    var value_sck = Blockly.Arduino.valueToCode(block, 'SCK', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var SDA_port = value_sda.slice(0, 2);
        var SDA_pin = 0x01 << value_sda.slice(3);
        if (SDA_pin < 0x10) {
          SDA_pin = "0x0" + SDA_pin.toString(16);
        } else {
          SDA_pin = "0x" + SDA_pin.toString(16);
        }
        var RCK_port = value_rck.slice(0, 2);
        var RCK_pin = 0x01 << value_rck.slice(3);
        if (RCK_pin < 0x10) {
          RCK_pin = "0x0" + RCK_pin.toString(16);
        } else {
          RCK_pin = "0x" + RCK_pin.toString(16);
        }
        var SCK_port = value_sck.slice(0, 2);
        var SCK_pin = 0x01 << value_sck.slice(3);
        if (SCK_pin < 0x10) {
          SCK_pin = "0x0" + SCK_pin.toString(16);
        } else {
          SCK_pin = "0x" + SCK_pin.toString(16);
        }
        Blockly.Arduino.definitions_['define_SOFTIIC_SDA'] = '#define WEI595_DS ' + value_sda;
        Blockly.Arduino.definitions_['define_SOFTIIC_SDA_OUT'] = '#define WEI595_DS_MODE {' + SDA_port + 'M1&=~' + SDA_pin + ';' + SDA_port + 'M0|=' + SDA_pin + ';}//' + value_sda + '推挽输出';
        Blockly.Arduino.definitions_['define_SOFTIIC_RCK'] = '#define WEI595_STCP ' + value_rck;
        Blockly.Arduino.definitions_['define_SOFTIIC_RCK_OUT'] = '#define WEI595_STCP_MODE {' + RCK_port + 'M1&=~' + RCK_pin + ';' + RCK_port + 'M0|=' + RCK_pin + ';}//' + value_rck + '推挽输出';
        Blockly.Arduino.definitions_['define_SOFTIIC_SCK'] = '#define WEI595_SHCP ' + value_sck;
        Blockly.Arduino.definitions_['define_SOFTIIC_SCK_OUT'] = '#define WEI595_SHCP_MODE {' + SCK_port + 'M1&=~' + SCK_pin + ';' + SCK_port + 'M0|=' + SCK_pin + ';}//' + value_sck + '推挽输出';
    Blockly.Arduino.definitions_['include_mylib_xxx'] = '#include "mylib/hc595_jl.h"';
    var code = 'WEI595_init('+value_name +'); //595初始化，级联端口数1-10.\n';
    return code;
};
Blockly.Arduino['hc595_read'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['define_' + 'H595_qc'] = '#define ' + 'H595_qc'
    var code = 'WEI595_disable();               //595输出禁止，端口清空\n';
    return code;
};
Blockly.Arduino['hc595_fashuzu'] = function(block) {
    var text_name = block.getFieldValue('NAME');
    var value_name = Blockly.Arduino.valueToCode(block, 'NAME', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['define_' + 'H595_fz'] = '#define ' + 'H595_fz'
    var code = 'WEI595_send_multi_byte('+text_name+','+value_name+'); //: 595发送数组.\n';
    return code;
};
Blockly.Arduino['hc595_zhidingshu'] = function(block) {
    var value_zhi = Blockly.Arduino.valueToCode(block, 'ZHI', Blockly.Arduino.ORDER_ATOMIC);
    var value_duan = Blockly.Arduino.valueToCode(block, 'DUAN', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['define_' + 'H595_fd'] = '#define ' + 'H595_fd'
    var code = 'WEI595_send_zdbyte('+value_zhi +','+value_duan +'); //595发送指定端口8位数据.\n';
    return code;
};
Blockly.Arduino['hc595_zhidingwei'] = function(block) {
    var value_duan = Blockly.Arduino.valueToCode(block, 'DUAN', Blockly.Arduino.ORDER_ATOMIC);
    var value_wei = Blockly.Arduino.valueToCode(block, 'WEI', Blockly.Arduino.ORDER_ATOMIC);
    var value_bit = Blockly.Arduino.valueToCode(block, 'BIT', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['define_' + 'H595_fw'] = '#define ' + 'H595_fw'
    var code = 'WEI595_send_zwbyte('+value_bit +','+value_duan +','+value_wei +'); //595发送指定端口指定1位数据.\n';
    return code;
};

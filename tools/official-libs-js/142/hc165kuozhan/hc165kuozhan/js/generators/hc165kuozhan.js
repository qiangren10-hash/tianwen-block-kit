Blockly.Arduino['hc165_int'] = function(block) {
    var value_name = Blockly.Arduino.valueToCode(block, 'NAME', Blockly.Arduino.ORDER_ATOMIC);
    var value_sda = Blockly.Arduino.valueToCode(block, 'sda', Blockly.Arduino.ORDER_ATOMIC);
    var value_rck = Blockly.Arduino.valueToCode(block, 'rck', Blockly.Arduino.ORDER_ATOMIC);
    var value_sck = Blockly.Arduino.valueToCode(block, 'sck', Blockly.Arduino.ORDER_ATOMIC);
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
        Blockly.Arduino.definitions_['define_OFTIIC_SDA'] = '#define HC165_DS ' + value_sda;
        Blockly.Arduino.definitions_['define_OFTIIC_SDA_OUT'] = '#define HC165_DS_MODE {' + SDA_port + 'M1|=' + SDA_pin + ';' + SDA_port + 'M0&=~' + SDA_pin + ';}//' + value_sda + '高阻输入';
        Blockly.Arduino.definitions_['define_OFTIIC_RCK'] = '#define HC165_STCP ' + value_rck;
        Blockly.Arduino.definitions_['define_OFTIIC_RCK_OUT'] = '#define HC165_STCP_MODE {' + RCK_port + 'M1&=~' + RCK_pin + ';' + RCK_port + 'M0|=' + RCK_pin + ';}//' + value_rck + '推挽输出';
        Blockly.Arduino.definitions_['define_OFTIIC_SCK'] = '#define HC165_SHCP ' + value_sck;
        Blockly.Arduino.definitions_['define_OFTIIC_SCK_OUT'] = '#define HC165_SHCP_MODE {' + SCK_port + 'M1&=~' + SCK_pin + ';' + SCK_port + 'M0|=' + SCK_pin + ';}//' + value_sck + '推挽输出';
    Blockly.Arduino.definitions_['include_ylib_xxx'] = '#include "mylib/hc165_jl.h"';
    var code = 'HC165_init('+value_name +'); //165初始化，级联端口数1-10.\n';
    return code;
};
Blockly.Arduino['hc165_dushuzu'] = function(block) {
    var text_name = block.getFieldValue('NAME');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['define_' + 'H165_dz'] = '#define ' + 'H165_dz'
    var code = 'HC165_fetch_all_byte('+text_name+');//165读所有端口到数组.\n';
    return code;
};
Blockly.Arduino['hc165_dudingshu'] = function(block) {
    var value_name = Blockly.Arduino.valueToCode(block, 'NAME', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['define_' + 'H165_dd'] = '#define ' + 'H165_dd'
    var code = 'HC165_fetch_zdbyte('+value_name +')';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['hc165_dudingwei'] = function(block) {
    var value_duan = Blockly.Arduino.valueToCode(block, 'DUAN', Blockly.Arduino.ORDER_ATOMIC);
    var value_wei = Blockly.Arduino.valueToCode(block, 'WEI', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['define_' + 'H165_dw'] = '#define ' + 'H165_dw'
    var code = 'HC165_fetch_zwbyte('+value_duan +','+value_wei +')';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['hc165_duwei'] = function(block) {
    var value_wei = Blockly.Arduino.valueToCode(block, 'WEI', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['define_' + 'H165_dw'] = '#define ' + 'H165_dw'
    var code = 'HC165_fetch_zwbyte(('+value_wei +'/8)+1,('+value_wei +'%8))';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};

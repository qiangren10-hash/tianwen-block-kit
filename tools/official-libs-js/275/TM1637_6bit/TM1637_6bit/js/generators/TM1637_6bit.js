Blockly.Arduino['tm1637_6bit_init_f'] = function(block) {
    var value_scl = Blockly.Arduino.valueToCode(block, 'SCL', Blockly.Arduino.ORDER_ATOMIC);
    var value_sda = Blockly.Arduino.valueToCode(block, 'SDA', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var SCL_port = value_scl.slice(0, 2);
        var SCL_pin = 0x01 << value_scl.slice(3);
        if (SCL_pin < 0x10) {
          SCL_pin = "0x0" + SCL_pin.toString(16);
        } else {
          SCL_pin = "0x" + SCL_pin.toString(16);
        }
        var SDA_port = value_sda.slice(0, 2);
        var SDA_pin = 0x01 << value_sda.slice(3);
        if (SDA_pin < 0x10) {
          SDA_pin = "0x0" + SDA_pin.toString(16);
        } else {
          SDA_pin = "0x" + SDA_pin.toString(16);
        }
        Blockly.Arduino.definitions_['define_TM1637_SCL'] = '#define TM1637_SCL_6bit ' + value_scl;
        Blockly.Arduino.definitions_['define_TM1637_SCL_OUT'] = '#define TM1637_SCL_OUT_6bit {' + SCL_port + 'M1&=~' + SCL_pin + ';' + SCL_port + 'M0|=' + SCL_pin + ';}//' + value_scl + '推挽输出';
        Blockly.Arduino.definitions_['define_TM1637_SDA'] = '#define TM1637_SDA_6bit ' + value_sda;
        Blockly.Arduino.definitions_['define_TM1637_SDA_IN'] = '#define TM1637_SDA_IN_6bit {' + SDA_port + 'M1|=' + SDA_pin + ';' + SDA_port + 'M0&=~' + SDA_pin + ';}//' + value_sda + '高阻输入';
        Blockly.Arduino.definitions_['define_TM1637_SDA_OUT'] = '#define TM1637_SDA_OUT_6bit {' + SDA_port + 'M1&=~' + SDA_pin + ';' + SDA_port + 'M0|=' + SDA_pin + ';}//' + value_sda + '推挽输出';
        Blockly.Arduino.definitions_['include_TM1637'] = '#include "mylib/TM1637_6bit.h"';
    var code = 'TM1637_Init();//TM1637初始化\n';
    return code;
};
Blockly.Arduino['tm1637_6bit_clear_f'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_TM1637'] = '#include "mylib/TM1637_6bit.h"';
    var code = 'TM1637_clear();//TM1637清除\n';
    return code;
};
Blockly.Arduino['tm1637_6bit_displaynum_f'] = function(block) {
    var value_num = Blockly.Arduino.valueToCode(block, 'num', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_TM1637'] = '#include "mylib/TM1637_6bit.h"';
    var code = 'TM1637_displayNum(' + value_num + ');\n';
    return code;
};
Blockly.Arduino['tm1637_6bit_displaybit_f'] = function(block) {
    var value_digit = Blockly.Arduino.valueToCode(block, 'digit', Blockly.Arduino.ORDER_ATOMIC);
    var value_bit = Blockly.Arduino.valueToCode(block, 'bit', Blockly.Arduino.ORDER_ATOMIC);
    var value_dot = Blockly.Arduino.valueToCode(block, 'dot', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_TM1637'] = '#include "mylib/TM1637_6bit.h"';
    var code = 'TM1637_displayBit('+value_bit+','+value_digit+','+value_dot+');\n';
    return code;
};
Blockly.Arduino['bit_digitnums_f'] = function(block) {
    var dropdown_pin = block.getFieldValue('PIN');
    // TODO: Assemble Arduino into code variable.
    var code = dropdown_pin;
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['bit_math_number_bit_f'] = function(block) {
    var dropdown_pin = block.getFieldValue('PIN');
    // TODO: Assemble Arduino into code variable.
    var code = dropdown_pin;
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['bit_inout_onoff_f'] = function(block) {
    var dropdown_pin = block.getFieldValue('PIN');
    // TODO: Assemble Arduino into code variable.
    var code = dropdown_pin;
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['tm1637_6bit_displaytime_f'] = function(block) {
    var value_h = Blockly.Arduino.valueToCode(block, 'h', Blockly.Arduino.ORDER_ATOMIC);
    var value_m = Blockly.Arduino.valueToCode(block, 'm', Blockly.Arduino.ORDER_ATOMIC);
    var value_s = Blockly.Arduino.valueToCode(block, 's', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_TM1637'] = '#include "mylib/TM1637_6bit.h"';
    var code = 'TM1637_displayTime('+value_h+','+value_m+','+value_s+');//显示时间\n';
    return code;
};

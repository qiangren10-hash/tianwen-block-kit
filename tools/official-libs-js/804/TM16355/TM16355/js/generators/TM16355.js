Blockly.Arduino['tm16355_init'] = function(block) {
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
        Blockly.Arduino.definitions_['define_TM16355_SCL'] = '#define TM16355_SCL ' + value_scl;
        Blockly.Arduino.definitions_['define_TM16355_SCL_OUT'] = '#define TM16355_SCL_OUT {' + SCL_port + 'M1&=~' + SCL_pin + ';' + SCL_port + 'M0|=' + SCL_pin + ';}//' + value_scl + '推挽输出';
        Blockly.Arduino.definitions_['define_TM16355_SDA'] = '#define TM16355_SDA ' + value_sda;
        Blockly.Arduino.definitions_['define_TM16355_SDA_IN'] = '#define TM16355_SDA_IN {' + SDA_port + 'M1|=' + SDA_pin + ';' + SDA_port + 'M0&=~' + SDA_pin + ';}//' + value_sda + '高阻输入';
        Blockly.Arduino.definitions_['define_TM16355_SDA_OUT'] = '#define TM16355_SDA_OUT {' + SDA_port + 'M1&=~' + SDA_pin + ';' + SDA_port + 'M0|=' + SDA_pin + ';}//' + value_sda + '推挽输出';
        Blockly.Arduino.definitions_['include_TM16355'] = '#include "mylib/TM16355.h"';
    var code = 'TM16355_Init();//TM16355初始化\n';
    return code;
};
Blockly.Arduino['tm1637_clear'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_TM1637'] = '#include "mylib/TM1637.h"';
    var code = 'TM1637_clear();//TM1637清除\n';
    return code;
};
Blockly.Arduino['tm1637_displaynum'] = function(block) {
    var value_num = Blockly.Arduino.valueToCode(block, 'num', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_TM1637'] = '#include "mylib/TM1637.h"';
    var code = 'TM1637_displayNum(' + value_num + ');\n';
    return code;
};
Blockly.Arduino['tm1637_displaybit'] = function(block) {
    var value_digit = Blockly.Arduino.valueToCode(block, 'digit', Blockly.Arduino.ORDER_ATOMIC);
    var value_bit = Blockly.Arduino.valueToCode(block, 'bit', Blockly.Arduino.ORDER_ATOMIC);
    var value_dot = Blockly.Arduino.valueToCode(block, 'dot', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_TM1637'] = '#include "mylib/TM1637.h"';
    var code = 'TM1637_displayBit('+value_bit+','+value_digit+','+value_dot+');\n';
    return code;
};
Blockly.Arduino['digitnums'] = function(block) {
    var dropdown_pin = block.getFieldValue('PIN');
    // TODO: Assemble Arduino into code variable.
    var code = dropdown_pin;
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['math_number_bit'] = function(block) {
    var dropdown_pin = block.getFieldValue('PIN');
    // TODO: Assemble Arduino into code variable.
    var code = dropdown_pin;
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['inout_onoff'] = function(block) {
    var dropdown_pin = block.getFieldValue('PIN');
    // TODO: Assemble Arduino into code variable.
    var code = dropdown_pin;
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['tm1637_displaytime'] = function(block) {
    var value_m = Blockly.Arduino.valueToCode(block, 'm', Blockly.Arduino.ORDER_ATOMIC);
    var value_s = Blockly.Arduino.valueToCode(block, 's', Blockly.Arduino.ORDER_ATOMIC);
    var value_point = Blockly.Arduino.valueToCode(block, 'point', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_TM1637'] = '#include "mylib/TM1637.h"';
    var code = 'TM1637_displayTime('+value_m+','+value_s+','+value_point+');//显示时间\n';
    return code;
};

Blockly.Arduino['TM1650_Init'] = Blockly.Arduino['tm1650_init'] = function(block) {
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
    Blockly.Arduino.definitions_['define_SOFTIIC_SCL'] = '#define SOFTIIC_SCL ' + value_scl;
    Blockly.Arduino.definitions_['define_SOFTIIC_SCL_OUT'] = '#define SOFTIIC_SCL_OUT {' + SCL_port + 'M1|=' + SCL_pin + ';' + SCL_port + 'M0|=' + SCL_pin + ';}//' + value_scl + '开漏输出';
    Blockly.Arduino.definitions_['define_SOFTIIC_SDA'] = '#define SOFTIIC_SDA ' + value_sda;
    Blockly.Arduino.definitions_['define_SOFTIIC_SDA_IN'] = '#define SOFTIIC_SDA_IN {' + SDA_port + 'M1|=' + SDA_pin + ';' + SDA_port + 'M0&=~' + SDA_pin + ';}//' + value_sda + '高阻输入';
    Blockly.Arduino.definitions_['define_SOFTIIC_SDA_OUT'] = '#define SOFTIIC_SDA_OUT {' + SDA_port + 'M1|=' + SDA_pin + ';' + SDA_port + 'M0|=' + SDA_pin + ';}//' + value_sda + '开漏输出';
    Blockly.Arduino.definitions_['include_TM1650'] = '#include "mylib/TM1650.h"';
    var code = 'TM1650_Init();//TM1650初始化\n';
    return code;
};
Blockly.Arduino['TM1650_clear'] = Blockly.Arduino['tm1650_clear'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_TM1650'] = '#include "mylib/TM1650.h"';
    var code = 'TM1650_clear();//TM1650清除\n';
    return code;
};
Blockly.Arduino['TM1650_display'] = Blockly.Arduino['tm1650_display'] = function(block) {
    var dropdown_state = block.getFieldValue('state');
    var value_num = Blockly.Arduino.valueToCode(block, 'num', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_TM1650'] = '#include "mylib/TM1650.h"';
    var code = 'TM1650_display' + dropdown_state + '(' + value_num + ');\n';
    return code;
};
Blockly.Arduino['TM1650_displayBit'] = Blockly.Arduino['tm1650_displaybit'] = function(block) {
    var value_digit = Blockly.Arduino.valueToCode(block, 'digit', Blockly.Arduino.ORDER_NONE);
    var value_bit = Blockly.Arduino.valueToCode(block, 'bit', Blockly.Arduino.ORDER_NONE);
    var value_dot = Blockly.Arduino.valueToCode(block, 'dot', Blockly.Arduino.ORDER_NONE);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_TM1650'] = '#include "mylib/TM1650.h"';
    var code = 'TM1650_displayBit('+value_bit+','+value_digit+','+value_dot+');\n';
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

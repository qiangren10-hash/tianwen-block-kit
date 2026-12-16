Blockly.Arduino['tm1638_init'] = function(block) {
    var value_stb = Blockly.Arduino.valueToCode(block, 'stb', Blockly.Arduino.ORDER_ATOMIC);
    var value_scl = Blockly.Arduino.valueToCode(block, 'scl', Blockly.Arduino.ORDER_ATOMIC);
    var value_sda = Blockly.Arduino.valueToCode(block, 'sda', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    	var STB_port = value_stb.slice(0, 2);
    var STB_pin = 0x01 << value_stb.slice(3);
    if (STB_pin < 0x10) {
      STB_pin = "0x0" + STB_pin.toString(16);
    } else {
      STB_pin = "0x" + STB_pin.toString(16);
    }
	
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
	
    Blockly.Arduino.definitions_['define_TM1638_STB'] = '#define TM1638_STB ' + value_stb;
    Blockly.Arduino.definitions_['define_TM1638_STB_OUT'] = '#define TM1638_STB_OUT {' + STB_port + 'M1&=~' + STB_pin + ';' + STB_port + 'M0|=' + STB_pin + ';}//' + value_stb + '推挽输出';
	
    Blockly.Arduino.definitions_['define_TM1638_SCL'] = '#define TM1638_SCL ' + value_scl;
    Blockly.Arduino.definitions_['define_TM1638_SCL_OUT'] = '#define TM1638_SCL_OUT {' + SCL_port + 'M1&=~' + SCL_pin + ';' + SCL_port + 'M0|=' + SCL_pin + ';}//' + value_scl + '推挽输出';

    Blockly.Arduino.definitions_['define_TM1638_SDA'] = '#define TM1638_SDA ' + value_sda;
    Blockly.Arduino.definitions_['define_TM1638_SDA_IN'] = '#define TM1638_SDA_IN {' + SDA_port + 'M1|=' + SDA_pin + ';' + SDA_port + 'M0&=~' + SDA_pin + ';}//' + value_sda + '高阻输入';
    Blockly.Arduino.definitions_['define_TM1638_SDA_OUT'] = '#define TM1638_SDA_OUT {' + SDA_port + 'M1&=~' + SDA_pin + ';' + SDA_port + 'M0|=' + SDA_pin + ';}//' + value_sda + '推挽输出';

    Blockly.Arduino.definitions_['include_mylib_TM1638'] = '#include "mylib/TM1638.h"';
    var code = 'TM1638_Init();//TM1638初始化\n';
    return code;
};
Blockly.Arduino['tm1638_clear'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_mylib_TM1638'] = '#include "mylib/TM1638.h"';
    var code = 'TM1638_clear();//TM1638清除显示\n';
    return code;
};
Blockly.Arduino['tm1638_displaynum'] = function(block) {
    var value_num = Blockly.Arduino.valueToCode(block, 'num', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_mylib_TM1638'] = '#include "mylib/TM1638.h"';
    var code = 'TM1638_displayNum(' + value_num + ');//TM1638显示整数\n';
    return code;
};
Blockly.Arduino['tm1638_read_key'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_mylib_TM1638'] = '#include "mylib/TM1638.h"';
    var code = 'TM1638_Read_key()';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['tm1638_displayfloat'] = function(block) {
    var value_arg1 = Blockly.Arduino.valueToCode(block, 'ARG1', Blockly.Arduino.ORDER_ATOMIC);
    var value_arg2 = Blockly.Arduino.valueToCode(block, 'ARG2', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_mylib_TM1638'] = '#include "mylib/TM1638.h"';
    var code = 'TM1638_displayFloat(' + value_arg1 + ',' +value_arg2 + ');//TM1638显示指定小数点后位数的浮点数\n';
    return code;
};
Blockly.Arduino['tm1638_displaynumatbit'] = function(block) {
    var value_arg1 = Blockly.Arduino.valueToCode(block, 'ARG1', Blockly.Arduino.ORDER_ATOMIC);
    var value_arg2 = Blockly.Arduino.valueToCode(block, 'ARG2', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_mylib_TM1638'] = '#include "mylib/TM1638.h"';
    var code = 'TM1638_displayNumAtBit(' + value_arg1 + ',' +value_arg2 + ');//xxx2_初始化或输出\n';
    return code;
};

Blockly.Arduino['at24cxx_read_one_byte'] = function(block) {
    var value_addr = Blockly.Arduino.valueToCode(block, 'addr', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_at24cxx'] = '#include "mylib/at24cxx.h"'
    var code = 'at24cxx_read_one_byte('+value_addr+')';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['at24cxx_write_one_byte'] = function(block) {
    var value_addr = Blockly.Arduino.valueToCode(block, 'addr', Blockly.Arduino.ORDER_ATOMIC);
    var value_data = Blockly.Arduino.valueToCode(block, 'data', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_at24cxx'] = '#include "mylib/at24cxx.h"'
    var code = 'at24cxx_write_one_byte(' + value_addr + ',' + value_data + ');\n';
    return code;
};
Blockly.Arduino['at24cxx_init'] = function(block) {
    var value_scl = Blockly.Arduino.valueToCode(block, 'SCL', Blockly.Arduino.ORDER_ATOMIC);
    var value_sda = Blockly.Arduino.valueToCode(block, 'SDA', Blockly.Arduino.ORDER_ATOMIC);
    var value_addr = Blockly.Arduino.valueToCode(block, 'ADDR', Blockly.Arduino.ORDER_ATOMIC);
    var dropdown_type = block.getFieldValue('type');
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
    	Blockly.Arduino.definitions_['include_at24cxx_type'] = '#define EE_TYPE '+ dropdown_type;
    	Blockly.Arduino.definitions_['include_at24cxx_addr'] = '#define AT24CXX_ADDR '+ value_addr;
        Blockly.Arduino.definitions_['define_SOFTIIC_SCL'] = '#define SOFTIIC_SCL ' + value_scl;
        Blockly.Arduino.definitions_['define_SOFTIIC_SCL_OUT'] = '#define SOFTIIC_SCL_OUT {' + SCL_port + 'M1|=' + SCL_pin + ';' + SCL_port + 'M0|=' + SCL_pin + ';}//' + value_scl + '开漏输出';
        Blockly.Arduino.definitions_['define_SOFTIIC_SDA'] = '#define SOFTIIC_SDA ' + value_sda;
        Blockly.Arduino.definitions_['define_SOFTIIC_SDA_IN'] = '#define SOFTIIC_SDA_IN {' + SDA_port + 'M1|=' + SDA_pin + ';' + SDA_port + 'M0&=~' + SDA_pin + ';}//' + value_sda + '高阻输入';
        Blockly.Arduino.definitions_['define_SOFTIIC_SDA_OUT'] = '#define SOFTIIC_SDA_OUT {' + SDA_port + 'M1|=' + SDA_pin + ';' + SDA_port + 'M0|=' + SDA_pin + ';}//' + value_sda + '开漏输出';
        Blockly.Arduino.definitions_['include_at24cxx'] = '#include "mylib/at24cxx.h"';
    var code = 'at24cxx_init();//AT24CXX初始化\n';
    return code;
};
Blockly.Arduino['at24cxx_read'] = function(block) {
    var value_addr = Blockly.Arduino.valueToCode(block, 'addr', Blockly.Arduino.ORDER_ATOMIC);
    var value_length = Blockly.Arduino.valueToCode(block, 'length', Blockly.Arduino.ORDER_ATOMIC);
    var text_read_buf = block.getFieldValue('read_buf');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_at24cxx'] = '#include "mylib/at24cxx.h"'
    var code = 'at24cxx_read('+value_addr+','+text_read_buf+','+value_length+');\n';
    return code;
};
Blockly.Arduino['at24cxx_write'] = function(block) {
    var value_addr = Blockly.Arduino.valueToCode(block, 'addr', Blockly.Arduino.ORDER_ATOMIC);
    var value_length = Blockly.Arduino.valueToCode(block, 'length', Blockly.Arduino.ORDER_ATOMIC);
    var text_write_buf = block.getFieldValue('write_buf');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_at24cxx'] = '#include "mylib/at24cxx.h"'
    var code = 'at24cxx_write('+value_addr+','+text_write_buf+','+value_length+');\n';
    return code;
};

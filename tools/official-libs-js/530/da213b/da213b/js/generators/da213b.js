Blockly.Arduino['da213b_duid'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.setups_['da213_chipid'] = 'da213_chipid();'
    var code = 'impid';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['da213b_soft_init'] = function(block) {
    var value_sda = Blockly.Arduino.valueToCode(block, 'SDA', Blockly.Arduino.ORDER_ATOMIC);
    var value_scl = Blockly.Arduino.valueToCode(block, 'SCL', Blockly.Arduino.ORDER_ATOMIC);
    var value_da213b_addr = Blockly.Arduino.valueToCode(block, 'DA213B_addr', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    value_DA213B_addr = Blockly.Arduino.valueToCode(block, 'DA213B_addr', Blockly.Arduino.ORDER_ATOMIC) || '0x60';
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
        Blockly.Arduino.definitions_['include_DA213B_addr'] = '#define DA213B_addr ' + value_DA213B_addr;
        Blockly.Arduino.definitions_['include_da213b'] = '#include "mylib/da213b.h"';
    var code = ' da213b_init();' + '\n';
    return code;
};
Blockly.Arduino['da213b_dujiaodu'] = function(block) {
    var dropdown_da213b_reads = block.getFieldValue('da213b_reads');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_da213b'] = '#include "mylib/da213b.h"';
    var code = dropdown_da213b_reads;
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['da213b_guanbi'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_da213b'] = '#include "mylib/da213b.h"';
    var code = 'da213b_set_enable(0);\n' + '\n';
    return code;
};
Blockly.Arduino['da213b_dakai'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_da213b'] = '#include "mylib/da213b.h"';
    var code = 'da213b_set_enable(1);\n' + '\n';
    return code;
};
Blockly.Arduino['da213b_up_dat'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['var_declare_' + 'int16 difff_cali_item[3];\n'] = 'int16 difff_cali_item[3];\n'
    Blockly.Arduino.definitions_['var_declare_' + 'int16 da213b_xyz[3];\n'] = 'int16 da213b_xyz[3];\n'
    var code = 'da213b_read_data();  ' + 'difff_calibrate();\n' + '\n';
    return code;
};

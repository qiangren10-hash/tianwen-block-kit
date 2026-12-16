Blockly.Arduino['qmc6308_duid'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    var code = 'qmc6308_read_reg(0x00)';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['qmc6308_soft_init'] = function(block) {
    var value_sda = Blockly.Arduino.valueToCode(block, 'SDA', Blockly.Arduino.ORDER_ATOMIC);
    var value_scl = Blockly.Arduino.valueToCode(block, 'SCL', Blockly.Arduino.ORDER_ATOMIC);
    var value_addr = Blockly.Arduino.valueToCode(block, 'ADDR', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_QMC6308_ADDR'] = '#define QMC6308_ADDR ' + value_addr;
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
    
        Blockly.Arduino.definitions_['include_qmc6308'] = '#include "mylib/qmc6308.h"';
    var code = ' qmc6308_init();' + '\n';
    return code;
};
Blockly.Arduino['qmc6308_dujiaodu'] = function(block) {
    var dropdown_qmc6308_reads = block.getFieldValue('qmc6308_reads');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_qmc6308'] = '#include "mylib/qmc6308.h"';
    var code = dropdown_qmc6308_reads;
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['qmc6308_up_dat'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['var_declare_' + 'float  qmc6308_angle[3];'] = 'float  qmc6308_angle[3];'
    var code = 'qmc6308_read_XYZ();  ' + '\n';
    return code;
};

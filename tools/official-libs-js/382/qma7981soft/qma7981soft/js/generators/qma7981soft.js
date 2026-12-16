Blockly.Arduino['qma7981_read_ints'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    var code = 'qma7981_irq_hdlr()';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['qma7981_readstepc'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['define_' + '  QMA7981_STEPCOUNTER  1'] = '#define ' + '  QMA7981_STEPCOUNTER  1'
    var code = 'qma7981_read_stepcounter()';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['qma7981_start_wakup'] = function(block) {
    var dropdown_starts = block.getFieldValue('starts');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['define_' + dropdown_starts] = '#define ' + dropdown_starts
    var code = ' ' + '\n';
    return code;
};
Blockly.Arduino['qma7981_new'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['var_declare_' + 'int32 _accData[3];\n'] = 'int32 _accData[3];\n'
    var code = 'qma7981_read_acc(_accData);\n';
    return code;
};
Blockly.Arduino['qma7981_be_init'] = function(block) {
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
        Blockly.Arduino.definitions_['include_qma7981'] = '#include "mylib/qma7981.h"';
    var code = 'qma7981_init();//初始化\n';
    return code;
};
Blockly.Arduino['qma7981_readby'] = function(block) {
    var dropdown_xyz_s = block.getFieldValue('xyz_s');
    // TODO: Assemble Arduino into code variable.
    var code = dropdown_xyz_s;
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['qma7981_read_interrrp'] = function(block) {
    var dropdown_taread = block.getFieldValue('taread');
    // TODO: Assemble Arduino into code variable.
    var code = dropdown_taread;
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};

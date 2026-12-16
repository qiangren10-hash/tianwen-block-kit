Blockly.Arduino['mmc5603_re_set'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    var code = 'MMC5603_RESET();' + '\n';
    return code;
};
Blockly.Arduino['mmc_init'] = function(block) {
    var value_sda = Blockly.Arduino.valueToCode(block, 'SDA', Blockly.Arduino.ORDER_ATOMIC);
    var value_scl = Blockly.Arduino.valueToCode(block, 'SCL', Blockly.Arduino.ORDER_ATOMIC);
    var value_mmc5603_addr = Blockly.Arduino.valueToCode(block, 'MMC5603_addr', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    value_MMC5603_addr = Blockly.Arduino.valueToCode(block, 'MMC5603_addr', Blockly.Arduino.ORDER_ATOMIC) || '0x60';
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
        Blockly.Arduino.definitions_['include_MMC5603_addr'] = '#define MMC5603_addr ' + value_MMC5603_addr;
    
    
    
        Blockly.Arduino.definitions_['include_mmc5603'] = '#include "mylib/mmc5603.h"';
    return '';
};
Blockly.Arduino['mmc5603_dujiaodu'] = function(block) {
    var dropdown_mmc5603_reads = block.getFieldValue('mmc5603_reads');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_mmc5603'] = '#include "mylib/mmc5603.h"';
    var code = dropdown_mmc5603_reads;
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['mmc5603_duid'] = function(block) {
    var dropdown_mmc5603_read_id___ = block.getFieldValue('mmc5603_read_ID_()');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_mmc5603'] = '#include "mylib/mmc5603.h"';
    var code = dropdown_mmc5603_read_id___;
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['mmc5603_guanbi'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_mmc5603'] = '#include "mylib/mmc5603.h"';
    var code = 'mmc5603_guan();\n' + '\n';
    return code;
};
Blockly.Arduino['mmc5603_dakai'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_mmc5603'] = '#include "mylib/mmc5603.h"';
    var code = 'mmc5603_kai();\n' + '\n';
    return code;
};
Blockly.Arduino['mmc5603_dujiaodu_gaosi'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['var_declare_' + 'float Curent_Angle_f;'] = 'float Curent_Angle_f;'
    var code = 'Curent_Angle_f';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['mmc5603_yun_xing'] = function(block) {
    var dropdown_mmc5603_reads = block.getFieldValue('mmc5603_reads');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_mmc5603'] = '#include "mylib/mmc5603.h"';
    var code = dropdown_mmc5603_reads + '\n';
    return code;
};
Blockly.Arduino['mmc5603_gsdujiaodu'] = function(block) {
    var dropdown_mmc5603_readgs = block.getFieldValue('mmc5603_readgs');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_mmc5603'] = '#include "mylib/mmc5603.h"';
    var code = dropdown_mmc5603_readgs;
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};

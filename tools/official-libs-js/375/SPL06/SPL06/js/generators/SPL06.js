Blockly.Arduino['spl06_readpid'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    var code = 'spl0601_read(SPL_PID)';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['k_wendu'] = function(block) {
    var dropdown_spldakai = block.getFieldValue('spldakai');
    // TODO: Assemble Arduino into code variable.
    var code = 'spl0601_write(0x08,' + dropdown_spldakai + ');\n' + '\n';
    return code;
};
Blockly.Arduino['spl06_while'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    var code = 'spl0601_get_raw_temp();  \n' + 'spl0601_get_raw_pressure(); \n' + '\n';
    return code;
};
Blockly.Arduino['spl06_init'] = function(block) {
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
        Blockly.Arduino.definitions_['include_spl06'] = '#include "mylib/SPL06.h"';
    var code = 'spl06_init();delay(10);//初始化\n';
    return code;
};
Blockly.Arduino['spl06_read'] = function(block) {
    var dropdown_splreadall = block.getFieldValue('splreadall');
    // TODO: Assemble Arduino into code variable.
    var code = dropdown_splreadall;
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['k_continuou'] = function(block) {
    var dropdown_splmodes = block.getFieldValue('splmodes');
    // TODO: Assemble Arduino into code variable.
    var code = 'spl0601_start_continuous(' + dropdown_splmodes + ');  \n' + '\n';
    return code;
};

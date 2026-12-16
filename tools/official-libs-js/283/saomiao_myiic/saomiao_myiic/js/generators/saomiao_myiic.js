Blockly.Arduino['stc8_printf'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    var code = "softiic_printf();" + "\n";
    return code;
};
Blockly.Arduino['stc8_iicsaomiao_iic'] = function(block) {
    var value_sda = Blockly.Arduino.valueToCode(block, 'SDA', Blockly.Arduino.ORDER_ATOMIC);
    var value_scl = Blockly.Arduino.valueToCode(block, 'SCL', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['define_' + "SOFTIIC_SCL " + value_scl] = '#define ' + "SOFTIIC_SCL " + value_scl
    var value_scl_port = value_scl.slice(0, 2);
    var value_scl_pin = 0x01 << value_scl.slice(3);
    if (value_scl_pin < 0x10) {
        value_scl_pin = "0x0" + value_scl_pin.toString(16);
    } else {
        value_scl_pin = "0x" + value_scl_pin.toString(16);
    }
    Blockly.Arduino.definitions_['define_SOFTIIC_SCL_OUT'] = '#define SOFTIIC_SCL_OUT {' + value_scl_port + 'M1&=~' + value_scl_pin + ';' + value_scl_port + 'M0|=' + value_scl_pin + ';} //value_scl推挽输出'
    Blockly.Arduino.definitions_['define_' + "SOFTIIC_SDA " + value_sda] = '#define ' + "SOFTIIC_SDA " + value_sda
    var value_sda_port = value_sda.slice(0, 2);
    var value_sda_pin = 0x01 << value_sda.slice(3);
    if (value_sda_pin < 0x10) {
        value_sda_pin = "0x0" + value_sda_pin.toString(16);
    } else {
        value_sda_pin = "0x" + value_sda_pin.toString(16);
    }
    Blockly.Arduino.definitions_['define_SOFTIIC_SDA_IN'] = '#define SOFTIIC_SDA_IN {' + value_sda_port + 'M1|=' + value_sda_pin + ';' + value_sda_port + 'M0&=~' + value_sda_pin + ';} //value_sda高阻输入'
    Blockly.Arduino.definitions_['define_SOFTIIC_SDA_OUT'] = '#define SOFTIIC_SDA_OUT {' + value_sda_port + 'M1&=~' + value_sda_pin + ';' + value_sda_port + 'M0|=' + value_sda_pin + ';} //value_sda推挽输出'
    Blockly.Arduino.definitions_['include_' + "mylib/softiic_scan.h"] = '#include "' + "mylib/softiic_scan.h" + '"'
    var code = "init_softiic_scan();" + "\n";
    return code;
};
Blockly.Arduino['stc8_my_saomiao'] = function(block) {
    var value_name = Blockly.Arduino.valueToCode(block, 'NAME', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + "mylib/softiic_scan.h"] = '#include "' + "mylib/softiic_scan.h" + '"'
    var code = "softiic_scan(" + value_name + ")";
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};

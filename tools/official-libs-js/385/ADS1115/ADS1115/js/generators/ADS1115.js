Blockly.Arduino['tongdao'] = function(block) {
    var dropdown_name = block.getFieldValue('NAME');
    // TODO: Assemble Arduino into code variable.
    var code = dropdown_name;
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['stc_ads1115init'] = function(block) {
    var value_sda = Blockly.Arduino.valueToCode(block, 'SDA', Blockly.Arduino.ORDER_ATOMIC);
    var value_scl = Blockly.Arduino.valueToCode(block, 'SCL', Blockly.Arduino.ORDER_ATOMIC);
    var value_addr = Blockly.Arduino.valueToCode(block, 'ADDR', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['define_' + 'ADS1115_ADDR ' + ' ' + value_addr] = '#define ' + 'ADS1115_ADDR ' + ' ' + value_addr
    Blockly.Arduino.definitions_['define_' + 'SOFTIIC_SCL ' + value_scl] = '#define ' + 'SOFTIIC_SCL ' + value_scl
    var value_scl_port = value_scl.slice(0, 2);
    var value_scl_pin = 0x01 << value_scl.slice(3);
    if (value_scl_pin < 0x10) {
        value_scl_pin = '0x0' + value_scl_pin.toString(16);
    } else {
        value_scl_pin = '0x' + value_scl_pin.toString(16);
    }
    Blockly.Arduino.definitions_['define_SOFTIIC_SCL_OUT'] = '#define SOFTIIC_SCL_OUT {' + value_scl_port + 'M1&=~' + value_scl_pin + ';' + value_scl_port + 'M0|=' + value_scl_pin + ';} //' + value_scl + '推挽输出'
    Blockly.Arduino.definitions_['define_' + 'SOFTIIC_SDA ' + value_sda] = '#define ' + 'SOFTIIC_SDA ' + value_sda
    var value_sda_port = value_sda.slice(0, 2);
    var value_sda_pin = 0x01 << value_sda.slice(3);
    if (value_sda_pin < 0x10) {
        value_sda_pin = '0x0' + value_sda_pin.toString(16);
    } else {
        value_sda_pin = '0x' + value_sda_pin.toString(16);
    }
    Blockly.Arduino.definitions_['define_SOFTIIC_SDA_IN'] = '#define SOFTIIC_SDA_IN {' + value_sda_port + 'M1|=' + value_sda_pin + ';' + value_sda_port + 'M0&=~' + value_sda_pin + ';} //' + value_sda + '高阻输入'
    Blockly.Arduino.definitions_['define_SOFTIIC_SDA_OUT'] = '#define SOFTIIC_SDA_OUT {' + value_sda_port + 'M1&=~' + value_sda_pin + ';' + value_sda_port + 'M0|=' + value_sda_pin + ';} //' + value_sda + '推挽输出'
    Blockly.Arduino.definitions_['include_' + 'mylib_ADS1115'] = '#include "' + 'mylib/ADS1115.h' + '"'
    Blockly.Arduino.setups_['stc_ads1115_init'] = 'stc_ads1115_init();'
    return '';
};
Blockly.Arduino['stc_ads1115_getad'] = function(block) {
    var value_ch = Blockly.Arduino.valueToCode(block, 'ch', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = 'stc_ads1115_getad(' + value_ch + ')';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['stc_ads1115_dianya'] = function(block) {
    var value_ch = Blockly.Arduino.valueToCode(block, 'ch', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = 'stc_ads1115_dianya(' + value_ch + ')';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};

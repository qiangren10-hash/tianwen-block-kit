Blockly.Arduino['vl53l0x_init'] = function(block) {
    var value_scl = Blockly.Arduino.valueToCode(block, 'SCL', Blockly.Arduino.ORDER_ATOMIC);
    var value_sda = Blockly.Arduino.valueToCode(block, 'SDA', Blockly.Arduino.ORDER_ATOMIC);
    var value_addr = Blockly.Arduino.valueToCode(block, 'ADDR', Blockly.Arduino.ORDER_ATOMIC);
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
    Blockly.Arduino.definitions_['include_vl53l0x_addr'] = '#define VL53L0X_ADDR '+value_addr;
    Blockly.Arduino.definitions_['include_vl53l0x'] = '#include "mylib/vl53l0x.h"';
    var code = 'vl53l0x_init();//VL53L0X初始化\n';
    return code;
};
Blockly.Arduino['vl53l0x_read_range_single_millimeters'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_vl53l0x'] = '#include "mylib/vl53l0x.h"';
    var code = 'vl53l0x_read_range_single_millimeters()';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};

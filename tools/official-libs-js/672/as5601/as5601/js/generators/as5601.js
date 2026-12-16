Blockly.Arduino['as5601_init'] = function(block) {
    var value_scl1 = Blockly.Arduino.valueToCode(block, 'SCL1', Blockly.Arduino.ORDER_ATOMIC);
    var value_sda1 = Blockly.Arduino.valueToCode(block, 'SDA1', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var SCL1_port = value_SCL1.slice(0, 2);
        var SCL1_pin = 0x01 << value_SCL1.slice(3);
        if (SCL1_pin < 0x10) {
          SCL1_pin = "0x0" + SCL1_pin.toString(16);
        } else {
          SCL1_pin = "0x" + SCL1_pin.toString(16);
        }
        var SDA1_port = value_SDA1.slice(0, 2);
        var SDA1_pin = 0x01 << value_SDA1.slice(3);
        if (SDA1_pin < 0x10) {
          SDA1_pin = "0x0" + SDA1_pin.toString(16);
        } else {
          SDA1_pin = "0x" + SDA1_pin.toString(16);
        }
        Blockly.Arduino.definitions_['define_SOFTIIC_SCL1'] = '#define SOFTIIC_SCL1 ' + value_SCL1;
        Blockly.Arduino.definitions_['define_SOFTIIC_SCL1_OUT'] = '#define SOFTIIC_SCL1_OUT {' + SCL1_port + 'M1|=' + SCL1_pin + ';' + SCL1_port + 'M0|=' + SCL1_pin + ';}//' + value_SCL1 + '开漏输出';
        Blockly.Arduino.definitions_['define_SOFTIIC_SDA1'] = '#define SOFTIIC_SDA1 ' + value_SDA1;
        Blockly.Arduino.definitions_['define_SOFTIIC_SDA1_IN'] = '#define SOFTIIC_SDA1_IN {' + SDA1_port + 'M1|=' + SDA1_pin + ';' + SDA1_port + 'M0&=~' + SDA1_pin + ';}//' + value_SDA1 + '高阻输入';
        Blockly.Arduino.definitions_['define_SOFTIIC_SDA1_OUT'] = '#define SOFTIIC_SDA1_OUT {' + SDA1_port + 'M1|=' + SDA1_pin + ';' + SDA1_port + 'M0|=' + SDA1_pin + ';}//' + value_SDA1 + '开漏输出';
    	Blockly.Arduino.definitions_['include_AS5601'] = '#include "mylib/AS5601.h"';
    var code = 'AS5601_Init();//初始化I2C通道' + '\n';
    return code;
};
Blockly.Arduino['as5601_getmagnetstrength'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_AS5601'] = '#include "mylib/AS5601.h"';
    var code = 'AS5601_getMagnetStrength()';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['as5601_getrawangle'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_AS5601'] = '#include "mylib/AS5601.h"';
    var code = 'AS5601_getRawAngle()';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['as5601_convertrawangletodegrees'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_AS5601'] = '#include "mylib/AS5601.h"';
    var code = 'AS5601_convertRawAngleToDegrees(AS5601_getRawAngle())';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};

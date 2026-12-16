Blockly.Arduino['bsp_sht3xsoftreset'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_SHT3X'] = '#include "mylib/sht3_xx.h"';
    var code = "Bsp_Sht3xSoftReset();" + "\n";
    return code;
};
Blockly.Arduino['sht3x_init'] = function(block) {
    var value_scl = Blockly.Arduino.valueToCode(block, 'SCL', Blockly.Arduino.ORDER_ATOMIC);
    var value_sda = Blockly.Arduino.valueToCode(block, 'SDA', Blockly.Arduino.ORDER_ATOMIC);
    var dropdown_name = block.getFieldValue('NAME');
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
	Blockly.Arduino.definitions_['include_SHT3X'] = '#include "mylib/sht3_xx.h"';
    var code = "Bsp_Sht3xInit(" + dropdown_name + ");//SHT3X初始化" + "\n";
    return code;
};
Blockly.Arduino['bsp_sht3xgettempandhumi'] = function(block) {
    var variable_wen = Blockly.Arduino.variableDB_.getName(block.getFieldValue('WEN'), Blockly.Variables.NAME_TYPE);
    var variable_shi = Blockly.Arduino.variableDB_.getName(block.getFieldValue('SHI'), Blockly.Variables.NAME_TYPE);
    var dropdown_moshi = block.getFieldValue('MOSHI');
    var dropdown_zhouqi = block.getFieldValue('ZHOUQI');
    var number_chaoshi = block.getFieldValue('CHAOSHI');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_SHT3X'] = '#include "mylib/sht3_xx.h"';
    var code = "Bsp_Sht3xGetTempAndHumi(&" + variable_wen + ",&" + variable_shi + "," + dropdown_zhouqi + "," + dropdown_moshi + "," + number_chaoshi + ")";
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['bsp_sht3xstartperiodicmeasurment'] = function(block) {
    var dropdown_zhouqi = block.getFieldValue('ZHOUQI');
    var dropdown_pinglv = block.getFieldValue('PINGLV');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_SHT3X'] = '#include "mylib/sht3_xx.h"';
    var code = "Bsp_Sht3xStartPeriodicMeasurment(" + dropdown_zhouqi + "," + dropdown_pinglv + ")";
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['bsp_sht3xreadmeasurementbuffer'] = function(block) {
    var variable_wen = Blockly.Arduino.variableDB_.getName(block.getFieldValue('WEN'), Blockly.Variables.NAME_TYPE);
    var variable_shi = Blockly.Arduino.variableDB_.getName(block.getFieldValue('SHI'), Blockly.Variables.NAME_TYPE);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_SHT3X'] = '#include "mylib/sht3_xx.h"';
    var code = "Bsp_Sht3xReadMeasurementBuffer(&" + variable_wen + ",&" + variable_shi + ")";
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};

Blockly.Arduino['ina226_init'] = function(block) {
    var value_scl = Blockly.Arduino.valueToCode(block, 'SCL', Blockly.Arduino.ORDER_ATOMIC);
    var value_sda = Blockly.Arduino.valueToCode(block, 'SDA', Blockly.Arduino.ORDER_ATOMIC);
    var value_addr = Blockly.Arduino.valueToCode(block, 'ADDR', Blockly.Arduino.ORDER_ATOMIC);
    var number_dianzu = block.getFieldValue('DIANZU');
    var number_xiao = block.getFieldValue('XIAO');
    var dropdown_caiy = block.getFieldValue('CAIY');
    var dropdown_zhuanh = block.getFieldValue('ZHUANH');
    // TODO: Assemble Arduino into code variable.
    var l_caiy = dropdown_caiy;
        var l_zhuanh = dropdown_zhuanh;
        l_caiy |= l_zhuanh;
        l_zhuanh = (5120/number_dianzu)+(+number_xiao);
    
    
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
        Blockly.Arduino.definitions_['include_INA226_ADDR1'] = '#define INA226_ADDR1 '+value_addr;
        Blockly.Arduino.definitions_['include_INA226'] = '#include "mylib/ina226a.h"';
    var code = 'INA226_init('+l_caiy +',(uint16) '+l_zhuanh+');//ina226初始化\n';
    return code;
};
Blockly.Arduino['ina226_read_ivw'] = function(block) {
    var dropdown_name = block.getFieldValue('NAME');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_INA226'] = '#include "mylib/ina226a.h"';
    var code = 'INA226_GET_'+ dropdown_name +'()';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['ina226_mah'] = function(block) {
    var variable_mah = Blockly.Arduino.variableDB_.getName(block.getFieldValue('MAH'), Blockly.Variables.NAME_TYPE);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_INA226'] = '#include "mylib/ina226a.h"';
    Blockly.Arduino.definitions_['include_float_mah'] = 'float xdata mah = 0;'
    var code = 'INA226_GET_mah(&mah);//INA226累计电量\n';
    return code;
};

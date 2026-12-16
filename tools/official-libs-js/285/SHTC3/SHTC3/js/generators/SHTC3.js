Blockly.Arduino['shtc3_read'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    var code = 'Read_SHTC3();//读取当前温湿度\n';
    return code;
};
Blockly.Arduino['shtc3_init'] = function(block) {
    var value_shtc3scl = Blockly.Arduino.valueToCode(block, 'shtc3scl', Blockly.Arduino.ORDER_ATOMIC);
    var value_shtc3sda = Blockly.Arduino.valueToCode(block, 'shtc3sda', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['define_shtc3scl'] = '#define SHTC3_SCL '+value_shtc3scl
    Blockly.Arduino.definitions_['define_shtc3sda'] =  '#define SHTC3_SDA '+value_shtc3sda
    Blockly.Arduino.definitions_['include_shtc3'] = '#include "myLib/SHTC3_STC8.h"'
    var code = 'SHTC3_INIT();//SHTC3初始化\n';
    return code;
};

Blockly.Arduino['stc8_tm1809_show'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    var code = 'TM1809_show();//更新TM1809状态' + '\n';
    return code;
};
Blockly.Arduino['stc8_tm1809_init'] = function(block) {
    var value_pin = Blockly.Arduino.valueToCode(block, 'PIN', Blockly.Arduino.ORDER_ATOMIC);
    var value_num = Blockly.Arduino.valueToCode(block, 'NUM', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['define_' + 'TM1809_PIN' + '   ' + value_pin + '__设置' + value_pin + '为TM1809的引脚'] = '#define ' + 'TM1809_PIN' + '   ' + value_pin + '//设置' + value_pin + '为TM1809的引脚'
    Blockly.Arduino.definitions_['define_' + 'TM1809_NUM' + '   ' + value_num + '__设置TM1809数量'] = '#define ' + 'TM1809_NUM' + '   ' + value_num + '//设置TM1809数量'
    var value_pin_port = value_pin.slice(0, 2);
    var value_pin_pin = 0x01 << value_pin.slice(3);
    if (value_pin_pin < 0x10) {
        value_pin_pin = '0x0' + value_pin_pin.toString(16);
    } else {
        value_pin_pin = '0x' + value_pin_pin.toString(16);
    }
    Blockly.Arduino.definitions_['define_TM1809_PIN_MODE'] = '#define TM1809_PIN_MODE {' + value_pin_port + 'M1&=~' + value_pin_pin + ';' + value_pin_port + 'M0|=' + value_pin_pin + ';} //' + value_pin + '推挽输出'
    Blockly.Arduino.definitions_['include_' + 'mylib_TM1809'] = '#include "' + 'mylib/TM1809.h' + '"'
    var code = 'TM1809_init();' + '//TM1809初始化' + '\n';
    return code;
};
Blockly.Arduino['stc8_tm1809_set_color'] = function(block) {
    var value_num = Blockly.Arduino.valueToCode(block, 'NUM', Blockly.Arduino.ORDER_ATOMIC);
    var value_r1 = Blockly.Arduino.valueToCode(block, 'R1', Blockly.Arduino.ORDER_ATOMIC);
    var value_g1 = Blockly.Arduino.valueToCode(block, 'G1', Blockly.Arduino.ORDER_ATOMIC);
    var value_b1 = Blockly.Arduino.valueToCode(block, 'B1', Blockly.Arduino.ORDER_ATOMIC);
    var value_r2 = Blockly.Arduino.valueToCode(block, 'R2', Blockly.Arduino.ORDER_ATOMIC);
    var value_g2 = Blockly.Arduino.valueToCode(block, 'G2', Blockly.Arduino.ORDER_ATOMIC);
    var value_b2 = Blockly.Arduino.valueToCode(block, 'B2', Blockly.Arduino.ORDER_ATOMIC);
    var value_r3 = Blockly.Arduino.valueToCode(block, 'R3', Blockly.Arduino.ORDER_ATOMIC);
    var value_g3 = Blockly.Arduino.valueToCode(block, 'G3', Blockly.Arduino.ORDER_ATOMIC);
    var value_b3 = Blockly.Arduino.valueToCode(block, 'B3', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = 'TM1809_set_color(' + value_num + ',' + value_r1 + ',' + value_g1 + ',' + value_b1 + ',' + value_r2 + ',' + value_g2 + ',' + value_b2 + ',' + value_r3 + ',' + value_g3 + ',' + value_b3 + ');' + '\n';
    return code;
};
